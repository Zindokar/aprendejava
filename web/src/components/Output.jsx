const LABELS = {
  compile_error: 'Error de compilación',
  runtime_error: 'Error en tiempo de ejecución',
  timeout: 'Tiempo agotado',
  output_limit: 'Demasiada salida',
  memory_limit: 'Memoria agotada',
};
const HELP = {
  timeout: 'El programa ha tardado demasiado y se ha detenido. ¿Hay un bucle infinito o está esperando una entrada que no existe?',
  output_limit: 'El programa ha escrito demasiado texto y se ha detenido.',
  memory_limit: 'El programa ha superado la memoria disponible.',
};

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
        <div className="output-head">Aviso</div>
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
        <span className="output-meta">{ok ? `${result.durationMs} ms` : LABELS[result.status]}</span>
      </div>
      {result.stdout ? <pre>{result.stdout}</pre> : ok ? <pre className="dim">(el programa no ha escrito nada)</pre> : null}
      {result.stderr ? <pre className="stderr">{result.stderr}</pre> : null}
      {HELP[result.status] ? <p className="output-help">{HELP[result.status]}</p> : null}
    </div>
  );
}
