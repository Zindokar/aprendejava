# Cómo añadir y modificar el contenido

Todo el temario vive en `content/` y son ficheros de texto: no hay base de datos ni panel de administración. Se edita a mano, se verifica con un comando y se reinicia el servidor.

## Editor de actividades (la forma cómoda)

En vez de editar los ficheros a mano, puedes usar el **editor de actividades**: una app local con formularios para módulos, unidades, lecciones, ejercicios y exámenes, con una pestaña por idioma. Lee y escribe los mismos ficheros que se describen abajo, así que lo que guardes se sube con git como siempre.

**Abrirlo** (necesita Node.js 22.13 o superior; para ejecutar código, también un JDK 21):

| Sistema | Cómo |
| --- | --- |
| Windows | Doble clic en `Editor AprendeJava.cmd` |
| macOS | Doble clic en `Editor AprendeJava.command` (la primera vez: clic derecho → Abrir) |
| Linux | `./editor-aprendejava.sh` |
| Cualquiera | `npm run editor` |

Se abre en el navegador (`http://127.0.0.1:4300/…`). Deja abierta la ventana de la consola mientras lo usas: al cerrarla se cierra el editor. Solo escucha en este ordenador y cada arranque genera una clave nueva que va en la dirección, así que ninguna otra web ni ningún otro equipo puede usarlo.

**Qué hace:**

- **Árbol del temario** a la izquierda, con buscador. Los puntos de cada lección indican en qué idiomas está traducida. **+ Lección**, **+ Unidad** y **+ Módulo** crean elementos nuevos.
- **Pestañas de idioma** (las de `server/src/i18n.mjs`; avisa si hay carpetas de idioma en `content/` que el servidor no conoce). En el idioma base se decide todo: ejercicios, orden, ids, respuesta correcta. En las demás pestañas se traduce: **Traducir (copiar…)** crea la traducción a partir del idioma base, y **Quitar traducción** vuelve a mostrar el idioma base. Si añades o quitas ejercicios en el idioma base, las traducciones se ajustan solas al guardar (los nuevos, copiados sin traducir).
- **Guardar** (o Ctrl+S) crea lo que no existe y modifica lo que sí. Antes de dejar nada escrito comprueba que el temario carga **exactamente como lo cargaría el servidor**; si no (un id repetido, una expresión regular mal escrita…), no guarda nada y dice por qué. **Eliminar** borra la lección, el examen, la unidad o el módulo en todos los idiomas (los ids y slugs no se reutilizan: el progreso de los alumnos se guarda por ellos).
- **Arrancar app**: `npm install`, `npm run build` (solo si la web ha cambiado) y `npm run dev`; **Abrir web** la abre en `http://localhost:3000`. Tras guardar, **Reiniciar** para ver los cambios (el temario se carga al arrancar). Se niega a arrancar si el `.env` es de producción.
- **▶ Probar solución**, en cada ejercicio de código: ejecuta la solución y el código inicial con las pruebas, sin guardar (la solución tiene que pasar y el código inicial no). **Registro → Verificar soluciones** hace lo mismo con una unidad o con todo (`verify-content`), y **Registro → Diagramas** dibuja los `plantuml`.
- **Cambios** (arriba) lista los ficheros de `content/` con cambios sin subir.

**Ojo:** el editor guarda los **datos** de cada fichero de ejercicios o examen, no su forma. Al guardar uno, las constantes locales (`const starter = …`) se escriben en su sitio y se pierden los comentarios de JavaScript (los del código Java se conservan); los fragmentos compartidos de `content/_*.mjs` (como `CREAR_TIENDA`) se mantienen como `${CREAR_TIENDA}`. Los ficheros que no toques no cambian.

**Publicar**: `git add content && git commit -m "…" && git push`, y en el servidor, como administrador, `deploywindowsactualizar.ps1` (hace el pull, comprueba el temario, recompila la web si ha cambiado y reinicia el servicio; con `-SoloComprobar` solo dice qué llegaría y si cargaría).

## Dónde está cada cosa

```text
content/
  course.json                      Estructura del curso y textos en español (idioma base)
  _helpers.mjs                     Etiqueta java`...` para escribir código en los ejercicios
  es/                              ESPAÑOL: el contenido de referencia
    lessons/<slug>.md                  texto de la lección
    lessons/<slug>.exercises.mjs       ejercicios de la lección
    exams/<slug>.mjs                   examen de la unidad
  en/                              INGLÉS: traducción
    course.json                        títulos y descripciones traducidos
    lessons/…  exams/…                 mismos nombres de fichero que en es/
  pt-BR/                           PORTUGUÉS DE BRASIL: traducción (igual que en/)
web/src/i18n/es.js, en.js, pt-BR.js    Textos de la interfaz (botones, mensajes...)
server/src/i18n.mjs                    Lista de idiomas y mensajes de error del servidor
```

