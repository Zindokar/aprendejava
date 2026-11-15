import { useEffect, useRef } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState, Prec } from '@codemirror/state';
import { keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { java } from '@codemirror/lang-java';
import { tags as t } from '@lezer/highlight';
import { t as tr } from '../i18n/index.jsx';

// Los colores salen de variables CSS para que el editor siga el tema claro/oscuro.
const theme = EditorView.theme({
  '&': { backgroundColor: 'transparent', color: 'var(--code-fg)', fontSize: '13.5px' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--font-mono)', lineHeight: '1.65' },
  '.cm-content': { caretColor: 'var(--accent)', padding: '12px 0' },
  '.cm-gutters': { backgroundColor: 'transparent', color: 'var(--muted-2)', border: 'none' },
  '.cm-activeLine': { backgroundColor: 'var(--line-hl)' },
  '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--text)' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--accent)' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
    backgroundColor: 'var(--sel)',
  },
  '.cm-matchingBracket, &.cm-focused .cm-matchingBracket': { backgroundColor: 'var(--accent-soft)', outline: '1px solid var(--border-2)' },
  '.cm-tooltip': { backgroundColor: 'var(--panel)', border: '1px solid var(--border-2)', color: 'var(--text)' },
  '.cm-tooltip-autocomplete ul li[aria-selected]': { backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' },
});

const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.modifier, t.controlKeyword, t.definitionKeyword], color: 'var(--tok-keyword)' },
  { tag: [t.string, t.character, t.special(t.string)], color: 'var(--tok-string)' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: 'var(--tok-comment)', fontStyle: 'italic' },
  { tag: [t.number, t.bool, t.null], color: 'var(--tok-number)' },
  { tag: [t.typeName, t.className, t.standard(t.typeName)], color: 'var(--tok-type)' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: 'var(--tok-fn)' },
  { tag: t.operator, color: 'var(--muted)' },
]);

export default function CodeEditor({ value, onChange, onRun, minHeight = 120, ariaLabel = tr('editorAria') }) {
  const host = useRef(null);
  const handlers = useRef({ onChange, onRun });
  handlers.current = { onChange, onRun };

  useEffect(() => {
    const view = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          Prec.highest(
            keymap.of([
              {
                key: 'Mod-Enter',
                run: () => {
                  handlers.current.onRun?.();
                  return true;
                },
              },
            ]),
          ),
          basicSetup,
          keymap.of([indentWithTab]),
          indentUnit.of('    '),
          java(),
          theme,
          syntaxHighlighting(highlight),
          EditorView.contentAttributes.of({ 'aria-label': ariaLabel }),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) handlers.current.onChange?.(u.state.doc.toString());
          }),
        ],
      }),
    });
    // Si la fuente monoespaciada termina de cargar después, hay que volver a medir las líneas.
    document.fonts?.ready.then(() => view.requestMeasure()).catch(() => {});
    return () => view.destroy();
    // El editor se crea una sola vez; para reiniciarlo, el padre cambia su "key".
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="editor" style={{ minHeight }} ref={host} />;
}
