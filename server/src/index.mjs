import fs from 'node:fs';
import Fastify from 'fastify';
import cookie from '@fastify/cookie';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import fastifyStatic from '@fastify/static';
import { config, validateConfig } from './config.mjs';
import { loadContent } from './content.mjs';
import { openDb } from './db.mjs';
import { registerAuth } from './auth.mjs';
import { registerRoutes } from './routes.mjs';
import { RunnerError } from './checker.mjs';
import { langOf, msg } from './i18n.mjs';

validateConfig();

const app = Fastify({
  logger: {
    level: config.production ? 'info' : 'warn',
    // En el registro, solo método y ruta: sin la query (la vuelta de GitHub trae ?code=&state=)
    // ni la IP ni el puerto del alumno (datos personales que no hacen falta para nada).
    serializers: {
      req: (req) => ({ method: req.method, url: String(req.url ?? '').split('?')[0] }),
    },
  },
  bodyLimit: 256 * 1024,
  trustProxy: config.trustProxy,
});

await app.register(helmet, {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      // CodeMirror inyecta estilos en línea
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:', 'https://avatars.githubusercontent.com'],
      fontSrc: ["'self'"],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      frameAncestors: ["'none'"],
      formAction: ["'self'"],
      ...(config.secureCookies ? {} : { upgradeInsecureRequests: null }),
    },
  },
  hsts: config.secureCookies,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
});
await app.register(cookie);
await app.register(rateLimit, { max: 300, timeWindow: '1 minute' });

// Defensa CSRF: además de SameSite=Lax, las peticiones que cambian estado deben venir del propio sitio.
app.addHook('onRequest', async (req, reply) => {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return;
  const origin = req.headers.origin;
  const site = req.headers['sec-fetch-site'];
  if ((origin && !config.allowedOrigins.has(origin)) || (site && site === 'cross-site')) {
    return reply.code(403).send({ error: msg(langOf(req), 'badOrigin') });
  }
});

const db = openDb(config.dbFile, config.sessionDays);
const content = await loadContent(config.contentDir);
for (const lang of content.langs) {
  const { missing } = content.in(lang);
  if (missing.length) app.log.warn(`Contenido sin traducir a ${lang} (se sirve en el idioma base): ${missing.join(', ')}`);
}

const base = config.basePath;

app.setErrorHandler((err, req, reply) => {
  if (err instanceof RunnerError) return reply.code(err.statusCode).send({ error: err.message });
  const lang = langOf(req);
  if (err.validation) return reply.code(400).send({ error: msg(lang, 'badRequest') });
  if (err.statusCode === 429) return reply.code(429).send({ error: msg(lang, 'tooMany') });
  if (err.statusCode && err.statusCode < 500) return reply.code(err.statusCode).send({ error: msg(lang, 'badRequest') });
  req.log.error(err);
  // Nunca se devuelven trazas ni detalles internos al cliente.
  return reply.code(500).send({ error: msg(lang, 'internal') });
});

// Todo el sitio (API y frontend) cuelga de la ruta base. Fuera de ella no hay nada.
await app.register(
  async (site) => {
    registerAuth(site, db);
    registerRoutes(site, db, content);

    // Diagramas de las lecciones (SVG generados por scripts/dibujar-diagramas.mjs).
    // El nombre es el hash del contenido: se pueden cachear sin fecha de caducidad.
    const diagramDir = `${config.contentDir}/diagramas`;
    if (fs.existsSync(diagramDir)) {
      await site.register(fastifyStatic, {
        root: diagramDir,
        prefix: '/diagramas/',
        decorateReply: false,
        index: false,
        list: false,
        cacheControl: false,
        allowedPath: (p) => /^\/[0-9a-f]{20}\.svg$/.test(p),
        setHeaders(res) {
          res.header('cache-control', 'public, max-age=31536000, immutable');
          res.header('content-security-policy', "default-src 'none'; style-src 'unsafe-inline'");
        },
      });
    }

    if (!fs.existsSync(config.webDist)) {
      site.log.warn('No existe web/dist: ejecuta "npm run build" para servir el frontend.');
      return;
    }
    // El frontend se compila para una ruta base concreta (web/vite.config.js la lee de
    // PUBLIC_URL). Si no coincide con la de ahora, la página carga en blanco sin más pistas.
    const html = fs.readFileSync(`${config.webDist}/index.html`, 'utf8');
    if (!html.includes(`"${base}/assets/`)) {
      site.log.error(`web/dist no está compilado para la ruta "${base}/": ejecuta "npm run build" tras cambiar PUBLIC_URL.`);
    }
    await site.register(fastifyStatic, {
      root: config.webDist,
      index: ['index.html'],
      cacheControl: false,
      // Los ficheros de /assets llevan un hash en el nombre: se cachean un año.
      // index.html y el resto se revalidan siempre, para que un despliegue nuevo se vea al momento.
      setHeaders(res, filePath) {
        const hashed = filePath.replaceAll('\\', '/').includes('/assets/');
        res.header('cache-control', hashed ? 'public, max-age=31536000, immutable' : 'no-cache');
      },
    });
    site.setNotFoundHandler((req, reply) => {
      if ((req.method === 'GET' || req.method === 'HEAD') && !req.url.startsWith(`${base}/api/`)) return reply.sendFile('index.html');
      return reply.code(404).send({ error: msg(langOf(req), 'notFound') });
    });
  },
  { prefix: base },
);
if (base) app.get(base, (req, reply) => reply.redirect(`${base}/`));

try {
  await app.listen({ host: config.host, port: config.port });
} catch (e) {
  console.error(
    e.code === 'EADDRINUSE'
      ? `[server] El puerto ${config.port} ya está en uso: ¿hay otra copia de "npm run dev" en marcha? Ciérrala o cambia PORT en .env.`
      : `[server] No se pudo arrancar: ${e.message}`,
  );
  process.exit(1);
}
console.log(`[server] ${config.publicUrl} (escuchando en ${config.host}:${config.port})`);

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, async () => {
    await app.close();
    db.close();
    process.exit(0);
  });
}
