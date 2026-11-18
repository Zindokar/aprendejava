import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../store.jsx';
import { BASE } from '../api.js';
import { LangSwitch, rich, t, unitLabel } from '../i18n/index.jsx';
import { IconCheck, IconExam, IconGithub, Moka } from './Icons.jsx';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function Account() {
  const { me, logout, devLogin, loginFailed } = useApp();
  if (!me.loaded) return <div className="account" />;
  if (me.user) {
    return (
      <div className="account is-logged">
        {me.user.avatarUrl ? <img src={me.user.avatarUrl} alt="" width="32" height="32" /> : <span className="avatar-fallback"><Moka size={22} /></span>}
        <div>
          <strong>@{me.user.login}</strong>
          <span>{t('savedInAccount')}</span>
        </div>
        <button className="link-btn" onClick={logout}>
          {t('logout')}
        </button>
      </div>
    );
  }
  return (
    <div className="account">
      <p>
        <span className="warn">warning:</span> {t('localOnly')}
      </p>
      {loginFailed ? (
        <p>
          <span className="warn">error:</span> {t('loginFailed')}
        </p>
      ) : null}
      {me.githubEnabled ? (
        <a className="btn btn-github" href={`${BASE}/api/auth/github/login`}>
          <IconGithub /> {t('loginGithub')}
        </a>
      ) : (
        <p className="dim">
          <span className="help">help:</span> {rich('githubHelp')}
        </p>
      )}
      {me.devLogin ? (
        <button className="link-btn" onClick={devLogin}>
          {t('devLogin')}
        </button>
      ) : null}
    </div>
  );
}

export default function Sidebar({ onNavigate }) {
  const { course, isDone, scoreOf } = useApp();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [moduleId, setModuleId] = useState(null);

  // Al cambiar de página se olvida la pestaña elegida a mano: vuelve a mandar la de la lección
  // abierta o, en la portada y el playground, la primera (Programación).
  useEffect(() => setModuleId(null), [location.pathname]);

  // Módulo activo: el elegido a mano o, si no, el de la lección abierta.
  const activeModule = useMemo(() => {
    if (!course) return null;
    // En la portada no hay slug: no debe coincidir con las lecciones sin slug de las unidades en borrador.
    const slug = location.pathname.split('/')[2];
    const fromRoute = slug && course.modules.find((m) => m.units.some((u) => u.lessons.some((l) => l.slug === slug) || u.exam?.slug === slug));
    return course.modules.find((m) => m.id === moduleId) ?? fromRoute ?? course.modules[0];
  }, [course, moduleId, location.pathname]);

  const q = norm(query.trim());

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Link to="/" className="brand" onClick={onNavigate}>
          <Moka size={30} />
          <span>
            {t('brand1')} <em>{t('brand2')}</em>
          </span>
        </Link>
        <LangSwitch />
      </div>

      <Account />

      <label className="search">
        <span aria-hidden="true">&gt;</span>
        <input type="search" placeholder={t('searchPlaceholder')} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={t('searchAria')} />
      </label>

      {course && activeModule ? (
        <>
          <div className="module-tabs" role="tablist">
            {course.modules.map((m) => (
              <button key={m.id} role="tab" aria-selected={m.id === activeModule.id} className={m.id === activeModule.id ? 'is-active' : ''} onClick={() => setModuleId(m.id)}>
                {m.tab ?? m.title}
              </button>
            ))}
          </div>
          <nav className="units" aria-label={t('syllabusOf', { title: activeModule.title })}>
            {activeModule.units.map((unit) => {
              const lessons = unit.lessons.filter((l) => !q || norm(l.title).includes(q) || norm(unit.title).includes(q));
              if (q && lessons.length === 0) return null;
              const published = unit.status === 'published';
              const doneLessons = unit.lessons.filter((l) => l.exerciseIds?.length && l.exerciseIds.every(isDone)).length;
              return (
                <details key={unit.id} className={`unit ${published ? '' : 'is-draft'}`} open={published || Boolean(q)}>
                  <summary>
                    <span className="unit-num">{String(unit.number).padStart(2, '0')}</span>
                    <span className="unit-title">{unit.title}</span>
                    <span className="unit-count">{published ? `${doneLessons}/${unit.lessons.length}` : t('soon')}</span>
                  </summary>
                  <ul>
                    {lessons.map((l) => {
                      if (!published) {
                        return (
                          <li key={l.title} className="lesson-link is-locked">
                            <span className="dot" />
                            <span>{l.title}</span>
                          </li>
                        );
                      }
                      const total = l.exerciseIds.length;
                      const done = l.exerciseIds.filter(isDone).length;
                      return (
                        <li key={l.slug}>
                          <NavLink to={`/leccion/${l.slug}`} className="lesson-link" onClick={onNavigate}>
                            <span className={`dot ${done === total && total ? 'is-done' : done ? 'is-partial' : ''}`}>{done === total && total ? <IconCheck width={9} height={9} /> : null}</span>
                            <span>{l.title}</span>
                            <span className="count">
                              {done}/{total}
                            </span>
                          </NavLink>
                        </li>
                      );
                    })}
                    {unit.exam && !q ? (
                      <li>
                        {published ? (
                          <NavLink to={`/examen/${unit.exam.slug}`} className="lesson-link is-exam" onClick={onNavigate}>
                            <span className={`dot ${isDone(unit.exam.itemId) ? 'is-done' : ''}`}>{isDone(unit.exam.itemId) ? <IconCheck width={9} height={9} /> : <IconExam />}</span>
                            <span>
                              <b>{t('examWord')}</b> {unitLabel(activeModule.kind, unit.number)}
                            </span>
                            <span className="count">{scoreOf(unit.exam.itemId) ?? ''}</span>
                          </NavLink>
                        ) : (
                          <span className="lesson-link is-locked is-exam">
                            <span className="dot" />
                            <span>
                              <b>{t('examWord')}</b> {unitLabel(activeModule.kind, unit.number)}
                            </span>
                          </span>
                        )}
                      </li>
                    ) : null}
                  </ul>
                </details>
              );
            })}
          </nav>
        </>
      ) : null}

      <NavLink to="/playground" className="sidebar-playground" onClick={onNavigate}>
        <span>&gt;_</span> Playground
      </NavLink>
    </aside>
  );
}
