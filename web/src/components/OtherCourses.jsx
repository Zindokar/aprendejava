import { t } from '../i18n/index.jsx';

// Los cursos de aleprofe.es. Cada web muestra los demás, bajo los botones de la portada.
// (El mismo componente está en Aprende Java, Aprende Python y Aprende Git.)
const COURSES = [
// El icono es el favicon de cada web (mismo dominio: lo permite la CSP, img-src 'self').
  { id: 'java', href: 'https://aleprofe.es/aprendejava/', icon: '/aprendejava/favicon.svg' },
  { id: 'python', href: 'https://aleprofe.es/aprendepython/', icon: '/aprendepython/favicon.svg' },
  { id: 'git', href: 'https://aleprofe.es/aprendegit/', icon: '/aprendegit/favicon.svg', isNew: true },
];

export default function OtherCourses({ current }) {
  const list = COURSES.filter((c) => c.id !== current);
  return (
    <aside className="courses" aria-labelledby="courses-title">
      <p className="courses-title" id="courses-title">
        {t('coursesTitle')}
      </p>
      <div className="courses-grid">
        {list.map((c) => (
          <a key={c.id} className={`course-card is-${c.id}`} href={c.href}>
            <img className="course-badge" src={c.icon} alt="" width="56" height="56" loading="lazy" />
            <span className="course-body">
              <strong>
                {t(`course_${c.id}_title`)}
                {c.isNew ? <span className="course-new">{t('courseNew')}</span> : null}
              </strong>
              <span className="course-text">{t(`course_${c.id}_text`)}</span>
              <span className="course-go">{t('courseGo')} →</span>
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}
