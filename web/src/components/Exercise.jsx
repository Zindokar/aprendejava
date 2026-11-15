import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { storage, useApp } from '../store.jsx';
import CodeEditor from './CodeEditor.jsx';
import Output from './Output.jsx';
import { Md } from './Markdown.jsx';
import { useRunner } from './Runnable.jsx';
import { IconCheck, IconPlay, Moka } from './Icons.jsx';
import { draftKey as langDraftKey, t } from '../i18n/index.jsx';

/** Editor con borrador guardado en el navegador. Reutilizado por ejercicios, examen y playground. */
export function DraftEditor({ draftKey, starter, sampleStdin, onCodeChange, children }) {
  const [code, setCode] = useState(() => storage.get(draftKey) ?? starter);
  const [version, setVersion] = useState(0);
  const runner = useRunner();
  const latest = useRef(code);
  latest.current = code;

  useEffect(() => {
    onCodeChange?.(code);
    const t = setTimeout(() => (code === starter ? storage.remove(draftKey) : storage.set(draftKey, code)), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const run = () => runner.run(latest.current, sampleStdin ?? '');
  const reset = () => {
    setCode(starter);
    setVersion((v) => v + 1);
    runner.clear();
  };

  return (
    <div className="codebox">
      <div className="codebox-bar">
        <span className="file-tab">Main.java</span>
        <div className="codebox-actions">
          {code !== starter && (
            <button className="btn btn-ghost btn-sm" onClick={reset}>
              {t('reset')}
            </button>
          )}
          <button className="btn btn-ghost btn-sm" onClick={run} disabled={runner.running} title={t('runTitle')}>
            <IconPlay /> {t('run')}
          </button>
          {children?.({ code: latest, clearRun: runner.clear })}
        </div>
      </div>
      <CodeEditor key={version} value={code} onChange={setCode} onRun={run} minHeight={160} />
      {sampleStdin ? (
        <div className="stdin readonly">
          <span>{t('sampleInput')}</span>
          <pre>{sampleStdin}</pre>
        </div>
      ) : null}
      <Output {...runner} />
    </div>
  );
}

const FAIL_STATUS = ['runtime_error', 'timeout', 'output_limit', 'memory_limit'];

export function CheckResult({ result }) {
  if (!result) return null;
  if (result.error) return <div className="check check-fail">{result.error}</div>;
  if (result.passed) {
    return (
      <div className="check check-ok">
        <IconCheck /> <strong>{t('correct')}</strong> {result.results?.length ? (result.results.length === 1 ? t('passedOne') : t('passedMany', { n: result.results.length })) : ''}
        {result.explanation ? <div className="check-detail"><Md>{result.explanation}</Md></div> : null}
      </div>
    );
  }
  if (result.kind === 'quiz') return <div className="check check-fail">{t('quizWrong')}</div>;
  if (result.kind === 'empty') return <div className="check check-fail">{t('notSubmitted')}</div>;
  if (result.kind === 'rules') {
    return (
      <div className="check check-fail">
        <strong>{t('rulesFail')}</strong>
        <ul>
          {result.messages.map((m) => (
            <li key={m}>
              <Md>{m}</Md>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (result.kind === 'compile') {
    return (
      <div className="check check-fail">
        <strong>{t('noCompile')}</strong>
        {result.stderr ? <pre className="stderr">{result.stderr}</pre> : null}
      </div>
    );
  }
  const failed = result.results?.find((r) => !r.passed);
  return (
    <div className="check check-fail">
      <strong>{t('failsTest', { name: failed?.name })}</strong>
      {failed && FAIL_STATUS.includes(failed.status) ? <p>{t(`fail_${failed.status}`)}</p> : null}
      {failed?.expected !== undefined && (
        <div className="diff">
          {failed.stdin ? (
            <div>
              <span>{t('input')}</span>
              <pre>{failed.stdin}</pre>
            </div>
          ) : null}
          <div>
            <span>{t('expectedOutput')}</span>
            <pre>{failed.expected}</pre>
          </div>
          <div>
            <span>{t('yourOutput')}</span>
            <pre>{failed.actual || t('nothing')}</pre>
          </div>
        </div>
      )}
      {failed?.stderr ? <pre className="stderr">{failed.stderr}</pre> : null}
    </div>
  );
}

function CodeExercise({ ex, onPassed }) {
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);

  const check = async (codeRef, clearRun) => {
    if (checking) return;
    setChecking(true);
    setResult(null);
    clearRun();
    try {
      const r = await api.check(ex.id, { source: codeRef.current });
      setResult(r);
      if (r.passed) onPassed(r.token);
    } catch (e) {
      setResult({ error: e.message });
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      <DraftEditor draftKey={langDraftKey(`code:${ex.id}`)} starter={ex.starter} sampleStdin={ex.stdin}>
        {({ code, clearRun }) => (
          <button className="btn btn-primary btn-sm" onClick={() => check(code, clearRun)} disabled={checking}>
            {checking ? <span className="spinner" /> : <IconCheck />} {t('check')}
          </button>
        )}
      </DraftEditor>
      <CheckResult result={result} />
    </>
  );
}

function QuizExercise({ ex, onPassed }) {
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);
  const [checking, setChecking] = useState(false);

  const check = async () => {
    if (selected === null || checking) return;
    setChecking(true);
    try {
      const r = await api.check(ex.id, { answer: selected });
      setResult(r);
      if (r.passed) onPassed(r.token);
    } catch (e) {
      setResult({ error: e.message });
    } finally {
      setChecking(false);
    }
  };

  return (
    <>
      <QuizOptions name={ex.id} options={ex.options} selected={selected} onSelect={(i) => { setSelected(i); setResult(null); }} />
      <button className="btn btn-primary btn-sm" onClick={check} disabled={selected === null || checking}>
        <IconCheck /> {t('check')}
      </button>
      <CheckResult result={result} />
    </>
  );
}

export function QuizOptions({ name, options, selected, onSelect, marks, disabled }) {
  return (
    <div className="quiz-options" role="radiogroup">
      {options.map((opt, i) => (
        <label key={i} className={`quiz-option ${selected === i ? 'is-selected' : ''} ${marks?.[i] ?? ''}`}>
          <input type="radio" name={name} checked={selected === i} onChange={() => onSelect(i)} disabled={disabled} />
          <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
          <Md>{opt}</Md>
        </label>
      ))}
    </div>
  );
}

export default function Exercise({ ex, number }) {
  const { isDone, markDone } = useApp();
  const [showHint, setShowHint] = useState(false);
  const done = isDone(ex.id);
  return (
    <section className={`exercise ${done ? 'is-done' : ''}`} id={ex.id}>
      <header className="exercise-head">
        <span className="exercise-num">{done ? <IconCheck /> : String(number).padStart(2, '0')}</span>
        <h3>{ex.title}</h3>
        <span className="tag">{ex.type === 'quiz' ? t('tagQuiz') : t('tagCode')}</span>
      </header>
      <div className="exercise-prompt">
        <Md>{ex.prompt}</Md>
      </div>
      {ex.type === 'quiz' ? <QuizExercise ex={ex} onPassed={(t) => markDone(ex.id, t)} /> : <CodeExercise ex={ex} onPassed={(t) => markDone(ex.id, t)} />}
      {ex.hint ? (
        <div className="hint">
          <button className="link-btn" onClick={() => setShowHint((v) => !v)}>
            {showHint ? t('hideHint') : t('askHint')}
          </button>
          {showHint ? (
            <aside className="callout callout-moka">
              <Moka size={30} />
              <div>
                <Md>{ex.hint}</Md>
              </div>
            </aside>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
