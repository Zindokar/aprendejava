import { createHmac, timingSafeEqual } from 'node:crypto';
import { config } from './config.mjs';
import { anonIdOf, progressSubject } from './auth.mjs';
import { checkCode, runCode, runnerClient } from './checker.mjs';
import { LOCALES, langOf, msg } from './i18n.mjs';

const SOURCE = { type: 'string', minLength: 1, maxLength: 64 * 1024 };
const SLUG_PARAM = {
  type: 'object',
  required: ['slug'],
  properties: { slug: { type: 'string', pattern: '^[a-z0-9-]{1,80}$' } },
};
const runLimit = { rateLimit: { max: 30, timeWindow: '1 minute' } };

/**
 * Comprobante de progreso: prueba que ESTE servidor verificó el ejercicio, y para QUIÉN: el
 * alumno con sesión («u:<id>») o el navegador anónimo («a:<id>», cookie aj_anon). Permite
 * guardar progreso anónimo en el navegador y volcarlo a la cuenta al iniciar sesión sin fiarse
 * de lo que diga el cliente; un comprobante copiado de otro alumno no vale.
 */
const sign = (subject, itemId, score) =>
  createHmac('sha256', config.appSecret).update(`v2|${subject}|${itemId}|${score ?? ''}`).digest('base64url');
const validToken = (subject, itemId, score, token) => {
  const a = Buffer.from(sign(subject, itemId, score));
  const b = Buffer.from(String(token));
  return a.length === b.length && timingSafeEqual(a, b);
};

