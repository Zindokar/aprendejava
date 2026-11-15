import { t } from '../i18n/index.jsx';

const KNOWN = ['compile_error', 'runtime_error', 'timeout', 'output_limit', 'memory_limit'];
const WITH_HELP = ['timeout', 'output_limit', 'memory_limit'];

/** Muestra el resultado de una ejecución. Todo se pinta como texto (nunca como HTML). */
export default function Output({ result, running, error }) {
  if (running) {
    return (
      <div className="output">
        <div className="output-head">
          <span className="prompt">$</span> java Main.java <span className="spinner" />
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="output is-error">
        <div className="output-head">{t('notice')}</div>
        <pre>{error}</pre>
      </div>
    );
  }
  if (!result) return null;
  const ok = result.status === 'ok';
  return (
    <div className={`output ${ok ? '' : 'is-error'}`} role="status">
      <div className="output-head">
        <span>
          <span className="prompt">$</span> java Main.java
        </span>
        <span className="output-meta">{ok ? `${result.durationMs} ms` : KNOWN.includes(result.status) ? t(`st_${result.status}`) : result.status}</span>
      </div>
      {result.stdout ? <pre>{result.stdout}</pre> : ok ? <pre className="dim">{t('noOutput')}</pre> : null}
      {result.stderr ? <pre className="stderr">{result.stderr}</pre> : null}
      {WITH_HELP.includes(result.status) ? <p className="output-help">{t(`help_${result.status}`)}</p> : null}
    </div>
  );
}
