Una variable de tipo objeto guarda una referencia, no el objeto. De esa idea tan sencilla salen tres consecuencias que explican buena parte de los errores de un programa Java: dos variables pueden compartir un objeto, una variable puede no referirse a **ninguno**, y un objeto puede quedarse sin nadie que lo sujete.

## Asignar copia la referencia, no el objeto

Con tipos primitivos, `b = a` copia el valor: después son independientes. Con objetos, `b = a` copia **la referencia**: las dos variables pasan a apuntar al **mismo objeto**.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("Hola");
        StringBuilder b = a;      // no se crea ningún objeto nuevo

        b.append(" mundo");

        System.out.println(a);
        System.out.println(b);
    }
}
```

Solo hay **un** `new`, así que solo hay **un** objeto, con dos nombres. Lo que se hace a través de `b` se ve a través de `a`. A esto se le llama tener **alias** o referencias compartidas.

```text
   a ───┐
        ├──▶  StringBuilder "Hola mundo"
   b ───┘
```

Si quieres dos objetos independientes, tienes que crear dos: `StringBuilder b = new StringBuilder(a);` construye una copia.

## Comparar referencias: ==

Con objetos, el operador `==` **no compara el contenido**: compara las referencias. Responde a la pregunta «¿son el mismo objeto?», no a «¿son iguales?».

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("Java");
        StringBuilder b = new StringBuilder("Java");
        StringBuilder c = a;

        System.out.println(a == b);   // dos objetos distintos con el mismo texto
        System.out.println(a == c);   // el mismo objeto
    }
}
```

Para comparar el **contenido** de dos objetos se usa el método `equals`, como verás con los `String` en la siguiente lección.

## null: la referencia a nada

Una variable de tipo objeto puede no apuntar a ningún objeto. Ese «nada» tiene un valor especial: **`null`**.

```java
String nombre = null;     // la variable existe, pero no se refiere a ningún objeto
```

`null` solo vale para tipos referencia: un `int` no puede ser `null`. Sirve para representar la ausencia de dato: «todavía no se ha elegido», «no se ha encontrado».

## NullPointerException

El problema llega cuando intentas **usar** un objeto que no existe. Si llamas a un método sobre una variable que vale `null`, el programa se detiene con la excepción más famosa de Java:

```java-run
public class Main {
    public static void main(String[] args) {
        String nombre = null;
        System.out.println(nombre.length());
    }
}
```

`NullPointerException` (abreviada **NPE**) significa siempre lo mismo: has puesto un punto detrás de algo que valía `null`. El mensaje de error indica en qué línea ha ocurrido y a qué método se intentaba llamar.

La forma de protegerse es **comprobar antes de usar**:

```java-run
public class Main {
    public static void main(String[] args) {
        String nombre = null;

        if (nombre != null) {
            System.out.println(nombre.length());
        } else {
            System.out.println("No hay nombre");
        }
    }
}
```

Gracias al cortocircuito se puede comprobar y usar en la misma condición, siempre con la comprobación **primero**: `if (nombre != null && nombre.length() > 3)`.

## null no es un texto vacío

No confundas estas tres situaciones:

| Valor | Qué significa | `length()` |
| --- | --- | --- |
| `null` | No hay objeto | NullPointerException |
| `""` | Hay un `String` con cero caracteres | `0` |
| `" "` | Hay un `String` con un espacio | `1` |

## El recolector de basura

¿Qué pasa con un objeto cuando ya ninguna variable lo referencia? Se vuelve **inalcanzable**: el programa no tiene forma de volver a usarlo.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder texto = new StringBuilder("primero");
        texto = new StringBuilder("segundo");   // el objeto "primero" se queda sin referencias

        System.out.println(texto);
    }
}
```

En otros lenguajes, como C, el programador tiene que liberar la memoria a mano, y olvidarse provoca fugas de memoria. En Java se encarga de ello el **recolector de basura** (*garbage collector*): un mecanismo de la JVM que, de vez en cuando, localiza los objetos inalcanzables y recupera la memoria que ocupaban.

Tres ideas sobre el recolector:

- Es **automático**: no hay que llamarlo ni existe un `delete`.
- Un objeto es candidato a ser recogido cuando **no queda ninguna referencia** hacia él (por ejemplo, al asignar `null` u otro objeto a la variable, o al terminar el método donde vivía la variable local).
- **No se sabe cuándo** actuará: lo decide la JVM.

## Resumen

| Operación | Con primitivos | Con objetos |
| --- | --- | --- |
| `b = a` | Copia el valor | Copia la referencia: mismo objeto |
| `a == b` | Compara los valores | Compara si son el mismo objeto |
| Valor «vacío» | No existe (siempre hay un valor) | `null` |

> **Ojo:** Un `NullPointerException` no se arregla «poniendo un try». Se arregla averiguando **por qué** esa variable valía `null`: ¿se te olvidó el `new`?, ¿un método devolvió `null` porque no encontró lo que buscaba?

> **Moka:** Tony Hoare, que inventó la referencia nula en 1965, la llamó años después su «error de los mil millones de dólares», por todos los fallos que ha causado. Comprueba tus `null` y te ahorrarás tu parte de la factura.
