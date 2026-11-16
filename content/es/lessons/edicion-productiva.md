Un programador pasa la mayor parte del día leyendo y modificando código, no escribiéndolo desde cero. Los IDE tienen decenas de funciones para hacerlo más rápido y con menos errores: autocompletar, generar el código repetitivo, navegar por el proyecto, plantillas… Dominarlas marca una gran diferencia de productividad.

## Autocompletado

Mientras escribes, el IDE propone lo que puede ir a continuación: variables, métodos, clases, palabras clave. Con **Ctrl+Espacio** se fuerza la lista de sugerencias.

- Escribe `teclado.ne` y te sugerirá `next()`, `nextInt()`, `nextLine()`…
- Escribe el nombre de una clase que no has importado (`ArrayList`) y, al elegirla, el IDE añade el `import`.
- Escribe solo las mayúsculas de una clase larga (`NPE`) y encuentra `NullPointerException`.

El autocompletado es también una forma de **explorar** una API: escribe un punto tras un objeto y verás todo lo que puedes hacer con él, con su documentación.

## Generar código

El IDE escribe por ti el código repetitivo de las clases (*Alt+Insert* en IntelliJ, *Alt+Shift+S* en Eclipse):

- **Constructores** con los atributos que elijas.
- **Getters y setters**.
- **`toString`**, **`equals`** y **`hashCode`**.
- Implementaciones vacías de los métodos de una interfaz o una clase abstracta.

Generan exactamente el código que aprendiste a escribir a mano en la UT6. Por eso conviene saber escribirlo antes de generarlo: tienes que entender lo que aparece y decidir, por ejemplo, qué atributos intervienen en `equals`.

## Plantillas de código

Las **plantillas** (*live templates* en IntelliJ, *templates* en Eclipse) expanden una abreviatura en un bloque de código:

| Abreviatura (IntelliJ) | Se convierte en |
| --- | --- |
| `psvm` o `main` | `public static void main(String[] args) { }` |
| `sout` | `System.out.println();` |
| `fori` | `for (int i = 0; i < ; i++) { }` |
| `iter` | Un for-each sobre la colección más cercana |
| `ifn` | `if (x == null) { }` |

Se pueden crear plantillas propias para el código que más repitas.

## Navegar por el código

En un proyecto grande, encontrar las cosas es tan importante como escribirlas:

| Acción | Para qué |
| --- | --- |
| **Ir a la declaración** (Ctrl+clic) | Saltar a donde se define un método, clase o variable |
| **Buscar usos** | Ver todos los sitios donde se usa algo |
| **Buscar clase / fichero** | Abrir cualquier clase escribiendo parte del nombre |
| **Jerarquía de tipos** | Ver superclases, subclases e implementaciones |
| **Estructura del fichero** | Lista de métodos y atributos de la clase abierta |
| **Volver atrás** | Regresar a donde estabas tras saltar |

## Atajos esenciales

Cada IDE tiene los suyos (y se pueden cambiar). Algunos de los más útiles en IntelliJ IDEA:

| Atajo | Acción |
| --- | --- |
| Ctrl+Espacio | Autocompletar |
| Alt+Intro | Acción rápida: arreglar el error o aviso de la línea |
| Ctrl+Alt+L | Reformatear el código |
| Ctrl+/ | Comentar o descomentar líneas |
| Ctrl+D | Duplicar la línea |
| Shift+F6 | Renombrar (refactorización) |
| Ctrl+Alt+M | Extraer método |
| Shift+F10 | Ejecutar |
| Shift dos veces | Buscar en todas partes |

Aprende tres o cuatro cada semana. Al cabo de un mes, no sabrás programar sin ellos.

## Formato del código

El IDE puede **reformatear** el código automáticamente según unas normas de estilo: sangría, espacios, llaves, longitud de línea. En un equipo, todos deben usar la misma configuración de formato (se puede compartir con un fichero `.editorconfig` en el proyecto), para que los cambios en Git muestren solo lo que de verdad cambió y no diferencias de espacios.

Las convenciones de Java más extendidas son las de Oracle y la *Google Java Style Guide*: clases en `UpperCamelCase`, métodos y variables en `lowerCamelCase`, constantes en `MAYÚSCULAS_CON_GUIONES`, sangría de 4 espacios (2 en el estilo de Google) y llave de apertura al final de la línea.

> **Ojo:** El código generado o autocompletado es tuyo: tienes que entenderlo. Un `equals` generado con atributos que no debían intervenir es un error tan grave como uno escrito a mano.

> **Moka:** Si haces algo más de tres veces al día, busca el atajo. El IDE casi siempre tiene uno.
