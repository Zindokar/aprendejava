@echo off
rem Editor de actividades de Aprende Java (Windows): doble clic para abrirlo.
rem Deja esta ventana abierta mientras lo usas; al cerrarla se cierra el editor.
title Editor de actividades - Aprende Java
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo.
  echo   No encuentro Node.js. Instala la version LTS ^(22.13 o superior^) desde https://nodejs.org
  echo   y vuelve a abrir este archivo.
  echo.
  pause
  exit /b 1
)
node editor\server.mjs --abrir
if errorlevel 1 pause
