import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useApp } from '../store.jsx';
import LessonBody, { slugify } from '../components/Markdown.jsx';
import Exercise from '../components/Exercise.jsx';
import { IconClock, IconCode, Moka } from '../components/Icons.jsx';
import { LANG, t, unitLabel } from '../i18n/index.jsx';

export function useFetch(loader, deps) {
  const [state, setState] = useState({ data: null, error: null });
  useEffect(() => {
    let alive = true;
    setState({ data: null, error: null });
    loader()
      .then((data) => alive && setState({ data, error: null }))
      .catch((e) => alive && setState({ data: null, error: e.message }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

export default function Lesson() {
  const { slug } = useParams();
  const { isDone } = useApp();
  const { data: lesson, error } = useFetch(() => api.lesson(slug), [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  useEffect(() => {
    if (lesson) document.title = `${lesson.title} · ${t('siteTitle')}`;
  }, [lesson]);

  const toc = useMemo(
    () =>
      lesson
        ? [...lesson.body.replace(/```[\s\S]*?```/g, '').matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1].replace(/[`*_]/g, '')), title: m[1].replace(/[`*_]/g, '') }))
        : [],
    [lesson],
  );

  if (error) return <div className="page-msg">{error}</div>;
  if (!lesson) return <div className="page-msg"><span className="spinner" /></div>;

  const done = lesson.exercises.filter((e) => isDone(e.id)).length;
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="lesson-layout">
      <article className="lesson">
        <header className="lesson-head">
          <p className="crumbs">
            <span className="pill">
              {t('lessonOf', { i: pad(lesson.index), n: pad(lesson.total) })}
            </span>
            <span>
              {lesson.module.title} · {unitLabel(lesson.module.kind, lesson.unit.number)} {lesson.unit.title}
            </span>
          </p>
          <h1>{lesson.title}</h1>
          <p className="meta">
            <span>
              <IconClock /> {t('minRead', { n: lesson.minutes })}
            </span>
            <span>
              <IconCode /> {t('nExercises', { n: lesson.exercises.length })}
            </span>
          </p>
        </header>

        {lesson.lang !== LANG ? <div className="banner is-info">{t('untranslated')}</div> : null}
        <LessonBody body={lesson.body} />

        <section className="exercises" id="ejercicios">
          <header>
            <p className="eyebrow">{t('practice')}</p>
            <h2>{t('exercises')}</h2>
            <p className="muted">
              {t('doneOf', { d: done, n: lesson.exercises.length })}
            </p>
            <div className="progress">
              <i style={{ width: `${(done / Math.max(1, lesson.exercises.length)) * 100}%` }} />
            </div>
          </header>
          {lesson.exercises.map((ex, i) => (
            <Exercise key={ex.id} ex={ex} number={i + 1} />
          ))}
        </section>

        <nav className="lesson-nav">
          {lesson.prev ? (
            <Link to={`/leccion/${lesson.prev.slug}`}>
              <span>{t('prev')}</span>
              {lesson.prev.title}
            </Link>
          ) : (
            <span />
          )}
          {lesson.next ? (
            <Link className="is-next" to={`/${lesson.next.kind === 'exam' ? 'examen' : 'leccion'}/${lesson.next.slug}`}>
              <span>{t('next')}</span>
              {lesson.next.title}
            </Link>
          ) : null}
        </nav>
      </article>

      <aside className="toc">
        <p>{t('inThisLesson')}</p>
        <ol>
          {toc.map((h, i) => (
            <li key={h.id}>
              <a href={`#${h.id}`}>
                <span>{pad(i + 1)}</span>
                {h.title}
              </a>
            </li>
          ))}
        </ol>
        <a className="toc-cta" href="#ejercicios">
          <Moka size={26} />
          <span>
            <strong>{t('goToExercises')}</strong>
            {t('nChallenges', { n: lesson.exercises.length })}
          </span>
        </a>
      </aside>
    </div>
  );
}
