// Procesos que lanza el editor: la app de Aprende Java en local (npm install, build y dev) y
// las tareas sueltas (verificar el contenido, dibujar diagramas). Windows, Linux y macOS.
import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFile } from 'node:child_process';
import { ROOT } from './contenido.mjs';

const WIN = process.platform === 'win32';
const MAX_LINES = 400;

function readEnv() {
  const f = path.join(ROOT, '.env');
  if (!fs.existsSync(f)) return null;
  const env = {};
  for (const line of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)$/.exec(line);
    if (m) env[m[1]] = m[2].trim();
  }
  return env;
}

/** URL de la app según .env (o la que pondrá scripts/dev.mjs al crearlo). */
export function appUrl() {
  return (readEnv()?.PUBLIC_URL || 'http://localhost:3000').replace(/\/+$/, '');
}

/** Lanza un comando y apunta su salida en `log`. Devuelve el proceso hijo. */
function launch(cmd, args, log, opts = {}) {
  // npm es un .cmd en Windows: hace falta el shell. Los argumentos son fijos, nunca del usuario.
  const child = spawn(cmd, args, {
    cwd: ROOT,
    shell: WIN && cmd === 'npm',
    windowsHide: true,
    detached: !WIN, // en Linux/macOS, un grupo de procesos propio: se para entero
    env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1', ...opts.env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const add = (chunk) => {
    for (const line of chunk.toString('utf8').split(/\r?\n/)) {
      if (!line.trim()) continue;
      log.push(line.replace(/\x1b\[[0-9;]*m/g, ''));
      if (log.length > MAX_LINES) log.splice(0, log.length - MAX_LINES);
    }
  };
  child.stdout.on('data', add);
  child.stderr.on('data', add);
  return child;
}

/** Para un proceso y todos sus hijos (npm → node scripts/dev.mjs → runner + servidor). */
function killTree(child) {
  if (!child || child.exitCode !== null) return;
  if (WIN) execFile('taskkill', ['/pid', String(child.pid), '/T', '/F'], { windowsHide: true }, () => {});
  else {
    try {
      process.kill(-child.pid, 'SIGTERM');
    } catch {
      /* ya terminado */
    }
  }
}

const exited = (child) => new Promise((resolve) => (child.exitCode !== null ? resolve(child.exitCode) : child.on('close', (code) => resolve(code ?? 1))));

// --------------------------------------------------------------- la app --

const app = { estado: 'parada', paso: '', log: [], child: null, error: null };

/** ¿Hay un JDK? El runner local (driver "process") ejecuta `java` del PATH o de JAVA_HOME. */
function javaVersion() {
  const bin = process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin', WIN ? 'java.exe' : 'java') : 'java';
  return new Promise((resolve) => {
    execFile(bin, ['-version'], { windowsHide: true, timeout: 20_000 }, (err, stdout, stderr) => {
      if (err) return resolve(null);
      resolve((stderr || stdout).split('\n')[0].trim());
    });
  });
}

/** Comprobaciones previas: Node, Java y que esto no sea la copia de producción. */
export async function requisitos() {
  const env = readEnv();
  const [major, minor] = process.versions.node.split('.').map(Number);
  return {
    node: process.versions.node,
    nodeOk: major > 22 || (major === 22 && minor >= 13),
    java: await javaVersion(),
    produccion: env?.NODE_ENV === 'production',
    hayEnv: Boolean(env),
    url: appUrl(),
  };
}

/** ¿Responde la app? */
async function responde() {
  try {
    const r = await fetch(`${appUrl()}/api/me`, { signal: AbortSignal.timeout(2000) });
    return r.ok;
  } catch {
    return false;
  }
}

function needsBuild() {
  const dist = path.join(ROOT, 'web/dist/index.html');
  if (!fs.existsSync(dist)) return true;
  const built = fs.statSync(dist).mtimeMs;
  const newer = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).some((d) => {
      const p = path.join(dir, d.name);
      return d.isDirectory() ? newer(p) : fs.statSync(p).mtimeMs > built;
    });
  return newer(path.join(ROOT, 'web/src')) || fs.statSync(path.join(ROOT, 'web/index.html')).mtimeMs > built;
}

/** npm install → npm run build (si hace falta) → npm run dev, y espera a que responda. */
export async function arrancarApp() {
  if (['instalando', 'compilando', 'arrancando', 'en marcha'].includes(app.estado)) return estadoApp();
  const req = await requisitos();
  if (req.produccion) throw new Error('El .env de esta copia es de producción (NODE_ENV=production). El editor solo arranca la app en una copia de desarrollo.');
  if (!req.nodeOk) throw new Error(`Hace falta Node.js 22.13 o superior (tienes ${req.node}).`);
  app.log = [];
  app.error = null;
  if (!req.java) app.log.push('AVISO: no encuentro Java (ni en el PATH ni en JAVA_HOME). La web arrancará, pero no podrá ejecutar código: instala un JDK 21.');

  const step = async (estado, paso, args) => {
    app.estado = estado;
    app.paso = paso;
    app.log.push(`> npm ${args.join(' ')}`);
    app.child = launch('npm', args, app.log);
    const code = await exited(app.child);
    app.child = null;
    if (code !== 0) throw new Error(`«npm ${args.join(' ')}» ha fallado (código ${code}). Mira el registro.`);
  };

  (async () => {
    try {
      await step('instalando', 'Instalando dependencias', ['install', '--no-audit', '--no-fund']);
      if (needsBuild()) await step('compilando', 'Compilando la web', ['run', 'build']);
      else app.log.push('La web ya está compilada (web/dist al día).');
      app.estado = 'arrancando';
      app.paso = 'Arrancando el runner y el servidor';
      app.log.push('> npm run dev');
      const child = launch('npm', ['run', 'dev'], app.log);
      app.child = child;
      child.on('close', () => {
        if (app.child === child) {
          app.child = null;
          if (app.estado !== 'parada') {
            app.estado = 'error';
            app.error = 'La app se ha parado. Mira el registro.';
          }
        }
      });
      for (let i = 0; i < 60 && app.child === child; i++) {
        if (await responde()) {
          app.estado = 'en marcha';
          app.paso = '';
          return;
        }
        await new Promise((r) => setTimeout(r, 1000));
      }
      if (app.child === child) throw new Error('La app no responde tras 60 s. Mira el registro.');
    } catch (e) {
      killTree(app.child);
      app.child = null;
      app.estado = 'error';
      app.error = e.message;
    }
  })();
  return estadoApp();
}

export async function pararApp() {
  app.estado = 'parada';
  app.paso = '';
  const child = app.child;
  app.child = null;
  if (child) {
    killTree(child);
    await Promise.race([exited(child), new Promise((r) => setTimeout(r, 5000))]);
  }
  return estadoApp();
}

export async function reiniciarApp() {
  await pararApp();
  return arrancarApp();
}

export function estadoApp() {
  return { estado: app.estado, paso: app.paso, error: app.error, log: app.log.slice(-200), url: appUrl() };
}

// ---------------------------------------------------------------- tareas --

const tareas = {
  verificar: { nombre: 'Verificar soluciones', estado: 'parada', log: [], child: null },
  diagramas: { nombre: 'Dibujar diagramas', estado: 'parada', log: [], child: null },
};

/**
 * verificar: scripts/verify-content.mjs [idioma [unidad]] (necesita el runner: la app en marcha).
 * diagramas: scripts/dibujar-diagramas.mjs (necesita Java y PlantUML en tools/plantuml).
 */
export function lanzarTarea(id, { idioma, unidad } = {}) {
  const t = tareas[id];
  if (!t) throw new Error('Tarea desconocida.');
  if (t.estado === 'en marcha') return estadoTareas();
  const args = [];
  if (id === 'verificar') {
    args.push('scripts/verify-content.mjs');
    if (idioma) {
      if (!/^[a-zA-Z-]{2,10}$/.test(idioma)) throw new Error('Idioma no válido.');
      args.push(idioma);
      if (unidad) {
        if (!/^[a-z0-9-]{1,80}$/.test(unidad)) throw new Error('Unidad no válida.');
        args.push(unidad);
      }
    }
  } else args.push('scripts/dibujar-diagramas.mjs');
  t.log = [`> node ${args.join(' ')}`];
  t.estado = 'en marcha';
  t.child = launch(process.execPath, args, t.log);
  exited(t.child).then((code) => {
    t.child = null;
    t.estado = code === 0 ? 'bien' : 'error';
  });
  return estadoTareas();
}

export function estadoTareas() {
  return Object.fromEntries(Object.entries(tareas).map(([id, t]) => [id, { nombre: t.nombre, estado: t.estado, log: t.log.slice(-200) }]));
}

/** Al cerrar el editor se para también la app que haya arrancado. */
export function pararTodo() {
  killTree(app.child);
  for (const t of Object.values(tareas)) killTree(t.child);
}
