// Lectura y escritura del temario (content/) para el editor.
//
// Todo cambio se hace como una transacción: se escriben los ficheros, se comprueba que el
// temario carga igual que lo cargaría el servidor (editor/lib/validar.mjs, en un proceso
// aparte) y, si no, se deja todo como estaba.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { serializeModule } from './serializar.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const CONTENT = path.join(ROOT, 'content');
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class EditorError extends Error {
  constructor(message, status = 400, extra = {}) {
    super(message);
    this.status = status;
    Object.assign(this, extra);
  }
}

// ---------------------------------------------------------------- idiomas --

const i18n = await import(pathToFileURL(path.join(ROOT, 'server/src/i18n.mjs')).href);
export const LANGS = i18n.LANGS;
export const BASE = i18n.BASE_LANG;
export const LOCALES = i18n.LOCALES;

/** Idiomas configurados en el servidor y carpetas de content/ que parecen de un idioma. */
export function languages() {
  const folders = fs
    .readdirSync(CONTENT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !['diagramas'].includes(d.name) && !d.name.startsWith('_'))
    .filter((d) => ['lessons', 'exams', 'course.json'].some((x) => fs.existsSync(path.join(CONTENT, d.name, x))))
    .map((d) => d.name);
  return {
    base: BASE,
    langs: LANGS,
    locales: LOCALES,
    // Carpetas con contenido de un idioma que el servidor no conoce (no se servirían).
    unconfigured: folders.filter((f) => !LANGS.includes(f)),
    // Idiomas configurados sin carpeta (todo se mostraría en el idioma base).
    withoutFolder: LANGS.filter((l) => !folders.includes(l)),
  };
}

// --------------------------------------------------------------- rutas --

const check = (s, what) => {
  if (typeof s !== 'string' || !SLUG.test(s) || s.length > 80) throw new EditorError(`${what} no válido: «${s}». Solo minúsculas, números y guiones.`);
  return s;
};
const langDir = (lang) => path.join(CONTENT, lang);
const files = {
  course: (lang) => (lang === BASE ? path.join(CONTENT, 'course.json') : path.join(langDir(lang), 'course.json')),
  md: (lang, slug) => path.join(langDir(lang), 'lessons', `${check(slug, 'Slug')}.md`),
  ex: (lang, slug) => path.join(langDir(lang), 'lessons', `${check(slug, 'Slug')}.exercises.mjs`),
  exam: (lang, slug) => path.join(langDir(lang), 'exams', `${check(slug, 'Slug del examen')}.mjs`),
};

const readText = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null);
const readJson = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null);
const json = (v) => JSON.stringify(v, null, 2) + '\n';

let importCount = 0;
/** Ejecuta un módulo del temario y devuelve su `default`, siempre la versión del disco. */
async function importFresh(f) {
  if (!fs.existsSync(f)) return null;
  return (await import(`${pathToFileURL(f).href}?v=${++importCount}`)).default;
}

/** Huella de un conjunto de ficheros: si alguno cambia por fuera (git pull, otro editor), cambia. */
function versionOf(paths) {
  const h = createHash('sha1');
  for (const p of [...paths].sort()) h.update(p).update('\0').update(readText(p) ?? '<no existe>').update('\0');
  return h.digest('hex').slice(0, 16);
}
const courseFiles = () => LANGS.map(files.course);

/** Fragmentos compartidos (content/_*.mjs, salvo _helpers): CREAR_TIENDA y compañía. */
async function sharedFragments() {
  const out = [];
  for (const f of fs.readdirSync(CONTENT).filter((f) => /^_.*\.mjs$/.test(f) && f !== '_helpers.mjs')) {
    const m = await import(`${pathToFileURL(path.join(CONTENT, f)).href}?v=${++importCount}`);
    for (const [name, value] of Object.entries(m)) if (typeof value === 'string') out.push({ name, value, from: f });
  }
  return out;
}

// --------------------------------------------------------------- temario --

/**
 * Las traducciones de course.json guardan los títulos de las lecciones como una lista en el
 * mismo orden que el idioma base. Para editar es más cómodo un mapa slug -> título.
 */
function trToModel(tr, course) {
  const model = structuredClone(tr ?? {});
  for (const mod of course.modules) {
    for (const unit of mod.units) {
      const u = model.units?.[unit.id];
      if (u && Array.isArray(u.lessons)) {
        const map = {};
        unit.lessons.forEach((l, i) => {
          if (l.slug && typeof u.lessons[i] === 'string') map[l.slug] = u.lessons[i];
        });
        u.lessons = map;
      }
    }
  }
  return model;
}

