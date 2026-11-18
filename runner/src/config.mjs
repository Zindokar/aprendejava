import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
try {
  process.loadEnvFile(path.join(root, '.env'));
} catch {
  // sin .env: se usan las variables del entorno
}

const int = (name, def) => {
  const v = Number.parseInt(process.env[name] ?? '', 10);
  return Number.isFinite(v) && v > 0 ? v : def;
};

export const config = {
  production: process.env.NODE_ENV === 'production',
  host: process.env.RUNNER_HOST || '127.0.0.1',
  port: int('RUNNER_PORT', 4100),
  token: process.env.RUNNER_TOKEN || '',
  driver: process.env.SANDBOX_DRIVER || 'docker',
  image: process.env.SANDBOX_IMAGE || 'aprendejava-sandbox:21',
  runtime: process.env.SANDBOX_RUNTIME || '',
  // Solo driver "process" (desarrollo): carpeta local de las librerías (runner/sandbox/lib).
  // Con el driver docker están dentro de la imagen, en /opt/aj/lib.
  localLibDir: path.resolve(root, process.env.SANDBOX_LIB_DIR || 'runner/sandbox/lib'),
  runTimeoutMs: int('RUN_TIMEOUT_MS', 10_000),
  maxConcurrent: int('MAX_CONCURRENT_RUNS', Math.max(1, Math.floor(os.cpus().length / 2))),
  maxQueued: int('MAX_QUEUED_RUNS', 20),
  maxSourceBytes: 64 * 1024,
  maxStdinBytes: 16 * 1024,
  maxOutputBytes: 64 * 1024,
  maxBodyBytes: 256 * 1024,
  // Límites del contenedor (driver docker)
  memoryMb: int('SANDBOX_MEMORY_MB', 320),
  heapMb: int('SANDBOX_HEAP_MB', 128),
  cpus: process.env.SANDBOX_CPUS || '1',
  pidsLimit: int('SANDBOX_PIDS_LIMIT', 64),
};

const LOOPBACK = new Set(['127.0.0.1', '::1', 'localhost']);

export function validateConfig() {
  if (config.token.length < 32) {
    throw new Error('RUNNER_TOKEN debe tener al menos 32 caracteres aleatorios.');
  }
  if (!['docker', 'process'].includes(config.driver)) {
    throw new Error(`SANDBOX_DRIVER desconocido: ${config.driver}`);
  }
  if (!/^[\w./:@-]+$/.test(config.image)) throw new Error('SANDBOX_IMAGE no válido.');
  if (config.runtime && !/^[\w.-]+$/.test(config.runtime)) throw new Error('SANDBOX_RUNTIME no válido.');
  if (!/^\d+(\.\d+)?$/.test(config.cpus)) throw new Error('SANDBOX_CPUS no válido.');
  // En producción el aislamiento del kernel (gVisor) es obligatorio: con runc a secas, el código
  // del alumno compartiría el núcleo de la VM. La existencia del runtime se comprueba al arrancar.
  if (config.production && config.driver === 'docker' && config.runtime !== 'runsc') {
    throw new Error('En producción SANDBOX_RUNTIME debe ser "runsc" (gVisor).');
  }
  if (config.driver === 'process') {
    // El driver "process" ejecuta código arbitrario con los permisos de este proceso.
    if (config.production) {
      throw new Error('SANDBOX_DRIVER=process está prohibido con NODE_ENV=production. Usa docker.');
    }
    if (!LOOPBACK.has(config.host)) {
      throw new Error('SANDBOX_DRIVER=process solo puede escuchar en loopback (127.0.0.1).');
    }
  }
}
