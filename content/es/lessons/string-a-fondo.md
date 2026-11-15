`String` es, con diferencia, la clase que más vas a usar. Llevas desde la primera lección escribiendo textos entre comillas; ahora toca conocerla de verdad: cómo se comparan dos textos, cómo se buscan y extraen partes y por qué un `String` no cambia nunca.

## Caracteres con posición

Un `String` es una secuencia de caracteres numerados **desde 0**. El último está en la posición `length() - 1`:

```text
 J   a   v   a
 0   1   2   3        length() = 4
```

```java-run
public class Main {
    public static void main(String[] args) {
        String palabra = "Java";

        System.out.println(palabra.length());
        System.out.println(palabra.charAt(0));
        System.out.println(palabra.charAt(palabra.length() - 1));

        for (int i = 0; i < palabra.length(); i++) {
            System.out.println(i + ": " + palabra.charAt(i));
        }
    }
}
```

Pedir una posición que no existe (`palabra.charAt(4)`) detiene el programa con una `StringIndexOutOfBoundsException`.

## Comparar textos: equals, nunca ==

Es **el** error clásico de Java. Con objetos, `==` compara referencias («¿son el mismo objeto?»), no el contenido. Para saber si dos textos tienen los mismos caracteres hay que usar **`equals`**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String respuesta = teclado.nextLine();

        System.out.println(respuesta == "si");
        System.out.println(respuesta.equals("si"));
        System.out.println(respuesta.equalsIgnoreCase("SI"));
    }
}
```
```stdin
si
```

El `==` da `false` aunque el usuario haya escrito exactamente `si`: el texto leído y el literal son dos objetos distintos. `equalsIgnoreCase` compara sin distinguir mayúsculas de minúsculas.

> **Ojo:** A veces `==` entre dos `String` «funciona» (por ejemplo, entre dos literales iguales, que Java reutiliza). No te fíes: es casualidad de la implementación. Para comparar textos, **siempre `equals`**.

Para ordenar alfabéticamente está `compareTo`, que devuelve un número negativo, cero o positivo según el primer texto vaya antes, sea igual o vaya después:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("ana".compareTo("luis"));   // negativo: "ana" va antes
        System.out.println("luis".compareTo("ana"));   // positivo
        System.out.println("ana".compareTo("ana"));    // cero
    }
}
```

## Buscar dentro de un texto

| Método | Devuelve |
| --- | --- |
| `contains("va")` | `true` si el texto contiene ese fragmento |
| `startsWith("Ja")`, `endsWith("va")` | Si empieza o termina así |
| `indexOf("a")` | La posición de la **primera** aparición, o `-1` si no está |
| `lastIndexOf("a")` | La posición de la **última** aparición, o `-1` |
| `isEmpty()` | `true` si tiene longitud 0 |
| `isBlank()` | `true` si está vacío o solo tiene espacios |

```java-run
public class Main {
    public static void main(String[] args) {
        String correo = "ada@ejemplo.com";

        System.out.println(correo.contains("@"));
        System.out.println(correo.indexOf("@"));
        System.out.println(correo.indexOf("#"));
        System.out.println(correo.endsWith(".com"));
    }
}
```

## Extraer partes: substring

`substring(inicio, fin)` devuelve el fragmento que va desde la posición `inicio` **incluida** hasta `fin` **sin incluir**. Con un solo argumento llega hasta el final:

```java-run
public class Main {
    public static void main(String[] args) {
        String correo = "ada@ejemplo.com";
        int arroba = correo.indexOf("@");

        String usuario = correo.substring(0, arroba);
        String dominio = correo.substring(arroba + 1);

        System.out.println(usuario);
        System.out.println(dominio);
    }
}
```

Un truco para no equivocarte: la longitud del resultado es siempre `fin - inicio`.

## Métodos que «transforman»

| Método | Resultado para `"  Hola Mundo  "` |
| --- | --- |
| `toUpperCase()` | `"  HOLA MUNDO  "` |
| `toLowerCase()` | `"  hola mundo  "` |
| `trim()` | `"Hola Mundo"` (sin espacios en los extremos) |
| `replace("o", "0")` | `"  H0la Mund0  "` |
| `repeat(2)` | El texto dos veces seguidas |

También puedes trocear un texto con `split`, que devuelve sus partes en un array, y unir textos con `String.join`:

```java-run
public class Main {
    public static void main(String[] args) {
        String linea = "manzana,pera,uva";
        String[] frutas = linea.split(",");

        System.out.println(frutas.length);
        System.out.println(frutas[0]);
        System.out.println(String.join(" + ", frutas));
    }
}
```

## Los String son inmutables

Fíjate en que he escrito «transforman» entre comillas. Un `String`, una vez creado, **no cambia nunca**: es **inmutable**. Ningún método modifica el texto original; todos devuelven un `String` **nuevo**.

```java-run
public class Main {
    public static void main(String[] args) {
        String nombre = "ada";

        nombre.toUpperCase();          // el resultado se pierde
        System.out.println(nombre);

        nombre = nombre.toUpperCase(); // se guarda el String nuevo
        System.out.println(nombre);
    }
}
```

La primera llamada no hace nada útil: crea `"ADA"` y lo tira. Para «cambiar» un texto hay que **asignar el resultado** a la variable.

## Construir textos: StringBuilder

Como cada concatenación crea un `String` nuevo, construir un texto largo dentro de un bucle con `+=` genera miles de objetos intermedios. Para eso existe **`StringBuilder`**, un texto **mutable** pensado para irse modificando:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

        for (int i = 1; i <= 5; i++) {
            sb.append(i).append(" ");
        }

        String resultado = sb.toString();
        System.out.println(resultado);
    }
}
```

`append` admite cualquier tipo y devuelve el propio `StringBuilder`, por eso se puede encadenar. Al terminar, `toString()` entrega el `String` definitivo.

## Textos y números

- De número a texto: `String.valueOf(42)` o, más corto, `"" + 42`.
- De texto a número: `Integer.parseInt("42")`, `Double.parseDouble("3.5")`.
- Con formato: `String.format("%.2f", 3.14159)` funciona como `printf`, pero **devuelve** el texto en lugar de imprimirlo.

> **Moka:** Dos frases para grabarse a fuego: «los textos se comparan con `equals`» y «los métodos de `String` no cambian el texto, devuelven otro». Entre las dos explican la mitad de los fallos de los programas que manejan texto.
