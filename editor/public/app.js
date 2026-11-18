// Editor de actividades de Aprende Java: interfaz (sin dependencias ni compilación).

// ------------------------------------------------------------- utilidades --

const $ = (s) => document.querySelector(s);
const clone = (v) => (v === undefined ? undefined : structuredClone(v));
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LANG_NAMES = { es: 'Español', en: 'English', 'pt-BR': 'Português (BR)' };
const langName = (l) => LANG_NAMES[l] ?? l;
// Dentro de una frase: «se muestra en español».
const LANG_INLINE = { es: 'español', en: 'inglés', 'pt-BR': 'portugués' };
const langIn = (l) => LANG_INLINE[l] ?? l;
const STATUS_LABEL = { published: 'Publicada', draft: 'Borrador (próximamente)' };
const DEFAULT_CODE = `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

/** Crea un elemento: h('div', { class: 'x', onclick }, hijos...) */
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'value') el.value = v;
    else if (k === 'checked') el.checked = Boolean(v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  const add = (c) => {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) c.forEach(add);
    else el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  };
  kids.forEach(add);
  return el;
}

/** Como el.replaceChildren(...), sin null/undefined/false (que saldrían como texto). */
const fill = (el, ...kids) => el.replaceChildren(...kids.flat(Infinity).filter((x) => x !== null && x !== undefined && x !== false));

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

function toast(text, kind = 'ok', { items, action } = {}) {
  const el = h(
    'div',
    { class: `toast ${kind}` },
    h('div', null, text),
    items?.length ? h('ul', null, items.map((i) => h('li', null, i))) : null,
    action ? h('div', { class: 'mt8' }, h('button', { class: 'btn small', type: 'button', onclick: () => (action.run(), el.remove()) }, action.label)) : null,
  );
  $('#toasts').append(el);
  setTimeout(() => el.remove(), kind === 'bad' ? 14000 : 7000);
}

// ---------------------------------------------------------------- estado --

const S = {
  token: '',
  info: null,
  course: null,
  tr: {},
  translated: {},
  version: null,
  view: { kind: 'home' },
  lang: null,
  app: { estado: 'parada', log: [], url: '' },
  tareas: {},
  git: { available: false, files: [] },
  drawerTab: 'app',
  filter: '',
  open: new Set(JSON.parse(sessionStorage.getItem('aj-editor-open') || '[]')),
};
const NEW = new WeakSet(); // ejercicios, preguntas y problemas añadidos sin guardar
const OPEN_ITEMS = new WeakSet(); // tarjetas desplegadas
const RESULTS = new WeakMap(); // resultado de «Probar» por ejercicio

const base = () => S.info.base;
const others = () => S.info.langs.filter((l) => l !== base());
const saveOpen = () => sessionStorage.setItem('aj-editor-open', JSON.stringify([...S.open]));

async function api(method, path, body) {
  const res = await fetch(path, {
    method,
    headers: { 'x-editor-token': S.token, ...(body !== undefined ? { 'content-type': 'application/json' } : {}) },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || `Error ${res.status}`), { status: res.status });
  return data;
}

function setCourse(r) {
  S.course = r.course;
  S.tr = r.tr;
  S.translated = r.translated;
  S.version = r.version;
}

const allUnits = () => S.course.modules.flatMap((m) => m.units.map((u) => ({ mod: m, unit: u })));
const unitLabel = (mod, unit) => (mod.kind === 'extra' ? `Bloque ${unit.number}` : `UT${unit.number}`);
function lessonPlace(slug) {
  for (const { mod, unit } of allUnits()) if (unit.lessons.some((l) => l.slug === slug)) return { mod, unit };
  return null;
}

// ------------------------------------------------------------ navegación --

function setDirty(v = true) {
  S.view.dirty = v;
  const f = $('#dirty-flag');
  if (f) f.textContent = v ? '● Cambios sin guardar' : '';
}

function confirmLeave() {
  return !S.view.dirty || confirm('Hay cambios sin guardar. ¿Descartarlos?');
}

async function go(view, { force = false } = {}) {
  if (!force && !confirmLeave()) return;
  try {
    if (view.kind === 'lesson' && !view.data) view.data = await api('GET', `/api/leccion/${encodeURIComponent(view.slug)}`);
    if (view.kind === 'exam' && !view.data) view.data = await api('GET', `/api/examen/${encodeURIComponent(view.unitId)}`);
  } catch (e) {
    toast(e.message, 'bad');
    return;
  }
  S.view = view;
  if (!S.info.langs.includes(S.lang)) S.lang = base();
  renderTree();
  renderMain(true);
}

function renderMain(top = false) {
  const main = $('#main');
  const scroll = main.scrollTop;
  const parts = [VIEWS[S.view.kind]()].flat(Infinity).filter((x) => x !== null && x !== undefined && x !== false);
  const isBar = (x) => x instanceof Element && x.classList.contains('actions');
  fill(main, ...parts.filter((x) => !isBar(x)));
  fill($('#actions'), ...parts.filter(isBar));
  main.scrollTop = top ? 0 : scroll;
  if (top) main.focus({ preventScroll: true });
}
const rerender = () => renderMain(false);

// ----------------------------------------------------------------- árbol --

function renderTree() {
  const q = S.filter.trim().toLowerCase();
  const match = (...txt) => !q || txt.some((t) => String(t ?? '').toLowerCase().includes(q));
  const v = S.view;
  const active = (kind, id) => (v.kind === kind && (v.id ?? v.slug ?? v.unitId) === id ? ' is-active' : '');
  const toggle = (key) => (e) => {
    e.stopPropagation();
    S.open.has(key) ? S.open.delete(key) : S.open.add(key);
    saveOpen();
    renderTree();
  };
  const caret = (key, open) => h('span', { class: 'caret', onclick: toggle(key), role: 'button', 'aria-label': open ? 'Plegar' : 'Desplegar' }, open ? '▾' : '▸');

  const out = [
    h(
      'div',
      { class: 'tree-head' },
      h('input', { type: 'search', placeholder: 'Buscar lección…', value: S.filter, oninput: (e) => ((S.filter = e.target.value), renderTree(), $('#tree input').focus()) }),
      h('button', { class: 'icon-btn', type: 'button', title: 'Inicio', onclick: () => go({ kind: 'home' }) }, '⌂'),
    ),
  ];
  for (const mod of S.course.modules) {
    const mk = `m:${mod.id}`;
    const units = mod.units.filter((u) => match(u.title, u.id) || u.lessons.some((l) => match(l.title, l.slug)) || match(mod.title));
    if (q && !units.length) continue;
    const mOpen = q ? true : S.open.has(mk);
    out.push(
      h(
        'div',
        { class: `node module${active('module', mod.id)}`, onclick: () => go({ kind: 'module', id: mod.id }) },
        caret(mk, mOpen),
        h('span', { class: 'label' }, mod.title),
        mod.kind === 'extra' ? h('span', { class: 'tag' }, 'extra') : h('span', { class: 'meta' }, mod.code ?? ''),
      ),
    );
    if (!mOpen) continue;
    for (const unit of units) {
      const uk = `u:${unit.id}`;
      const uOpen = q ? true : S.open.has(uk);
      out.push(
        h(
          'div',
          { class: `node unit${active('unit', unit.id)}`, onclick: () => go({ kind: 'unit', id: unit.id }) },
          caret(uk, uOpen),
          h('span', { class: 'label' }, `${unitLabel(mod, unit)} · ${unit.title}`),
          unit.status === 'draft' ? h('span', { class: 'tag draft' }, 'borrador') : null,
        ),
      );
      if (!uOpen) continue;
      for (const l of unit.lessons) {
        if (!match(l.title, l.slug, unit.title, mod.title)) continue;
        if (!l.slug) {
          out.push(h('div', { class: 'node leaf muted', title: 'Lección sin slug (solo título, unidad en borrador)' }, h('span', { class: 'label' }, `${l.title} (solo título)`)));
          continue;
        }
        out.push(
          h(
            'div',
            { class: `node leaf${active('lesson', l.slug)}`, onclick: () => go({ kind: 'lesson', slug: l.slug }), title: l.slug },
            h('span', { class: 'label' }, l.title),
            h('span', { class: 'dots', title: 'Traducido a: ' + others().filter((lg) => S.translated[lg]?.lessons.includes(l.slug)).join(', ') }, others().map((lg) => h('span', { class: `dot${S.translated[lg]?.lessons.includes(l.slug) ? ' on' : ''}` }))),
          ),
        );
      }
      if (unit.exam?.slug && match(unit.exam.title, unit.exam.slug)) {
        out.push(
          h(
            'div',
            { class: `node leaf${active('exam', unit.id)}`, onclick: () => go({ kind: 'exam', unitId: unit.id }) },
            h('span', { class: 'label' }, `📝 ${unit.exam.title}`),
            h('span', { class: 'dots' }, others().map((lg) => h('span', { class: `dot${S.translated[lg]?.exams.includes(unit.exam.slug) ? ' on' : ''}` }))),
          ),
        );
      }
      if (!q) out.push(h('div', { class: 'tree-add' }, h('button', { class: 'icon-btn', type: 'button', onclick: () => newLesson(unit.id) }, '+ Lección')));
    }
    if (!q) out.push(h('div', { class: 'tree-add unit-level' }, h('button', { class: 'icon-btn', type: 'button', onclick: () => newUnit(mod.id) }, '+ Unidad')));
  }
  if (!q) out.push(h('div', { class: 'tree-add root' }, h('button', { class: 'icon-btn', type: 'button', onclick: newModule }, '+ Módulo')));
  fill($('#tree'), ...out);
}

// --------------------------------------------------------- campos de formulario --

/**
 * Campo de texto enlazado a obj[key]. Con optional, al quedar vacío se borra la clave.
 * kind: 'input' | 'text' | 'md' | 'code' | 'number'
 */
function field(label, obj, key, { kind = 'input', optional = false, readOnly = false, placeholder, help, onchange, cls } = {}) {
  const val = obj[key] ?? '';
  const set = (raw) => {
    let v = raw;
    if (kind === 'number') v = raw === '' ? undefined : Number(raw);
    if ((v === '' || v === undefined) && optional) delete obj[key];
    else obj[key] = v ?? '';
    setDirty();
    onchange?.(v);
  };
  let input;
  if (kind === 'input' || kind === 'number') {
    input = h('input', { type: kind === 'number' ? 'number' : 'text', value: String(val), readonly: readOnly, placeholder, class: cls, step: kind === 'number' ? 'any' : undefined, oninput: (e) => set(e.target.value) });
  } else {
    input = h('textarea', { class: { text: cls ?? '', md: 'md', code: 'code' }[kind], readonly: readOnly, placeholder, spellcheck: kind === 'code' ? 'false' : undefined, oninput: (e) => set(e.target.value), onkeydown: tabKey });
    input.value = String(val);
    if (kind === 'text') input.rows = 3;
  }
  return labelled(label, input, help);
}

/** Etiqueta + control + ayuda. La ayuda va fuera de la etiqueta (no forma parte del nombre del campo). */
let helpSeq = 0;
function labelled(label, input, help) {
  let small = null;
  if (help) {
    const id = `help-${++helpSeq}`;
    input.setAttribute('aria-describedby', id);
    small = h('small', { id }, help);
  }
  return h('div', { class: 'field' }, h('label', { class: 'field-l' }, h('span', null, label), input), small);
}

/** Tab dentro de un área de texto: inserta 4 espacios (Esc y luego Tab para salir). */
function tabKey(e) {
  if (e.key === 'Escape') {
    e.target.dataset.tabout = '1';
    return;
  }
  if (e.key !== 'Tab' || e.ctrlKey || e.metaKey || e.altKey || e.target.dataset.tabout) {
    delete e.target.dataset.tabout;
    return;
  }
  e.preventDefault();
  const t = e.target;
  const { selectionStart: a, selectionEnd: b } = t;
  if (e.shiftKey) return;
  t.setRangeText('    ', a, b, 'end');
  t.dispatchEvent(new Event('input'));
}

function select(label, obj, key, options, { onchange, disabled } = {}) {
  return labelled(
    label,
    h(
      'select',
      {
        disabled,
        onchange: (e) => {
          obj[key] = e.target.value;
          setDirty();
          onchange?.(e.target.value);
        },
      },
      Object.entries(options).map(([v, t]) => h('option', { value: v, selected: obj[key] === v ? 'selected' : undefined }, t)),
    ),
  );
}

function langTabs(states = {}) {
  return h(
    'div',
    { class: 'tabs', role: 'tablist' },
    S.info.langs.map((l) =>
      h(
        'button',
        { type: 'button', role: 'tab', class: l === S.lang ? 'is-active' : '', 'aria-selected': String(l === S.lang), onclick: () => ((S.lang = l), rerender()) },
        langName(l),
        l === base() ? h('span', { class: 'tag' }, 'base') : states[l] === undefined ? null : h('span', { class: `state ${states[l] ? 'ok' : 'no'}` }, states[l] ? '✓ traducido' : '– sin traducir'),
      ),
    ),
  );
}

function actionBar(buttons) {
  return h('div', { class: 'actions' }, buttons, h('span', { class: 'spacer' }), h('span', { id: 'dirty-flag', class: 'dirty' }, S.view.dirty ? '● Cambios sin guardar' : ''));
}

const notice = (kind, text, ...extra) => h('div', { class: `notice ${kind}` }, h('div', null, text), ...extra);
const moveIn = (list, i, d) => {
  const j = i + d;
  if (j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
};

// ------------------------------------------------- ejercicios, preguntas, problemas --

function nextId(list, prefix) {
  let n = list.length + 1;
  const used = new Set(list.map((x) => x.id));
  while (used.has(`${prefix}${n}`)) n++;
  return `${prefix}${n}`;
}

function newCode(id, withType = true) {
  return { id, ...(withType ? { type: 'code' } : {}), title: '', prompt: '', starter: DEFAULT_CODE, solution: DEFAULT_CODE, tests: [{ name: 'Prueba 1', expected: '' }] };
}
function newQuiz(id, withType = true, withTitle = true) {
  return { id, ...(withType ? { type: 'quiz' } : {}), ...(withTitle ? { title: '' } : {}), prompt: '', options: ['', ''], answer: 0 };
}

/**
 * Tarjeta de edición de un ejercicio. variant: 'lesson' (código o test), 'question' (test de
 * examen) o 'problem' (código de examen). locked: traducción (ids, orden y tipo fijos).
 */
function itemCard(list, index, { variant, locked, lang }) {
  const it = list[index];
  const isCode = variant === 'problem' || (variant === 'lesson' && it.type === 'code');
  const isNew = NEW.has(it);
  const open = OPEN_ITEMS.has(it) || isNew;
  const title = it.title || it.prompt?.split('\n')[0]?.slice(0, 80) || '(sin enunciado)';
  const card = h('div', { class: `item${open ? '' : ' collapsed'}${isNew ? ' is-new' : ''}` });
  const header = h(
    'header',
    {
      onclick: (e) => {
        if (e.target.closest('button')) return;
        OPEN_ITEMS.has(it) ? OPEN_ITEMS.delete(it) : OPEN_ITEMS.add(it);
        card.classList.toggle('collapsed');
      },
    },
    h('span', { class: 'num' }, `${index + 1}.`),
    h('span', { class: 'tag' }, isCode ? 'código' : 'test'),
    h('span', { class: 'ttl' }, title),
    h('code', { class: 'muted' }, it.id),
    locked
      ? null
      : [
          h('button', { class: 'icon-btn', type: 'button', title: 'Subir', disabled: index === 0, onclick: () => (moveIn(list, index, -1), setDirty(), rerender()) }, '↑'),
          h('button', { class: 'icon-btn', type: 'button', title: 'Bajar', disabled: index === list.length - 1, onclick: () => (moveIn(list, index, 1), setDirty(), rerender()) }, '↓'),
          h(
            'button',
            {
              class: 'icon-btn',
              type: 'button',
              title: 'Quitar',
              onclick: () => {
                if (!isNew && !confirm(`¿Quitar «${it.id}»? Al guardar se borra en todos los idiomas, y el progreso de los alumnos en él se pierde.`)) return;
                list.splice(index, 1);
                setDirty();
                rerender();
              },
            },
            '✕',
          ),
        ],
  );
  const body = h('div', { class: 'body' });
  card.append(header, body);

  const idEditable = isNew && !locked;
  const top = h('div', { class: 'grid' }, field('Id', it, 'id', { readOnly: !idEditable, cls: 'mono', help: idEditable ? 'Único en todo el curso. No se puede cambiar después de guardar.' : 'Fijo: el progreso de los alumnos se guarda por este id.', onchange: () => (header.querySelector('code').textContent = it.id) }));
  if (variant === 'lesson') {
    top.append(
      select('Tipo', it, 'type', { code: 'Código (se ejecuta y se corrige)', quiz: 'Test (una respuesta correcta)' }, {
        disabled: !idEditable,
        onchange: (t) => {
          const fresh = t === 'code' ? newCode(it.id) : newQuiz(it.id);
          for (const k of Object.keys(it)) if (!['id', 'type', 'title', 'prompt'].includes(k)) delete it[k];
          for (const [k, v] of Object.entries(fresh)) if (!(k in it)) it[k] = v;
          rerender();
        },
      }),
    );
  }
  if (variant !== 'question') top.append(field('Título', it, 'title', { onchange: () => (header.querySelector('.ttl').textContent = it.title || '(sin título)') }));
  body.append(top, field('Enunciado (Markdown)', it, 'prompt', { kind: 'text', cls: 'short', help: 'Admite `código`, **negrita**, listas y bloques ```text … ``` para mostrar ejemplos de salida.' }));

  if (isCode) {
    body.append(
      h('div', { class: 'two' }, field('Código inicial (lo que ve el alumno)', it, 'starter', { kind: 'code', optional: true }), field('Solución (no se envía al navegador)', it, 'solution', { kind: 'code' })),
      field('Pista (opcional)', it, 'hint', { kind: 'text', cls: 'short', optional: true }),
      testsEditor(it),
      rulesEditor(it, 'require', 'Debe contener (require)', 'Expresiones regulares que el código (sin comentarios) tiene que cumplir. Ej.: \\bfor\\b'),
      rulesEditor(it, 'forbid', 'No puede contener (forbid)', 'Expresiones regulares prohibidas. Ej.: reverse'),
      tryBox(it, lang),
    );
  } else {
    body.append(optionsEditor(it, locked), field('Explicación (se muestra al acertar)', it, 'explanation', { kind: 'text', cls: 'short', optional: true }));
  }
  return card;
}

function testsEditor(it) {
  it.tests ??= [];
  const rows = it.tests.map((t, i) =>
    h(
      'div',
      { class: 'row test' },
      field('Nombre', t, 'name', { optional: true, placeholder: `Prueba ${i + 1}` }),
      field('Entrada (stdin)', t, 'stdin', { kind: 'text', cls: 'code short', optional: true }),
      field('Salida esperada', t, 'expected', { kind: 'text', cls: 'code short' }),
      h(
        'div',
        { class: 'tools' },
        h('button', { class: 'icon-btn', type: 'button', title: 'Subir', disabled: i === 0, onclick: () => (moveIn(it.tests, i, -1), setDirty(), rerender()) }, '↑'),
        h('button', { class: 'icon-btn', type: 'button', title: 'Bajar', disabled: i === it.tests.length - 1, onclick: () => (moveIn(it.tests, i, 1), setDirty(), rerender()) }, '↓'),
        h('button', { class: 'icon-btn', type: 'button', title: 'Quitar prueba', onclick: () => (it.tests.splice(i, 1), setDirty(), rerender()) }, '✕'),
      ),
    ),
  );
  return h(
    'div',
    null,
    h('h3', { class: 'sub' }, 'Pruebas'),
    h('p', { class: 'help mb8' }, 'Cada prueba ejecuta la solución del alumno con su entrada y compara la salida (se ignoran los espacios al final de cada línea y los saltos finales). La primera es la entrada de ejemplo del editor.'),
    h('div', { class: 'rows' }, rows),
    h('button', { class: 'btn ghost small', type: 'button', onclick: () => (it.tests.push({ name: `Prueba ${it.tests.length + 1}`, expected: '' }), setDirty(), rerender()) }, '+ Prueba'),
  );
}

function rulesEditor(it, key, label, help) {
  const list = it[key] ?? [];
  const rows = list.map((r, i) =>
    h(
      'div',
      { class: 'row rule' },
      field('Expresión regular', r, 'pattern', { cls: 'mono' }),
      field('Mensaje para el alumno', r, 'message'),
      h('label', { class: 'inline', title: 'Mirar también dentro de los comentarios (p. ej. para exigir Javadoc)' }, h('input', { type: 'checkbox', checked: r.raw, onchange: (e) => (e.target.checked ? (r.raw = true) : delete r.raw, setDirty()) }), 'con comentarios'),
      h('button', { class: 'icon-btn', type: 'button', title: 'Quitar', onclick: () => (list.splice(i, 1), list.length || delete it[key], setDirty(), rerender()) }, '✕'),
    ),
  );
  return h(
    'div',
    null,
    h('h3', { class: 'sub' }, label),
    h('p', { class: 'help mb8' }, help),
    rows.length ? h('div', { class: 'rows' }, rows) : null,
    h('button', { class: 'btn ghost small', type: 'button', onclick: () => ((it[key] ??= []).push({ pattern: '', message: '' }), setDirty(), rerender()) }, '+ Regla'),
  );
}

function optionsEditor(it, locked) {
  it.options ??= [];
  const name = `ans-${Math.random().toString(36).slice(2)}`;
  const rows = it.options.map((o, i) => {
    return h(
      'div',
      { class: 'row option' },
      h('label', { class: 'inline', title: locked ? 'La respuesta correcta se decide en el idioma base' : 'Respuesta correcta' }, h('input', { type: 'radio', name, checked: it.answer === i, disabled: locked, onchange: () => ((it.answer = i), setDirty()) }), 'correcta'),
      h('input', { type: 'text', value: o, placeholder: `Opción ${i + 1}`, oninput: (e) => ((it.options[i] = e.target.value), setDirty()) }),
      locked
        ? h('span')
        : h(
            'button',
            {
              class: 'icon-btn',
              type: 'button',
              title: 'Quitar opción',
              disabled: it.options.length <= 2,
              onclick: () => {
                it.options.splice(i, 1);
                if (it.answer >= it.options.length) it.answer = it.options.length - 1;
                else if (it.answer > i) it.answer--;
                setDirty();
                rerender();
              },
            },
            '✕',
          ),
    );
  });
  return h(
    'div',
    null,
    h('h3', { class: 'sub' }, 'Opciones'),
    h('div', { class: 'rows' }, rows),
    locked ? h('p', { class: 'locked-note' }, 'En una traducción solo se traduce el texto: el número de opciones y la correcta se deciden en el idioma base.') : h('button', { class: 'btn ghost small', type: 'button', onclick: () => (it.options.push(''), setDirty(), rerender()) }, '+ Opción'),
  );
}

function tryBox(it, lang) {
  const box = h('div', { class: 'result', hidden: !RESULTS.has(it) });
  const show = () => {
    const r = RESULTS.get(it);
    if (!r) return;
    box.hidden = false;
    if (r.error) return fill(box, h('span', { class: 'bad' }, r.error));
    const sol = r.solucion;
    const ini = r.inicial;
    const fail = (x) => {
      if (x.kind === 'rules') return x.messages.join(' · ');
      if (x.kind === 'compile') return 'No compila';
      const t = x.results.find((y) => !y.passed);
      return t ? `${t.name}: ${t.status === 'ok' ? 'la salida no coincide' : t.status}` : '';
    };
    const failed = sol.results?.find((y) => !y.passed);
    fill(box, 
      h('div', null, sol.passed ? h('span', { class: 'ok' }, `✓ La solución supera las ${sol.results.length} pruebas.`) : h('span', { class: 'bad' }, `✗ La solución no pasa: ${fail(sol)}`)),
      ini ? h('div', null, ini.passed ? h('span', { class: 'bad' }, '✗ El código inicial ya supera las pruebas: el alumno no tendría nada que hacer.') : h('span', { class: 'ok' }, '✓ El código inicial no las supera (bien).')) : null,
      sol.kind === 'compile' ? h('pre', null, sol.stderr) : null,
      failed && failed.actual !== undefined ? h('div', { class: 'two' }, h('div', null, h('strong', null, 'Esperada'), h('pre', null, failed.expected)), h('div', null, h('strong', null, 'Obtenida'), h('pre', null, failed.actual + (failed.stderr ? `\n${failed.stderr}` : '')))) : null,
    );
  };
  show();
  const btn = h(
    'button',
    {
      class: 'btn ghost small',
      type: 'button',
      onclick: async () => {
        btn.disabled = true;
        btn.textContent = 'Probando…';
        try {
          RESULTS.set(it, await api('POST', '/api/probar', { idioma: lang, ejercicio: it }));
        } catch (e) {
          RESULTS.set(it, { error: e.message });
        }
        btn.disabled = false;
        btn.textContent = '▶ Probar solución';
        show();
      },
    },
    '▶ Probar solución',
  );
  return h('div', { class: 'mt14' }, btn, h('span', { class: 'help ml' }, `Ejecuta la solución y el código inicial con las pruebas, en ${langIn(lang)}, sin guardar. Necesita la app en marcha.`), box);
}

function itemsSection(title, list, opts, addButtons) {
  return h(
    'div',
    null,
    h('h2', null, `${title} (${list.length})`, h('span', { class: 'spacer' }), list.length ? h('button', { class: 'icon-btn', type: 'button', onclick: () => (list.forEach((x) => OPEN_ITEMS.add(x)), rerender()) }, 'Desplegar todo') : null, list.length ? h('button', { class: 'icon-btn', type: 'button', onclick: () => (list.forEach((x) => OPEN_ITEMS.delete(x)), rerender()) }, 'Plegar todo') : null),
    opts.locked ? h('p', { class: 'locked-note' }, 'Traducción: se traducen los textos (y, si hace falta, las salidas esperadas, p. ej. la coma decimal). Los ejercicios, su orden y sus ids se deciden en el idioma base.') : null,
    list.map((_, i) => itemCard(list, i, opts)),
    opts.locked ? null : h('div', { class: 'hbox' }, addButtons),
  );
}

/** Comprobaciones antes de guardar (las mismas que haría el servidor, con mensajes más claros). */
function checkItems(list, variant, where, errors) {
  const seen = new Set();
  list.forEach((it, i) => {
    const w = `${where} · ${i + 1} (${it.id || 'sin id'})`;
    if (!SLUG.test(it.id ?? '')) errors.push(`${w}: el id solo admite minúsculas, números y guiones.`);
    if (seen.has(it.id)) errors.push(`${w}: id repetido.`);
    seen.add(it.id);
    const isCode = variant === 'problem' || (variant === 'lesson' && it.type === 'code');
    if (variant !== 'question' && !String(it.title ?? '').trim()) errors.push(`${w}: falta el título.`);
    if (!String(it.prompt ?? '').trim()) errors.push(`${w}: falta el enunciado.`);
    if (isCode) {
      if (!String(it.solution ?? '').trim()) errors.push(`${w}: falta la solución.`);
      if (!it.tests?.length) errors.push(`${w}: necesita al menos una prueba.`);
      for (const r of [...(it.require ?? []), ...(it.forbid ?? [])]) {
        if (!r.pattern) errors.push(`${w}: hay una regla sin expresión.`);
        try {
          new RegExp(r.pattern);
        } catch (e) {
          errors.push(`${w}: la expresión «${r.pattern}» no es válida (${e.message}).`);
        }
        if (!String(r.message ?? '').trim()) errors.push(`${w}: hay una regla sin mensaje.`);
      }
    } else {
      if ((it.options ?? []).length < 2) errors.push(`${w}: necesita al menos dos opciones.`);
      if ((it.options ?? []).some((o) => !String(o).trim())) errors.push(`${w}: hay una opción vacía.`);
      if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= (it.options ?? []).length) errors.push(`${w}: marca la respuesta correcta.`);
    }
  });
}

function showErrors(errors) {
  if (!errors.length) return false;
  toast('Revisa esto antes de guardar:', 'bad', { items: errors.slice(0, 12).concat(errors.length > 12 ? [`… y ${errors.length - 12} más`] : []) });
  return true;
}

async function afterSave(notes, what) {
  toast(`${what}.`, 'ok', {
    items: notes,
    action: S.app.estado === 'en marcha' ? { label: 'Reiniciar la app para verlo', run: () => appAction('reiniciar') } : undefined,
  });
  refreshGit();
}

// ----------------------------------------------------------------- vistas --

const VIEWS = {
  home() {
    const lessons = S.course.modules.reduce((n, m) => n + m.units.reduce((k, u) => k + u.lessons.length, 0), 0);
    const req = S.info.requisitos;
    const i = S.info;
    return [
      h('h1', null, S.course.title ?? 'Temario'),
      h('p', { class: 'muted' }, `${S.course.modules.length} módulos · ${allUnits().length} unidades · ${lessons} lecciones. Elige algo en el árbol de la izquierda para editarlo.`),
      i.unconfigured.length ? notice('warn', `Hay carpetas de idioma en content/ que el servidor no conoce: ${i.unconfigured.join(', ')}. No se sirven hasta añadir el idioma (ver docs/CONTENIDO.md, «Añadir un idioma»).`) : null,
      i.withoutFolder.length ? notice('warn', `Idiomas configurados sin carpeta en content/: ${i.withoutFolder.join(', ')} (todo se muestra en ${langIn(base())}).`) : null,
      req.produccion ? notice('bad', 'El .env de esta copia es de producción (NODE_ENV=production): el botón «Arrancar app» está desactivado. Usa el editor en tu copia local y sube los cambios con git.') : null,
      h(
        'div',
        { class: 'two' },
        h(
          'div',
          { class: 'card' },
          h('h2', { class: 'mt0' }, 'Idiomas'),
          h(
            'dl',
            { class: 'kv' },
            S.info.langs.map((l) => [
              h('dt', null, l === base() ? `${langName(l)} (base)` : langName(l)),
              h('dd', null, l === base() ? 'Idioma de referencia: aquí se crean las lecciones y los ejercicios.' : `${S.translated[l]?.lessons.length ?? 0} lecciones y ${S.translated[l]?.exams.length ?? 0} exámenes traducidos. Lo que falte se muestra en ${langIn(base())}.`),
            ]),
          ),
        ),
        h(
          'div',
          { class: 'card' },
          h('h2', { class: 'mt0' }, 'Este ordenador'),
          h(
            'dl',
            { class: 'kv' },
            h('dt', null, 'Node.js'),
            h('dd', null, req.nodeOk ? `✓ ${req.node}` : `✗ ${req.node} (hace falta 22.13 o superior)`),
            h('dt', null, 'Java'),
            h('dd', null, req.java ? `✓ ${req.java}` : '✗ No encontrado: la app arranca, pero no podrá ejecutar código ni probar soluciones. Instala un JDK 21.'),
            h('dt', null, 'App en local'),
            h('dd', null, req.url),
            h('dt', null, 'Git'),
            h('dd', null, S.git.available ? `${S.git.files.length} ficheros de content/ con cambios sin subir` : 'No es un repositorio git (o git no está instalado)'),
          ),
          h('div', { class: 'mt12' }, h('button', { class: 'btn ghost', type: 'button', onclick: validateAll }, 'Comprobar que el temario carga')),
        ),
      ),
      h(
        'div',
        { class: 'card' },
        h('h2', { class: 'mt0' }, 'Cómo se trabaja'),
        h(
          'ol',
          { class: 'home-steps' },
          h('li', null, 'Edita o añade lecciones, ejercicios y exámenes, y pulsa ', h('strong', null, 'Guardar'), '. Antes de escribir se comprueba que el temario carga como lo cargaría el servidor; si no, no se guarda nada.'),
          h('li', null, h('strong', null, 'Arrancar app'), ' instala las dependencias, compila la web si hace falta y la abre en local. Tras guardar, «Reiniciar» para ver los cambios: el temario se carga al arrancar.'),
          h('li', null, h('strong', null, '▶ Probar solución'), ' (en cada ejercicio) o ', h('strong', null, 'Registro → Verificar soluciones'), ' comprueban que cada solución pasa sus pruebas y el código inicial no.'),
          h('li', null, 'Si una lección tiene diagramas ```plantuml, ', h('strong', null, 'Registro → Diagramas'), ' los dibuja (necesita Java y PlantUML en tools/plantuml).'),
          h('li', null, 'Sube los cambios: ', h('code', null, 'git add content && git commit -m "…" && git push'), '. En el servidor: ', h('code', null, 'deploy\\windows\\actualizar.ps1'), ' (como administrador) hace el pull, comprueba el temario y reinicia el servicio.'),
        ),
      ),
    ];
  },

  module() {
    const v = S.view;
    v.est ??= { course: clone(S.course), tr: clone(S.tr) };
    const mod = v.est.course.modules.find((m) => m.id === v.id);
    if (!mod) return [h('p', null, 'Ese módulo ya no existe.')];
    const L = S.lang;
    const isBase = L === base();
    let form;
    if (isBase) {
      form = h(
        'div',
        { class: 'card' },
        h(
          'div',
          { class: 'grid' },
          field('Id', mod, 'id', { readOnly: !v.isNew, cls: 'mono', help: v.isNew ? 'Minúsculas, números y guiones. No se puede cambiar después.' : 'Fijo.', onchange: (x) => (v.id = x) }),
          field('Código', mod, 'code', { optional: true, help: 'P. ej. 0485, o «+» para las actividades extra.' }),
          select('Tipo', mod, 'kind', { curriculum: 'Temario oficial (unidades «UT»)', extra: 'Actividades extra (unidades «Bloque»)' }, { onchange: (k) => (k === 'curriculum' ? delete mod.kind : null) }),
        ),
        h('div', { class: 'grid' }, field('Título', mod, 'title'), field('Nombre corto', mod, 'short', { optional: true, help: 'P. ej. PROG' }), field('Pestaña de la barra lateral', mod, 'tab', { optional: true, help: 'Opcional: nombre aún más corto.' })),
        field('Descripción', mod, 'description', { kind: 'text', optional: true }),
      );
    } else {
      const t = ((v.est.tr[L].modules ??= {})[mod.id] ??= {});
      form = h(
        'div',
        { class: 'card' },
        h('div', { class: 'grid' }, field('Título', t, 'title', { optional: true, placeholder: mod.title }), field('Nombre corto', t, 'short', { optional: true, placeholder: mod.short }), field('Pestaña', t, 'tab', { optional: true, placeholder: mod.tab })),
        field('Descripción', t, 'description', { kind: 'text', optional: true, placeholder: mod.description }),
        h('p', { class: 'help' }, `Lo que dejes vacío se muestra en ${langIn(base())}.`),
      );
    }
    return [
      h('div', { class: 'crumbs' }, 'Módulo'),
      h('h1', null, mod.title || 'Módulo nuevo'),
      langTabs(),
      form,
      isBase
        ? [
            h('h2', null, `Unidades (${mod.units.length})`),
            h(
              'ul',
              { class: 'list-plain card' },
              mod.units.length
                ? mod.units.map((u, i) =>
                    h(
                      'li',
                      null,
                      h('span', { class: 'label grow' }, `${unitLabel(mod, u)} · ${u.title}`),
                      u.status === 'draft' ? h('span', { class: 'tag draft' }, 'borrador') : null,
                      h('button', { class: 'icon-btn', type: 'button', disabled: i === 0, onclick: () => (moveIn(mod.units, i, -1), setDirty(), rerender()) }, '↑'),
                      h('button', { class: 'icon-btn', type: 'button', disabled: i === mod.units.length - 1, onclick: () => (moveIn(mod.units, i, 1), setDirty(), rerender()) }, '↓'),
                      h('button', { class: 'btn ghost small', type: 'button', onclick: () => go({ kind: 'unit', id: u.id, est: v.est, dirty: v.dirty }, { force: true }) }, 'Abrir'),
                    ),
                  )
                : h('li', { class: 'muted' }, 'Sin unidades todavía.'),
            ),
            h('button', { class: 'btn ghost', type: 'button', onclick: () => newUnit(mod.id) }, '+ Nueva unidad'),
          ]
        : null,
      actionBar([
        h('button', { class: 'btn', type: 'button', onclick: saveStructure }, 'Guardar'),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => go(S.course.modules.some((m) => m.id === v.id) ? { kind: 'module', id: v.id } : { kind: 'home' }) }, 'Descartar cambios'),
        h('button', { class: 'btn danger', type: 'button', onclick: () => deleteModule(mod) }, 'Eliminar módulo'),
      ]),
    ];
  },

  unit() {
    const v = S.view;
    v.est ??= { course: clone(S.course), tr: clone(S.tr) };
    let mod;
    let unit;
    for (const m of v.est.course.modules) for (const u of m.units) if (u.id === v.id) [mod, unit] = [m, u];
    if (!unit) return [h('p', null, 'Esa unidad ya no existe.')];
    const L = S.lang;
    const saved = S.course.modules.some((m) => m.units.some((u) => u.id === unit.id));
    let form;
    if (L === base()) {
      form = h(
        'div',
        { class: 'card' },
        h(
          'div',
          { class: 'grid' },
          field('Id', unit, 'id', { readOnly: !v.isNew, cls: 'mono', help: v.isNew ? 'P. ej. extra-02. No se puede cambiar después.' : 'Fijo.', onchange: (x) => (v.id = x) }),
          field('Número', unit, 'number', { kind: 'number', help: mod.kind === 'extra' ? 'Sale como «Bloque N».' : 'Sale como «UTN».' }),
          select('Estado', unit, 'status', STATUS_LABEL),
          mod.kind === 'extra' ? null : field('Resultados de aprendizaje', unit, 'ra', { optional: true, placeholder: 'RA1, RA2' }),
        ),
        field('Título', unit, 'title'),
        field('Descripción', unit, 'description', { kind: 'text', optional: true }),
        unit.status === 'draft' ? h('p', { class: 'help' }, 'En borrador la unidad sale como «próximamente», solo con los títulos.') : null,
      );
    } else {
      const t = ((v.est.tr[L].units ??= {})[unit.id] ??= {});
      form = h('div', { class: 'card' }, field('Título', t, 'title', { optional: true, placeholder: unit.title }), field('Descripción', t, 'description', { kind: 'text', optional: true, placeholder: unit.description }), h('p', { class: 'help' }, `Lo que dejes vacío se muestra en ${langIn(base())}. Los títulos de las lecciones se traducen en cada lección.`));
    }
    const blocked = !saved || v.dirty;
    const why = !saved ? 'Guarda primero la unidad.' : 'Guarda o descarta antes los cambios de la unidad.';
    return [
      h('div', { class: 'crumbs' }, mod.title),
      h('h1', null, `${unitLabel(mod, unit)} · ${unit.title || 'unidad nueva'}`),
      langTabs(),
      form,
      h('h2', null, `Lecciones (${unit.lessons.length})`),
      h(
        'ul',
        { class: 'list-plain card' },
        unit.lessons.length
          ? unit.lessons.map((l, i) =>
              h(
                'li',
                null,
                h('span', { class: 'grow' }, l.title, ' ', h('code', { class: 'muted' }, l.slug ?? '')),
                h('span', { class: 'dots', title: 'Traducciones' }, others().map((lg) => h('span', { class: `dot${S.translated[lg]?.lessons.includes(l.slug) ? ' on' : ''}` }))),
                h('button', { class: 'icon-btn', type: 'button', title: 'Subir', disabled: i === 0, onclick: () => (moveIn(unit.lessons, i, -1), setDirty(), rerender()) }, '↑'),
                h('button', { class: 'icon-btn', type: 'button', title: 'Bajar', disabled: i === unit.lessons.length - 1, onclick: () => (moveIn(unit.lessons, i, 1), setDirty(), rerender()) }, '↓'),
                l.slug && saved ? h('button', { class: 'btn ghost small', type: 'button', onclick: () => go({ kind: 'lesson', slug: l.slug }) }, 'Abrir') : null,
              ),
            )
          : h('li', { class: 'muted' }, 'Sin lecciones todavía.'),
      ),
      h('div', { class: 'hbox wrap' }, h('button', { class: 'btn ghost', type: 'button', disabled: blocked, onclick: () => newLesson(unit.id) }, '+ Nueva lección'), unit.exam?.slug ? h('button', { class: 'btn ghost', type: 'button', disabled: blocked, onclick: () => go({ kind: 'exam', unitId: unit.id }) }, `📝 Abrir examen`) : h('button', { class: 'btn ghost', type: 'button', disabled: blocked, onclick: () => newExam(unit.id) }, '+ Añadir examen'), blocked ? h('span', { class: 'help' }, why) : null),
      actionBar([
        h('button', { class: 'btn', type: 'button', onclick: saveStructure }, 'Guardar'),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => go(saved ? { kind: 'unit', id: unit.id } : { kind: 'module', id: mod.id }) }, 'Descartar cambios'),
        h('button', { class: 'btn danger', type: 'button', onclick: () => deleteUnit(mod, unit) }, 'Eliminar unidad'),
      ]),
    ];
  },

  lesson() {
    const v = S.view;
    const d = v.data;
    const L = S.lang;
    const place = d.unitId ? allUnits().find((x) => x.unit.id === d.unitId) : null;
    const c = d.contenido[L];
    const baseC = d.contenido[base()];
    const states = Object.fromEntries(others().map((l) => [l, d.contenido[l].md !== null]));
    const out = [h('div', { class: 'crumbs' }, place ? `${place.mod.title} › ${unitLabel(place.mod, place.unit)} · ${place.unit.title}` : ''), h('h1', null, d.title || 'Lección nueva'), langTabs(states)];

    if (L === base()) {
      out.push(
        h(
          'div',
          { class: 'card grid' },
          field('Título', d, 'title', {
            onchange: (t) => {
              if (v.isNew && !v.slugTouched) {
                d.slug = slugify(t);
                const s = $('#slug-input');
                if (s) s.value = d.slug;
              }
            },
          }),
          v.isNew
            ? labelled('Slug (nombre de los ficheros y de la URL)', h('input', { id: 'slug-input', class: 'mono', value: d.slug, oninput: (e) => ((d.slug = e.target.value), (v.slugTouched = true), setDirty()) }), 'Minúsculas, números y guiones. No se puede cambiar después de guardar.')
            : labelled('Slug', h('input', { class: 'mono', value: d.slug, readonly: true }), 'Fijo: es el nombre de los ficheros y de la URL.'),
        ),
      );
    } else {
      out.push(h('div', { class: 'card' }, labelled('Título', h('input', { value: d.trTitles[L] ?? '', placeholder: d.title, oninput: (e) => ((d.trTitles[L] = e.target.value), setDirty()) }), `Vacío: se muestra el título en ${langIn(base())}.`)));
    }

    out.push(h('h2', null, 'Texto de la lección', h('span', { class: 'spacer' }), L !== base() && c.md !== null ? h('button', { class: 'btn ghost small', type: 'button', onclick: () => confirm(`¿Quitar la traducción del texto? Se mostrará en ${langIn(base())}.`) && ((c.md = null), setDirty(), rerender()) }, 'Quitar traducción') : null));
    if (c.md === null) {
      out.push(notice('warn', `Sin traducir: en ${langIn(L)} se muestra el texto en ${langIn(base())}.`, h('button', { class: 'btn ghost', type: 'button', onclick: () => ((c.md = baseC.md), setDirty(), rerender()) }, `Traducir (copiar el texto en ${langIn(base())} aquí)`)));
    } else {
      out.push(field('Markdown', c, 'md', { kind: 'md', help: 'Secciones con ## (sin título #). ```java-run = bloque ejecutable (con ```stdin debajo, su entrada). > **Moka:** aviso con la mascota; > **Ojo:** advertencia. ```plantuml = diagrama. La clase siempre se llama Main.' }));
    }

    if (L === base()) {
      out.push(
        itemsSection('Ejercicios', c.ejercicios, { variant: 'lesson', locked: false, lang: L }, [
          h('button', { class: 'btn ghost', type: 'button', onclick: () => addItem(c.ejercicios, newCode(nextId(c.ejercicios, `${d.slug || 'leccion'}-`))) }, '+ Ejercicio de código'),
          h('button', { class: 'btn ghost', type: 'button', onclick: () => addItem(c.ejercicios, newQuiz(nextId(c.ejercicios, `${d.slug || 'leccion'}-`))) }, '+ Pregunta de test'),
        ]),
      );
    } else if (!baseC.ejercicios.length) {
      out.push(h('h2', null, 'Ejercicios'), h('p', { class: 'muted' }, 'Esta lección no tiene ejercicios.'));
    } else if (c.ejercicios === null) {
      out.push(h('h2', null, 'Ejercicios'), notice('warn', `Sin traducir: en ${langIn(L)} se muestran los ejercicios en ${langIn(base())}.`, h('button', { class: 'btn ghost', type: 'button', onclick: () => ((c.ejercicios = clone(baseC.ejercicios)), setDirty(), rerender()) }, 'Traducir (copiar los ejercicios aquí)')));
    } else {
      const same = c.ejercicios.length === baseC.ejercicios.length && c.ejercicios.every((x, i) => x.id === baseC.ejercicios[i].id && x.type === baseC.ejercicios[i].type);
      out.push(
        same ? null : notice('warn', `Los ejercicios de ${langIn(L)} no coinciden con los de ${langIn(base())} (ids u orden). Al guardar se ajustan: los que falten se copian sin traducir y sobran se quitan.`),
        itemsSection('Ejercicios', c.ejercicios, { variant: 'lesson', locked: true, lang: L }),
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => confirm(`¿Quitar la traducción de los ejercicios? Se mostrarán en ${langIn(base())}.`) && ((c.ejercicios = null), setDirty(), rerender()) }, 'Quitar traducción de los ejercicios'),
      );
    }

    out.push(
      actionBar([
        h('button', { class: 'btn', type: 'button', onclick: saveLesson }, v.isNew ? 'Crear lección' : 'Guardar'),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => (v.isNew ? go({ kind: 'unit', id: d.unitId }) : go({ kind: 'lesson', slug: d.slug })) }, v.isNew ? 'Cancelar' : 'Descartar cambios'),
        !v.isNew && S.app.estado === 'en marcha' ? h('a', { class: 'btn ghost', href: `${S.app.url}/leccion/${d.slug}?lang=${L}`, target: '_blank', rel: 'noopener' }, 'Ver en la app') : null,
        v.isNew ? null : h('button', { class: 'btn danger', type: 'button', onclick: deleteLesson }, 'Eliminar lección'),
      ]),
    );
    return out;
  },

  exam() {
    const v = S.view;
    const d = v.data;
    const L = S.lang;
    const place = allUnits().find((x) => x.unit.id === d.unitId);
    const c = d.contenido[L];
    const baseC = d.contenido[base()];
    const states = Object.fromEntries(others().map((l) => [l, d.contenido[l] !== null]));
    const out = [h('div', { class: 'crumbs' }, place ? `${place.mod.title} › ${unitLabel(place.mod, place.unit)} · ${place.unit.title}` : ''), h('h1', null, `📝 ${d.title || 'Examen nuevo'}`), langTabs(states)];

    if (L === base()) {
      out.push(
        h(
          'div',
          { class: 'card grid' },
          field('Título en el temario', d, 'title', { help: 'El que sale en la barra lateral y en la portada.' }),
          v.isNew ? labelled('Slug', h('input', { class: 'mono', value: d.slug, oninput: (e) => ((d.slug = e.target.value), setDirty()) }), 'Normalmente, el id de la unidad. No se puede cambiar después.') : labelled('Slug', h('input', { class: 'mono', value: d.slug, readonly: true }), 'Fijo: el progreso se guarda como exam-<slug>.'),
        ),
      );
    } else {
      out.push(h('div', { class: 'card' }, labelled('Título en el temario', h('input', { value: d.trTitles[L] ?? '', placeholder: d.title, oninput: (e) => ((d.trTitles[L] = e.target.value), setDirty()) }))));
    }

    if (c === null) {
      out.push(notice('warn', `Sin traducir: en ${langIn(L)} se muestra el examen en ${langIn(base())}.`, h('button', { class: 'btn ghost', type: 'button', onclick: () => ((d.contenido[L] = clone(baseC)), setDirty(), rerender()) }, 'Traducir (copiar el examen aquí)')));
    } else {
      const locked = L !== base();
      out.push(
        h('div', { class: 'card' }, h('div', { class: 'grid' }, field('Título del examen', c, 'title'), field('Nota para aprobar (sobre 10)', c, 'passScore', { kind: 'number', optional: true, help: 'Por defecto, 5.' })), field('Introducción (Markdown)', c, 'intro', { kind: 'text', optional: true, help: 'Si hay problemas, el test vale 6 puntos y los problemas 4; si no, el test vale 10.' })),
        itemsSection('Preguntas de test', (c.questions ??= []), { variant: 'question', locked, lang: L }, [h('button', { class: 'btn ghost', type: 'button', onclick: () => addItem(c.questions, newQuiz(nextId(c.questions, 'q'), false, false)) }, '+ Pregunta')]),
        itemsSection('Problemas de código', (c.problems ??= []), { variant: 'problem', locked, lang: L }, [h('button', { class: 'btn ghost', type: 'button', onclick: () => addItem(c.problems, newCode(nextId(c.problems, `exam-${d.slug}-p`), false)) }, '+ Problema')]),
        locked ? h('button', { class: 'btn ghost small', type: 'button', onclick: () => confirm(`¿Quitar la traducción del examen? Se mostrará en ${langIn(base())}.`) && ((d.contenido[L] = null), setDirty(), rerender()) }, 'Quitar traducción del examen') : null,
      );
    }
    out.push(
      actionBar([
        h('button', { class: 'btn', type: 'button', onclick: saveExam }, v.isNew ? 'Crear examen' : 'Guardar'),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => (v.isNew ? go({ kind: 'unit', id: d.unitId }) : go({ kind: 'exam', unitId: d.unitId })) }, v.isNew ? 'Cancelar' : 'Descartar cambios'),
        !v.isNew && S.app.estado === 'en marcha' ? h('a', { class: 'btn ghost', href: `${S.app.url}/examen/${d.slug}?lang=${L}`, target: '_blank', rel: 'noopener' }, 'Ver en la app') : null,
        v.isNew ? null : h('button', { class: 'btn danger', type: 'button', onclick: deleteExam }, 'Eliminar examen'),
      ]),
    );
    return out;
  },
};

