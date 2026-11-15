import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../store.jsx';
import { highlightJava } from '../components/Markdown.jsx';
import { Moka } from '../components/Icons.jsx';
import { rich, t } from '../i18n/index.jsx';

const HERO_CODE = `public class Main {
    public static void main(String[] args) {
        String futuro = "Java";
        System.out.println("${t('heroString')}" + futuro);
    }
}`;

export default function Home() {
  const { course, isDone } = useApp();
  useEffect(() => {
    if (course) document.title = `${course.title} · ${course.subtitle}`;
  }, [course]);
  if (!course) return null;

  const published = course.modules.flatMap((m) => m.units).filter((u) => u.status === 'published');
  const lessons = published.flatMap((u) => u.lessons);
  const exerciseCount = lessons.reduce((n, l) => n + (l.exerciseIds?.length ?? 0), 0);
  const totalUnits = course.modules.reduce((n, m) => n + m.units.length, 0);
  const first = lessons[0];
  const next = lessons.find((l) => !l.exerciseIds.every(isDone)) ?? first;
  const started = lessons.some((l) => l.exerciseIds.some(isDone));

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-window">
          <div className="window-bar">
            <i /> <i /> <i />
            <span>Main.java</span>
          </div>
          <pre>
            <code>{highlightJava(HERO_CODE)}</code>
          </pre>
          <div className="window-term">
            <div>
              <span className="prompt">$</span> javac Main.java
            </div>
            <div>
              <span className="prompt">$</span> java Main
            </div>
            <div className="term-out">{t('heroString')}Java</div>
          </div>
          <Moka size={56} className="hero-moka" />
        </div>

        <h1>
          {t('heroLine1')} <em>Java</em>
          <br />
          {t('heroLine2')}
        </h1>
        <p className="lead">{rich('lead')}</p>
        <ul className="chips">
          <li>{t('chipUnits', { n: totalUnits })}</li>
          <li>{t('chipLessons', { n: lessons.length })}</li>
          <li>{t('chipExercises', { n: exerciseCount })}</li>
          <li>Java 21</li>
        </ul>
        <div className="hero-actions">
          {next ? (
            <Link className="btn btn-primary btn-lg" to={`/leccion/${next.slug}`}>
              {started ? t('continueWhere') : t('startFirst')} →
            </Link>
          ) : null}
          <Link className="btn btn-outline btn-lg" to="/playground">
            &gt;_ Playground
          </Link>
        </div>
        <a className="scroll-hint" href="#temario">
          {t('seeSyllabus')}
        </a>
      </section>

      <section className="how">
        <p className="eyebrow">{t('howEyebrow')}</p>
        <h2>{t('howTitle')}</h2>
        <div className="how-grid">
          {[1, 2, 3].map((n) => (
            <article key={n}>
              <span>0{n}</span>
              <h3>{t(`how${n}Title`)}</h3>
              <p>{t(`how${n}Text`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="syllabus" id="temario">
        <p className="eyebrow">{t('syllabusEyebrow')}</p>
        <h2>{t('syllabusTitle', { n: totalUnits })}</h2>
        <p className="muted">{t('syllabusOrganized', { reference: course.reference })}</p>

        {course.modules.map((mod) => (
          <div className="module" key={mod.id}>
            <header className="module-head">
              <span className="module-code">{mod.code}</span>
              <div>
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
              </div>
            </header>
            <div className="unit-grid">
              {mod.units.map((unit) => {
                const live = unit.status === 'published';
                return (
                  <article className={`unit-card ${live ? '' : 'is-draft'}`} key={unit.id}>
                    <header>
                      <span className="unit-num">UT{String(unit.number).padStart(2, '0')}</span>
                      <span className="tag">{unit.ra}</span>
                      {live ? null : <span className="tag tag-soon">{t('comingSoon')}</span>}
                    </header>
                    <h4>{unit.title}</h4>
                    <p>{unit.description}</p>
                    <ol>
                      {unit.lessons.map((l) => (
                        <li key={l.title}>
                          {live ? <Link to={`/leccion/${l.slug}`}>{l.title}</Link> : l.title}
                          {live ? <span>{t('nExercises', { n: l.exerciseIds.length })}</span> : null}
                        </li>
                      ))}
                      {unit.exam ? (
                        <li className="exam-row">
                          {live ? <Link to={`/examen/${unit.exam.slug}`}>{unit.exam.title}</Link> : unit.exam.title}
                          <span>{t('examWord')}</span>
                        </li>
                      ) : null}
                    </ol>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <footer className="footer">
        <Moka size={22} /> {t('footer')}
      </footer>
    </div>
  );
}
