// Arranca runner + servidor en local. Genera .env con secretos aleatorios si no existe.
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(root, '.env');

if (!fs.existsSync(envFile)) {
  const secret = () => randomBytes(32).toString('base64url');
  const env = fs
    .readFileSync(path.join(root, '.env.example'), 'utf8')
    .replace(/^APP_SECRET=.*$/m, `APP_SECRET=${secret()}`)
    .replace(/^RUNNER_TOKEN=.*$/m, `RUNNER_TOKEN=${secret()}`)
    .replace(/^DEV_LOGIN=.*$/m, 'DEV_LOGIN=1');
  fs.writeFileSync(envFile, env);
  console.log('[dev] .env creado con secretos aleatorios (driver "process", solo desarrollo).');
}

const children = ['runner/src/index.mjs', 'server/src/index.mjs'].map((entry) =>
  spawn(process.execPath, [path.join(root, entry)], { cwd: root, stdio: 'inherit' }),
);
const stop = () => children.forEach((c) => c.kill());
children.forEach((c) => c.on('exit', (code) => { stop(); process.exitCode = code ?? 0; }));
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
