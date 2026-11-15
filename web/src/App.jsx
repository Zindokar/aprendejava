import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { useApp } from './store.jsx';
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

export default function App() {
  const { error } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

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