function trFromModel(model, course) {
  const tr = structuredClone(model ?? {});
  const unitIds = new Set(course.modules.flatMap((m) => m.units.map((u) => u.id)));
  const moduleIds = new Set(course.modules.map((m) => m.id));
  for (const id of Object.keys(tr.modules ?? {})) if (!moduleIds.has(id)) delete tr.modules[id];
  for (const id of Object.keys(tr.units ?? {})) if (!unitIds.has(id)) delete tr.units[id];
  for (const mod of course.modules) {
    for (const unit of mod.units) {
      const u = tr.units?.[unit.id];
      if (!u) continue;
      const map = u.lessons && typeof u.lessons === 'object' && !Array.isArray(u.lessons) ? u.lessons : {};
      const any = unit.lessons.some((l) => l.slug && map[l.slug]);
      // El servidor exige tantos títulos como lecciones: los que falten, en el idioma base.
      if (any) u.lessons = unit.lessons.map((l) => (l.slug && map[l.slug]) || l.title);
      else delete u.lessons;
      if (!unit.exam) delete u.exam;
      if (u.exam === '') delete u.exam;
      for (const k of ['title', 'description']) if (u[k] === '') delete u[k];
      if (!Object.keys(u).length) delete tr.units[unit.id];
    }
  }
  for (const [id, m] of Object.entries(tr.modules ?? {})) {
    for (const k of Object.keys(m)) if (m[k] === '') delete m[k];
    if (!Object.keys(m).length) delete tr.modules[id];
  }
  for (const k of ['title', 'subtitle', 'reference']) if (tr[k] === '') delete tr[k];
  if (tr.modules && !Object.keys(tr.modules).length) delete tr.modules;
  if (tr.units && !Object.keys(tr.units).length) delete tr.units;
  return tr;
}

/** Estado del temario: estructura, traducciones de los títulos y huella para detectar cambios. */
export function loadCourse() {
  const course = readJson(files.course(BASE));
  const tr = {};
  for (const lang of LANGS.filter((l) => l !== BASE)) tr[lang] = trToModel(readJson(files.course(lang)), course);
  // Qué tiene ya traducido cada lección y examen (para marcarlo en el árbol).
  const translated = {};
  for (const lang of LANGS.filter((l) => l !== BASE)) {
    const ls = new Set(fs.existsSync(path.join(langDir(lang), 'lessons')) ? fs.readdirSync(path.join(langDir(lang), 'lessons')) : []);
    const es = new Set(fs.existsSync(path.join(langDir(lang), 'exams')) ? fs.readdirSync(path.join(langDir(lang), 'exams')) : []);
    translated[lang] = { lessons: [...ls].filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)), exams: [...es].map((f) => f.replace(/\.mjs$/, '')) };
  }
  return { course, tr, translated, version: versionOf(courseFiles()) };
}

function findLesson(course, slug) {
  for (const mod of course.modules) for (const unit of mod.units) {
    const i = unit.lessons.findIndex((l) => l.slug === slug);
    if (i >= 0) return { mod, unit, index: i, lesson: unit.lessons[i] };
  }
  return null;
}
function findUnit(course, id) {
  for (const mod of course.modules) for (const unit of mod.units) if (unit.id === id) return { mod, unit };
  return null;
}
const allLessonSlugs = (course) => course.modules.flatMap((m) => m.units.flatMap((u) => u.lessons.map((l) => l.slug).filter(Boolean)));
const allExamSlugs = (course) => course.modules.flatMap((m) => m.units.map((u) => u.exam?.slug).filter(Boolean));

// ----------------------------------------------------------- transacción --

let busy = Promise.resolve();
/** Ejecuta fn en exclusiva: dos guardados no se mezclan. */
const exclusive = (fn) => {
  const run = busy.then(fn, fn);
  busy = run.catch(() => {});
  return run;
};

