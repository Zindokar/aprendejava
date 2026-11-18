// Comprueba que el temario carga como lo cargaría el servidor (mismo código: server/src/content.mjs)
// y que las expresiones de require/forbid son válidas. Escribe un JSON en la salida.
// Se lanza en un proceso aparte para no arrastrar la caché de módulos del editor.
//   node editor/lib/validar.mjs
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
try {
  const { loadContent } = await import(pathToFileURL(path.join(root, 'server/src/content.mjs')).href);
  const content = await loadContent(path.join(root, 'content'));
  const problems = [];
  const missing = {};
  for (const lang of content.langs) {
    const tree = content.in(lang);
    missing[lang] = tree.missing;
    const items = [...tree.exercises.values(), ...[...tree.exams.values()].flatMap((e) => e.problems)];
    for (const ex of items) {
      for (const r of [...(ex.require ?? []), ...(ex.forbid ?? [])]) {
        try {
          new RegExp(r.pattern);
        } catch (e) {
          problems.push(`${lang} · ${ex.id}: expresión no válida «${r.pattern}» (${e.message})`);
        }
      }
    }
  }
  const base = content.base;
  const stats = { lecciones: base.lessons.size, ejercicios: base.exercises.size, examenes: base.exams.size };
  console.log(JSON.stringify(problems.length ? { ok: false, error: problems.join('; ') } : { ok: true, stats, missing }));
} catch (e) {
  console.log(JSON.stringify({ ok: false, error: e.message }));
}
