import { config } from './config.mjs';
import { BASE_LANG, LOCALES, msg } from './i18n.mjs';

export class RunnerError extends Error {
  constructor(message, statusCode = 503) {
    super(message);
    this.statusCode = statusCode;
  }
}

/**
 * Envía código al runner aislado. El servidor web nunca ejecuta código del alumno.
 * `lang` es el idioma de los mensajes de error; `locale`, la configuración regional de la JVM.
 */
export async function runCode(source, stdin = '', { lang = BASE_LANG, locale = LOCALES[lang] } = {}) {
  let res;
  try {
    res = await fetch(`${config.runnerUrl}/run`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${config.runnerToken}` },
      body: JSON.stringify({ source, stdin, locale }),
      signal: AbortSignal.timeout(90_000),
    });
  } catch {
    throw new RunnerError(msg(lang, 'runnerDown'));
  }
  if (res.status === 503) throw new RunnerError(msg(lang, 'runnerBusy'));
  if (!res.ok) throw new RunnerError(msg(lang, 'runnerRejected'), 502);
  const out = await res.json();
  if (out.status === 'internal_error') throw new RunnerError(msg(lang, 'runnerInternal'), 502);
  return out;
}

const normalize = (s) =>
  s
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.trimEnd())
    .join('\n')
    .replace(/\n+$/, '');

const stripComments = (src) => src.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, ' ');

/**
 * Corrige un ejercicio de código: reglas estáticas (require/forbid) y tests de
 * entrada/salida ejecutados en el sandbox. Se detiene en el primer test fallido.
 */
export async function checkCode(exercise, source, { reveal = true, lang = BASE_LANG, locale = LOCALES[lang] } = {}) {
  // Las reglas se comprueban sin comentarios (para que no se cumplan escribiéndolas en uno),
  // salvo las marcadas con raw: true, pensadas para ejercicios sobre los propios comentarios (Javadoc).
  const code = stripComments(source);
  const target = (r) => (r.raw ? source : code);
  const messages = [];
  for (const r of exercise.require ?? []) if (!new RegExp(r.pattern).test(target(r))) messages.push(r.message);
  for (const r of exercise.forbid ?? []) if (new RegExp(r.pattern).test(target(r))) messages.push(r.message);
  if (messages.length) return { passed: false, kind: 'rules', messages, results: [] };

  const results = [];
  for (const [i, t] of exercise.tests.entries()) {
    const run = await runCode(source, t.stdin ?? '', { lang, locale });
    const name = t.name ?? msg(lang, 'testName', { n: i + 1 });
    if (run.status === 'compile_error') {
      return { passed: false, kind: 'compile', stderr: run.stderr, results };
    }
    const passed = run.status === 'ok' && normalize(run.stdout) === normalize(t.expected);
    results.push({
      name,
      passed,
      status: run.status,
      ...(reveal ? { stdin: t.stdin ?? '', expected: normalize(t.expected), actual: run.stdout, stderr: run.stderr } : {}),
    });
    if (!passed) return { passed: false, kind: 'tests', results };
  }
  return { passed: true, kind: 'tests', results };
}