/** Comprueba el temario como lo cargaría el servidor, en un proceso aparte (sin caché de módulos). */
export function validate() {
  return new Promise((resolve) => {
    execFile(process.execPath, [path.join(ROOT, 'editor/lib/validar.mjs')], { cwd: ROOT, timeout: 120_000, windowsHide: true, maxBuffer: 8 << 20 }, (err, stdout) => {
      try {
        resolve(JSON.parse(stdout));
      } catch {
        resolve({ ok: false, error: err?.message ?? 'La comprobación no respondió.' });
      }
    });
  });
}

/**
 * Escribe (texto) o borra (null) los ficheros indicados, comprueba el temario y, si falla,
 * lo deja todo como estaba. Conserva los finales de línea CRLF de un .md que ya los tuviera.
 */
async function commit(writes) {
  const backup = new Map();
  for (const p of writes.keys()) backup.set(p, fs.existsSync(p) ? fs.readFileSync(p) : null);
  try {
    for (const [p, content] of writes) {
      if (content === null) {
        fs.rmSync(p, { force: true });
        continue;
      }
      let text = content.replace(/\r\n/g, '\n');
      if (p.endsWith('.md') && backup.get(p)?.toString('utf8').includes('\r\n')) text = text.replace(/\n/g, '\r\n');
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, text);
    }
    const v = await validate();
    if (!v.ok) throw new EditorError(`No se ha guardado nada: el temario no cargaría así. ${v.error}`, 422);
    return v;
  } catch (e) {
    for (const [p, old] of backup) {
      if (old === null) fs.rmSync(p, { force: true });
      else fs.writeFileSync(p, old);
    }
    throw e;
  }
}

function checkVersion(expected, paths, what) {
  if (expected && expected !== versionOf(paths)) {
    throw new EditorError(`${what} ha cambiado en el disco desde que lo abriste (¿git pull, otro editor?). Recarga antes de guardar; tus cambios siguen en pantalla.`, 409);
  }
}

// ------------------------------------------------------ comprobaciones --

function checkRegexList(list, where) {
  for (const r of list ?? []) {
    try {
      new RegExp(r.pattern);
    } catch (e) {
      throw new EditorError(`${where}: la expresión «${r.pattern}» no es válida (${e.message}).`);
    }
  }
}

/** Comprobaciones que el servidor no hace al arrancar pero que romperían la corrección. */
function checkItems(list, where) {
  for (const ex of list) {
    checkRegexList(ex.require, `${where} · ${ex.id}`);
    checkRegexList(ex.forbid, `${where} · ${ex.id}`);
  }
}

/**
 * Ajusta una traducción a los ids (y su orden) del idioma base: se conservan los traducidos,
 * los que falten se copian del idioma base y se quitan los que ya no existen.
 */
function reconcile(base, tr, lang, what, notes) {
  if (!Array.isArray(tr)) return tr;
  const byId = new Map(tr.map((x) => [x.id, x]));
  const out = base.map((b) => {
    const t = byId.get(b.id);
    if (!t) {
      notes.push(`${lang}: «${b.id}» se ha añadido sin traducir (copia del ${BASE}).`);
      return structuredClone(b);
    }
    if (t.type !== b.type) {
      notes.push(`${lang}: «${b.id}» ha cambiado de tipo en ${BASE}; se ha sustituido por la copia sin traducir.`);
      return structuredClone(b);
    }
    return t;
  });
  for (const t of tr) if (!base.some((b) => b.id === t.id)) notes.push(`${lang}: «${t.id}» ya no existe en ${BASE}; se ha quitado de ${what}.`);
  return out;
}

// --------------------------------------------------------------- lecciones --

export async function loadLesson(slug) {
  const { course } = loadCourse();
  const found = findLesson(course, check(slug, 'Slug'));
  if (!found) throw new EditorError(`No existe la lección «${slug}».`, 404);
  const contenido = {};
  for (const lang of LANGS) {
    const md = readText(files.md(lang, slug));
    const ejercicios = await importFresh(files.ex(lang, slug));
    contenido[lang] = { md: lang === BASE ? (md ?? '') : md, ejercicios: lang === BASE ? (ejercicios ?? []) : ejercicios };
  }
  const tr = loadCourse().tr;
  const trTitles = Object.fromEntries(Object.entries(tr).map(([lang, t]) => [lang, t.units?.[found.unit.id]?.lessons?.[slug] ?? '']));
  return { slug, unitId: found.unit.id, title: found.lesson.title, trTitles, contenido, version: lessonVersion(slug) };
}
const lessonVersion = (slug) => versionOf([...courseFiles(), ...LANGS.flatMap((l) => [files.md(l, slug), files.ex(l, slug)])]);

