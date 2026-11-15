La biblioteca estándar de Java tiene más de cuatro mil clases. Nadie se las sabe de memoria, ni falta que hace: lo que distingue a un buen programador no es recordarlas, sino saber **dónde están** y **cómo consultar** lo que hacen. De eso va esta lección.

## Paquetes: carpetas de clases

Las clases se organizan en **paquetes** (*packages*), que funcionan como las carpetas de un disco: agrupan clases relacionadas y evitan choques de nombres. El nombre de un paquete se escribe en minúsculas, con sus niveles separados por puntos.

| Paquete | Qué contiene | Clases que ya conoces |
| --- | --- | --- |
| `java.lang` | Lo fundamental del lenguaje | `String`, `Math`, `Integer`, `System`, `StringBuilder` |
| `java.util` | Utilidades y estructuras de datos | `Scanner`, `Random` |
| `java.time` | Fechas y horas | `LocalDate`, `LocalTime`, `Period` |
| `java.time.format` | Formato de fechas | `DateTimeFormatter` |
| `java.io`, `java.nio.file` | Ficheros y entrada/salida | (las verás más adelante) |

El **nombre completo** de una clase incluye su paquete: la clase `Scanner` se llama en realidad `java.util.Scanner`.

## import

Para usar una clase de otro paquete tienes dos opciones. La primera es escribir su nombre completo cada vez:

```java-run
public class Main {
    public static void main(String[] args) {
        java.util.Random azar = new java.util.Random(1);
        System.out.println(azar.nextInt(100));
    }
}
```

Funciona, pero es pesado. La segunda es **importarla** al principio del fichero: a partir de ahí basta el nombre corto.

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random azar = new Random(1);
        System.out.println(azar.nextInt(100));
    }
}
```

Las sentencias `import` van **antes de la clase**, al principio del fichero. `import` no copia ni carga nada: solo le dice al compilador «cuando escriba `Random`, me refiero a `java.util.Random`».

## Importar un paquete entero

Con un asterisco se importan todas las clases de un paquete de una vez:

```java
import java.util.*;      // Scanner, Random y todas las demás de java.util
```

Es cómodo, pero tiene dos pegas: quien lee el código no sabe de dónde viene cada clase, y el asterisco **no incluye los subpaquetes** (`import java.time.*;` no importa `java.time.format.DateTimeFormatter`). Lo habitual es importar clase por clase; los entornos de desarrollo lo hacen solos.

## java.lang: el paquete que no se importa

¿Por qué nunca has importado `String`, `Math` o `System`? Porque están en `java.lang`, el único paquete que Java **importa automáticamente** en todos los ficheros.

## Cuando falta un import

Si usas una clase sin importarla, el compilador da uno de los errores más comunes y más fáciles de arreglar:

```java-run
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.println("Hola");
    }
}
```

*cannot find symbol ... class Scanner* significa casi siempre «te falta el `import`». Añade `import java.util.Scanner;` en la primera línea.

## Dos clases con el mismo nombre

Los paquetes permiten que existan clases con el mismo nombre en sitios distintos. Por ejemplo, hay una clase `Date` en `java.util` y otra en `java.sql`. Si necesitas las dos en el mismo fichero, importa una y escribe la otra con su nombre completo. Para eso sirven los paquetes: sin ellos, dos bibliotecas de distintos autores no podrían usar el mismo nombre de clase.

## Importar métodos estáticos

`import static` permite usar los miembros estáticos de una clase sin escribir su nombre:

```java-run
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {
    public static void main(String[] args) {
        System.out.println(sqrt(81));
        System.out.println(PI);
    }
}
```

Con moderación: si se abusa, deja de saberse de dónde sale cada método.

## La documentación de la API

Todas las clases de la biblioteca están documentadas en la **API de Java**, una web oficial que se genera a partir del propio código (con una herramienta llamada Javadoc). Está en <https://docs.oracle.com/en/java/javase/21/docs/api/>, o más rápido: busca en Internet «java 21 String» y el primer resultado suele ser su página.

La página de cada clase tiene siempre la misma estructura:

| Sección | Qué te dice |
| --- | --- |
| Cabecera | El **paquete** (lo que hay que importar) y una descripción general |
| *Field Summary* | Sus constantes y atributos públicos (`Math.PI`, `Integer.MAX_VALUE`) |
| *Constructor Summary* | Las formas de crear un objeto con `new` |
| *Method Summary* | Todos sus métodos, con lo que reciben y lo que devuelven |

Lo importante es saber leer la **cabecera de un método**. Esta es una línea real de la documentación de `String`:

```text
String    substring(int beginIndex, int endIndex)
          Returns a string that is a substring of this string.
```

De ahí sale todo lo necesario: el método se llama `substring`, recibe dos `int` y devuelve un `String`. Si en la primera columna aparece `static`, el método se llama sobre la clase (`Math.abs`); si no, sobre un objeto (`texto.substring`).

```java-run
public class Main {
    public static void main(String[] args) {
        // De la documentación de String:
        //   boolean  isBlank()              -> sin argumentos, devuelve boolean
        //   String   repeat(int count)      -> recibe un int, devuelve un String
        //   static String valueOf(double d) -> estático: se llama sobre la clase

        System.out.println("   ".isBlank());
        System.out.println("ja".repeat(3));
        System.out.println(String.valueOf(3.5).length());
    }
}
```

La documentación oficial está en inglés. Es el idioma de trabajo de la profesión: cuanto antes te acostumbres a leerla, mejor.

## Tus propios paquetes

Tus clases también pueden ir en paquetes: basta con que la primera línea del fichero sea `package nombre.del.paquete;` y que el fichero esté en la carpeta correspondiente. Hasta ahora has trabajado en el **paquete por defecto** (sin nombre), que es suficiente para programas de una sola clase. Organizarás tu código en paquetes cuando empieces a escribir varias clases.

> **Ojo:** Si no encuentras un método que «debería existir», no lo programes todavía: mira la documentación de la clase. Lo más probable es que exista con otro nombre.

> **Moka:** Nadie programa de memoria. Los profesionales tienen la documentación abierta en otra pestaña todo el día; consultarla no es hacer trampa, es el oficio.