export function registerRoutes(app, db, content) {
  const requireRunAccess = async (req, reply) => {
    if (config.runRequiresLogin && !req.user) {
      return reply.code(401).send({ error: msg(langOf(req), 'loginToRun') });
    }
  };
  const complete = (req, reply, itemId, kind, score = null) => {
    if (req.user) db.recordProgress(req.user.id, itemId, kind, score);
    return sign(progressSubject(req, reply), itemId, score);
  };

  // Todas las rutas de contenido admiten ?lang=es|en|pt-BR (por defecto, el idioma base).
  app.get('/api/course', async (req) => content.in(langOf(req)).course);

  app.get('/api/lessons/:slug', { schema: { params: SLUG_PARAM } }, async (req, reply) => {
    const lang = langOf(req);
    const lesson = content.in(lang).lessons.get(req.params.slug);
    if (!lesson) return reply.code(404).send({ error: msg(lang, 'lessonNotFound') });
    return content.publicLesson(lesson);
  });

  // Playground y bloques ejecutables de las lecciones
  app.post(
    '/api/run',
    {
      config: runLimit,
      preHandler: requireRunAccess,
      schema: {
        body: {
          type: 'object',
          required: ['source'],
          additionalProperties: false,
          properties: { source: SOURCE, stdin: { type: 'string', maxLength: 16 * 1024 } },
        },
      },
    },
    async (req, reply) => runCode(req.body.source, req.body.stdin ?? '', { lang: langOf(req), client: runnerClient(req, reply) }),
  );

  app.post(
    '/api/exercises/:slug/check',
    {
      config: runLimit,
      preHandler: requireRunAccess,
      schema: {
        params: SLUG_PARAM,
        body: {
          type: 'object',
          additionalProperties: false,
          properties: { source: SOURCE, answer: { type: 'integer', minimum: 0, maximum: 20 } },
        },
      },
    },
    async (req, reply) => {
      const lang = langOf(req);
      const tree = content.in(lang);
      const ex = tree.exercises.get(req.params.slug);
      if (!ex) return reply.code(404).send({ error: msg(lang, 'exerciseNotFound') });
      let result;
      if (ex.type === 'quiz') {
        if (!Number.isInteger(req.body.answer)) return reply.code(400).send({ error: msg(lang, 'missingAnswer') });
        const passed = req.body.answer === ex.answer;
        result = { passed, kind: 'quiz', explanation: passed ? (ex.explanation ?? null) : null };
      } else {
        if (typeof req.body.source !== 'string') return reply.code(400).send({ error: msg(lang, 'missingCode') });
        // Los tests se ejecutan con la configuración regional del idioma en que están escritos.
        result = await checkCode(ex, req.body.source, {
          lang,
          locale: LOCALES[tree.exerciseLang.get(ex.id)],
          client: runnerClient(req, reply),
        });
      }
      if (result.passed) result.token = complete(req, reply, ex.id, 'exercise');
      return result;
    },
  );

  app.get('/api/exams/:slug', { schema: { params: SLUG_PARAM } }, async (req, reply) => {
    const lang = langOf(req);
    const exam = content.in(lang).exams.get(req.params.slug);
    if (!exam) return reply.code(404).send({ error: msg(lang, 'examNotFound') });
    return content.publicExam(exam);
  });

  app.post(
    '/api/exams/:slug/submit',
    {
      config: { rateLimit: { max: 6, timeWindow: '5 minutes' } },
      preHandler: requireRunAccess,
      schema: {
        params: SLUG_PARAM,
        body: {
          type: 'object',
          additionalProperties: false,
          properties: {
            answers: { type: 'object', maxProperties: 100, additionalProperties: { type: 'integer', minimum: 0, maximum: 20 } },
            code: { type: 'object', maxProperties: 20, additionalProperties: { type: 'string', maxLength: 64 * 1024 } },
          },
        },
      },
    },
    async (req, reply) => {
      const lang = langOf(req);
      const exam = content.in(lang).exams.get(req.params.slug);
      if (!exam) return reply.code(404).send({ error: msg(lang, 'examNotFound') });
      const answers = req.body.answers ?? {};
      const code = req.body.code ?? {};

      const questions = exam.questions.map((qz) => ({
        id: qz.id,
        correct: answers[qz.id] === qz.answer,
        answer: qz.answer,
        explanation: qz.explanation ?? null,
      }));
      const problems = [];
      const client = runnerClient(req, reply);
      for (const p of exam.problems) {
        const src = code[p.id];
        if (typeof src !== 'string' || !src.trim()) {
          problems.push({ id: p.id, passed: false, kind: 'empty' });
          continue;
        }
        // En el examen no se revela la salida esperada de los tests.
        const r = await checkCode(p, src, { reveal: false, lang, locale: LOCALES[exam.lang], client });
        problems.push({ id: p.id, passed: r.passed, kind: r.kind, messages: r.messages, stderr: r.stderr, results: r.results });
      }

      const quizWeight = exam.problems.length ? 6 : 10;
      const quizScore = (questions.filter((x) => x.correct).length / exam.questions.length) * quizWeight;
      const codeScore = exam.problems.length
        ? (problems.filter((x) => x.passed).length / exam.problems.length) * (10 - quizWeight)
        : 0;
      const grade = Math.round((quizScore + codeScore) * 10) / 10;
      const passed = grade >= (exam.passScore ?? 5);
      const score = Math.round(grade * 10);
      return { grade, passed, questions, problems, token: passed ? complete(req, reply, exam.itemId, 'exam', score) : null, score };
    },
  );

  app.get('/api/progress', async (req, reply) => {
    if (!req.user) return reply.code(401).send({ error: msg(langOf(req), 'noSession') });
    return { items: db.getProgress(req.user.id) };
  });

  // Recuerda la última lección o examen abierto (solo con sesión) para volver a ella al entrar.
  app.post(
    '/api/last-visit',
    {
      config: { rateLimit: { max: 60, timeWindow: '1 minute' } },
      schema: {
        body: {
          type: 'object',
          required: ['kind', 'slug'],
          additionalProperties: false,
          properties: { kind: { type: 'string', enum: ['lesson', 'exam'] }, slug: SLUG_PARAM.properties.slug },
        },
      },
    },
    async (req, reply) => {
      if (!req.user) return reply.code(401).send({ error: msg(langOf(req), 'noSession') });
      const { kind, slug } = req.body;
      const known = kind === 'exam' ? content.base.exams.has(slug) : content.base.lessons.has(slug);
      if (!known) return reply.code(404).send({ error: msg(langOf(req), kind === 'exam' ? 'examNotFound' : 'lessonNotFound') });
      db.setLastVisit(req.user.id, kind, slug);
      return { ok: true };
    },
  );

  // Vuelca a la cuenta el progreso anónimo guardado en el navegador (solo comprobantes válidos).
  app.post(
    '/api/progress/import',
    {
      config: { rateLimit: { max: 10, timeWindow: '1 minute' } },
      schema: {
        body: {
          type: 'object',
          required: ['items'],
          additionalProperties: false,
          properties: {
            items: {
              type: 'array',
              maxItems: 2000,
              items: {
                type: 'object',
                required: ['id', 'token'],
                additionalProperties: false,
                properties: {
                  id: { type: 'string', maxLength: 100 },
                  token: { type: 'string', maxLength: 100 },
                  score: { type: ['integer', 'null'], minimum: 0, maximum: 100 },
                },
              },
            },
          },
        },
      },
    },
    async (req, reply) => {
      if (!req.user) return reply.code(401).send({ error: msg(langOf(req), 'noSession') });
      // Solo se aceptan comprobantes de este navegador (obtenidos sin sesión) o de esta cuenta.
      const anonId = anonIdOf(req);
      const subjects = [`u:${req.user.id}`, ...(anonId ? [`a:${anonId}`] : [])];
      let imported = 0;
      for (const it of req.body.items) {
        const score = it.score ?? null;
        if (!subjects.some((s) => validToken(s, it.id, score, it.token))) continue;
        const kind = it.id.startsWith('exam-') ? 'exam' : 'exercise';
        const known = kind === 'exam' ? [...content.base.exams.values()].some((e) => e.itemId === it.id) : content.base.exercises.has(it.id);
        if (!known) continue;
        db.recordProgress(req.user.id, it.id, kind, score);
        imported++;
      }
      return { imported, items: db.getProgress(req.user.id) };
    },
  );
}
