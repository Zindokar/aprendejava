# Aprende Java

Curso interactivo de Java (en español, inglés y portugués de Brasil) para **1º de DAM**: módulos de **Programación (0485)** y **Entornos de Desarrollo (0487)**, con lecciones, ejercicios que se compilan y ejecutan en un sandbox, exámenes por unidad de trabajo y progreso vinculado a GitHub.

## Estado

| Parte | Estado |
| --- | --- |
| Temario completo (18 UT, lecciones y exámenes) | Las 18 unidades implementadas y verificadas en español |
| Programación · UT1 (6 lecciones, 31 ejercicios, examen) | Implementada y verificada, en los tres idiomas |
| Programación · UT2 (8 lecciones, 42 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT3 (6 lecciones, 33 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT4 (7 lecciones, 40 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT5 (7 lecciones, 42 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT6 (8 lecciones, 48 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT7 (7 lecciones, 42 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT8 (6 lecciones, 36 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT9 (9 lecciones, 54 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Programación · UT10 (7 lecciones, 42 ejercicios, examen) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español). Swing sin ejemplos ejecutables: el sandbox no tiene pantalla |
| Entornos de Desarrollo · UT1 (7 lecciones, 42 ejercicios, examen de test) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Entornos de Desarrollo · UT2 (7 lecciones, 42 ejercicios, examen de test) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Entornos de Desarrollo · UT3 (6 lecciones, 36 ejercicios, examen de test) | Implementada y verificada en español e inglés; sin traducir a portugués. Las pruebas unitarias usan JUnit 5 real, que el sandbox incluye |
| Entornos de Desarrollo · UT4 (6 lecciones, 36 ejercicios, examen de test) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Entornos de Desarrollo · UT5 (6 lecciones, 36 ejercicios, examen de test) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Entornos de Desarrollo · UT6 (6 lecciones, 36 ejercicios, examen de test) | Implementada y verificada en español e inglés; sin traducir a portugués (se muestra en español) |
| Actividades extra (módulo aparte, fuera del temario) | Un bloque, «Ejercicios de arrays» (nivel básico, 4 ejercicios), en español; sin traducir. Cómo añadir actividades: `docs/CONTENIDO.md` |
| Programación · UT11 (6 lecciones, 36 ejercicios, examen) | Implementada y verificada en español e inglés, con H2 en memoria en el sandbox; sin traducir a portugués |
| Programación · UT12 (4 lecciones, 24 ejercicios, examen) | Implementada y verificada en español e inglés, con JPA (Hibernate 7) sobre H2 en el sandbox; sin traducir a portugués |
| Diagramas (UML y esquemas) | Dibujados como SVG con el tema oscuro: se escriben en PlantUML y se generan con `scripts/dibujar-diagramas.mjs` (ver `docs/CONTENIDO.md`) |
| Playground y corrección automática | Funciona; en producción, driver `docker` con gVisor en una VM aparte |
| Login con GitHub y sincronización de progreso | Funciona en producción (GitHub App) |

## Arrancar en local

Requisitos: Node.js ≥ 22.13 y un JDK 21 en el `PATH`.

```bash
npm install
npm run build
npm run dev
```

Abre <http://localhost:3000>. La primera vez se crea un `.env` con secretos aleatorios, el driver `process` (ejecuta Java **sin aislamiento**, solo para desarrollo) y un botón de «alumno de pruebas» para probar el progreso sin GitHub.

Para trabajar en el frontend con recarga en caliente: `npm run dev` en una terminal y `npm run dev -w web` en otra (<http://localhost:5173>).

## Editor de actividades

Una app local con formularios para editar el temario (lecciones, ejercicios, exámenes, unidades y módulos) en todos los idiomas, probar las soluciones y arrancar la web: doble clic en `Editor AprendeJava.cmd` (Windows) o `Editor AprendeJava.command` (macOS), o `./editor-aprendejava.sh` / `npm run editor`. Detalles en [docs/CONTENIDO.md](docs/CONTENIDO.md).

## Estructura

```text
content/   Temario: course.json y, por idioma, lecciones (.md), ejercicios y exámenes (.mjs)
server/    API (Fastify) + SQLite: contenido, corrección, sesiones, progreso
runner/    Servicio de ejecución aislada de Java (sin dependencias)
web/       Frontend (React + Vite + CodeMirror)
docs/      Guía de contenido, diseño de seguridad y despliegue en Windows Server
scripts/   dev.mjs (arranque local), verify-content.mjs y probar-sandbox.mjs
deploy/    Scripts de despliegue (servicio de Windows, VM del runner, actualizar.ps1)
editor/    Editor de actividades (app local, sin dependencias)
```

### Decisiones técnicas

- **Frontend: React + Vite.** SPA estática servida por el propio servidor; CodeMirror 6 como editor.
- **Backend: Node.js + Fastify.** Un único lenguaje en todo el proyecto y validación de esquemas integrada.
- **Base de datos: SQLite** (módulo `node:sqlite`, sin instalar nada). Solo se guardan usuarios, sesiones y progreso; para un centro educativo sobra y no añade otro servicio que administrar y proteger. El acceso está aislado en `server/src/db.mjs` por si más adelante se quiere pasar a MariaDB.
- **Playground: servicio aparte** (`runner/`) que ejecuta cada programa en un contenedor efímero endurecido. Ver [docs/PLAYGROUND-SEGURIDAD.md](docs/PLAYGROUND-SEGURIDAD.md).

## Añadir contenido

Guía completa en [docs/CONTENIDO.md](docs/CONTENIDO.md): estructura de `course.json`, formato de lecciones, ejercicios y exámenes, y cómo se traducen. En resumen:

1. En `content/course.json`, pon la unidad en `"status": "published"` y da a cada lección un `slug`.
2. Crea `content/es/lessons/<slug>.md` (texto) y `content/es/lessons/<slug>.exercises.mjs` (ejercicios `code` y `quiz`).
3. Crea `content/es/exams/<slug>.mjs` con `questions` y `problems`.
4. Opcional: las traducciones, con los mismos nombres de fichero, en `content/en/` y `content/pt-BR/`. Lo que falte se muestra en español.
5. Ejecuta `npm run verify:content`: comprueba en cada idioma que cada solución supera sus tests y que el código inicial no.
6. Reinicia el servidor (el contenido se carga al arrancar).

## Idiomas

El sitio está en español (idioma base), inglés y portugués de Brasil. El visitante ve el de su navegador y puede cambiarlo con el selector ES / EN / PT; un enlace con `?lang=en` lo fija. La interfaz sale de `web/src/i18n/`, el temario de `content/<idioma>/` y los programas se ejecutan con la configuración regional de cada idioma (coma decimal en español y portugués, punto en inglés). El progreso es común a todos los idiomas.
## Producción

Publicado en <https://aleprofe.es/aprendejava> (Windows Server, detrás del Apache de XAMPP). Detalles y pendientes en [docs/DESPLIEGUE-ALEPROFE.md](docs/DESPLIEGUE-ALEPROFE.md). El runner corre en una VM de Hyper-V del mismo servidor (Debian + Docker + gVisor), aislada en un conmutador interno; el diseño está en [docs/PLAYGROUND-SEGURIDAD.md](docs/PLAYGROUND-SEGURIDAD.md) y las pruebas se repiten con `node scripts/probar-sandbox.mjs`.

La ruta base (`/aprendejava`) sale de `PUBLIC_URL` en `.env`, tanto en el servidor como en el build del frontend: tras cambiarla hay que ejecutar `npm run build` y reiniciar el servidor.

Para actualizar la web: `npm run build` (si cambia el frontend) y reiniciar la tarea «AprendeJava - servidor» (el contenido y el código del servidor se cargan al arrancar).
