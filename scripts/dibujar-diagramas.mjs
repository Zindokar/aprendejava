// Dibuja los bloques ```plantuml de las lecciones en content/diagramas/<hash>.svg.
//
//   node scripts/dibujar-diagramas.mjs            dibuja los que falten y borra los que ya no se usan
//   node scripts/dibujar-diagramas.mjs --todos    los redibuja todos
//
// Necesita Java y el jar de PlantUML (tools/plantuml/plantuml-mit-<versión>.jar, o PLANTUML_JAR).
// Los SVG se suben al repositorio: el servidor no ejecuta PlantUML.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PLANTUML_BLOCK, diagramHash, diagramSource } from '../server/src/diagramas.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');
const outDir = path.join(contentDir, 'diagramas');
const todos = process.argv.includes('--todos');

function findJar() {
  if (process.env.PLANTUML_JAR) return process.env.PLANTUML_JAR;
  const dir = path.join(root, 'tools', 'plantuml');
  const jar = fs.existsSync(dir) && fs.readdirSync(dir).filter((f) => /^plantuml.*\.jar$/.test(f)).sort().pop();
  if (!jar) throw new Error('No encuentro PlantUML: descárgalo en tools/plantuml/ o define PLANTUML_JAR.');
  return path.join(dir, jar);
}

function findJava() {
  const tools = path.join(root, 'tools');
  const jdk = fs.existsSync(tools) && fs.readdirSync(tools).find((f) => f.startsWith('jdk-'));
  if (jdk) {
    const exe = path.join(tools, jdk, 'bin', process.platform === 'win32' ? 'java.exe' : 'java');
    if (fs.existsSync(exe)) return exe;
  }
  return 'java';
}

// 1. Todos los diagramas: lecciones y enunciados de ejercicios y exámenes, de todos los idiomas
const diagrams = new Map(); // hash -> { src, where }
function collect(text, where) {
  for (const m of text.replace(/\r\n/g, '\n').matchAll(PLANTUML_BLOCK)) {
    const hash = diagramHash(m[2]);
    if (!diagrams.has(hash)) diagrams.set(hash, { src: m[2], where });
  }
}
for (const lang of fs.readdirSync(contentDir)) {
  for (const sub of ['lessons', 'exams']) {
    const dir = path.join(contentDir, lang, sub);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      const where = `${lang}/${sub}/${file}`;
      if (file.endsWith('.md')) collect(fs.readFileSync(path.join(dir, file), 'utf8'), where);
      else if (file.endsWith('.mjs')) {
        const mod = (await import(pathToFileURL(path.join(dir, file)))).default;
        const items = Array.isArray(mod) ? mod : [...(mod.questions ?? []), ...(mod.problems ?? [])];
        for (const item of items) if (typeof item.prompt === 'string') collect(item.prompt, where);
      }
    }
  }
}

fs.mkdirSync(outDir, { recursive: true });
const pending = [...diagrams].filter(([hash]) => todos || !fs.existsSync(path.join(outDir, `${hash}.svg`)));

// 2. Dibujar los que falten, en una sola llamada a PlantUML
if (pending.length) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'aj-diagramas-'));
  for (const [hash, { src }] of pending) fs.writeFileSync(path.join(tmp, `${hash}.puml`), diagramSource(src));
  const r = spawnSync(
    findJava(),
    [
      '-Djava.awt.headless=true',
      '-DPLANTUML_SECURITY_PROFILE=SANDBOX', // sin !include de ficheros ni URL
      '-jar',
      findJar(),
      '-tsvg',
      '-charset',
      'UTF-8',
      '-o',
      outDir,
      ...pending.map(([hash]) => path.join(tmp, `${hash}.puml`)),
    ],
    { encoding: 'utf8' },
  );
  fs.rmSync(tmp, { recursive: true, force: true });
  // Las líneas que da PlantUML cuentan la cabecera del tema: se traducen a líneas del diagrama.
  const offset = diagramSource('').split('\n').length - 3;
  const failed = new Map();
  for (const m of `${r.stdout}\n${r.stderr}`.matchAll(/Error line (\d+) in file: .*?([0-9a-f]{20})\.puml/g)) {
    failed.set(m[2], Number(m[1]) - offset);
  }
  // PlantUML dibuja los errores de sintaxis como una imagen: no se puede quedar ninguna.
  let errors = 0;
  for (const [hash, { where }] of pending) {
    const file = path.join(outDir, `${hash}.svg`);
    const svg = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
    if (!svg || failed.has(hash) || /Syntax Error\?|An error has occured/.test(svg)) {
      const line = failed.get(hash);
      console.error(`Error en un diagrama de ${where}${line ? ` (línea ${line} del diagrama, sin contar @startuml)` : ''}`);
      fs.rmSync(file, { force: true });
      errors++;
      continue;
    }
    // Sin la instrucción de procesamiento ni el fondo blanco por defecto
    fs.writeFileSync(file, svg.replace(/<\?plantuml[^?]*\?>/, '').replace(/background:#FFFFFF;/, ''));
  }
  if (errors) process.exit(1);
}

// 3. Borrar los que ya no usa ninguna lección
let removed = 0;
for (const f of fs.readdirSync(outDir)) {
  if (f.endsWith('.svg') && !diagrams.has(f.slice(0, -4))) {
    fs.rmSync(path.join(outDir, f));
    removed++;
  }
}
console.log(`Diagramas: ${diagrams.size} en el contenido, ${pending.length} dibujados, ${removed} borrados.`);
