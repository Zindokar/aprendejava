/** Ruta base del sitio, sin barra final: '' en la raíz de un dominio, '/aprendejava' bajo esa ruta. */
import { LANG } from './i18n/index.jsx';

export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');
// Todas las peticiones llevan el idioma: el servidor responde con el contenido y los mensajes en él.
const withLang = (path) => `${BASE}${path}${path.includes('?') ? '&' : '?'}lang=${encodeURIComponent(LANG)}`;

async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(withLang(path), {
      method,
      credentials: 'same-origin',
      headers: body !== undefined ? { 'content-type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error({ es: 'No se ha podido conectar con el servidor.', en: 'Could not connect to the server.', 'pt-BR': 'Não foi possível conectar ao servidor.' }[LANG]);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(data?.error || `Error ${res.status}`), { status: res.status });
  return data;
}

export const api = {
  course: () => request('/api/course'),
  lesson: (slug) => request(`/api/lessons/${encodeURIComponent(slug)}`),
  exam: (slug) => request(`/api/exams/${encodeURIComponent(slug)}`),
  run: (source, stdin = '') => request('/api/run', { method: 'POST', body: { source, stdin } }),
  check: (id, payload) => request(`/api/exercises/${encodeURIComponent(id)}/check`, { method: 'POST', body: payload }),
  submitExam: (slug, payload) => request(`/api/exams/${encodeURIComponent(slug)}/submit`, { method: 'POST', body: payload }),
  me: () => request('/api/me'),
  logout: () => request('/api/auth/logout', { method: 'POST', body: {} }),
  devLogin: () => request('/api/auth/dev-login', { method: 'POST', body: {} }),
  progress: () => request('/api/progress'),
  setLastVisit: (kind, slug) => request('/api/last-visit', { method: 'POST', body: { kind, slug } }),
  importProgress: (items) => request('/api/progress/import', { method: 'POST', body: { items } }),
};