function addItem(list, item) {
  NEW.add(item);
  list.push(item);
  setDirty();
  rerender();
}

// ------------------------------------------------------------- acciones --

function newModule() {
  if (!confirmLeave()) return;
  const est = { course: clone(S.course), tr: clone(S.tr) };
  let n = 1;
  while (est.course.modules.some((m) => m.id === `modulo-${n}`)) n++;
  est.course.modules.push({ id: `modulo-${n}`, code: '', title: '', short: '', description: '', units: [] });
  go({ kind: 'module', id: `modulo-${n}`, est, isNew: true, dirty: true }, { force: true });
}

function newUnit(moduleId) {
  const keep = S.view.est && ['module', 'unit'].includes(S.view.kind);
  if (!keep && !confirmLeave()) return;
  const est = keep ? S.view.est : { course: clone(S.course), tr: clone(S.tr) };
  const mod = est.course.modules.find((m) => m.id === moduleId);
  const ids = new Set(est.course.modules.flatMap((m) => m.units.map((u) => u.id)));
  const number = Math.max(0, ...mod.units.map((u) => u.number)) + 1;
  // Mismo patrón que la última unidad del módulo (extra-01 → extra-02, prog-ut12 → prog-ut13).
  const last = mod.units.at(-1)?.id ?? `${mod.id}-01`;
  const m = /^(.*?)(\d+)$/.exec(last);
  let id = m ? `${m[1]}${String(number).padStart(m[2].length, '0')}` : `${mod.id}-${number}`;
  while (ids.has(id)) id += '-b';
  mod.units.push({ id, number, title: '', description: '', status: 'draft', lessons: [] });
  S.open.add(`m:${moduleId}`);
  go({ kind: 'unit', id, est, isNew: true, dirty: true }, { force: true });
}

