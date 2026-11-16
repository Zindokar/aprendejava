Hay problemas en los que no importa acceder a cualquier elemento, sino **en qué orden salen**. El botón «deshacer» de un editor recupera el **último** cambio; una impresora atiende los trabajos en el orden en que **llegaron**. Son las dos estructuras clásicas: la **pila** y la **cola**.

## Pila: el último en entrar, el primero en salir

Una **pila** (*stack*) funciona como una pila de platos: se pone encima y se quita de encima. Se dice que es **LIFO** (*last in, first out*).

| Operación | Qué hace |
| --- | --- |
| `push(e)` | Apila: pone `e` encima |
| `pop()` | Desapila: quita y devuelve el de encima |
| `peek()` | Mira el de encima sin quitarlo |

En Java, la clase recomendada es **`ArrayDeque`**, usada a través de la interfaz `Deque`:

```java-run
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> deshacer = new ArrayDeque<>();

        deshacer.push("escribir 'Hola'");
        deshacer.push("poner negrita");
        deshacer.push("borrar línea");

        System.out.println("Encima: " + deshacer.peek());

        while (!deshacer.isEmpty()) {
            System.out.println("Deshaciendo: " + deshacer.pop());
        }
    }
}
```

Los cambios se deshacen en orden inverso a como se hicieron. Existe también una clase `Stack`, pero es antigua y no se recomienda.

## Para qué sirve una pila

Las pilas aparecen cada vez que hay que **volver atrás** o **emparejar** cosas: el historial del navegador, la pila de llamadas de la UT8 o comprobar si los paréntesis de una expresión están bien cerrados:

```java-run
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        String[] expresiones = { "(a + [b * c])", "(a + b]", "((a)", "{[()()]}" };
        for (String e : expresiones) {
            System.out.println(e + " -> " + equilibrada(e));
        }
    }

    static boolean equilibrada(String texto) {
        Deque<Character> pila = new ArrayDeque<>();
        for (char c : texto.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                pila.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                if (pila.isEmpty()) {
                    return false;
                }
                char abierto = pila.pop();
                if ((c == ')' && abierto != '(') || (c == ']' && abierto != '[') || (c == '}' && abierto != '{')) {
                    return false;
                }
            }
        }
        return pila.isEmpty();
    }
}
```

## Cola: el primero en entrar, el primero en salir

Una **cola** (*queue*) funciona como la cola del supermercado: se entra por el final y se sale por el principio. Es **FIFO** (*first in, first out*).

| Operación | Qué hace | Si la cola está vacía |
| --- | --- | --- |
| `offer(e)` | Añade al final | — |
| `poll()` | Quita y devuelve el primero | Devuelve `null` |
| `peek()` | Mira el primero sin quitarlo | Devuelve `null` |

(También existen `add`, `remove` y `element`, que hacen lo mismo pero lanzan una excepción en lugar de devolver `null`.)

```java-run
import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> impresora = new ArrayDeque<>();

        impresora.offer("memoria.pdf");
        impresora.offer("factura.pdf");
        impresora.offer("foto.png");

        System.out.println("Siguiente: " + impresora.peek());

        String trabajo;
        while ((trabajo = impresora.poll()) != null) {
            System.out.println("Imprimiendo " + trabajo);
        }
    }
}
```

## Deque: las dos cosas a la vez

**`Deque`** (*double-ended queue*, se pronuncia «dek») permite añadir y quitar **por los dos extremos**. Por eso la misma clase `ArrayDeque` sirve de pila y de cola:

| Extremo | Añadir | Quitar | Mirar |
| --- | --- | --- | --- |
| Principio | `offerFirst` / `push` | `pollFirst` / `pop` | `peekFirst` |
| Final | `offerLast` / `offer` | `pollLast` | `peekLast` |

## Cola con prioridad

Una **`PriorityQueue`** no atiende por orden de llegada, sino por **prioridad**: siempre sale primero el menor según su orden natural o el `Comparator` que le des. Es la sala de espera de urgencias:

```java-run
import java.util.Comparator;
import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<Paciente> urgencias =
                new PriorityQueue<>(Comparator.comparingInt(Paciente::gravedad).reversed());

        urgencias.offer(new Paciente("Ada", 2));
        urgencias.offer(new Paciente("Alan", 5));
        urgencias.offer(new Paciente("Grace", 3));
        urgencias.offer(new Paciente("Linus", 5));

        while (!urgencias.isEmpty()) {
            System.out.println("Atendiendo a " + urgencias.poll());
        }
    }
}

record Paciente(String nombre, int gravedad) { }
```

Ojo: al **imprimir** o recorrer una `PriorityQueue` los elementos no aparecen ordenados. Solo se garantiza el orden al sacarlos con `poll`. Y entre dos de igual prioridad, no está definido quién sale antes.

## LinkedList

**`LinkedList`** es otra implementación de `List` que, además, implementa `Deque`. En lugar de un array, guarda cada elemento en un nodo enlazado con el anterior y el siguiente:

```java-run
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        LinkedList<Integer> lista = new LinkedList<>();
        lista.add(20);
        lista.addFirst(10);
        lista.addLast(30);
        lista.add(1, 15);

        System.out.println(lista);
        System.out.println(lista.getFirst() + " ... " + lista.getLast());
        lista.removeFirst();
        System.out.println(lista);
    }
}
```

| | `ArrayList` | `LinkedList` |
| --- | --- | --- |
| `get(i)` | Inmediato | Lento: recorre los nodos hasta `i` |
| Insertar o borrar al principio | Lento: desplaza todo | Inmediato |
| Memoria | Compacta | Más: cada nodo guarda dos enlaces |

En la práctica, `ArrayList` es mejor para casi todo, y `ArrayDeque` es mejor como pila o cola. `LinkedList` se usa poco, pero conviene conocerla porque aparece en mucho código y en los exámenes.

> **Ojo:** `ArrayDeque` no admite elementos `null`, precisamente porque `poll` y `peek` usan `null` para decir «está vacía».

> **Moka:** Antes de elegir una colección, pregúntate en qué orden vas a sacar los datos. El último que entró: pila. El primero: cola. El más urgente: cola con prioridad.
