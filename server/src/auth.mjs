import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { config } from './config.mjs';
import { langOf, msg } from './i18n.mjs';

// Las cookies se limitan a la ruta del sitio: publicado en /aprendejava, el navegador no las
// envía al resto de aplicaciones del dominio.
// El prefijo __Host- obliga al navegador a exigir Secure + Path=/ y sin Domain; con una ruta
// propia no se puede usar, y se pasa a __Secure- (exige Secure). Sigue sin llevar Domain.
const cookiePath = config.basePath || '/';
const prefix = !config.secureCookies ? '' : cookiePath === '/' ? '__Host-' : '__Secure-';
const SESSION_COOKIE = `${prefix}aj_sid`;
const STATE_COOKIE = `${prefix}aj_oauth`;
// Identificador aleatorio del navegador sin sesión. Solo sirve para atar los comprobantes de
// progreso anónimo a este navegador (ver routes.mjs): no se guarda en la base de datos.
const ANON_COOKIE = `${prefix}aj_anon`;
const ANON_ID = /^[A-Za-z0-9_-]{24}$/;
const cookieBase = { path: cookiePath, httpOnly: true, sameSite: 'lax', secure: config.secureCookies };
const home = (query) => `${config.basePath}/?${query}`;

/** Identificador anónimo de este navegador, o null si no tiene uno válido. */
export const anonIdOf = (req) => {
  const id = req.cookies[ANON_COOKIE];
  return typeof id === 'string' && ANON_ID.test(id) ? id : null;
};

/**
 * A quién pertenece el progreso de esta petición: «u:<id>» con sesión; sin ella, «a:<id>» del
 * navegador (si no tiene identificador, se le crea uno en la respuesta).
 */
export function progressSubject(req, reply) {
  if (req.user) return `u:${req.user.id}`;
  let id = anonIdOf(req);
  if (!id) {
    id = randomBytes(18).toString('base64url');
    reply.setCookie(ANON_COOKIE, id, { ...cookieBase, maxAge: 365 * 86_400 });
  }
  return `a:${id}`;
}

const safeEqual = (a, b) => {
  const ha = createHash('sha256').update(String(a)).digest();
  const hb = createHash('sha256').update(String(b)).digest();
  return timingSafeEqual(ha, hb);
};

const publicUser = (u) => (u ? { login: u.login, name: u.name, avatarUrl: u.avatar_url } : null);

export function registerAuth(app, db) {
  app.decorateRequest('user', null);
  app.addHook('onRequest', async (req) => {
    const token = req.cookies[SESSION_COOKIE];
    if (token && token.length < 200) req.user = db.getSessionUser(token);
  });

  const startSession = (reply, userId) => {
    reply.setCookie(SESSION_COOKIE, db.createSession(userId), { ...cookieBase, maxAge: config.sessionDays * 86_400 });
  };

  app.get('/api/me', async (req) => ({
    user: publicUser(req.user),
    lastVisit: req.user ? db.getLastVisit(req.user.id) : null,
    githubEnabled: Boolean(config.github.clientId && config.github.clientSecret),
    devLogin: config.devLogin,
    runRequiresLogin: config.runRequiresLogin,
  }));

  app.get('/api/auth/github/login', async (req, reply) => {
    if (!config.github.clientId || !config.github.clientSecret) {
      return reply.code(503).send({ error: msg(langOf(req), 'githubOff') });
    }
    const state = randomBytes(24).toString('base64url');
    reply.setCookie(STATE_COOKIE, state, { ...cookieBase, maxAge: 600 });
    const url = new URL('https://github.com/login/oauth/authorize');
    url.searchParams.set('client_id', config.github.clientId);
    url.searchParams.set('redirect_uri', `${config.publicUrl}/api/auth/github/callback`);
    url.searchParams.set('state', state);
    // Sin "scope": solo se lee el perfil público. No pedimos acceso a repos ni al email.
    return reply.redirect(url.toString());
  });

  app.get(
    '/api/auth/github/callback',
    { config: { rateLimit: { max: 20, timeWindow: '1 minute' } } },
    async (req, reply) => {
      const { code, state } = req.query ?? {};
      const expected = req.cookies[STATE_COOKIE];
      reply.clearCookie(STATE_COOKIE, cookieBase);
      if (typeof code !== 'string' || typeof state !== 'string' || !expected || !safeEqual(state, expected)) {
        return reply.redirect(home('login=error'));
      }
      try {
        const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
          method: 'POST',
          headers: { accept: 'application/json', 'content-type': 'application/json' },
          body: JSON.stringify({
            client_id: config.github.clientId,
            client_secret: config.github.clientSecret,
            code,
            redirect_uri: `${config.publicUrl}/api/auth/github/callback`,
          }),
          signal: AbortSignal.timeout(10_000),
        });
        const { access_token: accessToken } = await tokenRes.json();
        if (!accessToken) throw new Error('GitHub no devolvió token');
        const userRes = await fetch('https://api.github.com/user', {
          headers: { authorization: `Bearer ${accessToken}`, accept: 'application/vnd.github+json', 'user-agent': 'aprendejava' },
          signal: AbortSignal.timeout(10_000),
        });
        if (!userRes.ok) throw new Error(`GitHub /user ${userRes.status}`);
        const gh = await userRes.json();
        if (!Number.isInteger(gh.id) || typeof gh.login !== 'string') throw new Error('Perfil de GitHub inesperado');
        // El access token se descarta aquí: no se guarda en ningún sitio.
        const user = db.upsertUser({
          githubId: gh.id,
          login: gh.login.slice(0, 100),
          name: typeof gh.name === 'string' ? gh.name.slice(0, 200) : null,
          avatarUrl: `https://avatars.githubusercontent.com/u/${gh.id}?v=4`,
        });
        startSession(reply, user.id);
        return reply.redirect(home('login=ok'));
      } catch (e) {
        req.log.warn({ err: e.message }, 'fallo en OAuth de GitHub');
        return reply.redirect(home('login=error'));
      }
    },
  );

  app.post('/api/auth/logout', async (req, reply) => {
    const token = req.cookies[SESSION_COOKIE];
    if (token) db.deleteSession(token);
    reply.clearCookie(SESSION_COOKIE, cookieBase);
    // El navegador vuelve a empezar como anónimo nuevo (ordenadores compartidos del aula): el
    // siguiente alumno no puede volcar a su cuenta comprobantes de este.
    reply.clearCookie(ANON_COOKIE, cookieBase);
    return { ok: true };
  });

  if (config.devLogin) {
    app.log.warn('DEV_LOGIN=1: /api/auth/dev-login habilitado (solo desarrollo).');
    app.post('/api/auth/dev-login', async (req, reply) => {
      const user = db.upsertUser({ githubId: 0, login: 'dev-alumno', name: 'Alumno de pruebas', avatarUrl: null });
      startSession(reply, user.id);
      return { ok: true };
    });
  }
}