function newLesson(unitId) {
  if (!confirmLeave()) return;
  const contenido = Object.fromEntries(S.info.langs.map((l) => [l, l === base() ? { md: '## Introducción\n\n', ejercicios: [] } : { md: null, ejercicios: null }]));
  const trTitles = Object.fromEntries(others().map((l) => [l, '']));
  S.lang = base();
  go({ kind: 'lesson', isNew: true, data: { slug: '', unitId, title: '', trTitles, contenido, version: null } }, { force: true });
}

function newExam(unitId) {
  if (!confirmLeave()) return;
  const place = allUnits().find((x) => x.unit.id === unitId);
  const title = `Examen ${unitLabel(place.mod, place.unit)} · ${place.unit.title}`;
  const contenido = Object.fromEntries(S.info.langs.map((l) => [l, l === base() ? { title, intro: '', passScore: 5, questions: [], problems: [] } : null]));
  S.lang = base();
  go({ kind: 'exam', isNew: true, unitId, data: { unitId, slug: unitId, title, trTitles: Object.fromEntries(others().map((l) => [l, ''])), contenido, version: null } }, { force: true });
}

async function saveStructure() {
  const v = S.view;
  const errors = [];
  for (const m of v.est.course.modules) {
    if (!SLUG.test(m.id)) errors.push(`Módulo «${m.id}»: id no válido.`);
    if (!String(m.title ?? '').trim()) errors.push(`Módulo «${m.id}»: falta el título.`);
    for (const u of m.units) {
      if (!SLUG.test(u.id)) errors.push(`Unidad «${u.id}»: id no válido.`);
      if (!String(u.title ?? '').trim()) errors.push(`Unidad «${u.id}»: falta el título.`);
      if (!Number.isInteger(u.number)) errors.push(`Unidad «${u.id}»: el número tiene que ser entero.`);
    }
  }
  if (showErrors(errors)) return;
  try {
    const r = await api('PUT', '/api/estructura', { course: v.est.course, tr: v.est.tr, version: S.version });
    setCourse(r);
    v.est = { course: clone(S.course), tr: clone(S.tr) };
    v.isNew = false;
    setDirty(false);
    renderTree();
    rerender();
    afterSave(r.notes, 'Temario guardado');
  } catch (e) {
    toast(e.message, 'bad');
  }
}

