#!/bin/bash
# Editor de actividades de Aprende Java (macOS): doble clic en Finder para abrirlo.
# Deja la ventana de Terminal abierta mientras lo usas; al cerrarla se cierra el editor.
cd "$(dirname "$0")" || exit 1
# Desde Finder no se carga el perfil del shell: rutas habituales de Node (Homebrew, instalador, nvm).
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null 2>&1 && [ -s "$HOME/.nvm/nvm.sh" ]; then . "$HOME/.nvm/nvm.sh"; fi
if ! command -v node >/dev/null 2>&1; then
  echo
  echo "  No encuentro Node.js. Instala la versión LTS (22.13 o superior) desde https://nodejs.org"
  echo "  y vuelve a abrir este archivo."
  echo
  read -r -p "  Pulsa Intro para cerrar. "
  exit 1
fi
exec node editor/server.mjs --abrir
