// Copia de seguridad de la base de datos (usuarios, sesiones y progreso).
//   node scripts/copia-seguridad.mjs <carpeta-destino> [copias-a-conservar=12]
// Usa la API de copia en línea de SQLite: la copia es coherente aunque el servidor esté
// escribiendo. Después comprueba la integridad de la copia y borra las más antiguas.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync, backup } from 'node:sqlite';

const root = path.resolve(import.meta.dirname, '..');
try {
  process.loadEnvFile(path.join(root, '.env'));
} catch {
  // sin .env: ruta por defecto
}
const source = path.resolve(root, process.env.DB_FILE || './data/aprendejava.db');
const destDir = process.argv[2];
const keep = Number.parseInt(process.argv[3] ?? '12', 10);
if (!destDir || !(keep > 0)) {
  console.error('uso: node scripts/copia-seguridad.mjs <carpeta-destino> [copias-a-conservar]');
  process.exit(2);
}

fs.mkdirSync(destDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
const dest = path.join(destDir, `aprendejava-${stamp}.db`);

const db = new DatabaseSync(source, { readOnly: true });
await backup(db, dest);
db.close();

// La copia hereda el modo WAL; se pasa a un único fichero, sin -wal ni -shm al lado.
const copy = new DatabaseSync(dest);
copy.exec('PRAGMA journal_mode = DELETE');
const check = copy.prepare('PRAGMA integrity_check').get().integrity_check;
const users = copy.prepare('SELECT count(*) AS n FROM users').get().n;
copy.close();
if (check !== 'ok') {
  console.error(`La copia ${dest} no supera la comprobación de integridad: ${check}`);
  process.exit(1);
}

const old = fs
  .readdirSync(destDir)
  .filter((f) => /^aprendejava-\d{8}-\d{6}\.db$/.test(f))
  .sort()
  .slice(0, -keep);
for (const f of old) fs.rmSync(path.join(destDir, f));

console.log(`${new Date().toISOString()} copia ${dest} (${fs.statSync(dest).size} bytes, ${users} usuarios, integridad ok); ${old.length} antiguas borradas.`);
