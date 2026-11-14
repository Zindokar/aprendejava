import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// La ruta base sale de PUBLIC_URL (.env de la raíz), igual que en server/src/config.mjs:
// '/' en la raíz de un dominio, '/aprendejava/' en https://aleprofe.es/aprendejava.
// Tras cambiar PUBLIC_URL hay que volver a compilar.
try {
  process.loadEnvFile(path.resolve(import.meta.dirname, '../.env'));
} catch {
  // sin .env: se usan las variables del entorno
}
const basePath = new URL(process.env.PUBLIC_URL || 'http://localhost:3000').pathname.replace(/\/+$/, '');

export default defineConfig({
  base: `${basePath}/`,
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { [`${basePath}/api`]: 'http://127.0.0.1:3000' },
  },
  build: { sourcemap: false },
});