export function saveLesson(slug, body) {
  return exclusive(async () => {
    check(slug, 'Slug');
    const notes = [];
    const { course, tr } = loadCourse();
    const nueva = Boolean(body.nueva);
    if (nueva) {
      if (allLessonSlugs(course).includes(slug) || LANGS.some((l) => fs.existsSync(files.md(l, slug)))) {
        throw new EditorError(`Ya existe una lección con el slug «${slug}». Elige otro.`);
      }
    } else checkVersion(body.version, [...courseFiles(), ...LANGS.flatMap((l) => [files.md(l, slug), files.ex(l, slug)])], 'La lección');

    let found = findLesson(course, slug);
    if (nueva) {
      const u = findUnit(course, body.unitId);
      if (!u) throw new EditorError('La unidad de la lección no existe.');
      u.unit.lessons.push({ slug, title: String(body.title ?? '') });
      found = findLesson(course, slug);
    }
    if (!found) throw new EditorError(`No existe la lección «${slug}».`, 404);
    if (!String(body.title ?? '').trim()) throw new EditorError('Falta el título de la lección.');
    found.lesson.title = String(body.title).trim();

    for (const [lang, title] of Object.entries(body.trTitles ?? {})) {
      if (!tr[lang]) continue;
      const u = ((tr[lang].units ??= {})[found.unit.id] ??= {});
      const map = (u.lessons && !Array.isArray(u.lessons) ? u.lessons : (u.lessons = {}));
      if (String(title ?? '').trim()) map[slug] = String(title).trim();
      else delete map[slug];
    }

    const shared = await sharedFragments();
    const writes = new Map();
    const base = body.contenido?.[BASE];
    if (typeof base?.md !== 'string') throw new EditorError(`Falta el texto de la lección en ${BASE}.`);
    if (!Array.isArray(base.ejercicios)) throw new EditorError('La lista de ejercicios no es válida.');
    checkItems(base.ejercicios, BASE);
    writes.set(files.md(BASE, slug), base.md);
    writes.set(files.ex(BASE, slug), base.ejercicios.length ? serializeModule(base.ejercicios, shared) : null);

    for (const lang of LANGS.filter((l) => l !== BASE)) {
      const c = body.contenido?.[lang];
      if (!c) continue;
      writes.set(files.md(lang, slug), typeof c.md === 'string' ? c.md : null);
      let ex = Array.isArray(c.ejercicios) ? c.ejercicios : null;
      if (ex) {
        ex = reconcile(base.ejercicios, ex, lang, 'la traducción', notes);
        checkItems(ex, lang);
      }
      writes.set(files.ex(lang, slug), ex && ex.length ? serializeModule(ex, shared) : null);
    }

    writes.set(files.course(BASE), json(course));
    for (const lang of Object.keys(tr)) {
      const out = trFromModel(tr[lang], course);
      if (Object.keys(out).length || fs.existsSync(files.course(lang))) writes.set(files.course(lang), json(out));
    }
    await commit(writes);
    if (nueva) notes.unshift(`Lección «${slug}» creada en ${found.unit.id}.`);
    return { ok: true, notes, leccion: await loadLesson(slug) };
  });
}

export function deleteLesson(slug, version) {
  return exclusive(async () => {
    check(slug, 'Slug');
    checkVersion(version, [...courseFiles(), ...LANGS.flatMap((l) => [files.md(l, slug), files.ex(l, slug)])], 'La lección');
    const { course, tr } = loadCourse();
    const found = findLesson(course, slug);
    if (!found) throw new EditorError(`No existe la lección «${slug}».`, 404);
    found.unit.lessons.splice(found.index, 1);
    for (const t of Object.values(tr)) delete t.units?.[found.unit.id]?.lessons?.[slug];
    const writes = new Map();
    for (const lang of LANGS) {
      writes.set(files.md(lang, slug), null);
      writes.set(files.ex(lang, slug), null);
    }
    writes.set(files.course(BASE), json(course));
    for (const lang of Object.keys(tr)) if (fs.existsSync(files.course(lang))) writes.set(files.course(lang), json(trFromModel(tr[lang], course)));
    await commit(writes);
    return { ok: true, notes: [`Lección «${slug}» eliminada, en todos los idiomas.`] };
  });
}

// --------------------------------------------------------------- exámenes --

