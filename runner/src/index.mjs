import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash, timingSafeEqual } from 'node:crypto';
import { config, validateConfig } from './config.mjs';
import { runJava } from './run.mjs';

validateConfig();

// Con un runtime configurado (runsc), Docker tiene que conocerlo: si no, mejor no arrancar
// que descubrirlo en la primera ejecución de un alumno.
if (config.driver === 'docker' && config.runtime) {
  try {
    const { stdout } = await promisify(execFile)('docker', ['info', '--format', '{{json .Runtimes}}'], { windowsHide: true, timeout: 30_000 });
    if (!Object.hasOwn(JSON.parse(stdout), config.runtime)) throw new Error(`Docker no tiene el runtime "${config.runtime}"`);
  } catch (e) {
    console.error(`[runner] No se puede usar SANDBOX_RUNTIME=${config.runtime}: ${e.message}`);
    process.exit(1);
  }
}

const sha = (s) => createHash('sha256').update(s).digest();
const expectedAuth = sha(`Bearer ${config.token}`);
const authorized = (req) => timingSafeEqual(sha(req.headers.authorization ?? ''), expectedAuth);

// Semáforo: como mucho N ejecuciones simultáneas y una cola acotada. Quien cuelga mientras
// espera sale de la cola (devuelve false sin ocupar hueco).
let active = 0;
const waiting = [];
function acquire(signal) {
  if (active < config.maxConcurrent) {
    active++;
    return Promise.resolve(true);
  }
  if (waiting.length >= config.maxQueued) return Promise.resolve(false);
  return new Promise((resolve) => {
    const entry = (ok) => {
      signal.removeEventListener('abort', leave);
      resolve(ok);
    };
    const leave = () => {
      const i = waiting.indexOf(entry);
      if (i >= 0) waiting.splice(i, 1);
      resolve(false);
    };
    signal.addEventListener('abort', leave, { once: true });
    waiting.push(entry);
  });
}
function release() {
  const next = waiting.shift();
  if (next) next(true);
  else active--;
}

function send(res, code, body) {
  const data = JSON.stringify(body);
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'content-length': Buffer.byteLength(data) });
  res.end(data);
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(Object.assign(new Error('too large'), { statusCode: 413 }));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'GET' && req.url === '/health') return send(res, 200, { ok: true });
    if (req.method !== 'POST' || req.url !== '/run') return send(res, 404, { error: 'not found' });
    if (!authorized(req)) return send(res, 401, { error: 'unauthorized' });

    let body;
    try {
      body = JSON.parse(await readBody(req, config.maxBodyBytes));
    } catch (e) {
      return send(res, e.statusCode === 413 ? 413 : 400, { error: 'invalid body' });
    }
    const { source, stdin = '', locale } = body ?? {};
    if (typeof source !== 'string' || typeof stdin !== 'string') return send(res, 400, { error: 'invalid body' });
    if (Buffer.byteLength(source) > config.maxSourceBytes || Buffer.byteLength(stdin) > config.maxStdinBytes) {
      return send(res, 413, { error: 'too large' });
    }
    if (source.includes('\0')) return send(res, 400, { error: 'invalid body' });

    // Si el servidor web cuelga (el alumno cerró la página, venció su espera...), se saca de la
    // cola o se mata el contenedor: no se gasta un hueco en un resultado que nadie va a leer.
    const gone = new AbortController();
    res.on('close', () => {
      if (!res.writableEnded) gone.abort();
    });
    if (!(await acquire(gone.signal))) {
      if (!gone.signal.aborted) send(res, 503, { error: 'busy' });
      return;
    }
    try {
      if (gone.signal.aborted) return;
      const out = await runJava({ source, stdin, locale: typeof locale === 'string' ? locale : undefined, signal: gone.signal });
      if (!gone.signal.aborted) send(res, 200, out);
    } finally {
      release();
    }
  } catch (e) {
    console.error('[runner] error no controlado:', e);
    if (!res.headersSent) send(res, 500, { error: 'internal' });
  }
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`[runner] El puerto ${config.port} ya está en uso: ¿hay otra copia de "npm run dev" en marcha? Ciérrala o cambia RUNNER_PORT en .env.`);
  } else console.error('[runner] No se pudo arrancar:', e.message);
  process.exit(1);
});
server.requestTimeout = 60_000;
server.headersTimeout = 10_000;
server.listen(config.port, config.host, () => {
  console.log(`[runner] escuchando en http://${config.host}:${config.port} · driver=${config.driver} · concurrencia=${config.maxConcurrent}`);
  if (config.driver === 'process') {
    console.warn('[runner] AVISO: driver "process" SIN AISLAMIENTO. Solo para desarrollo local.');
  }
});