async function deleteModule(mod) {
  const n = mod.units.reduce((k, u) => k + u.lessons.length, 0);
  if (!confirm(`¿Eliminar el módulo «${mod.title}» con sus ${mod.units.length} unidades y ${n} lecciones, en todos los idiomas? Se borran sus ficheros y el progreso de los alumnos en ellos se pierde.`)) return;
  const v = S.view;
  v.est.course.modules = v.est.course.modules.filter((m) => m !== mod);
  if (!S.course.modules.some((m) => m.id === mod.id)) return go({ kind: 'home' }, { force: true });
  await saveStructure();
  if (!v.dirty) go({ kind: 'home' }, { force: true });
  else go({ kind: 'module', id: mod.id }, { force: true });
}

async function deleteUnit(mod, unit) {
  if (!confirm(`¿Eliminar «${unit.title}» con sus ${unit.lessons.length} lecciones${unit.exam ? ' y su examen' : ''}, en todos los idiomas? Se borran sus ficheros y el progreso de los alumnos en ellos se pierde.`)) return;
  const v = S.view;
  mod.units = mod.units.filter((u) => u !== unit);
  if (!S.course.modules.some((m) => m.units.some((u) => u.id === unit.id))) return go({ kind: 'module', id: mod.id, est: v.est, dirty: true }, { force: true });
  await saveStructure();
  if (!v.dirty) go({ kind: 'module', id: mod.id }, { force: true });
  else go({ kind: 'unit', id: unit.id }, { force: true });
}

