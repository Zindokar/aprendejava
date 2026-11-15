// Comprueba, en cada idioma, que la solución de cada ejercicio de código supera sus propios
// tests (y que el código inicial NO los supera). Necesita el runner en marcha (npm run dev en
// local; en producción, la VM).
//   node scripts/verify-content.mjs                 todo, en todos los idiomas
//   node scripts/verify-content.mjs es              solo un idioma
//   node scripts/verify-content.mjs es prog-ut05    solo una unidad de ese idioma
import { config } from '../server/src/config.mjs';
import { loadContent } from '../server/src/content.mjs';
import { checkCode } from '../server/src/checker.mjs';
import { LOCALES } from '../server/src/i18n.mjs';

const content = await loadContent(config.contentDir);
const [onlyLang, onlyUnit] = process.argv.slice(2);
let failed = 0;
let total = 0;

for (const lang of content.langs) {
  if (onlyLang && onlyLang !== lang) continue;
  const tree = content.in(lang);
  // Lo que aún no está traducido es el mismo contenido del idioma base: no se repite.
  const lessons = [...tree.lessons.values()].filter((l) => !onlyUnit || l.unit.id === onlyUnit);
  const exams = [...tree.exams.values()].filter((e) => e.lang === lang && (!onlyUnit || e.unit.id === onlyUnit));
  const items = [
    ...lessons.flatMap((l) => l.exercises).filter((e) => e.type === 'code' && tree.exerciseLang.get(e.id) === lang),
    ...exams.flatMap((e) => e.problems),
  ];
  const untranslated = onlyUnit ? [] : tree.missing;
  console.log(`\n== ${lang}${onlyUnit ? ` · ${onlyUnit}` : ''}: ${items.length} ejercicios de código${untranslated.length ? ` · sin traducir: ${untranslated.length} ficheros` : ''}`);
  for (const ex of items) {
    const opts = { lang, locale: LOCALES[lang] };
    const sol = await checkCode(ex, ex.solution, opts);
    const start = ex.starter ? await checkCode(ex, ex.starter, opts) : { passed: false };
    const ok = sol.passed && !start.passed;
    total++;
    if (!ok) failed++;
    console.log(`${ok ? 'OK  ' : 'FALLO'} ${ex.id}${sol.passed ? '' : '  → la solución no pasa: ' + JSON.stringify(sol).slice(0, 600)}${start.passed ? '  → el código inicial ya pasa' : ''}`);
  }
}
console.log(`\n${total - failed}/${total} ejercicios de código verificados.`);
process.exit(failed ? 1 : 0);