const examVersion = (slug) => versionOf([...courseFiles(), ...LANGS.map((l) => files.exam(l, slug))]);

export async function loadExam(unitId) {
  const { course, tr } = loadCourse();
  const u = findUnit(course, unitId);
  if (!u?.unit.exam?.slug) throw new EditorError('Esa unidad no tiene examen.', 404);
  const slug = u.unit.exam.slug;
  const contenido = {};
  for (const lang of LANGS) contenido[lang] = await importFresh(files.exam(lang, slug));
  const trTitles = Object.fromEntries(Object.entries(tr).map(([lang, t]) => [lang, t.units?.[unitId]?.exam ?? '']));
  return { unitId, slug, title: u.unit.exam.title, trTitles, contenido, version: examVersion(slug) };
}

export function saveExam(unitId, body) {
  return exclusive(async () => {
    const notes = [];
    const { course, tr } = loadCourse();
    const u = findUnit(course, unitId);
    if (!u) throw new EditorError('La unidad no existe.', 404);
    const nueva = Boolean(body.nueva);
    let slug;
    if (nueva) {
      if (u.unit.exam?.slug) throw new EditorError('Esa unidad ya tiene examen.');
      slug = check(body.slug, 'Slug del examen');
      if (allExamSlugs(course).includes(slug) || fs.existsSync(files.exam(BASE, slug))) throw new EditorError(`Ya existe un examen «${slug}».`);
      u.unit.exam = { slug, title: '' };
    } else {
      slug = u.unit.exam?.slug;
      if (!slug) throw new EditorError('Esa unidad no tiene examen.', 404);
      checkVersion(body.version, [...courseFiles(), ...LANGS.map((l) => files.exam(l, slug))], 'El examen');
    }
    if (!String(body.title ?? '').trim()) throw new EditorError('Falta el título del examen en el temario.');
    u.unit.exam.title = String(body.title).trim();
    for (const [lang, title] of Object.entries(body.trTitles ?? {})) {
      if (!tr[lang]) continue;
      const tu = ((tr[lang].units ??= {})[unitId] ??= {});
      if (String(title ?? '').trim()) tu.exam = String(title).trim();
      else delete tu.exam;
    }

    const base = body.contenido?.[BASE];
    if (!base || !Array.isArray(base.questions) || !Array.isArray(base.problems)) throw new EditorError(`Faltan las preguntas o los problemas del examen en ${BASE}.`);
    if (!base.questions.length) throw new EditorError('El examen necesita al menos una pregunta de test.');
    checkItems(base.problems, BASE);
    const shared = await sharedFragments();
    const writes = new Map([[files.exam(BASE, slug), serializeModule(base, shared)]]);
    for (const lang of LANGS.filter((l) => l !== BASE)) {
      const c = body.contenido?.[lang];
      if (c === undefined) continue;
      if (c === null) {
        writes.set(files.exam(lang, slug), null);
        continue;
      }
      const out = { ...c, questions: reconcile(base.questions, c.questions ?? [], lang, 'las preguntas', notes), problems: reconcile(base.problems, c.problems ?? [], lang, 'los problemas', notes) };
      checkItems(out.problems, lang);
      writes.set(files.exam(lang, slug), serializeModule(out, shared));
    }
    writes.set(files.course(BASE), json(course));
    for (const lang of Object.keys(tr)) {
      const out = trFromModel(tr[lang], course);
      if (Object.keys(out).length || fs.existsSync(files.course(lang))) writes.set(files.course(lang), json(out));
    }
    await commit(writes);
    if (nueva) notes.unshift(`Examen «${slug}» creado.`);
    return { ok: true, notes, examen: await loadExam(unitId) };
  });
}

export function deleteExam(unitId, version) {
  return exclusive(async () => {
    const { course, tr } = loadCourse();
    const u = findUnit(course, unitId);
    const slug = u?.unit.exam?.slug;
    if (!slug) throw new EditorError('Esa unidad no tiene examen.', 404);
    checkVersion(version, [...courseFiles(), ...LANGS.map((l) => files.exam(l, slug))], 'El examen');
    delete u.unit.exam;
    const writes = new Map(LANGS.map((l) => [files.exam(l, slug), null]));
    writes.set(files.course(BASE), json(course));
    for (const lang of Object.keys(tr)) if (fs.existsSync(files.course(lang))) writes.set(files.course(lang), json(trFromModel(tr[lang], course)));
    await commit(writes);
    return { ok: true, notes: [`Examen «${slug}» eliminado, en todos los idiomas.`] };
  });
}