async function saveLesson() {
  const v = S.view;
  const d = v.data;
  const errors = [];
  if (!String(d.title ?? '').trim()) errors.push('Falta el título.');
  if (!SLUG.test(d.slug ?? '')) errors.push('El slug solo admite minúsculas, números y guiones (p. ej. reto-palindromos).');
  for (const l of S.info.langs) {
    const ex = d.contenido[l].ejercicios;
    if (Array.isArray(ex)) checkItems(ex, 'lesson', langName(l), errors);
  }
  if (showErrors(errors)) return;
  try {
    const r = await api('PUT', `/api/leccion/${encodeURIComponent(d.slug)}`, { nueva: Boolean(v.isNew), unitId: d.unitId, title: d.title, trTitles: d.trTitles, contenido: d.contenido, version: d.version });
    setCourse(await api('GET', '/api/curso'));
    const wasNew = v.isNew;
    S.view = { kind: 'lesson', slug: r.leccion.slug, data: r.leccion };
    if (wasNew) S.open.add(`u:${d.unitId}`);
    renderTree();
    rerender();
    afterSave(r.notes, 'Lección guardada');
  } catch (e) {
    toast(e.message, 'bad');
  }
}

async function deleteLesson() {
  const d = S.view.data;
  if (!confirm(`¿Eliminar la lección «${d.title}» (${d.slug}) en todos los idiomas, con sus ${d.contenido[base()].ejercicios.length} ejercicios? El progreso de los alumnos en ellos se pierde.`)) return;
  try {
    const r = await api('DELETE', `/api/leccion/${encodeURIComponent(d.slug)}?version=${d.version}`);
    setCourse(await api('GET', '/api/curso'));
    toast(r.notes.join(' '), 'ok');
    refreshGit();
    go({ kind: 'unit', id: d.unitId }, { force: true });
  } catch (e) {
    toast(e.message, 'bad');
  }
}

