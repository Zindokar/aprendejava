import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function publicExercise(ex) {
  const base = { id: ex.id, type: ex.type, title: ex.title, prompt: ex.prompt, hint: ex.hint ?? null };
  if (ex.type === 'quiz') return { ...base, options: ex.options };
  return { ...base, starter: ex.starter ?? '', stdin: ex.tests?.[0]?.stdin ?? '' };
}

function validateExercise(ex, where) {
  if (!ex.id || !SLUG.test(ex.id)) throw new Error(`${where}: id de ejercicio no válido (${ex.id})`);
  if (ex.type === 'quiz') {
    if (!Array.isArray(ex.options) || !Number.isInteger(ex.answer) || !ex.options[ex.answer]) {
      throw new Error(`${where}: quiz ${ex.id} mal definido`);
    }
  } else if (ex.type === 'code') {
    if (!Array.isArray(ex.tests) || ex.tests.length === 0 || typeof ex.solution !== 'string') {
      throw new Error(`${where}: ejercicio ${ex.id} necesita tests y solution`);
    }
  } else throw new Error(`${where}: tipo desconocido en ${ex.id}`);
}

/**
 * Carga el temario. El contenido es código de confianza (lo escribe el profesorado);
 * al cliente solo se envían las vistas públicas, nunca soluciones ni tests.
 */
export async function loadContent(dir) {
  const course = JSON.parse(fs.readFileSync(path.join(dir, 'course.json'), 'utf8'));
  const lessons = new Map();
  const exercises = new Map();
  const exams = new Map();
  const importFile = async (file) => (await import(pathToFileURL(file).href)).default;
  const addExercise = (ex, where) => {
    validateExercise(ex, where);
    if (exercises.has(ex.id)) throw new Error(`${where}: id duplicado ${ex.id}`);
    exercises.set(ex.id, ex);
  };

  for (const mod of course.modules) {
    for (const unit of mod.units) {
      if (unit.status !== 'published') continue;
      const ordered = [];
      for (const entry of unit.lessons) {
        if (!SLUG.test(entry.slug ?? '')) throw new Error(`Slug no válido en ${unit.id}: ${entry.slug}`);
        const body = fs.readFileSync(path.join(dir, 'lessons', `${entry.slug}.md`), 'utf8');
        const exFile = path.join(dir, 'lessons', `${entry.slug}.exercises.mjs`);
        const list = fs.existsSync(exFile) ? await importFile(exFile) : [];
        list.forEach((ex) => addExercise(ex, entry.slug));
        const lesson = {
          slug: entry.slug,
          title: entry.title,
          body,
          minutes: Math.max(1, Math.round(body.split(/\s+/).length / 180)),
          exercises: list,
          unit: { id: unit.id, number: unit.number, title: unit.title },
          module: { id: mod.id, title: mod.title },
        };
        lessons.set(entry.slug, lesson);
        ordered.push(lesson);
        entry.exerciseIds = list.map((e) => e.id);
        entry.minutes = lesson.minutes;
      }
      ordered.forEach((l, i) => {
        l.index = i + 1;
        l.total = ordered.length;
        l.prev = ordered[i - 1] ? { slug: ordered[i - 1].slug, title: ordered[i - 1].title } : null;
        l.next = ordered[i + 1]
          ? { kind: 'lesson', slug: ordered[i + 1].slug, title: ordered[i + 1].title }
          : unit.exam?.slug
            ? { kind: 'exam', slug: unit.exam.slug, title: unit.exam.title }
            : null;
      });
      if (unit.exam?.slug) {
        const exam = await importFile(path.join(dir, 'exams', `${unit.exam.slug}.mjs`));
        exam.slug = unit.exam.slug;
        exam.itemId = `exam-${exam.slug}`;
        exam.unit = { id: unit.id, number: unit.number, title: unit.title };
        exam.module = { id: mod.id, title: mod.title };
        exam.questions.forEach((qz) => validateExercise({ ...qz, type: 'quiz' }, exam.slug));
        exam.problems.forEach((p) => validateExercise({ ...p, type: 'code' }, exam.slug));
        exams.set(exam.slug, exam);
        unit.exam.itemId = exam.itemId;
      }
    }
  }

  return {
    course,
    lessons,
    exercises,
    exams,
    publicLesson(l) {
      const { exercises: list, ...rest } = l;
      return { ...rest, exercises: list.map(publicExercise) };
    },
    publicExam(e) {
      return {
        slug: e.slug,
        itemId: e.itemId,
        title: e.title,
        intro: e.intro ?? '',
        passScore: e.passScore ?? 5,
        unit: e.unit,
        module: e.module,
        questions: e.questions.map((qz) => ({ id: qz.id, prompt: qz.prompt, options: qz.options })),
        problems: e.problems.map((p) => publicExercise({ ...p, type: 'code' })),
      };
    },
  };
}
