import { useEffect, useRef, useState } from 'react';
import { storage } from '../store.jsx';
import CodeEditor from '../components/CodeEditor.jsx';
import Output from '../components/Output.jsx';
import { useRunner } from '../components/Runnable.jsx';
import { IconPlay } from '../components/Icons.jsx';

const DEFAULT_CODE = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();

        for (int i = 1; i <= 3; i++) {
            System.out.println(i + ". ¡Hola, " + nombre + "!");
        }
    }
}
`;
const KEY = 'aj:playground';

export default function Playground() {
  const saved = useRef(storage.get(KEY));
  const [code, setCode] = useState(saved.current?.code ?? DEFAULT_CODE);
  const [stdin, setStdin] = useState(saved.current?.stdin ?? 'Ada\n');
  const [version, setVersion] = useState(0);
  const runner = useRunner();
  const latest = useRef({ code, stdin });
  latest.current = { code, stdin };

  useEffect(() => {
    document.title = 'Playground · Aprende Java';
  }, []);
  useEffect(() => {
    const t = setTimeout(() => storage.set(KEY, { code, stdin }), 400);
    return () => clearTimeout(t);
  }, [code, stdin]);

  const run = () => runner.run(latest.current.code, latest.current.stdin);
  const reset = () => {
    setCode(DEFAULT_CODE);
    setStdin('Ada\n');
    setVersion((v) => v + 1);
    runner.clear();
  };

  return (
    <div className="playground">
      <header className="lesson-head">
        <p className="crumbs">
          <span className="pill">&gt;_ Playground</span>
          <span>Java 21 · sin instalar nada</span>
        </p>
        <h1>Playground</h1>
        <p className="muted">
          Escribe cualquier programa Java y ejecútalo. El código corre en un entorno aislado: sin red, con memoria y tiempo limitados (10 s).
        </p>
      </header>

      <div className="playground-grid">
        <div className="codebox">
          <div className="codebox-bar">
            <span className="file-tab">Main.java</span>
            <div className="codebox-actions">
              <button className="btn btn-ghost btn-sm" onClick={reset}>
                Reiniciar
              </button>
              <button className="btn btn-primary btn-sm" onClick={run} disabled={runner.running} title="Ejecutar (Ctrl + Enter)">
                <IconPlay /> Ejecutar
              </button>
            </div>
          </div>
          <CodeEditor key={version} value={code} onChange={setCode} onRun={run} minHeight={420} />
        </div>
        <div className="playground-side">
          <label className="stdin boxed">
            <span>Entrada (stdin)</span>
            <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={5} spellCheck={false} placeholder="Lo que leerá tu Scanner…" />
          </label>
          {runner.running || runner.result || runner.error ? <Output {...runner} /> : <div className="output placeholder">Pulsa <kbd>Ctrl</kbd> + <kbd>Enter</kbd> o «Ejecutar» para ver aquí la salida.</div>}
        </div>
      </div>
    </div>
  );
}
