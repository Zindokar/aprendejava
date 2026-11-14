import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { storage, useApp } from '../store.jsx';
import CodeEditor from './CodeEditor.jsx';
import Output from './Output.jsx';
import { Md } from './Markdown.jsx';
import { useRunner } from './Runnable.jsx';
import { IconCheck, IconPlay, Moka } from './Icons.jsx';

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
              Reiniciar
            </button>
          )}
          <button className="btn btn-ghost btn-sm" onClick={run} disabled={runner.running} title="Ejecutar (Ctrl + Enter)">
            <IconPlay /> Ejecutar
          </button>
          {children?.({ code: latest, clearRun: runner.clear })}
        </div>
      </div>
      <CodeEditor key={version} value={code} onChange={setCode} onRun={run} minHeight={160} />
      {sampleStdin ? (
        <div className="stdin readonly">
          <span>Entrada de ejemplo al ejecutar</span>
          <pre>{sampleStdin}</pre>
        </div>
      ) : null}
      <Output {...runner} />
    </div>
  );
}

const STATUS_TEXT = {
  runtime_error: 'El programa ha fallado durante la ejecución.',
  timeout: 'El programa ha tardado demasiado (¿bucle infinito?).',
  output_limit: 'El programa ha escrito demasiada salida.',
  memory_limit: 'El programa ha agotado la memoria.',
};

export function CheckResult({ result }) {
  if (!result) return null;
  if (result.error) return <div className="check check-fail">{result.error}</div>;
  if (result.passed) {
    return (
      <div className="check check-ok">
        <IconCheck /> <strong>¡Correcto!</strong> {result.results?.length ? `Has superado ${result.results.length === 1 ? 'la prueba' : `las ${result.results.length} pruebas`}.` : ''}
        {result.explanation ? <div className="check-detail"><Md>{result.explanation}</Md></div> : null}
      </div>
    );
  }
  if (result.kind === 'quiz') return <div className="check check-fail">No es esa. Repasa la lección y vuelve a intentarlo.</div>;
  if (result.kind === 'empty') return <div className="check check-fail">Sin entregar.</div>;
  if (result.kind === 'rules') {
    return (
      <div className="check check-fail">
        <strong>Casi. Falta cumplir el enunciado:</strong>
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
        <strong>El programa no compila.</strong>
        {result.stderr ? <pre className="stderr">{result.stderr}</pre> : null}
      </div>
    );
  }
  const failed = result.results?.find((r) => !r.passed);
  return (
    <div className="check check-fail">
      <strong>No supera la prueba «{failed?.name}».</strong>
      {failed && STATUS_TEXT[failed.status] ? <p>{STATUS_TEXT[failed.status]}</p> : null}
      {failed?.expected !== undefined && (
        <div className="diff">
          {failed.stdin ? (
            <div>
              <span>Entrada</span>
              <pre>{failed.stdin}</pre>
            </div>
          ) : null}
          <div>
            <span>Salida esperada</span>
            <pre>{failed.expected}</pre>
          </div>
          <div>
            <span>Tu salida</span>
            <pre>{failed.actual || '(nada)'}</pre>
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
      <DraftEditor draftKey={`aj:code:${ex.id}`} starter={ex.starter} sampleStdin={ex.stdin}>
        {({ code, clearRun }) => (
          <button className="btn btn-primary btn-sm" onClick={() => check(code, clearRun)} disabled={checking}>
            {checking ? <span className="spinner" /> : <IconCheck />} Comprobar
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
        <IconCheck /> Comprobar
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
        <span className="tag">{ex.type === 'quiz' ? 'test' : 'código'}</span>
      </header>
      <div className="exercise-prompt">
        <Md>{ex.prompt}</Md>
      </div>
      {ex.type === 'quiz' ? <QuizExercise ex={ex} onPassed={(t) => markDone(ex.id, t)} /> : <CodeExercise ex={ex} onPassed={(t) => markDone(ex.id, t)} />}
      {ex.hint ? (
        <div className="hint">
          <button className="link-btn" onClick={() => setShowHint((v) => !v)}>
            {showHint ? 'Ocultar pista' : '¿Atascado? Pide una pista a Moka'}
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
