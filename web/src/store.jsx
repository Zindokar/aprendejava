import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const LS_PROGRESS = 'aj:progress';

// Vuelta del login con GitHub: el servidor redirige a ?login=ok o ?login=error. Se lee una
// sola vez al cargar y se quita de la URL, para que no se quede ahí ni se guarde en marcadores.
const loginResult = (() => {
  const url = new URL(window.location.href);
  const value = url.searchParams.get('login');
  if (value !== null) {
    url.searchParams.delete('login');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }
  return value;
})();

export const storage = {
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* almacenamiento no disponible */
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* nada */
    }
  },
  /** Borra progreso y borradores (al cerrar sesión, pensando en ordenadores compartidos del aula). */
  clearUserData() {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith('aj:'))
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      /* nada */
    }
  },
};

export function AppProvider({ children }) {
  const [course, setCourse] = useState(null);
  const [error, setError] = useState(null);
  const [me, setMe] = useState({ user: null, githubEnabled: false, devLogin: false, loaded: false });
  const [local, setLocal] = useState(() => storage.get(LS_PROGRESS, {}));
  const [remote, setRemote] = useState({});

  const refreshMe = useCallback(async () => {
    try {
      const m = await api.me();
      setMe({ ...m, loaded: true });
      if (m.user) {
        // Vuelca a la cuenta el progreso anónimo de este navegador (el servidor valida cada comprobante).
        const items = Object.entries(storage.get(LS_PROGRESS, {})).map(([id, v]) => ({ id, token: v.token, score: v.score ?? null }));
        const r = items.length ? await api.importProgress(items) : await api.progress();
        setRemote(r.items);
      } else setRemote({});
    } catch {
      setMe((prev) => ({ ...prev, loaded: true }));
    }
  }, []);

  useEffect(() => {
    api.course().then(setCourse).catch((e) => setError(e.message));
    refreshMe();
  }, [refreshMe]);

  const markDone = useCallback((id, token, score = null) => {
    setLocal((prev) => {
      const old = prev[id];
      if (old && (old.score ?? 0) >= (score ?? 0)) return prev;
      const next = { ...prev, [id]: { token, score } };
      storage.set(LS_PROGRESS, next);
      return next;
    });
  }, []);

  const logout = useCallback(async () => {
    await api.logout().catch(() => {});
    storage.clearUserData();
    setLocal({});
    setRemote({});
    setMe((prev) => ({ ...prev, user: null }));
  }, []);

  const devLogin = useCallback(async () => {
    await api.devLogin();
    await refreshMe();
  }, [refreshMe]);

  const value = useMemo(() => {
    const isDone = (id) => Boolean(id) && (id in local || id in remote);
    const scoreOf = (id) => {
      const s = Math.max(local[id]?.score ?? -1, remote[id]?.score ?? -1);
      return s >= 0 ? s / 10 : null;
    };
    return { course, error, me, isDone, scoreOf, markDone, logout, devLogin, loginFailed: loginResult === 'error' };
  }, [course, error, me, local, remote, markDone, logout, devLogin]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
