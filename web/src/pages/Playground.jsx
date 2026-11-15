import { useEffect, useRef, useState } from 'react';
import { storage } from '../store.jsx';
import CodeEditor from '../components/CodeEditor.jsx';
import Output from '../components/Output.jsx';
import { useRunner } from '../components/Runnable.jsx';
import { IconPlay } from '../components/Icons.jsx';
import { draftKey, rich, t } from '../i18n/index.jsx';

const DEFAULT_CODE = t('pgDefaultCode');
const DEFAULT_STDIN = t('pgDefaultStdin');
const KEY = draftKey('playground');

export default function Playground() {
  const saved = useRef(storage.get(KEY));
  const [code, setCode] = useState(saved.current?.code ?? DEFAULT_CODE);
  const [stdin, setStdin] = useState(saved.current?.stdin ?? DEFAULT_STDIN);
  const [version, setVersion] = useState(0);
  const runner = useRunner();
  const latest = useRef({ code, stdin });
  latest.current = { code, stdin };

  useEffect(() => {
    document.title = `Playground · ${t('siteTitle')}`;
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => storage.set(KEY, { code, stdin }), 400);
    return () => clearTimeout(timer);
  }, [code, stdin]);

  const run = () => runner.run(latest.current.code, latest.current.stdin);
  const reset = () => {
    setCode(DEFAULT_CODE);
    setStdin(DEFAULT_STDIN);
    setVersion((v) => v + 1);
    runner.clear();
  };

  return (
    <div className="playground">
      <header className="lesson-head">
        <p className="crumbs">
          <span className="pill">&gt;_ Playground</span>
          <span>{t('pgCrumb')}</span>
        </p>
        <h1>Playground</h1>
        <p className="muted">{t('pgIntro')}</p>
      </header>

      <div className="playground-grid">
        <div className="codebox">
          <div className="codebox-bar">
            <span className="file-tab">Main.java</span>
            <div className="codebox-actions">
              <button className="btn btn-ghost btn-sm" onClick={reset}>
                {t('reset')}
              </button>
              <button className="btn btn-primary btn-sm" onClick={run} disabled={runner.running} title={t('runTitle')}>
                <IconPlay /> {t('run')}
              </button>
            </div>
          </div>
          <CodeEditor key={version} value={code} onChange={setCode} onRun={run} minHeight={420} />
        </div>
        <div className="playground-side">
          <label className="stdin boxed">
            <span>{t('pgStdin')}</span>
            <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={5} spellCheck={false} placeholder={t('pgStdinPlaceholder')} />
          </label>
          {runner.running || runner.result || runner.error ? <Output {...runner} /> : <div className="output placeholder">{rich('pgPlaceholder')}</div>}
        </div>
      </div>
    </div>
  );
}
