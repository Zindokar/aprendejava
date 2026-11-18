import { spawn, execFile } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { config } from './config.mjs';

/**
 * Flags comunes de la JVM. Se usa el modo "source launcher" (java Main.java):
 * compila en memoria y ejecuta la primera clase del fichero, así el nombre del
 * fichero nunca depende del código del alumno (evita cualquier inyección en rutas).
 */
// Configuraciones regionales admitidas (lista cerrada: nada del cliente llega a la línea de comandos).
const LOCALES = { 'es-ES': ['es', 'ES'], 'en-US': ['en', 'US'], 'pt-BR': ['pt', 'BR'] };

const jvmFlags = (locale) => [
  `-Xmx${config.heapMb}m`,
  '-Xss1m',
  '-XX:MaxMetaspaceSize=96m',
  '-XX:+UseSerialGC',
  '-XX:TieredStopAtLevel=1',
  '-XX:-UsePerfData',
  '-Xshare:auto',
  '-Djava.awt.headless=true',
  // Configuración regional según el idioma del curso: decide la coma o el punto decimal en
  // printf y Scanner. Por defecto, la de los PC del aula (es-ES).
  `-Duser.language=${(LOCALES[locale] ?? LOCALES['es-ES'])[0]}`,
  `-Duser.country=${(LOCALES[locale] ?? LOCALES['es-ES'])[1]}`,
  '-Dfile.encoding=UTF-8',
  '-Dstdout.encoding=UTF-8',
  '-Dstderr.encoding=UTF-8',
];

/**
 * Librerías del curso que necesita un programa, según lo que menciona su código. Solo se añaden
 * cuando hacen falta, porque tenerlas en el classpath encarece unos 0,2 s cada compilación.
 * Devuelve nombres de una lista cerrada (las carpetas de runner/sandbox/lib): nada del código
 * del alumno llega a la línea de comandos.
 */
function librariesFor(source) {
  const libs = new Set();
  if (/\borg\s*\.\s*junit\b/.test(source)) libs.add('junit');
  if (/\bjava\s*\.\s*sql\b|\borg\s*\.\s*h2\b/.test(source)) libs.add('h2');
  if (/\bjakarta\s*\.\s*persistence\b|\borg\s*\.\s*hibernate\b/.test(source)) {
    libs.add('hibernate');
    libs.add('h2');
  }
  return [...libs].sort();
}

/** Opciones de la JVM para usar las librerías: classpath y logging silencioso. */
const libraryFlags = (libs, libDir, sep) =>
  libs.length
    ? [
        '--class-path',
        libs.map((l) => `${libDir}/${l}/*`).join(sep),
        `-Djava.util.logging.config.file=${libDir}/../logging.properties`,
      ]
    : [];

/**
 * Lanza un proceso sin shell, con stdin, límite de salida y de tiempo. `signal` lo corta antes
 * de tiempo (el servidor web ha colgado: nadie va a leer el resultado).
 */
function execCapture(cmd, args, { cwd, env, stdin, timeoutMs, maxOutput, onTimeout, signal }) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(cmd, args, { cwd, env, shell: false, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
    const out = [];
    const err = [];
    let size = 0;
    let overflow = false;
    let timedOut = false;
    let aborted = false;
    let spawnError = null;

    const kill = () => {
      try {
        child.kill('SIGKILL');
      } catch {
        /* ya terminado */
      }
    };
    const onAbort = () => {
      aborted = true;
      if (onTimeout) onTimeout();
      kill();
    };
    if (signal?.aborted) onAbort();
    else signal?.addEventListener('abort', onAbort, { once: true });
    const collect = (bucket) => (chunk) => {
      if (overflow) return;
      const room = maxOutput - size;
      if (chunk.length > room) {
        bucket.push(chunk.subarray(0, room));
        size = maxOutput;
        overflow = true;
        if (onTimeout) onTimeout();
        kill();
      } else {
        bucket.push(chunk);
        size += chunk.length;
      }
    };
    child.stdout.on('data', collect(out));
    child.stderr.on('data', collect(err));
    child.stdin.on('error', () => {});
    child.stdin.end(stdin ?? '');

    const timer = setTimeout(() => {
      timedOut = true;
      if (onTimeout) onTimeout();
      kill();
    }, timeoutMs);

    child.on('error', (e) => {
      spawnError = e;
    });
    child.on('close', (code, exitSignal) => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      const dec = new TextDecoder('utf-8');
      resolve({
        code,
        signal: exitSignal,
        stdout: dec.decode(Buffer.concat(out)),
        stderr: dec.decode(Buffer.concat(err)),
        timedOut,
        overflow,
        aborted,
        spawnError,
        durationMs: Date.now() - started,
      });
    });
  });
}

