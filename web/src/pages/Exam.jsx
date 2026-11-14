import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { storage, useApp } from '../store.jsx';
import { Md } from '../components/Markdown.jsx';
import { CheckResult, DraftEditor, QuizOptions } from '../components/Exercise.jsx';
import { useFetch } from './Lesson.jsx';

export default function Exam() {
  const { slug } = useParams();
  const { markDone, scoreOf } = useApp();
  const { data: exam, error } = useFetch(() => api.exam(slug), [slug]);
  const answersKey = `aj:exam:${slug}`;
  const [answers, setAnswers] = useState(() => storage.get(answersKey, {}));
  const code = useRef({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);
  const [sendError, setSendError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (exam) document.title = `${exam.title} · Aprende Java`;
  }, [exam]);

  if (error) return <div className="page-msg">{error}</div>;
  if (!exam) return <div className="page-msg"><span className="spinner" /></div>;

  const best = scoreOf(exam.itemId);
  const answered = exam.questions.filter((q) => answers[q.id] !== undefined).length;

  const select = (qid, i) => {
    const next = { ...answers, [qid]: i };
    setAnswers(next);
    storage.set(answersKey, next);
  };

  const submit = async () => {
    if (sending) return;
    setSending(true);
    setSendError(null);
    try {
      const r = await api.submitExam(slug, { answers, code: code.current });
      setResult(r);
      if (r.passed && r.token) markDone(exam.itemId, r.token, r.score);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      setSendError(e.message);
    } finally {
      setSending(false);
    }
  };

  const retry = () => {
    setResult(null);
    setAnswers({});
    storage.remove(answersKey);
    window.scrollTo(0, 0);
  };

  const byQuestion = Object.fromEntries((result?.questions ?? []).map((q) => [q.id, q]));
  const byProblem = Object.fromEntries((result?.problems ?? []).map((p) => [p.id, p]));

  return (
    <article className="lesson exam">
      <header className="lesson-head">
        <p className="crumbs">
          <span className="pill">Examen</span>
          <span>
            {exam.module.title} · UT{exam.unit.number} {exam.unit.title}
          </span>
        </p>
        <h1>{exam.title}</h1>
        {best !== null ? <p className="meta">Tu mejor nota: <strong>{best.toLocaleString('es-ES')}</strong></p> : null}
      </header>

      {result ? (
        <div className={`grade ${result.passed ? 'is-pass' : 'is-fail'}`}>
          <span className="grade-num">{result.grade.toLocaleString('es-ES', { minimumFractionDigits: 1 })}</span>
          <div>
            <strong>{result.passed ? '¡Examen aprobado!' : 'Todavía no está aprobado'}</strong>
            <p>
              {result.questions.filter((q) => q.correct).length} de {result.questions.length} preguntas correctas · {result.problems.filter((p) => p.passed).length} de {result.problems.length} problemas resueltos
            </p>
            <button className="btn btn-outline btn-sm" onClick={retry}>
              Repetir el examen
            </button>
          </div>
        </div>
      ) : (
        <div className="prose">
          <Md>{exam.intro}</Md>
        </div>
      )}

      <section className="exam-part">
        <h2>Parte 1 · Test</h2>
        {exam.questions.map((q, i) => {
          const r = byQuestion[q.id];
          const marks = r ? q.options.map((_, j) => (j === r.answer ? 'is-right' : j === answers[q.id] ? 'is-wrong' : '')) : null;
          return (
            <div className="exam-question" key={q.id}>
              <div className="exam-q-head">
                <span className="exercise-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="exercise-prompt">
                  <Md>{q.prompt}</Md>
                </div>
              </div>
              <QuizOptions name={`${slug}-${q.id}`} options={q.options} selected={answers[q.id] ?? null} onSelect={(j) => select(q.id, j)} marks={marks} disabled={Boolean(result)} />
              {r?.explanation ? (
                <div className={`check ${r.correct ? 'check-ok' : 'check-fail'}`}>
                  <Md>{r.explanation}</Md>
                </div>
              ) : null}
            </div>
          );
        })}
      </section>

      <section className="exam-part">
        <h2>Parte 2 · Problemas</h2>
        {exam.problems.map((p) => (
          <div className="exercise" key={p.id}>
            <header className="exercise-head">
              <h3>{p.title}</h3>
            </header>
            <div className="exercise-prompt">
              <Md>{p.prompt}</Md>
            </div>
            <DraftEditor draftKey={`aj:code:${p.id}`} starter={p.starter} sampleStdin={p.stdin} onCodeChange={(c) => (code.current[p.id] = c)} />
            {byProblem[p.id] ? (
              byProblem[p.id].kind === 'tests' && !byProblem[p.id].passed ? (
                <div className="check check-fail">
                  <strong>No supera todas las pruebas.</strong>
                  <ul>
                    {byProblem[p.id].results.map((t) => (
                      <li key={t.name}>
                        {t.passed ? '✓' : '✗'} {t.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <CheckResult result={byProblem[p.id]} />
              )
            ) : null}
          </div>
        ))}
      </section>

      {!result ? (
        <div className="exam-submit">
          <p className="muted">
            {answered} de {exam.questions.length} preguntas respondidas. Puedes ejecutar tus programas antes de entregar.
          </p>
          {sendError ? <div className="check check-fail">{sendError}</div> : null}
          <button className="btn btn-primary btn-lg" onClick={submit} disabled={sending}>
            {sending ? <span className="spinner" /> : null} {sending ? 'Corrigiendo…' : 'Entregar examen'}
          </button>
        </div>
      ) : (
        <div className="exam-submit">
          <Link className="btn btn-outline" to="/">
            Volver al temario
          </Link>
        </div>
      )}
    </article>
  );
}
