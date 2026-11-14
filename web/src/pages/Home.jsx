import { Link, useSearchParams } from 'react-router-dom';
import { useApp } from '../store.jsx';
import { highlightJava } from '../components/Markdown.jsx';
import { Moka } from '../components/Icons.jsx';

const HERO_CODE = `public class Main {
    public static void main(String[] args) {
        String futuro = "Java";
        System.out.println("Aprende " + futuro);
    }
}`;

export default function Home() {
  const { course, isDone } = useApp();
  const [params] = useSearchParams();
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
      {params.get('login') === 'error' ? <div className="banner">No se ha podido iniciar sesión con GitHub. Inténtalo de nuevo.</div> : null}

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
            <div className="term-out">Aprende Java</div>
          </div>
          <Moka size={56} className="hero-moka" />
        </div>

        <h1>
          Aprende <em>Java</em>
          <br />
          desde cero
        </h1>
        <p className="lead">
          El temario oficial de <strong>Programación</strong> y <strong>Entornos de Desarrollo</strong> de 1º de DAM, paso a paso y con ejercicios que se compilan y ejecutan de verdad en cada lección.
        </p>
        <ul className="chips">
          <li>{totalUnits} unidades de trabajo</li>
          <li>{lessons.length} lecciones disponibles</li>
          <li>{exerciseCount} ejercicios</li>
          <li>Java 21</li>
        </ul>
        <div className="hero-actions">
          {next ? (
            <Link className="btn btn-primary btn-lg" to={`/leccion/${next.slug}`}>
              {started ? 'Continuar donde lo dejaste' : 'Comenzar primera lección'} →
            </Link>
          ) : null}
          <Link className="btn btn-outline btn-lg" to="/playground">
            &gt;_ Playground
          </Link>
        </div>
        <a className="scroll-hint" href="#temario">
          Ver el temario ↓
        </a>
      </section>

      <section className="how">
        <p className="eyebrow">Cómo funciona</p>
        <h2>Lee, practica y demuestra lo que sabes</h2>
        <div className="how-grid">
          <article>
            <span>01</span>
            <h3>Lee la lección</h3>
            <p>Explicaciones cortas con ejemplos que puedes modificar y ejecutar con un clic, sin instalar nada.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Resuelve los retos</h3>
            <p>Tu código se compila con el JDK real. Si falla, ves el error del compilador y Moka te da una pista.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Aprueba el examen</h3>
            <p>Cada unidad de trabajo termina con un examen de test y problemas, corregido al momento y con nota.</p>
          </article>
        </div>
      </section>

      <section className="syllabus" id="temario">
        <p className="eyebrow">Temario</p>
        <h2>Dos módulos, {totalUnits} unidades de trabajo</h2>
        <p className="muted">Organizado según los resultados de aprendizaje (RA) del {course.reference}.</p>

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
                      {live ? null : <span className="tag tag-soon">próximamente</span>}
                    </header>
                    <h4>{unit.title}</h4>
                    <p>{unit.description}</p>
                    <ol>
                      {unit.lessons.map((l) => (
                        <li key={l.title}>
                          {live ? <Link to={`/leccion/${l.slug}`}>{l.title}</Link> : l.title}
                          {live ? <span>{l.exerciseIds.length} ejercicios</span> : null}
                        </li>
                      ))}
                      {unit.exam ? (
                        <li className="exam-row">
                          {live ? <Link to={`/examen/${unit.exam.slug}`}>{unit.exam.title}</Link> : unit.exam.title}
                          <span>examen</span>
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
        <Moka size={22} /> Aprende Java · material docente para 1º de DAM
      </footer>
    </div>
  );
}
