# Aprende Java

Curso interactivo de Java en español para **1º de DAM**: módulos de **Programación (0485)** y **Entornos de Desarrollo (0487)**, con lecciones, ejercicios que se compilan y ejecutan en un sandbox, exámenes por unidad de trabajo y progreso vinculado a GitHub.

## Estado

| Parte | Estado |
| --- | --- |
| Temario completo (18 UT, lecciones y exámenes) | Esbozado en `content/course.json` |
| Programación · UT1 (6 lecciones, 31 ejercicios, examen) | Implementada y verificada |
| Resto de unidades | Solo títulos («próximamente») |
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

## Estructura

```text
content/   Temario: course.json, lecciones (.md), ejercicios y exámenes (.mjs)
server/    API (Fastify) + SQLite: contenido, corrección, sesiones, progreso
runner/    Servicio de ejecución aislada de Java (sin dependencias)
web/       Frontend (React + Vite + CodeMirror)
docs/      Diseño de seguridad y despliegue en Windows Server
scripts/   dev.mjs (arranque local), verify-content.mjs y probar-sandbox.mjs
deploy/    Scripts de despliegue (servicio de Windows, VM del runner)
```

### Decisiones técnicas

- **Frontend: React + Vite.** SPA estática servida por el propio servidor; CodeMirror 6 como editor.
- **Backend: Node.js + Fastify.** Un único lenguaje en todo el proyecto y validación de esquemas integrada.
- **Base de datos: SQLite** (módulo `node:sqlite`, sin instalar nada). Solo se guardan usuarios, sesiones y progreso; para un centro educativo sobra y no añade otro servicio que administrar y proteger. El acceso está aislado en `server/src/db.mjs` por si más adelante se quiere pasar a MariaDB.
- **Playground: servicio aparte** (`runner/`) que ejecuta cada programa en un contenedor efímero endurecido. Ver [docs/PLAYGROUND-SEGURIDAD.md](docs/PLAYGROUND-SEGURIDAD.md).

## Añadir contenido

1. En `content/course.json`, pon la unidad en `"status": "published"` y da a cada lección un `slug`.
2. Crea `content/lessons/<slug>.md`. Los bloques ` ```java-run ` son ejecutables; si van seguidos de un bloque ` ```stdin `, ese texto es la entrada del programa. Las citas que empiezan por `**Moka:**` u `**Ojo:**` se muestran como avisos.
3. Crea `content/lessons/<slug>.exercises.mjs` con ejercicios de tipo `code` (con `tests`, `solution` y reglas opcionales `require` / `forbid`) o `quiz`.
4. Crea `content/exams/<slug>.mjs` con `questions` y `problems`.
5. Con `npm run dev` en marcha, ejecuta `npm run verify:content`: comprueba que cada solución supera sus tests y que el código inicial no.
6. Reinicia el servidor (el contenido se carga al arrancar).

## Producción

Publicado en <https://aleprofe.es/aprendejava> (Windows Server, detrás del Apache de XAMPP). Detalles y pendientes en [docs/DESPLIEGUE-ALEPROFE.md](docs/DESPLIEGUE-ALEPROFE.md). El runner corre en una VM de Hyper-V del mismo servidor (Debian + Docker + gVisor), aislada en un conmutador interno; el diseño está en [docs/PLAYGROUND-SEGURIDAD.md](docs/PLAYGROUND-SEGURIDAD.md) y las pruebas se repiten con `node scripts/probar-sandbox.mjs`.

La ruta base (`/aprendejava`) sale de `PUBLIC_URL` en `.env`, tanto en el servidor como en el build del frontend: tras cambiarla hay que ejecutar `npm run build` y reiniciar el servidor.

Para actualizar la web: `npm run build` (si cambia el frontend) y reiniciar la tarea «AprendeJava - servidor» (el contenido y el código del servidor se cargan al arrancar).
