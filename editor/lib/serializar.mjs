// Convierte los datos de un fichero de ejercicios o de examen otra vez en código JavaScript
// (content/<idioma>/lessons/<slug>.exercises.mjs, content/<idioma>/exams/<slug>.mjs).
//
// Los ficheros se leen ejecutándolos (import) y se escriben con esta función. Lo que se conserva
// son los datos, no la forma: las constantes locales (const starter = ...) se escriben en su
// sitio y los comentarios de JavaScript se pierden. El código Java va con la etiqueta java`...`
// cuando se puede (sin comillas que escapar), y los fragmentos compartidos (content/_*.mjs, como
// CREAR_TIENDA) se vuelven a escribir como ${CREAR_TIENDA} con su import.

/** Campos que son código Java: se escriben con java`...`. */
const CODE_KEYS = new Set(['starter', 'solution']);
const IDENT = /^[A-Za-z_$][\w$]*$/;
const INLINE_MAX = 110;

/** Cadena JavaScript entre comillas simples. */
export function quote(s) {
  let out = "'";
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (ch === "'") out += "\\'";
    else if (ch === '\\') out += '\\\\';
    else if (ch === '\n') out += '\\n';
    else if (ch === '\r') out += '\\r';
    else if (ch === '\t') out += '\\t';
    else if (c < 0x20 || c === 0x7f || c === 0x2028 || c === 0x2029) out += `\\u${c.toString(16).padStart(4, '0')}`;
    else out += ch;
  }
  return out + "'";
}

/**
 * java`...` para un texto de código, o null si no se puede escribir así. Es una plantilla «en
 * bruto» (String.raw): no admite comillas invertidas, «${» suelto, retornos de carro ni una
 * barra invertida justo antes del cierre.
 */
function javaTemplate(code, shared) {
  let body = code;
  const used = [];
  // Primero los fragmentos más largos, por si uno contuviera a otro.
  for (const { name, value } of [...shared].sort((a, b) => b.value.length - a.value.length)) {
    if (value.length >= 20 && body.includes(value)) {
      body = body.split(value).join(`\u0000${name}\u0000`);
      used.push(name);
    }
  }
  if (/[`\r]|\$\{/.test(body) || body.endsWith('\\')) return null;
  // Lo que queda alrededor de cada ${NOMBRE} tampoco puede acabar en barra invertida.
  if (/\\\u0000/.test(body)) return null;
  const text = body.replace(/\u0000(\w+)\u0000/g, '${$1}');
  return { text: `java\`\n${text}\``, used };
}

function isPlain(v) {
  return v === null || ['string', 'number', 'boolean'].includes(typeof v);
}

/**
 * Serializa los datos. `shared` es la lista de fragmentos compartidos { name, value, from }.
 * Devuelve el texto completo del módulo.
 */
export function serializeModule(data, shared = []) {
  const imports = new Map(); // nombre -> fichero
  let usesJava = false;

  const key = (k) => (IDENT.test(k) ? k : quote(k));

  function value(v, indent, k) {
    if (v === undefined) return undefined;
    if (v === null) return 'null';
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) throw new Error(`Número no válido en ${k}`);
      return String(v);
    }
    if (typeof v === 'boolean') return String(v);
    if (typeof v === 'string') {
      if (CODE_KEYS.has(k)) {
        const t = javaTemplate(v, shared);
        if (t) {
          usesJava = true;
          for (const name of t.used) imports.set(name, shared.find((s) => s.name === name).from);
          return t.text;
        }
      }
      return quote(v);
    }
    if (Array.isArray(v)) {
      if (!v.length) return '[]';
      if (v.every(isPlain)) {
        const inline = `[${v.map((x) => value(x, '', null)).join(', ')}]`;
        if (inline.length + indent.length < INLINE_MAX && !inline.includes('\n')) return inline;
      }
      const inner = indent + '  ';
      return `[\n${v.map((x) => `${inner}${value(x, inner, null)},\n`).join('')}${indent}]`;
    }
    if (typeof v === 'object') {
      const entries = Object.entries(v).filter(([, x]) => x !== undefined);
      if (!entries.length) return '{}';
      // Los objetos pequeños de valores simples (un test, una regla) van en una línea.
      if (entries.every(([kk, x]) => isPlain(x) && !CODE_KEYS.has(kk))) {
        return `{ ${entries.map(([kk, x]) => `${key(kk)}: ${value(x, '', kk)}`).join(', ')} }`;
      }
      const inner = indent + '  ';
      const lines = entries.map(([kk, x]) => {
        const sv = value(x, inner, kk);
        // Los textos largos van en la línea siguiente, como en los ficheros escritos a mano.
        if (typeof x === 'string' && !sv.startsWith('java`') && sv.length + inner.length + kk.length > INLINE_MAX) {
          return `${inner}${key(kk)}:\n${inner}  ${sv},\n`;
        }
        return `${inner}${key(kk)}: ${sv},\n`;
      });
      return `{\n${lines.join('')}${indent}}`;
    }
    throw new Error(`Tipo de dato no admitido en ${k ?? 'la lista'}: ${typeof v}`);
  }

  const body = value(data, '', null);
  const head = [];
  if (usesJava) head.push("import { java } from '../../_helpers.mjs';");
  const byFile = new Map();
  for (const [name, from] of imports) byFile.set(from, [...(byFile.get(from) ?? []), name]);
  for (const [from, names] of byFile) head.push(`import { ${names.sort().join(', ')} } from '../../${from}';`);
  return `${head.length ? head.join('\n') + '\n\n' : ''}export default ${body};\n`;
}
