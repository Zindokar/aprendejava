// Editor de actividades de Aprende Java: una app local (solo en este ordenador) para editar el
// temario de content/ con formularios, en todos los idiomas.
//
//   node editor/server.mjs            arranca y escribe la dirección
//   node editor/server.mjs --abrir    y además la abre en el navegador
//   (o los lanzadores de la raíz: «Editor AprendeJava.cmd», «.command» y «editor-aprendejava.sh»)
//
// Seguridad: escucha solo en 127.0.0.1, cada arranque genera un token que va en la dirección y
// que se exige en todas las peticiones a la API, y se rechaza cualquier cabecera Host que no
// sea la propia (evita que una web abierta en el navegador escriba ficheros o lance procesos).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import * as contenido from './lib/contenido.mjs';
import * as procesos from './lib/procesos.mjs';

const { ROOT, EditorError } = contenido;
const PUBLIC = path.join(ROOT, 'editor/public');
const TOKEN = randomBytes(24).toString('base64url');
const FIRST_PORT = Number.parseInt(process.env.EDITOR_PORT || '4300', 10);
let port = FIRST_PORT;

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
const SECURITY_HEADERS = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'no-referrer',
  'content-security-policy': "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'cache-control': 'no-store',
};

function send(res, code, body) {
  const data = JSON.stringify(body);
  res.writeHead(code, { ...SECURITY_HEADERS, 'content-type': 'application/json; charset=utf-8', 'content-length': Buffer.byteLength(data) });
  res.end(data);
}

function readBody(req, limit = 16 << 20) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(new EditorError('Petición demasiado grande.', 413));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch {
        reject(new EditorError('JSON no válido.'));
      }
    });
    req.on('error', reject);
  });
}

const tokenOk = (t) => {
  const a = Buffer.from(String(t ?? ''));
  const b = Buffer.from(TOKEN);
  return a.length === b.length && timingSafeEqual(a, b);
};

// ---------------------------------------------------------------- probar --

let checker = null;
/** Corrige un ejercicio (sin guardar) con el runner de la app local: la solución y el código inicial. */
async function probar({ idioma, ejercicio }) {
  if (!contenido.LANGS.includes(idioma)) throw new EditorError('Idioma no válido.');
  if (!ejercicio || typeof ejercicio.solution !== 'string' || !Array.isArray(ejercicio.tests)) throw new EditorError('El ejercicio no tiene solución o tests.');
  if (!fs.existsSync(path.join(ROOT, '.env'))) throw new EditorError('Arranca primero la app (botón «Arrancar»): crea el .env con el token del runner.', 409);
  checker ??= await import(pathToFileURL(path.join(ROOT, 'server/src/checker.mjs')).href);
  const locale = contenido.LOCALES[idioma];
  try {
    const solucion = await checker.checkCode(ejercicio, ejercicio.solution, { lang: idioma, locale });
    const inicial = typeof ejercicio.starter === 'string' && ejercicio.starter.trim() ? await checker.checkCode(ejercicio, ejercicio.starter, { lang: idioma, locale }) : null;
    return { solucion, inicial };
  } catch (e) {
    throw new EditorError(`${e.message} ¿Está la app en marcha (botón «Arrancar»)?`, 503);
  }
}

// ----------------------------------------------------------------- rutas --

