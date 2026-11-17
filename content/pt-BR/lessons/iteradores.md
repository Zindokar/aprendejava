As listas podem ser percorridas com um índice, mas nem todas as coleções têm posições: um conjunto ou um mapa não têm «elemento 3». Java oferece uma forma comum de percorrer **qualquer** coleção: os **iteradores**. E o laço for-each que você usa desde a UT5 é, na verdade, um iterador disfarçado.

## A hierarquia de coleções

Antes de percorrer, convém ver o mapa. As coleções de `java.util` são organizadas em interfaces:

```text
                 Iterable<E>
                     |
                Collection<E>
              /      |        \
        List<E>    Set<E>    Queue<E>
          |          |          |
     ArrayList    HashSet    ArrayDeque
     LinkedList   TreeSet    PriorityQueue

        Map<K, V>   (à parte: não é uma Collection)
          |
       HashMap, TreeMap
```

| Interface | O que garante | Exemplo |
| --- | --- | --- |
| `List` | Ordem por posição; aceita repetidos | Uma lista de compras |
| `Set` | Sem elementos repetidos | Os CPFs dos matriculados |
| `Queue` | É processada por uma ponta | Uma fila de impressão |
| `Map` | Pares chave → valor | Um dicionário |

Todas as `Collection` compartilham métodos básicos: `add`, `remove`, `contains`, `size`, `isEmpty`, `clear`… e todas são **`Iterable`**: podem ser percorridas.

## Programar para a interface

Por isso recomenda-se declarar as variáveis com a **interface**, não com a classe concreta:

```java
List<String> nomes = new ArrayList<>();
Collection<String> algo = new HashSet<>();
```

Um método que recebe uma `Collection<String>` funciona igual com uma lista ou com um conjunto.

## O iterador

Um **`Iterator`** é um objeto que percorre uma coleção elemento a elemento. Ele é pedido com `iterator()` e tem três métodos:

| Método | O que faz |
| --- | --- |
| `hasNext()` | `true` se restam elementos |
| `next()` | Devolve o seguinte e avança |
| `remove()` | Apaga o último elemento devolvido por `next()` |

```java-run
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nomes = new ArrayList<>(List.of("Ada", "Alan", "Grace"));

        Iterator<String> it = nomes.iterator();
        while (it.hasNext()) {
            String n = it.next();
            System.out.println(n);
        }
    }
}
```

`new ArrayList<>(List.of(...))` é uma forma rápida de criar uma lista **modificável** com valores iniciais.

## for-each é um iterador

O laço for-each funciona com qualquer `Iterable`, e o compilador o traduz exatamente para o `while` de cima:

```java
for (String n : nomes) {
    System.out.println(n);
}
```

É mais curto e mais claro, então é o que você vai usar quase sempre.

## Apagar enquanto se percorre

Há uma coisa que o for-each não pode fazer: **apagar**. Se você modificar a coleção enquanto um for-each a percorre, é lançada uma exceção:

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

`ConcurrentModificationException`: o iterador interno detecta que a lista mudou por baixo dele e se recusa a continuar. A solução é usar o iterador **de forma explícita** e apagar com o método `remove()` **dele**:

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
                it.remove();              // o iterador apaga e continua sabendo onde está
            }
        }
        System.out.println(numeros);
    }
}
```

Ou, mais curto, `numeros.removeIf(n -> n % 2 == 0);`, que faz o mesmo por dentro.

## ListIterator

As listas oferecem ainda um **`ListIterator`**, que pode ir **para trás** e **modificar** elementos:

```java-run
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

public class Main {
    public static void main(String[] args) {
        List<String> palavras = new ArrayList<>(List.of("olá", "mundo", "java"));

        ListIterator<String> it = palavras.listIterator();
        while (it.hasNext()) {
            it.set(it.next().toUpperCase());      // substitui o elemento atual
        }
        System.out.println(palavras);

        while (it.hasPrevious()) {                // agora de trás para frente
            System.out.print(it.previous() + " ");
        }
        System.out.println();
    }
}
```

## forEach com lambdas

Todas as coleções têm também um método **`forEach`** que recebe uma lambda e a aplica a cada elemento:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> nomes = List.of("Ada", "Alan", "Grace");

        nomes.forEach(n -> System.out.println("Olá, " + n));
        nomes.forEach(System.out::println);       // referência a método
    }
}
```

## O que usar

| Você precisa… | Use |
| --- | --- |
| Percorrer sem modificar | for-each |
| Da posição do elemento (só listas) | `for` com índice |
| Apagar alguns elementos | `removeIf`, ou um `Iterator` com `remove()` |
| Substituir elementos ou ir para trás | `ListIterator` |
| Uma ação curta por elemento | `forEach` com lambda |

> **Atenção:** Chame `next()` **uma única vez** por volta. Se você escrever `if (it.next() > 0) lista2.add(it.next());`, o segundo `next()` avança de novo e você estará usando um elemento diferente do que verificou.

> **Moka:** O iterador separa o «qual coleção» do «como se percorre». Por isso um mesmo for-each serve para listas, conjuntos e as coleções que você inventar.
