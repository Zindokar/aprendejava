import { useEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from './store.jsx';
import { api } from './api.js';
import Sidebar from './components/Sidebar.jsx';
import { IconMenu, Moka } from './components/Icons.jsx';
import { t } from './i18n/index.jsx';
import Home from './pages/Home.jsx';
import Lesson from './pages/Lesson.jsx';
import Exam from './pages/Exam.jsx';
import Playground from './pages/Playground.jsx';

function NotFound() {
  return (
    <div className="page-msg">
      <Moka size={56} />
      <h1>404</h1>
      <p>{t('notFoundText')}</p>
      <Link className="btn btn-primary" to="/">
        {t('backHome')}
      </Link>
    </div>
  );
}

const ROUTE_KIND = { leccion: 'lesson', examen: 'exam' };
const KIND_ROUTE = { lesson: 'leccion', exam: 'examen' };

/** Lección o examen al que apunta una ruta, si existe en el temario publicado. */
function visitOf(course, pathname) {
  const [, section, slug] = pathname.split('/');
  const kind = ROUTE_KIND[section];
  if (!course || !kind || !slug) return null;
  const units = course.modules.flatMap((m) => m.units).filter((u) => u.status === 'published');
  const exists = kind === 'lesson' ? units.some((u) => u.lessons.some((l) => l.slug === slug)) : units.some((u) => u.exam?.slug === slug);
  return exists ? { kind, slug } : null;
}

/**
 * Con sesión iniciada: al entrar en la web por la portada, lleva a la última lección o examen
 * que se abrió, y va guardando en la cuenta cada lección o examen que se abre. Sin sesión, o si
 * aún no se ha abierto ninguno, se queda en la portada.
 */
function useLastVisit() {
  const { course, me } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  // Solo se redirige si la web se abrió en la portada y no se ha navegado todavía a otro sitio.
  const entry = useRef(window.location.hash ? null : location.pathname);
  const restored = useRef(false);

  useEffect(() => {
    if (restored.current || !course || !me.loaded) return;
    restored.current = true;
    const last = me.user ? me.lastVisit : null;
    if (entry.current !== '/' || location.pathname !== '/' || !last) return;
    const path = `/${KIND_ROUTE[last.kind]}/${last.slug}`;
    if (visitOf(course, path)) navigate(path, { replace: true });
  }, [course, me, location.pathname, navigate]);

  const loggedIn = Boolean(me.user);
  useEffect(() => {
    if (!loggedIn || !restored.current) return;
    const visit = visitOf(course, location.pathname);
    if (visit) api.setLastVisit(visit.kind, visit.slug).catch(() => {});
  }, [course, loggedIn, location.pathname]);
}

export default function App() {
  const { error } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);
  useLastVisit();

  return (
    <div className={`app ${menuOpen ? 'menu-open' : ''}`}>
      <header className="topbar">
        <button className="icon-btn" onClick={() => setMenuOpen((v) => !v)} aria-label={t('openMenu')}>
          <IconMenu />
        </button>
        <Link to="/" className="brand">
          <Moka size={24} />
          <span>
            {t('brand1')} <em>{t('brand2')}</em>
          </span>
        </Link>
      </header>
      <Sidebar onNavigate={() => setMenuOpen(false)} />
      <div className="backdrop" onClick={() => setMenuOpen(false)} />
      <main className="main">
        {error ? (
          <div className="page-msg">{error}</div>
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/leccion/:slug" element={<Lesson />} />
            <Route path="/examen/:slug" element={<Exam />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </main>
    </div>
  );
}