async function runWithProcess(jobDir, stdin, locale, libs, signal) {
  // SOLO DESARROLLO: sin aislamiento. validateConfig() impide usarlo en producción.
  const javaBin = process.env.JAVA_HOME
    ? path.join(process.env.JAVA_HOME, 'bin', process.platform === 'win32' ? 'java.exe' : 'java')
    : 'java';
  // Entorno mínimo: el código ejecutado no hereda secretos (RUNNER_TOKEN, etc.).
  const env = { PATH: process.env.PATH ?? '', TEMP: jobDir, TMP: jobDir, TMPDIR: jobDir };
  if (process.env.SystemRoot) env.SystemRoot = process.env.SystemRoot;
  return execCapture(javaBin, [...jvmFlags(locale), ...libraryFlags(libs, config.localLibDir, path.delimiter), 'Main.java'], {
    cwd: jobDir,
    env,
    stdin,
    timeoutMs: config.runTimeoutMs,
    maxOutput: config.maxOutputBytes,
    signal,
  });
}

async function runWithDocker(jobDir, stdin, id, locale, libs, signal) {
  const name = `aj-run-${id}`;
  const args = [
    'run', '--rm', '-i',
    '--name', name,
    ...(config.runtime ? ['--runtime', config.runtime] : []),
    '--network', 'none',
    '--read-only',
    '--cap-drop', 'ALL',
    '--security-opt', 'no-new-privileges',
    '--pids-limit', String(config.pidsLimit),
    '--memory', `${config.memoryMb}m`,
    '--memory-swap', `${config.memoryMb}m`,
    '--cpus', config.cpus,
    '--ulimit', 'nofile=256:256',
    '--ulimit', 'fsize=8388608',
    '--ulimit', 'core=0',
    '--tmpfs', '/tmp:rw,noexec,nosuid,nodev,size=16m',
    '--user', '10001:10001',
    '--workdir', '/tmp',
    '--log-driver', 'none',
    '--volume', `${jobDir}:/job:ro`,
    config.image,
    'java', ...jvmFlags(locale), ...libraryFlags(libs, '/opt/aj/lib', ':'), '/job/Main.java',
  ];
  const killContainer = () => execFile('docker', ['kill', name], { windowsHide: true }, () => {});
  return execCapture('docker', args, {
    env: { PATH: process.env.PATH ?? '' },
    stdin,
    // margen para el arranque del contenedor
    timeoutMs: config.runTimeoutMs + 5_000,
    maxOutput: config.maxOutputBytes,
    onTimeout: killContainer,
    signal,
  });
}

const COMPILE_MARK = 'error: compilation failed';

function classify(res, driver) {
  if (res.aborted) return 'cancelled';
  if (res.spawnError) return 'internal_error';
  if (res.timedOut) return 'timeout';
  if (res.overflow) return 'output_limit';
  if (res.code === 0) return 'ok';
  if (driver === 'docker') {
    if (res.code === 125 || res.code === 126 || res.code === 127) return 'internal_error';
    if (res.code === 137) return 'memory_limit';
  }
  if (res.stderr.includes(COMPILE_MARK)) return 'compile_error';
  return 'runtime_error';
}

export async function runJava({ source, stdin = '', locale, signal }) {
  const id = randomBytes(8).toString('hex');
  const jobDir = await fs.mkdtemp(path.join(os.tmpdir(), 'aj-job-'));
  try {
    await fs.writeFile(path.join(jobDir, 'Main.java'), source, { encoding: 'utf8', mode: 0o644 });
    if (process.platform !== 'win32') await fs.chmod(jobDir, 0o755);

    const libs = librariesFor(source);
    const res =
      config.driver === 'docker'
        ? await runWithDocker(jobDir, stdin, id, locale, libs, signal)
        : await runWithProcess(jobDir, stdin, locale, libs, signal);
    const status = classify(res, config.driver);

    if (status === 'cancelled') return { status, stdout: '', stderr: '', exitCode: null, durationMs: res.durationMs };
    if (status === 'internal_error') {
      console.error(`[runner] error interno (${id}):`, res.spawnError?.message || res.stderr.slice(0, 2000));
      return { status, stdout: '', stderr: '', exitCode: null, durationMs: res.durationMs };
    }

    // No filtrar rutas del host en los mensajes del compilador.
    const hidePaths = (s) => s.split(jobDir + path.sep).join('').split(jobDir).join('').split('/job/').join('');
    let stderr = hidePaths(res.stderr);
    if (status === 'compile_error') stderr = stderr.replace(COMPILE_MARK, '').trimEnd() + '\n';

    return { status, stdout: res.stdout, stderr, exitCode: res.code, durationMs: res.durationMs };
  } finally {
    await fs.rm(jobDir, { recursive: true, force: true, maxRetries: 3 }).catch(() => {});
  }
}