Jerarquía: **módulo** (Programación, Entornos de Desarrollo) → **unidad de trabajo** (UT) → **lecciones** + un **examen**.

## `course.json`: la estructura

```json
{
  "id": "prog-ut02",
  "number": 2,
  "title": "Estructuras de control",
  "description": "Decisiones y repeticiones: if, switch, while, do-while y for.",
  "ra": "RA3",
  "status": "draft",
  "lessons": [
    { "title": "Condicionales: if, else if y else" },
    { "title": "Bucles while y do-while" }
  ],
  "exam": { "title": "Examen UT2 · Estructuras de control" }
}
```

- `status: "draft"`: la unidad aparece como «próximamente»; solo se muestran los títulos y no hace falta ningún fichero más.
- `status: "published"`: la unidad está abierta. Entonces **cada lección necesita un `slug`** (`{ "slug": "condicionales", "title": "..." }`) y deben existir sus ficheros en `content/es/`. El examen también lleva `slug` si existe (`"exam": { "slug": "prog-ut02", "title": "..." }`).
- El **slug** es el nombre de los ficheros y lo que sale en la URL (`/leccion/condicionales`): minúsculas, números y guiones. Es el mismo en todos los idiomas.
- El orden de las lecciones en la lista es el orden en que se estudian (anterior/siguiente).

**Añadir una unidad**: copia un bloque de unidad dentro de `units` del módulo, cambia `id` (único), `number` y los textos, y déjala en `draft` hasta tener el contenido.

**Añadir un módulo**: añade un objeto a `modules` con `id`, `code`, `title`, `short`, `description` y `units` (y, si quieres un nombre más corto en la pestaña de la barra lateral, `tab`). Si es un módulo del temario oficial, recuerda que la portada dice «Dos módulos…» (`syllabusTitle` en `web/src/i18n/*.js`).

## Actividades extra

El módulo **Actividades extra** (`"id": "extras"`, al final de `modules` en `course.json`) es para el material que no forma parte del temario oficial: retos, prácticas, proyectos, repasos… Funciona exactamente igual que los otros módulos (lecciones en Markdown, ejercicios de código o de test, examen opcional), con estas diferencias, que vienen de `"kind": "extra"`:

- En la portada sale en su propia sección, «Más allá del temario», debajo del temario, y no cuenta en el número de unidades.
- Sus unidades se llaman **bloques** («Bloque 1») en lugar de «UT1», y no llevan `ra`.
- En la barra lateral es la pestaña **Extra** (el campo `tab`).

Viene con un bloque de ejemplo, *Retos de programación*, con una actividad (`reto-fizzbuzz`) que puedes usar de plantilla o borrar.

**Añadir una actividad a un bloque que ya existe**:

1. Elige un `slug` nuevo (por ejemplo `reto-palindromos`) y crea `content/es/lessons/reto-palindromos.md` y `reto-palindromos.exercises.mjs` (copia los de `reto-fizzbuzz` y cámbialos).
2. Los `id` de los ejercicios no se pueden repetir en todo el curso: usa el slug como prefijo (`reto-palindromos-1`, `reto-palindromos-2`…).
3. Añade la lección a la lista del bloque en `course.json`: `{ "slug": "reto-palindromos", "title": "Reto: palíndromos" }`.

**Añadir un bloque nuevo**: copia el bloque `extra-01` dentro de `units` del módulo `extras`, con `id` y `number` nuevos (`extra-02`, `2`). Si quieres que tenga examen, añade `"exam": { "slug": "extra-02", "title": "..." }` y crea `content/es/exams/extra-02.mjs`; si no, quita la clave `exam`. Mientras lo preparas puedes dejarlo en `"status": "draft"`: aparecerá como «próximamente» con los títulos.

Las actividades se pueden escribir solo en español: en inglés y portugués se mostrarán en español con el aviso de contenido sin traducir.

## La lección: `content/es/lessons/<slug>.md`

Markdown normal (títulos, listas, tablas, negrita, código). Convenciones:

- **Sin título `#`**: el título sale de `course.json`. Las secciones van con `##` y forman el índice «En esta lección».
- **Bloque ejecutable**: un bloque ` ```java-run ` lleva editor y botón «Ejecutar». Si justo debajo hay un bloque ` ```stdin `, ese texto es la entrada del programa (lo que leerá el `Scanner`).
- Un bloque ` ```java ` normal solo se colorea; ` ```text ` es texto plano.
- **Avisos**: una cita que empieza por `> **Moka:**` sale con la mascota; `> **Ojo:**` sale como advertencia (en inglés `> **Watch out:**`, en portugués `> **Atenção:**`). Cualquier otra cita es una nota.
- No se admite HTML: se muestra como texto.