async function saveExam() {
  const v = S.view;
  const d = v.data;
  const errors = [];
  if (!String(d.title ?? '').trim()) errors.push('Falta el título en el temario.');
  if (!SLUG.test(d.slug ?? '')) errors.push('El slug del examen no es válido.');
  for (const l of S.info.langs) {
    const c = d.contenido[l];
    if (!c) continue;
    if (!c.questions?.length) errors.push(`${langName(l)}: el examen necesita al menos una pregunta de test.`);
    checkItems(c.questions ?? [], 'question', `${langName(l)} · pregunta`, errors);
    checkItems(c.problems ?? [], 'problem', `${langName(l)} · problema`, errors);
  }
  if (showErrors(errors)) return;
  try {
    const r = await api('PUT', `/api/examen/${encodeURIComponent(d.unitId)}`, { nueva: Boolean(v.isNew), slug: d.slug, title: d.title, trTitles: d.trTitles, contenido: d.contenido, version: d.version });
    setCourse(await api('GET', '/api/curso'));
    S.view = { kind: 'exam', unitId: d.unitId, data: r.examen };
    renderTree();
    rerender();
    afterSave(r.notes, 'Examen guardado');
  } catch (e) {
    toast(e.message, 'bad');
  }
}

async function deleteExam() {
  const d = S.view.data;
  if (!confirm(`¿Eliminar el examen «${d.title}» en todos los idiomas? Las notas de los alumnos en él se pierden.`)) return;
  try {
    const r = await api('DELETE', `/api/examen/${encodeURIComponent(d.unitId)}?version=${d.version}`);
    setCourse(await api('GET', '/api/curso'));
    toast(r.notes.join(' '), 'ok');
    refreshGit();
    go({ kind: 'unit', id: d.unitId }, { force: true });
  } catch (e) {
    toast(e.message, 'bad');
  }
}

