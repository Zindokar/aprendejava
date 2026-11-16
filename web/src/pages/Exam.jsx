import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { storage, useApp } from '../store.jsx';
import { Md } from '../components/Markdown.jsx';
import { CheckResult, DraftEditor, QuizOptions } from '../components/Exercise.jsx';
import { useFetch } from './Lesson.jsx';
import { LANG, LOCALE, draftKey, t, unitLabel } from '../i18n/index.jsx';

export default function Exam() {
  const { slug } = useParams();
  const { markDone, scoreOf } = useApp();
  const { data: exam, error } = useFetch(() => api.exam(slug), [slug]);
  const answersKey = draftKey(`exam:${slug}`);
  const [answers, setAnswers] = useState(() => storage.get(answersKey, {}));
  const code = useRef({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);
  const [sendError, setSendError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (exam) document.title = `${exam.title} · ${t('siteTitle')}`;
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
          <span className="pill">{t('exam')}</span>
          <span>
            {exam.module.title} · {unitLabel(exam.module.kind, exam.unit.number)} {exam.unit.title}
          </span>
        </p>
        <h1>{exam.title}</h1>
        {best !== null ? <p className="meta">{t('bestGrade')} <strong>{best.toLocaleString(LOCALE)}</strong></p> : null}
      </header>

      {exam.lang !== LANG ? <div className="banner is-info">{t('untranslated')}</div> : null}
      {result ? (
        <div className={`grade ${result.passed ? 'is-pass' : 'is-fail'}`}>
          <span className="grade-num">{result.grade.toLocaleString(LOCALE, { minimumFractionDigits: 1 })}</span>
          <div>
            <strong>{result.passed ? t('examPassed') : t('examFailed')}</strong>
            <p>
              {result.problems.length
                ? t('examSummary', { a: result.questions.filter((q) => q.correct).length, b: result.questions.length, c: result.problems.filter((p) => p.passed).length, d: result.problems.length })
                : t('examSummaryQuiz', { a: result.questions.filter((q) => q.correct).length, b: result.questions.length })}
            </p>
            <button className="btn btn-outline btn-sm" onClick={retry}>
              {t('examRetry')}
            </button>
          </div>
        </div>
      ) : (
        <div className="prose">
          <Md>{exam.intro}</Md>
        </div>
      )}

      <section className="exam-part">
        <h2>{exam.problems.length ? t('examPart1') : t('examQuizOnly')}</h2>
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

      {exam.problems.length ? (
      <section className="exam-part">
        <h2>{t('examPart2')}</h2>
        {exam.problems.map((p) => (
          <div className="exercise" key={p.id}>
            <header className="exercise-head">
              <h3>{p.title}</h3>
            </header>
            <div className="exercise-prompt">
              <Md>{p.prompt}</Md>
            </div>
            <DraftEditor draftKey={draftKey(`code:${p.id}`)} starter={p.starter} sampleStdin={p.stdin} onCodeChange={(c) => (code.current[p.id] = c)} />
            {byProblem[p.id] ? (
              byProblem[p.id].kind === 'tests' && !byProblem[p.id].passed ? (
                <div className="check check-fail">
                  <strong>{t('failsAllTests')}</strong>
                  <ul>
                    {byProblem[p.id].results.map((test) => (
                      <li key={test.name}>
                        {test.passed ? '✓' : '✗'} {test.name}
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
      ) : null}

      {!result ? (
        <div className="exam-submit">
          <p className="muted">
            {t('answeredOf', { a: answered, n: exam.questions.length })}
          </p>
          {sendError ? <div className="check check-fail">{sendError}</div> : null}
          <button className="btn btn-primary btn-lg" onClick={submit} disabled={sending}>
            {sending ? <span className="spinner" /> : null} {sending ? t('grading') : t('submitExam')}
          </button>
        </div>
      ) : (
        <div className="exam-submit">
          <Link className="btn btn-outline" to="/">
            {t('backToSyllabus')}
          </Link>
        </div>
      )}
    </article>
  );
}