````markdown
## Leer números

`nextInt()` lee un entero:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.println(teclado.nextInt() * 2);
    }
}
```
```stdin
21
```

> **Ojo:** si el usuario no escribe un número, el programa se detiene.
````

La clase tiene que llamarse siempre `Main`.

## Diagramas

Los diagramas (UML y cualquier esquema de cajas y flechas) se escriben en **PlantUML** dentro de un bloque ` ```plantuml `, en una lección o en el enunciado de un ejercicio o examen. La web los muestra **dibujados**, con un desplegable para ver el texto PlantUML. Con ` ```plantuml codigo ` el texto se muestra ya desplegado (útil cuando lo que se enseña es la propia sintaxis). `@startuml`/`@enduml` son opcionales, y una línea `title ...` sirve también de texto alternativo de la imagen.

````markdown
```plantuml
abstract class Empleado
Empleado <|-- Fijo
Empleado <|-- Comercial
```
````

El servidor **no** ejecuta PlantUML: los dibujos se generan antes, en el ordenador donde se edita, y se suben al repositorio como `content/diagramas/<hash>.svg` (el nombre depende del texto del diagrama y del tema de colores, así que cada cambio da un fichero nuevo):

```bash
node scripts/dibujar-diagramas.mjs           # dibuja los que falten y borra los que ya no se usan
node scripts/dibujar-diagramas.mjs --todos   # los redibuja todos
```

Necesita Java y el jar de PlantUML en `tools/plantuml/` (versión MIT de Maven Central, `net.sourceforge.plantuml:plantuml-mit`; o la ruta en `PLANTUML_JAR`). Si un diagrama tiene un error de sintaxis, el script dice en qué fichero y línea y no deja ningún SVG con el error dibujado. Un bloque sin su SVG se ve como código, no como imagen rota.

El tema oscuro (colores de la web) está en `server/src/diagramas.mjs`. Si lo cambias, sube `THEME_VERSION` y vuelve a ejecutar el script: se redibujan todos.

> **Ojo:** dentro de las etiquetas, `\n` es un salto de línea para PlantUML. Para los estereotipos usa `<<include>>`, `<<usa>>`…: PlantUML los dibuja con comillas angulares (« »).

## Los ejercicios: `content/es/lessons/<slug>.exercises.mjs`

Es un módulo JavaScript que exporta una lista. Hay dos tipos.

**De código** (`type: 'code'`):

```js
import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'bucles-1',                 // único en todo el curso; NO cambiarlo después
    type: 'code',
    title: 'Cuenta atrás',
    prompt: 'Imprime los números del 3 al 1...\n\n```text\n3\n2\n1\n```',   // Markdown
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Tu código aquí
    }
}
`,
    hint: 'Usa un bucle `for` que decremente.',     // opcional
    solution: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 3; i >= 1; i--) System.out.println(i);
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Usa un bucle `for`.' }],            // opcional
    forbid: [{ pattern: 'println\\("3"\\)', message: 'No lo escribas a mano.' }],   // opcional
    tests: [
      { name: 'Cuenta de 3 a 1', expected: '3\n2\n1\n' },
      // con entrada:  { name: '...', stdin: '5\n', expected: '...' }
    ],
  },
];
```

- `starter` es el código que ve el alumno al empezar; `solution` nunca se envía al navegador.
- `tests`: cada uno ejecuta el programa con su `stdin` y compara la salida con `expected` (se ignoran los espacios al final de cada línea y los saltos finales). El primer test es el que se usa como «entrada de ejemplo» en el editor.
- `require` / `forbid`: expresiones regulares que el código (sin comentarios) debe o no debe contener, cada una con su mensaje. Sirven para exigir que se use lo que se está enseñando. Ojo con las barras dobles: `'\\bfor\\b'`. Si una regla tiene que mirar dentro de los comentarios (por ejemplo, para exigir un Javadoc), añádele `raw: true`.
- Dentro de `` java`...` `` el código Java se escribe tal cual (`\n`, `\t` y las comillas no hay que escaparlos). En `prompt`, `hint` y `expected`, que son cadenas normales de JavaScript, `\n` es un salto de línea.

**De tipo test** (`type: 'quiz'`):

```js
{
  id: 'bucles-5',
  type: 'quiz',
  title: 'Cuántas vueltas',
  prompt: '¿Cuántas veces se ejecuta el cuerpo de `for (int i = 0; i < 5; i++)`?',
  options: ['`4`', '`5`', '`6`', 'Infinitas'],
  answer: 1,                         // posición de la correcta, empezando en 0
  explanation: 'i toma los valores 0, 1, 2, 3 y 4.',   // se muestra al acertar
}
```

## El examen: `content/es/exams/<slug>.mjs`