async function validateAll() {
  try {
    const r = await api('POST', '/api/validar');
    if (r.ok) toast(`El temario carga bien: ${r.stats.lecciones} lecciones, ${r.stats.ejercicios} ejercicios y ${r.stats.examenes} exámenes.`, 'ok', { items: Object.entries(r.missing).filter(([, m]) => m.length).map(([l, m]) => `${langName(l)}: ${m.length} ficheros sin traducir`) });
    else toast(`El temario no carga: ${r.error}`, 'bad');
  } catch (e) {
    toast(e.message, 'bad');
  }
}

// ---------------------------------------------------- app local y registro --

const BUSY = ['instalando', 'compilando', 'arrancando'];

function renderAppState() {
  const a = S.app;
  const pill = $('#app-pill');
  pill.textContent = `App: ${a.estado}${a.paso ? ` · ${a.paso}` : ''}`;
  pill.className = `pill ${a.estado === 'en marcha' ? 'ok' : BUSY.includes(a.estado) ? 'busy' : a.estado === 'error' ? 'bad' : ''}`;
  const btn = $('#btn-app');
  const prod = S.info?.requisitos.produccion;
  btn.disabled = BUSY.includes(a.estado) || prod;
  btn.title = prod ? 'Desactivado: el .env de esta copia es de producción.' : 'npm install, npm run build (si hace falta) y npm run dev';
  btn.textContent = a.estado === 'en marcha' ? 'Parar app' : BUSY.includes(a.estado) ? 'Arrancando…' : 'Arrancar app';
  $('#btn-abrir').disabled = a.estado !== 'en marcha';
  const busyUi = document.activeElement?.tagName === 'SELECT' && document.activeElement.closest('#drawer');
  if (!$('#drawer').hidden && !busyUi) renderDrawer();
}

