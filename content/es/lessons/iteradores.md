Las listas se pueden recorrer con un índice, pero no todas las colecciones tienen posiciones: un conjunto o un mapa no tienen «elemento 3». Java ofrece una forma común de recorrer **cualquier** colección: los **iteradores**. Y el bucle for-each que llevas usando desde la UT5 es, en realidad, un iterador disfrazado.

## La jerarquía de colecciones

Antes de recorrer, conviene ver el mapa. Las colecciones de `java.util` se organizan en interfaces:

```text
                 Iterable<E>
                     |
                Collection<E>
              /      |        \
        List<E>    Set<E>    Queue<E>
          |          |          |
     ArrayList    HashSet    ArrayDeque
     LinkedList   TreeSet    PriorityQueue

        Map<K, V>   (aparte: no es una Collection)
          |
       HashMap, TreeMap
```

| Interfaz | Qué garantiza | Ejemplo |
| --- | --- | --- |
| `List` | Orden por posición; admite repetidos | Una lista de la compra |
| `Set` | Sin elementos repetidos | Los DNI de los matriculados |
| `Queue` | Se procesa por un extremo | Una cola de impresión |
| `Map` | Pares clave → valor | Un diccionario |

Todas las `Collection` comparten métodos básicos: `add`, `remove`, `contains`, `size`, `isEmpty`, `clear`… y todas son **`Iterable`**: se pueden recorrer.

## Programar contra la interfaz

Por eso se recomienda declarar las variables con la **interfaz**, no con la clase concreta:

```java
List<String> nombres = new ArrayList<>();
Collection<String> algo = new HashSet<>();
```

Un método que recibe una `Collection<String>` funciona igual con una lista que con un conjunto.

## El iterador

Un **`Iterator`** es un objeto que recorre una colección elemento a elemento. Se pide con `iterator()` y tiene tres métodos:

| Método | Qué hace |
| --- | --- |
| `hasNext()` | `true` si quedan elementos |
| `next()` | Devuelve el siguiente y avanza |
| `remove()` | Borra el último elemento devuelto por `next()` |

```java-run
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nombres = new ArrayList<>(List.of("Ada", "Alan", "Grace"));

        Iterator<String> it = nombres.iterator();
        while (it.hasNext()) {
            String n = it.next();
            System.out.println(n);
        }
    }
}
```

`new ArrayList<>(List.of(...))` es una forma rápida de crear una lista **modificable** con valores iniciales.

## for-each es un iterador

El bucle for-each funciona con cualquier `Iterable`, y el compilador lo traduce exactamente al `while` de arriba:

```java
for (String n : nombres) {
    System.out.println(n);
}
```

Es más corto y más claro, así que es lo que usarás casi siempre.

## Borrar mientras se recorre

Hay una cosa que el for-each no puede hacer: **borrar**. Si modificas la colección mientras un for-each la recorre, salta una excepción:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));

        for (Integer n : numeros) {
            if (n % 2 == 0) {
                numeros.remove(n);
            }
        }
        System.out.println(numeros);
    }
}
```

`ConcurrentModificationException`: el iterador interno detecta que la lista ha cambiado por debajo y se niega a seguir. La solución es usar el iterador **de forma explícita** y borrar con **su** método `remove()`:

```java-run
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));

        Iterator<Integer> it = numeros.iterator();
        while (it.hasNext()) {
            if (it.next() % 2 == 0) {
                it.remove();              // el iterador borra y sigue sabiendo dónde está
            }
        }
        System.out.println(numeros);
    }
}
```

O, más corto, `numeros.removeIf(n -> n % 2 == 0);`, que hace lo mismo por dentro.

## ListIterator

Las listas ofrecen además un **`ListIterator`**, que puede ir **hacia atrás** y **modificar** elementos:

```java-run
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

public class Main {
    public static void main(String[] args) {
        List<String> palabras = new ArrayList<>(List.of("hola", "mundo", "java"));

        ListIterator<String> it = palabras.listIterator();
        while (it.hasNext()) {
            it.set(it.next().toUpperCase());      // sustituye el elemento actual
        }
        System.out.println(palabras);

        while (it.hasPrevious()) {                // ahora de atrás hacia delante
            System.out.print(it.previous() + " ");
        }
        System.out.println();
    }
}
```

## forEach con lambdas

Todas las colecciones tienen también un método **`forEach`** que recibe una lambda y la aplica a cada elemento:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nombres = List.of("Ada", "Alan", "Grace");

        nombres.forEach(n -> System.out.println("Hola, " + n));
        nombres.forEach(System.out::println);       // referencia a método
    }
}
```

## Qué usar

| Necesitas… | Usa |
| --- | --- |
| Recorrer sin modificar | for-each |
| La posición del elemento (solo listas) | `for` con índice |
| Borrar algunos elementos | `removeIf`, o un `Iterator` con `remove()` |
| Sustituir elementos o ir hacia atrás | `ListIterator` |
| Una acción corta por elemento | `forEach` con lambda |

> **Ojo:** Llama a `next()` **una sola vez** por vuelta. Si escribes `if (it.next() > 0) lista2.add(it.next());`, el segundo `next()` avanza otra vez y estarás usando un elemento distinto del que comprobaste.

> **Moka:** El iterador separa el «qué colección» del «cómo se recorre». Por eso un mismo for-each sirve para listas, conjuntos y las colecciones que inventes tú.
