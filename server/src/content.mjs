import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { BASE_LANG, LANGS } from './i18n.mjs';
import { tagDiagrams } from './diagramas.mjs';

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

const importFile = async (file) => (await import(pathToFileURL(file).href)).default;
const sameIds = (a, b) => a.length === b.length && a.every((id, i) => id === b[i]);

/**
 * Textos del temario en un idioma. content/course.json lleva la estructura y los textos del
 * idioma base; content/<idioma>/course.json solo los textos traducidos, por id:
 *   { title, subtitle, reference,
 *     modules: { <id>: { title, short, tab, description } },
 *     units:   { <id>: { title, description, lessons: [títulos en el mismo orden], exam: título } } }
 * Lo que falte se queda en el idioma base.
 */
function translateCourse(base, dir, lang) {
  const course = structuredClone(base);
  const file = path.join(dir, lang, 'course.json');
  if (lang === BASE_LANG || !fs.existsSync(file)) return course;
  const tr = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const k of ['title', 'subtitle', 'reference']) if (tr[k]) course[k] = tr[k];
  for (const mod of course.modules) {
    Object.assign(mod, tr.modules?.[mod.id] ?? {});
    for (const unit of mod.units) {
      const u = tr.units?.[unit.id];
      if (!u) continue;
      if (u.title) unit.title = u.title;
      if (u.description) unit.description = u.description;
      if (u.lessons) {
        if (u.lessons.length !== unit.lessons.length) {
          throw new Error(`${lang}/course.json: ${unit.id} tiene ${u.lessons.length} títulos de lección y deben ser ${unit.lessons.length}`);
        }
        unit.lessons.forEach((l, i) => (l.title = u.lessons[i]));
      }
      if (u.exam && unit.exam) unit.exam.title = u.exam;
    }
  }
  return course;
}

/** Carga el temario en un idioma. `base` es el idioma base ya cargado (o null si se está cargando él). */
async function loadLang(dir, lang, baseCourse, base) {
  const course = translateCourse(baseCourse, dir, lang);
  const lessons = new Map();
  const exercises = new Map();
  const exams = new Map();
  // Idioma real de cada ejercicio: el pedido o, si no está traducido, el base. De él depende
  // la configuración regional con la que se ejecutan sus tests (coma o punto decimal).
  const exerciseLang = new Map();
  const missing = [];
  const fileOf = (...parts) => path.join(dir, lang, ...parts);
  // Los bloques ```plantuml se marcan con el hash de su dibujo (content/diagramas/<hash>.svg).
  const svgOf = (hash) => fs.existsSync(path.join(dir, 'diagramas', `${hash}.svg`));
  const withDiagrams = (item) => {
    if (typeof item.prompt === 'string') item.prompt = tagDiagrams(item.prompt, svgOf);
  };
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
        const baseLesson = base?.lessons.get(entry.slug);
        const where = `${lang}/${entry.slug}`;

        // Texto de la lección: el del idioma o, si aún no está traducido, el del idioma base.
        const mdFile = fileOf('lessons', `${entry.slug}.md`);
        const translated = fs.existsSync(mdFile);
        if (!translated && !baseLesson) throw new Error(`Falta ${mdFile}`);
        if (!translated) missing.push(`lessons/${entry.slug}.md`);
        const body = translated ? tagDiagrams(fs.readFileSync(mdFile, 'utf8'), svgOf) : baseLesson.body;

        // Ejercicios: igual. Los ids (y su orden) tienen que coincidir con los del idioma base,
        // porque el progreso del alumno se guarda por id y es el mismo en todos los idiomas.
        const exFile = fileOf('lessons', `${entry.slug}.exercises.mjs`);
        let list;
        const ownExercises = fs.existsSync(exFile);
        if (ownExercises) list = await importFile(exFile);
        else if (baseLesson) {
          list = baseLesson.exercises;
          if (list.length) missing.push(`lessons/${entry.slug}.exercises.mjs`);
        } else list = [];
        if (baseLesson && !sameIds(list.map((e) => e.id), baseLesson.exercises.map((e) => e.id))) {
          throw new Error(`${where}: los ids de los ejercicios no coinciden con los de ${BASE_LANG} (mismos ids, mismo orden)`);
        }
        list.forEach((ex) => {
          withDiagrams(ex);
          addExercise(ex, where);
          exerciseLang.set(ex.id, ownExercises ? lang : BASE_LANG);
        });

        const lesson = {
          slug: entry.slug,
          title: entry.title,
          body,
          lang: translated ? lang : BASE_LANG,
          minutes: Math.max(1, Math.round(body.split(/\s+/).length / 180)),
          exercises: list,
          unit: { id: unit.id, number: unit.number, title: unit.title },
          module: { id: mod.id, title: mod.title, kind: mod.kind ?? 'curriculum' },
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
        const slug = unit.exam.slug;
        const examFile = fileOf('exams', `${slug}.mjs`);
        const baseExam = base?.exams.get(slug);
        const translated = fs.existsSync(examFile);
        if (!translated && !baseExam) throw new Error(`Falta ${examFile}`);
        if (!translated) missing.push(`exams/${slug}.mjs`);
        // Copia superficial: cada idioma lleva su propio título de unidad y de módulo.
        const exam = { ...(translated ? await importFile(examFile) : baseExam) };
        exam.slug = slug;
        exam.lang = translated ? lang : BASE_LANG;
        exam.itemId = `exam-${slug}`;
        exam.unit = { id: unit.id, number: unit.number, title: unit.title };
        exam.module = { id: mod.id, title: mod.title, kind: mod.kind ?? 'curriculum' };
        exam.questions.forEach(withDiagrams);
        exam.problems.forEach(withDiagrams);
        exam.questions.forEach((qz) => validateExercise({ ...qz, type: 'quiz' }, `${lang}/${slug}`));
        exam.problems.forEach((p) => validateExercise({ ...p, type: 'code' }, `${lang}/${slug}`));
        if (baseExam && (!sameIds(exam.questions.map((x) => x.id), baseExam.questions.map((x) => x.id)) || !sameIds(exam.problems.map((x) => x.id), baseExam.problems.map((x) => x.id)))) {
          throw new Error(`${lang}/exams/${slug}: los ids de preguntas y problemas no coinciden con los de ${BASE_LANG}`);
        }
        exams.set(slug, exam);
        unit.exam.itemId = exam.itemId;
      }
    }
  }
  return { lang, course, lessons, exercises, exams, exerciseLang, missing };
}

/**
 * Carga el temario en todos los idiomas. El contenido es código de confianza (lo escribe el
 * profesorado); al cliente solo se envían las vistas públicas, nunca soluciones ni tests.
 */
export async function loadContent(dir) {
  const baseCourse = JSON.parse(fs.readFileSync(path.join(dir, 'course.json'), 'utf8'));
  const base = await loadLang(dir, BASE_LANG, baseCourse, null);
  const byLang = new Map([[BASE_LANG, base]]);
  for (const lang of LANGS.slice(1)) byLang.set(lang, await loadLang(dir, lang, baseCourse, base));

  return {
    /** Temario en un idioma: { course, lessons, exercises, exams, missing }. */
    in: (lang) => byLang.get(lang) ?? base,
    base,
    langs: [...byLang.keys()],
    publicLesson(l) {
      const { exercises: list, ...rest } = l;
      return { ...rest, exercises: list.map(publicExercise) };
    },
    publicExam(e) {
      return {
        slug: e.slug,
        lang: e.lang,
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
