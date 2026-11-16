import { Fragment, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Runnable from './Runnable.jsx';
import { Moka } from './Icons.jsx';
import { BASE } from '../api.js';
import { t } from '../i18n/index.jsx';

export const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const hastText = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(hastText).join(''));

const KEYWORDS =
  'abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|native|new|package|private|protected|public|record|return|short|static|super|switch|this|throw|throws|try|var|void|volatile|while|true|false|null';
const TOKEN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)', // 1 comentario
    '("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])+\')', // 2 cadena / char
    '\\b(\\d[\\d_]*(?:\\.\\d+)?[LlFfDd]?)\\b', // 3 número
    `\\b(${KEYWORDS})\\b`, // 4 palabra reservada
    '\\b([A-Z][A-Za-z0-9_]*)\\b', // 5 tipo
    '\\b([a-z_]\\w*)(?=\\s*\\()', // 6 llamada
  ].join('|'),
  'g',
);
const CLASSES = [null, 'tok-comment', 'tok-string', 'tok-number', 'tok-keyword', 'tok-type', 'tok-fn'];

/** Resaltado mínimo de Java para los bloques estáticos. Devuelve nodos React (texto, sin HTML). */
export function highlightJava(code) {
  const out = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const group = m.findIndex((g, i) => i > 0 && g !== undefined);
    out.push(
      <span key={m.index} className={CLASSES[group]}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

const components = {
  h2({ node, children }) {
    return <h2 id={slugify(hastText(node))}>{children}</h2>;
  },
  pre({ node }) {
    const codeEl = node.children.find((c) => c.tagName === 'code');
    const lang = (codeEl?.properties?.className ?? []).map(String).find((c) => c.startsWith('language-'))?.slice(9) ?? '';
    const code = hastText(codeEl ?? node).replace(/\n$/, '');
    // ```plantuml-<hash>[-codigo]: diagrama ya dibujado (el servidor pone el hash si existe el SVG)
    const diagram = lang.match(/^plantuml-([0-9a-f]{20})(-codigo)?$/);
    if (diagram) return <Diagram hash={diagram[1]} src={code} open={Boolean(diagram[2])} />;
    return (
      <div className="static-code">
        {lang && lang !== 'text' ? <span className="lang-tag">{lang}</span> : null}
        <pre>
          <code>{lang === 'java' ? highlightJava(code) : code}</code>
        </pre>
      </div>
    );
  },
  blockquote({ node, children }) {
    const firstP = node.children.find((c) => c.tagName === 'p');
    const strong = firstP?.children?.[0]?.tagName === 'strong' ? hastText(firstP.children[0]) : '';
    // Avisos: **Moka:** (la mascota) y la palabra de advertencia de cada idioma.
    const kind = strong.startsWith('Moka') ? 'moka' : /^(Ojo|Watch out|Atenção)/.test(strong) ? 'warn' : 'note';
    return (
      <aside className={`callout callout-${kind}`}>
        {kind === 'moka' ? <Moka size={30} /> : <span className="callout-icon">{kind === 'warn' ? '!' : 'i'}</span>}
        <div>{children}</div>
      </aside>
    );
  },
  table({ children }) {
    return (
      <div className="table-wrap">
        <table>{children}</table>
      </div>
    );
  },
  a({ href, children }) {
    const external = /^https?:\/\//.test(href ?? '');
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    );
  },
};

// ```java-run (+ ```stdin opcional a continuación) = bloque ejecutable
const RUN_BLOCK = /```java-run\n([\s\S]*?)\n```(?:\n```stdin\n([\s\S]*?)\n```)?/g;

/** El texto alternativo sale del título del diagrama (`title ...`), si lo tiene. */
const diagramTitle = (src) => src.match(/^\s*title\s+(.+)$/m)?.[1].trim() ?? t('diagramAlt');

function Diagram({ hash, src, open }) {
  return (
    <figure className="diagram">
      <div className="diagram-canvas">
        <img src={`${BASE}/diagramas/${hash}.svg`} alt={diagramTitle(src)} loading="lazy" />
      </div>
      <details open={open}>
        <summary>{t('diagramSource')}</summary>
        <pre>
          <code>{src}</code>
        </pre>
      </details>
    </figure>
  );
}

/** react-markdown no interpreta HTML incrustado: el contenido nunca se inyecta como HTML. */
export function Md({ children }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  );
}

export default function LessonBody({ body }) {
  const parts = useMemo(() => {
    const text = body.replace(/\r\n/g, '\n');
    const list = [];
    let last = 0;
    for (const m of text.matchAll(RUN_BLOCK)) {
      if (m.index > last) list.push({ type: 'md', text: text.slice(last, m.index) });
      list.push({ type: 'run', code: m[1], stdin: m[2] });
      last = m.index + m[0].length;
    }
    if (last < text.length) list.push({ type: 'md', text: text.slice(last) });
    return list;
  }, [body]);

  return (
    <div className="prose">
      {parts.map((p, i) => (
        <Fragment key={i}>{p.type === 'md' ? <Md>{p.text}</Md> : <Runnable initial={p.code} stdin={p.stdin} />}</Fragment>
      ))}
    </div>
  );
}
