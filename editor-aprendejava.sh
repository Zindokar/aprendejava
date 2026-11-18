#!/bin/bash
# Editor de actividades de Aprende Java (Linux):  ./editor-aprendejava.sh
# Deja la terminal abierta mientras lo usas; Ctrl+C lo cierra.
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1 && [ -s "$HOME/.nvm/nvm.sh" ]; then . "$HOME/.nvm/nvm.sh"; fi
if ! command -v node >/dev/null 2>&1; then
  echo "No encuentro Node.js. Instala la versión LTS (22.13 o superior) desde https://nodejs.org" >&2
  exit 1
fi
exec node editor/server.mjs --abrir
