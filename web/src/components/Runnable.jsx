import { useCallback, useRef, useState } from 'react';
import { api } from '../api.js';
import CodeEditor from './CodeEditor.jsx';
import Output from './Output.jsx';
import { IconPlay } from './Icons.jsx';
import { t } from '../i18n/index.jsx';

/** Hook compartido: ejecuta código en el sandbox y guarda el resultado. */
export function useRunner() {
  const [state, setState] = useState({ running: false, result: null, error: null });
  const busy = useRef(false);
  const run = useCallback(async (source, stdin = '') => {
    if (busy.current) return;
    busy.current = true;
    setState({ running: true, result: null, error: null });
    try {
      setState({ running: false, result: await api.run(source, stdin), error: null });
    } catch (e) {
      setState({ running: false, result: null, error: e.message });
    } finally {
      busy.current = false;
    }
  }, []);
  const clear = useCallback(() => setState({ running: false, result: null, error: null }), []);
  return { ...state, run, clear };
}

/** Bloque de código editable y ejecutable dentro de una lección. */
export default function Runnable({ initial, stdin: initialStdin }) {
  const [code, setCode] = useState(initial);
  const [stdin, setStdin] = useState(initialStdin ?? '');
  const [version, setVersion] = useState(0);
  const runner = useRunner();
  const latest = useRef({ code, stdin });
  latest.current = { code, stdin };
  const run = () => runner.run(latest.current.code, latest.current.stdin);
  const reset = () => {
    setCode(initial);
    setStdin(initialStdin ?? '');
    setVersion((v) => v + 1);
    runner.clear();
  };

  return (
    <div className="codebox">
      <div className="codebox-bar">
        <span className="file-tab">Main.java</span>
        <div className="codebox-actions">
          {code !== initial && (
            <button className="btn btn-ghost btn-sm" onClick={reset}>
              {t('reset')}
            </button>
          )}
          <button className="btn btn-primary btn-sm" onClick={run} disabled={runner.running} title={t('runTitle')}>
            <IconPlay /> {t('run')}
          </button>
        </div>
      </div>
      <CodeEditor key={version} value={code} onChange={setCode} onRun={run} />
      {initialStdin !== undefined && (
        <label className="stdin">
          <span>{t('stdinTyped')}</span>
          <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={Math.min(5, Math.max(1, stdin.split('\n').length))} spellCheck={false} />
        </label>
      )}
      <Output {...runner} />
    </div>
  );
}