async function api(req, res, url) {
  const m = req.method;
  const p = url.pathname;
  let r;
  const seg = p.split('/').map(decodeURIComponent); // ['', 'api', ...]

  if (m === 'GET' && p === '/api/info') {
    r = { ...contenido.languages(), ...contenido.loadCourse(), requisitos: await procesos.requisitos(), git: await contenido.gitStatus() };
  } else if (m === 'GET' && p === '/api/curso') r = contenido.loadCourse();
  else if (m === 'PUT' && p === '/api/estructura') r = await contenido.saveStructure(await readBody(req));
  else if (seg[2] === 'leccion' && seg.length === 4) {
    if (m === 'GET') r = await contenido.loadLesson(seg[3]);
    else if (m === 'PUT') r = await contenido.saveLesson(seg[3], await readBody(req));
    else if (m === 'DELETE') r = await contenido.deleteLesson(seg[3], url.searchParams.get('version'));
  } else if (seg[2] === 'examen' && seg.length === 4) {
    if (m === 'GET') r = await contenido.loadExam(seg[3]);
    else if (m === 'PUT') r = await contenido.saveExam(seg[3], await readBody(req));
    else if (m === 'DELETE') r = await contenido.deleteExam(seg[3], url.searchParams.get('version'));
  } else if (m === 'POST' && p === '/api/validar') r = await contenido.validate();
  else if (m === 'POST' && p === '/api/probar') r = await probar(await readBody(req));
  else if (m === 'GET' && p === '/api/git') r = await contenido.gitStatus();
  else if (m === 'GET' && p === '/api/app') r = { ...procesos.estadoApp(), tareas: procesos.estadoTareas() };
  else if (m === 'POST' && p === '/api/app/arrancar') r = await procesos.arrancarApp();
  else if (m === 'POST' && p === '/api/app/parar') r = await procesos.pararApp();
  else if (m === 'POST' && p === '/api/app/reiniciar') r = await procesos.reiniciarApp();
  else if (m === 'POST' && seg[2] === 'tarea' && seg.length === 4) r = procesos.lanzarTarea(seg[3], await readBody(req));

  if (r === undefined) return send(res, 404, { error: 'No encontrado' });
  send(res, 200, r);
}

function serveStatic(res, pathname) {
  const rel = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (!/^[\w.-]+$/.test(rel)) return send(res, 404, { error: 'No encontrado' });
  const file = path.join(PUBLIC, rel);
  if (!fs.existsSync(file)) return send(res, 404, { error: 'No encontrado' });
  const data = fs.readFileSync(file);
  res.writeHead(200, { ...SECURITY_HEADERS, 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'content-length': data.length });
  res.end(data);
}

const server = http.createServer(async (req, res) => {
  try {
    const host = req.headers.host ?? '';
    if (host !== `127.0.0.1:${port}` && host !== `localhost:${port}`) return send(res, 421, { error: 'Host no permitido' });
    const url = new URL(req.url, `http://${host}`);
    if (!url.pathname.startsWith('/api/')) {
      if (req.method !== 'GET') return send(res, 405, { error: 'Método no permitido' });
      return serveStatic(res, url.pathname);
    }
    if (!tokenOk(req.headers['x-editor-token'])) return send(res, 401, { error: 'Falta el token del editor: ábrelo con la dirección que escribe al arrancar.' });
    if (req.method !== 'GET' && req.headers['content-type'] && !req.headers['content-type'].startsWith('application/json')) {
      return send(res, 415, { error: 'Solo JSON' });
    }
    await api(req, res, url);
  } catch (e) {
    const status = e instanceof EditorError ? e.status : 500;
    if (status === 500) console.error('[editor]', e);
    if (!res.headersSent) send(res, status, { error: e.message });
  }
});

function abrirNavegador(url) {
  const [cmd, args] =
    process.platform === 'win32'
      ? ['rundll32', ['url.dll,FileProtocolHandler', url]]
      : process.platform === 'darwin'
        ? ['open', [url]]
        : ['xdg-open', [url]];
  try {
    spawn(cmd, args, { detached: true, stdio: 'ignore', windowsHide: true }).on('error', () => {}).unref();
  } catch {
    /* sin navegador: queda la dirección escrita en la consola */
  }
}

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE' && port < FIRST_PORT + 20) {
    port++;
    server.listen(port, '127.0.0.1');
  } else {
    console.error(`[editor] No se pudo arrancar: ${e.message}`);
    process.exit(1);
  }
});
server.listen(port, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${port}/#t=${TOKEN}`;
  console.log('\n  Editor de actividades de Aprende Java');
  console.log(`  ${url}\n`);
  console.log('  Deja esta ventana abierta mientras lo usas. Para cerrarlo: Ctrl+C (o cierra la ventana).\n');
  if (process.argv.includes('--abrir')) abrirNavegador(url);
});

for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    procesos.pararTodo();
    process.exit(0);
  });
}
process.on('exit', () => procesos.pararTodo());