async function appAction(what) {
  try {
    S.app = { ...S.app, ...(await api('POST', `/api/app/${what}`)) };
    if (what !== 'parar') openDrawer('app');
  } catch (e) {
    toast(e.message, 'bad');
  }
  renderAppState();
}

async function poll() {
  try {
    const r = await api('GET', '/api/app');
    const was = S.app.estado;
    S.tareas = r.tareas;
    delete r.tareas;
    S.app = r;
    if (was !== r.estado && r.estado === 'en marcha') toast('La app está en marcha.', 'ok', { action: { label: 'Abrir la web', run: () => window.open(S.app.url, '_blank', 'noopener') } });
    if (was !== r.estado && r.estado === 'error') toast(r.error ?? 'La app se ha parado.', 'bad');
    renderAppState();
    if (['lesson', 'exam'].includes(S.view.kind) && was !== r.estado && (was === 'en marcha' || r.estado === 'en marcha')) rerender();
  } catch {
    /* el editor se ha cerrado */
  }
}

async function refreshGit() {
  try {
    S.git = await api('GET', '/api/git');
    $('#btn-git').textContent = S.git.available ? `Cambios: ${S.git.files.length}` : 'Sin git';
    if (!$('#drawer').hidden && S.drawerTab === 'git') renderDrawer();
  } catch {
    /* nada */
  }
}

function openDrawer(tab) {
  S.drawerTab = tab ?? S.drawerTab;
  $('#drawer').hidden = false;
  renderDrawer();
}

function renderDrawer() {
  document.querySelectorAll('.drawer-tabs [data-tab]').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === S.drawerTab));
  const body = $('#drawer-body');
  const atBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 30;
  const logPre = (lines) => h('pre', { class: 'log' }, lines.join('\n') || '(vacío)');
  let content;
  if (S.drawerTab === 'app') {
    const a = S.app;
    content = [
      h(
        'div',
        { class: 'drawer-bar' },
        h('strong', null, `Estado: ${a.estado}`),
        a.paso ? h('span', { class: 'muted' }, a.paso) : null,
        a.error ? h('span', { class: 'txt-bad' }, a.error) : null,
        h('span', { class: 'spacer' }),
        h('button', { class: 'btn ghost small', type: 'button', disabled: a.estado !== 'en marcha', onclick: () => appAction('reiniciar') }, 'Reiniciar'),
        h('span', { class: 'muted' }, a.url),
      ),
      logPre(a.log),
    ];
  } else if (S.drawerTab === 'git') {
    content = [
      h('div', { class: 'drawer-bar' }, h('strong', null, S.git.available ? `${S.git.files.length} ficheros de content/ con cambios` : 'Esta carpeta no es un repositorio git.'), h('span', { class: 'spacer' }), h('button', { class: 'btn ghost small', type: 'button', onclick: refreshGit }, 'Actualizar')),
      S.git.files.length ? h('pre', { class: 'log' }, S.git.files.map((f) => `${f.estado.padEnd(3)}${f.fichero}`).join('\n')) : null,
      h('p', { class: 'help' }, 'Para publicarlos: git add content && git commit -m "Actividades nuevas" && git push. En el servidor, como administrador: deploy\\windows\\actualizar.ps1.'),
    ];
  } else {
    const t = S.tareas[S.drawerTab] ?? { estado: 'parada', log: [] };
    const isVer = S.drawerTab === 'verificar';
    const langSel = h('select', { id: 'ver-lang' }, h('option', { value: '' }, 'Todos los idiomas'), S.info.langs.map((l) => h('option', { value: l }, langName(l))));
    const unitSel = h('select', { id: 'ver-unit' }, h('option', { value: '' }, 'Todas las unidades'), allUnits().filter(({ unit }) => unit.status === 'published').map(({ mod, unit }) => h('option', { value: unit.id }, `${unitLabel(mod, unit)} · ${unit.title}`)));
    if (S.view.kind === 'lesson' || S.view.kind === 'exam') {
      const uid = S.view.kind === 'exam' ? S.view.unitId : S.view.data?.unitId;
      if (uid) unitSel.value = uid;
      langSel.value = S.lang;
    }
    content = [
      h(
        'div',
        { class: 'drawer-bar' },
        isVer ? [langSel, unitSel] : null,
        h(
          'button',
          {
            class: 'btn small',
            type: 'button',
            disabled: t.estado === 'en marcha',
            onclick: async () => {
              const idioma = isVer ? $('#ver-lang').value : undefined;
              const unidad = isVer ? $('#ver-unit').value : undefined;
              if (unidad && !idioma) return toast('Para una unidad concreta, elige también el idioma.', 'warn');
              try {
                S.tareas = await api('POST', `/api/tarea/${S.drawerTab}`, { idioma, unidad });
                renderDrawer();
              } catch (e) {
                toast(e.message, 'bad');
              }
            },
          },
          t.estado === 'en marcha' ? 'En marcha…' : isVer ? 'Verificar' : 'Dibujar diagramas',
        ),
        h('span', { class: 'muted' }, isVer ? 'Comprueba que cada solución pasa sus pruebas y el código inicial no. Necesita la app en marcha.' : 'Genera los SVG de los bloques ```plantuml que falten. Necesita Java y PlantUML en tools/plantuml.'),
        h('span', { class: 'spacer' }),
        h('strong', { class: t.estado === 'bien' ? 'txt-ok' : t.estado === 'error' ? 'txt-bad' : '' }, t.estado),
      ),
      logPre(t.log),
    ];
  }
  const sel = { lang: $('#ver-lang')?.value, unit: $('#ver-unit')?.value };
  fill(body, ...content);
  if (sel.lang !== undefined && $('#ver-lang')) $('#ver-lang').value = sel.lang;
  if (sel.unit !== undefined && $('#ver-unit')) $('#ver-unit').value = sel.unit;
  if (atBottom) body.scrollTop = body.scrollHeight;
}

// ---------------------------------------------------------------- inicio --

async function init() {
  const m = /[#&]t=([\w-]+)/.exec(location.hash);
  if (m) {
    sessionStorage.setItem('aj-editor-token', m[1]);
    history.replaceState(null, '', location.pathname);
  }
  S.token = sessionStorage.getItem('aj-editor-token') ?? '';
  try {
    S.info = await api('GET', '/api/info');
  } catch (e) {
    fill($('#main'), h('h1', null, 'No puedo abrir el editor'), h('p', null, e.status === 401 ? 'Ábrelo con la dirección que escribe la ventana del editor al arrancar (lleva un token).' : e.message));
    return;
  }
  setCourse(S.info);
  S.git = S.info.git;
  S.lang = base();
  fill($('#langs'), 
    ...S.info.langs.map((l) => h('span', { class: `lang-chip${l === base() ? ' base' : ''}`, title: l === base() ? 'Idioma base' : 'Traducción' }, l)),
    ...S.info.unconfigured.map((l) => h('span', { class: 'lang-chip warn', title: 'Carpeta en content/ que el servidor no conoce' }, `${l}?`)),
  );
  $('#btn-git').textContent = S.git.available ? `Cambios: ${S.git.files.length}` : 'Sin git';
  $('#btn-git').onclick = () => (refreshGit(), openDrawer('git'));
  $('#btn-app').onclick = () => appAction(S.app.estado === 'en marcha' ? 'parar' : 'arrancar');
  $('#btn-abrir').onclick = () => window.open(S.app.url, '_blank', 'noopener');
  $('#btn-log').onclick = () => ($('#drawer').hidden ? openDrawer() : ($('#drawer').hidden = true));
  $('#drawer-close').onclick = () => ($('#drawer').hidden = true);
  document.querySelectorAll('.drawer-tabs [data-tab]').forEach((b) => (b.onclick = () => openDrawer(b.dataset.tab)));
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      document.activeElement?.blur?.();
      ({ module: saveStructure, unit: saveStructure, lesson: saveLesson, exam: saveExam })[S.view.kind]?.();
    }
  });
  window.addEventListener('beforeunload', (e) => {
    if (S.view.dirty) e.preventDefault();
  });
  renderTree();
  renderMain(true);
  await poll();
  setInterval(poll, 1500);
  setInterval(refreshGit, 15000);
}

init();
