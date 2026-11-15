import http from 'node:http';
import { createHash, timingSafeEqual } from 'node:crypto';
import { config, validateConfig } from './config.mjs';
import { runJava } from './run.mjs';

validateConfig();

const sha = (s) => createHash('sha256').update(s).digest();
const expectedAuth = sha(`Bearer ${config.token}`);
const authorized = (req) => timingSafeEqual(sha(req.headers.authorization ?? ''), expectedAuth);

// Semáforo: como mucho N ejecuciones simultáneas y una cola acotada.
let active = 0;
const waiting = [];
function acquire() {
  if (active < config.maxConcurrent) {
    active++;
    return Promise.resolve(true);
  }
  if (waiting.length >= config.maxQueued) return Promise.resolve(false);
  return new Promise((resolve) => waiting.push(resolve));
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

    if (!(await acquire())) return send(res, 503, { error: 'busy' });
    try {
      send(res, 200, await runJava({ source, stdin, locale: typeof locale === 'string' ? locale : undefined }));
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