```js
export default {
  title: 'Examen UT2 · Estructuras de control',
  intro: 'Diez preguntas de test (6 puntos) y dos problemas (4 puntos)...',
  passScore: 5,
  questions: [ { id: 'q1', prompt: '...', options: ['...', '...'], answer: 0, explanation: '...' } ],
  problems:  [ { id: 'exam-prog-ut02-p1', title: '...', prompt: '...', starter, hint: null, solution, tests: [...] } ],
};
```

Las preguntas son como los `quiz` y los problemas como los ejercicios de código. Nota: si hay problemas, el test vale 6 puntos y los problemas 4; si no hay, el test vale 10. En el examen no se enseña la salida esperada de los tests, solo cuáles fallan.

## Reglas que conviene no romper

- **No cambies un `id` de ejercicio ni un `slug` de examen ya publicados**: el progreso de los alumnos se guarda por ese identificador y lo perderían. Los títulos, enunciados, tests y soluciones sí se pueden retocar libremente.
- Los `id` de ejercicio no se pueden repetir en todo el curso (el servidor no arranca si hay duplicados).
- Si cambias la salida que pide un ejercicio, cambia a la vez el enunciado, la solución y los tests.

## Traducciones

El español (`es`) es el idioma base: una unidad existe cuando existe en español. Los demás idiomas se traducen fichero a fichero y **lo que falte se muestra en español** con un aviso; el servidor lo anota al arrancar («Contenido sin traducir a en: …»).

1. **Títulos del temario**: `content/<idioma>/course.json`, por `id`. Los títulos de las lecciones van en una lista, en el mismo orden y con la misma cantidad que en `content/course.json` (si no coinciden, el servidor no arranca y dice en qué unidad).

   ```json
   {
     "title": "Learn Java",
     "modules": { "programacion": { "title": "Programming", "short": "PROG", "description": "..." } },
     "units": {
       "prog-ut02": {
         "title": "Control structures",
         "description": "...",
         "lessons": ["Conditionals: if, else if and else", "while and do-while loops"],
         "exam": "Unit 2 exam · Control structures"
       }
     }
   }
   ```

2. **Lecciones, ejercicios y exámenes**: un fichero con el mismo nombre en `content/<idioma>/lessons/` o `exams/`. Es una copia completa traducida, también el código: nombres de variables, textos que imprime, `tests` y `solution`.
3. **Los `id` de los ejercicios (y de las preguntas y problemas del examen) tienen que ser los mismos y estar en el mismo orden** que en español. Así el progreso es común: un ejercicio hecho en un idioma cuenta en todos.
4. **Coma o punto decimal**: cada idioma ejecuta los programas con su configuración regional (`es` → es-ES y `pt-BR` → pt-BR, coma decimal; `en` → en-US, punto). Afecta a `printf("%.2f")` y a `Scanner.nextDouble()`: en inglés la entrada es `36.6` y la salida `97.9`; en español y portugués, `36,6` y `97,9`.

**Añadir un idioma**: su código en `LANGS`, `LOCALES` y los mensajes de `server/src/i18n.mjs`; su configuración regional en `LOCALES` de `runner/src/run.mjs`; su diccionario en `web/src/i18n/` (y en `LANGS` de `web/src/i18n/index.jsx`); la palabra de advertencia en `web/src/components/Markdown.jsx`; y la carpeta `content/<idioma>/`.

## Textos de la interfaz

Botones, mensajes y la portada están en `web/src/i18n/es.js`, `en.js` y `pt-BR.js`: mismas claves en los tres. Si a un idioma le falta una clave se usa la de español. Tras cambiarlos hay que recompilar el frontend (`npm run build`).

## Comprobar y publicar

```bash
npm run verify:content          # todos los idiomas
node scripts/verify-content.mjs en   # solo uno
```

Comprueba, para cada ejercicio de código y cada problema de examen, que **la solución supera sus tests** y que **el código inicial no los supera**. Necesita el runner: en local, `npm run dev` en otra terminal; en el servidor de producción usa directamente la VM.

Para publicar los cambios:

- **Diagramas**: `node scripts/dibujar-diagramas.mjs` y subir los SVG nuevos de `content/diagramas/` junto con las lecciones.
- **Contenido** (`content/`) o **código del servidor**: reiniciar el servidor, porque el temario se carga al arrancar. En producción: `deploy\windows\instalar-servicio.ps1` como administrador. Si un fichero tiene un error (falta un `slug`, un `id` duplicado, los ids de una traducción no coinciden), el servidor no arranca y el motivo queda en `data\server.log`: por eso conviene pasar antes `verify:content`, que carga el temario igual que el servidor.
- **Interfaz** (`web/`): `npm run build`. No hace falta reiniciar.