// --------------------------------------------- estructura (módulos/unidades) --

function checkStructure(course) {
  if (!Array.isArray(course?.modules)) throw new EditorError('Estructura del temario no válida.');
  const mods = new Set();
  const units = new Set();
  const slugs = new Set();
  const exams = new Set();
  for (const m of course.modules) {
    check(m.id, 'Id de módulo');
    if (mods.has(m.id)) throw new EditorError(`Id de módulo repetido: ${m.id}`);
    mods.add(m.id);
    if (!String(m.title ?? '').trim()) throw new EditorError(`Falta el título del módulo ${m.id}.`);
    if (!Array.isArray(m.units)) throw new EditorError(`El módulo ${m.id} no tiene lista de unidades.`);
    for (const u of m.units) {
      check(u.id, 'Id de unidad');
      if (units.has(u.id)) throw new EditorError(`Id de unidad repetido: ${u.id}`);
      units.add(u.id);
      if (!Number.isInteger(u.number) || u.number < 0) throw new EditorError(`El número de la unidad ${u.id} no es válido.`);
      if (!['published', 'draft'].includes(u.status)) throw new EditorError(`Estado no válido en ${u.id}.`);
      if (!String(u.title ?? '').trim()) throw new EditorError(`Falta el título de la unidad ${u.id}.`);
      for (const l of u.lessons ?? []) {
        if (l.slug !== undefined) {
          check(l.slug, 'Slug');
          if (slugs.has(l.slug)) throw new EditorError(`Slug de lección repetido: ${l.slug}`);
          slugs.add(l.slug);
        }
        if (!String(l.title ?? '').trim()) throw new EditorError(`Hay una lección sin título en ${u.id}.`);
      }
      if (u.exam?.slug) {
        check(u.exam.slug, 'Slug del examen');
        if (exams.has(u.exam.slug)) throw new EditorError(`Examen repetido: ${u.exam.slug}`);
        exams.add(u.exam.slug);
      }
    }
  }
}

/**
 * Guarda la estructura (módulos, unidades, orden de las lecciones y títulos traducidos). Las
 * lecciones y exámenes que desaparezcan se borran también de disco, en todos los idiomas.
 */
export function saveStructure(body) {
  return exclusive(async () => {
    checkVersion(body.version, courseFiles(), 'El temario');
    const old = loadCourse().course;
    const course = body.course;
    checkStructure(course);
    for (const k of ['title', 'subtitle', 'reference']) if (old[k] !== undefined && course[k] === undefined) course[k] = old[k];
    const notes = [];
    const writes = new Map();
    const newSlugs = new Set(allLessonSlugs(course));
    for (const s of allLessonSlugs(old)) {
      if (!newSlugs.has(s)) {
        for (const lang of LANGS) {
          writes.set(files.md(lang, s), null);
          writes.set(files.ex(lang, s), null);
        }
        notes.push(`Lección «${s}» eliminada.`);
      }
    }
    const newExams = new Set(allExamSlugs(course));
    for (const s of allExamSlugs(old)) {
      if (!newExams.has(s)) {
        for (const lang of LANGS) writes.set(files.exam(lang, s), null);
        notes.push(`Examen «${s}» eliminado.`);
      }
    }
    writes.set(files.course(BASE), json(course));
    for (const lang of LANGS.filter((l) => l !== BASE)) {
      const out = trFromModel(body.tr?.[lang] ?? {}, course);
      if (Object.keys(out).length || fs.existsSync(files.course(lang))) writes.set(files.course(lang), json(out));
    }
    await commit(writes);
    return { ok: true, notes, ...loadCourse() };
  });
}

// -------------------------------------------------------------------- git --

/** Ficheros de content/ con cambios sin confirmar (si es un repositorio git). */
export function gitStatus() {
  return new Promise((resolve) => {
    execFile('git', ['status', '--porcelain', '--', 'content'], { cwd: ROOT, windowsHide: true }, (err, stdout) => {
      if (err) return resolve({ available: false, files: [] });
      resolve({ available: true, files: stdout.split('\n').filter(Boolean).map((l) => ({ estado: l.slice(0, 2).trim(), fichero: l.slice(3) })) });
    });
  });
}
