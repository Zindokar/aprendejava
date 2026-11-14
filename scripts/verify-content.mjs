// Comprueba que la solución de cada ejercicio de código supera sus propios tests
// (y que el código inicial NO los supera). Necesita el runner en marcha: npm run dev
import { config } from '../server/src/config.mjs';
import { loadContent } from '../server/src/content.mjs';
import { checkCode } from '../server/src/checker.mjs';

const content = await loadContent(config.contentDir);
const items = [
  ...[...content.exercises.values()].filter((e) => e.type === 'code'),
  ...[...content.exams.values()].flatMap((e) => e.problems),
];

let failed = 0;
for (const ex of items) {
  const sol = await checkCode(ex, ex.solution);
  const start = ex.starter ? await checkCode(ex, ex.starter) : { passed: false };
  const ok = sol.passed && !start.passed;
  if (!ok) failed++;
  console.log(`${ok ? 'OK  ' : 'FALLO'} ${ex.id}${sol.passed ? '' : '  → la solución no pasa: ' + JSON.stringify(sol).slice(0, 600)}${start.passed ? '  → el código inicial ya pasa' : ''}`);
}
console.log(`\n${items.length - failed}/${items.length} ejercicios de código verificados.`);
process.exit(failed ? 1 : 0);
