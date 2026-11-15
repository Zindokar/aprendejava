**Java** es uno de los lenguajes más usados del mundo: está detrás de las aplicaciones Android, de la banca, de los grandes sistemas de empresa y hasta de Minecraft. Lleva casi treinta años evolucionando y sigue siendo el lenguaje con el que se aprende a programar «en serio» en los ciclos de DAM y DAW.

En esta primera lección vas a escribir y ejecutar tu primer programa. No tienes que instalar nada: cada bloque de código con el botón **Ejecutar** se compila y se ejecuta de verdad.

## ¿Qué es programar?

Un **programa** es una lista de instrucciones que el ordenador sigue al pie de la letra, una detrás de otra. Programar es escribir esas instrucciones en un **lenguaje de programación**: un idioma con reglas muy estrictas que las personas podemos leer y que una herramienta puede traducir a algo que la máquina entiende.

El texto que tú escribes se llama **código fuente**. En Java se guarda en ficheros con extensión `.java`.

> **Moka:** El ordenador no «entiende» lo que quieres decir, solo lo que has escrito. Si falta un punto y coma, se queja. No es nada personal.

## Tu primer programa

Este es el clásico «Hola, mundo» en Java. Pulsa **Ejecutar**:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("¡Hola, mundo!");
    }
}
```

Prueba a cambiar el texto entre comillas y vuelve a ejecutarlo. El editor es tuyo.

## La estructura de un programa Java

Aunque solo imprime una frase, el programa ya tiene las piezas que verás en todos los demás:

```java
public class Main {                              // 1. la clase
    public static void main(String[] args) {     // 2. el método main
        System.out.println("¡Hola, mundo!");     // 3. una sentencia
    }
}
```

1. **La clase.** En Java todo el código vive dentro de una clase. `public class Main` declara una clase llamada `Main`. Las llaves `{ }` marcan dónde empieza y dónde acaba.
2. **El método `main`.** Es el punto de entrada: la ejecución de cualquier programa Java empieza siempre por `public static void main(String[] args)`. De momento escríbelo tal cual; cada palabra tendrá su explicación más adelante.
3. **Las sentencias.** Son las instrucciones. `System.out.println(...)` escribe un texto en pantalla y salta de línea. Toda sentencia termina en **punto y coma** `;`.

El texto entre comillas dobles, `"¡Hola, mundo!"`, es una **cadena de caracteres** (un `String`).

> **Ojo:** Java distingue entre mayúsculas y minúsculas. `System` no es lo mismo que `system`, ni `Main` que `main`. Es el error más habitual de los primeros días.

## Bloques y sangría

Un **bloque** es un grupo de sentencias encerradas entre llaves. Unos bloques van dentro de otros: el bloque de `main` está dentro del bloque de la clase.

Por convenio, cada vez que abres una llave se añade un nivel de **sangría** (cuatro espacios). A Java le da igual, pero a quien lea tu código (incluido tú dentro de una semana) no.

## println y print

`println` salta de línea después de escribir; `print` no:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.print("Uno, ");
        System.out.print("dos ");
        System.out.println("y tres.");
        System.out.println("Esta frase va en otra línea.");
    }
}
```

Las sentencias se ejecutan **en orden**, de arriba abajo. Esa es la primera estructura de cualquier programa: la **secuencia**.

## De código fuente a programa en marcha

El ordenador no puede ejecutar directamente un fichero `.java`. Hacen falta dos pasos:

| Paso | Herramienta | Qué hace |
| --- | --- | --- |
| **Compilar** | `javac Main.java` | Revisa el código y lo traduce a **bytecode** (`Main.class`) |
| **Ejecutar** | `java Main` | La **máquina virtual de Java (JVM)** ejecuta el bytecode |

El bytecode no es código de ningún procesador concreto: es un lenguaje intermedio que entiende la JVM. Como hay una JVM para Windows, otra para Linux y otra para macOS, el mismo `.class` funciona en todas partes. Es el famoso lema de Java: *«escríbelo una vez, ejecútalo en cualquier parte»*.

Las dos herramientas vienen en el **JDK** (*Java Development Kit*), el paquete que instalarás en tu ordenador para programar. En este curso usamos **Java 21**.

## Cuando el compilador se queja

Si el código no cumple las reglas del lenguaje, el compilador no genera nada y te muestra un **error de compilación** indicando la línea. Ejecuta este programa, lee el mensaje y arréglalo:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Me falta algo")
    }
}
```

Leer con calma los mensajes de error es una de las habilidades más valiosas de un programador. Casi siempre te dicen **qué** falla y **dónde**.

> **Moka:** Un error de compilación no es un fracaso: es el compilador haciendo su trabajo antes de que el fallo llegue a nadie más.
