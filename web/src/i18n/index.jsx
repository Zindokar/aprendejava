import es from './es.js';
import en from './en.js';
import ptBR from './pt-BR.js';

/** Idiomas de la interfaz. Para añadir uno: su diccionario aquí y su código en server/src/i18n.mjs. */
export const LANGS = [
  { code: 'es', label: 'Español', short: 'ES', locale: 'es-ES' },
  { code: 'en', label: 'English', short: 'EN', locale: 'en-US' },
  { code: 'pt-BR', label: 'Português (Brasil)', short: 'PT', locale: 'pt-BR' },
];
const DICTS = { es, en, 'pt-BR': ptBR };
const KEY = 'aj-lang';
const known = (code) => LANGS.some((l) => l.code === code);

/** Idioma de esta visita: ?lang= en la URL, el elegido antes o el del navegador. Fijo hasta recargar. */
function detect() {
  try {
    const url = new URL(window.location.href);
    const fromUrl = url.searchParams.get('lang');
    if (fromUrl !== null) {
      url.searchParams.delete('lang');
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
      if (known(fromUrl)) {
        localStorage.setItem(KEY, fromUrl);
        return fromUrl;
      }
    }
    const saved = localStorage.getItem(KEY);
    if (known(saved)) return saved;
  } catch {
    /* almacenamiento no disponible */
  }
  for (const pref of navigator.languages ?? [navigator.language ?? '']) {
    const p = pref.toLowerCase();
    if (p.startsWith('es')) return 'es';
    if (p.startsWith('pt')) return 'pt-BR';
    if (p.startsWith('en')) return 'en';
  }
  return 'es';
}

export const LANG = detect();
export const LOCALE = LANGS.find((l) => l.code === LANG).locale;
document.documentElement.lang = LANG;

/** Texto de la interfaz. Las {variables} se sustituyen por los valores de `vars`. */
export function t(key, vars) {
  const text = DICTS[LANG][key] ?? es[key] ?? key;
  return vars ? text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? '')) : text;
}

/** Nombre corto de una unidad: «UT3» en los módulos del temario, «Bloque 3» en las actividades extra. */
export const unitLabel = (moduleKind, n) => t(moduleKind === 'extra' ? 'blockShort' : 'unitShort', { n });

/** Cambia de idioma: se guarda la elección y se recarga, para pedir todo el contenido en él. */
export function setLang(code) {
  if (!known(code) || code === LANG) return;
  try {
    localStorage.setItem(KEY, code);
  } catch {
    /* nada */
  }
  window.location.reload();
}

/** Clave de borrador: el código inicial cambia con el idioma, así que cada idioma guarda el suyo. */
export const draftKey = (name) => (LANG === 'es' ? `aj:${name}` : `aj:${LANG}:${name}`);

/** Texto con marcas mínimas: **negrita**, `código` y [[tecla]]. Devuelve nodos React (nunca HTML). */
export function rich(key, vars) {
  return t(key, vars)
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[\[[^\]]+\]\])/)
    .map((part, i) => {
      if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
      if (part.startsWith('[[')) return <kbd key={i}>{part.slice(2, -2)}</kbd>;
      return part;
    });
}

export function LangSwitch() {
  return (
    <div className="lang-switch" role="group" aria-label={t('language')}>
      {LANGS.map((l) => (
        <button key={l.code} type="button" className={l.code === LANG ? 'is-active' : ''} aria-pressed={l.code === LANG} title={l.label} lang={l.code} onClick={() => setLang(l.code)}>
          {l.short}
        </button>
      ))}
    </div>
  );
}
