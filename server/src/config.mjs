import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
try {
  process.loadEnvFile(path.join(root, '.env'));
} catch {
  // sin .env: se usan las variables del entorno
}

const production = process.env.NODE_ENV === 'production';
const int = (name, def) => {
  const v = Number.parseInt(process.env[name] ?? '', 10);
  return Number.isFinite(v) && v > 0 ? v : def;
};
const publicUrl = (process.env.PUBLIC_URL || 'http://localhost:3000').replace(/\/+$/, '');
const publicOrigin = new URL(publicUrl).origin;
// Ruta bajo la que se publica el sitio: '' en la raíz de un dominio, '/aprendejava' en
// https://aleprofe.es/aprendejava. Sale de PUBLIC_URL, igual que en web/vite.config.js.
const basePath = new URL(publicUrl).pathname.replace(/\/+$/, '');

export const config = {
  production,
  host: process.env.HOST || '127.0.0.1',
  port: Number.parseInt(process.env.PORT || '3000', 10),
  publicUrl,
  publicOrigin,
  basePath,
  secureCookies: publicUrl.startsWith('https://'),
  allowedOrigins: new Set(production ? [publicOrigin] : [publicOrigin, 'http://localhost:5173', 'http://127.0.0.1:5173']),
  // Solo se cree el X-Forwarded-For que añade el proxy local. Con `true`, Fastify tomaría la
  // primera IP de la cabecera, que la escribe el cliente: bastaría inventarla para saltarse
  // el límite de peticiones por IP.
  trustProxy: process.env.TRUST_PROXY === '1' ? ['127.0.0.1', '::1'] : false,
  appSecret: process.env.APP_SECRET || '',
  dbFile: path.resolve(root, process.env.DB_FILE || './data/aprendejava.db'),
  contentDir: path.join(root, 'content'),
  // WEB_DIST permite probar un build nuevo en otra instancia sin tocar el que está publicado.
  webDist: path.resolve(root, process.env.WEB_DIST || 'web/dist'),
  github: {
    clientId: process.env.GITHUB_CLIENT_ID || '',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || '',
  },
  devLogin: !production && process.env.DEV_LOGIN === '1',
  runRequiresLogin: process.env.RUN_REQUIRES_LOGIN === '1',
  runnerUrl: (process.env.RUNNER_URL || 'http://127.0.0.1:4100').replace(/\/+$/, ''),
  runnerToken: process.env.RUNNER_TOKEN || '',
  // Reparto del runner (ver server/src/cola.mjs). Huecos: los mismos que MAX_CONCURRENT_RUNS del
  // runner. Por alumno con sesión y por IP sin sesión: ejecuciones en marcha + en espera.
  // A una IP sin sesión se le deja más porque un aula entera suele salir por la misma IP.
  runSlots: int('MAX_CONCURRENT_RUNS', 2),
  runMaxQueued: int('RUN_MAX_QUEUED', 60),
  runMaxPerUser: int('RUN_MAX_PER_USER', 2),
  runMaxPerIp: int('RUN_MAX_PER_IP', 10),
  sessionDays: 30,
};

export function validateConfig() {
  if (config.appSecret.length < 32) throw new Error('APP_SECRET debe tener al menos 32 caracteres aleatorios.');
  if (config.runnerToken.length < 32) throw new Error('RUNNER_TOKEN debe tener al menos 32 caracteres aleatorios.');
  if (production && !config.secureCookies) {
    throw new Error('En producción PUBLIC_URL debe ser https:// (las cookies de sesión se marcan Secure).');
  }
  // Node no debe escuchar en Internet: delante va el proxy, que es quien pone el TLS.
  if (production && !['127.0.0.1', '::1', 'localhost'].includes(config.host)) {
    throw new Error(`En producción HOST debe ser 127.0.0.1 (ahora es "${config.host}"): el servidor se publica a través del proxy.`);
  }
}
