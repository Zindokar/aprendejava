Lists can be traversed with an index, but not every collection has positions: a set or a map has no "element 3". Java offers a common way of going through **any** collection: **iterators**. And the for-each loop you have been using since unit 5 is, in fact, an iterator in disguise.

## The collections hierarchy

Before traversing, it's worth looking at the map. The collections in `java.util` are organised in interfaces:

```text
                 Iterable<E>
                     |
                Collection<E>
              /      |        \
        List<E>    Set<E>    Queue<E>
          |          |          |
     ArrayList    HashSet    ArrayDeque
     LinkedList   TreeSet    PriorityQueue

        Map<K, V>   (separate: it isn't a Collection)
          |
       HashMap, TreeMap
```

| Interface | What it guarantees | Example |
| --- | --- | --- |
| `List` | Order by position; allows repeats | A shopping list |
| `Set` | No repeated elements | The ID numbers of those enrolled |
| `Queue` | Processed from one end | A print queue |
| `Map` | Key → value pairs | A dictionary |

All `Collection`s share basic methods: `add`, `remove`, `contains`, `size`, `isEmpty`, `clear`… and they are all **`Iterable`**: they can be traversed.

## Programming against the interface

That's why it is recommended to declare variables with the **interface**, not with the concrete class:

```java
List<String> names = new ArrayList<>();
Collection<String> something = new HashSet<>();
```

A method that receives a `Collection<String>` works just as well with a list as with a set.

## The iterator

An **`Iterator`** is an object that goes through a collection element by element. You ask for it with `iterator()` and it has three methods:

| Method | What it does |
| --- | --- |
| `hasNext()` | `true` if there are elements left |
| `next()` | Returns the next one and moves forward |
| `remove()` | Removes the last element returned by `next()` |

```java-run
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>(List.of("Ada", "Alan", "Grace"));

        Iterator<String> it = names.iterator();
        while (it.hasNext()) {
            String n = it.next();
            System.out.println(n);
        }
    }
}
```

`new ArrayList<>(List.of(...))` is a quick way of creating a **modifiable** list with initial values.

## for-each is an iterator

The for-each loop works with any `Iterable`, and the compiler translates it exactly into the `while` above:

```java
for (String n : names) {
    System.out.println(n);
}
```

It is shorter and clearer, so it is what you will use almost always.

## Removing while traversing

There is one thing for-each can't do: **remove**. If you change the collection while a for-each is going through it, an exception is thrown:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));

        for (Integer n : numbers) {
            if (n % 2 == 0) {
                numbers.remove(n);
            }
        }
        System.out.println(numbers);
    }
}
```

`ConcurrentModificationException`: the internal iterator detects that the list has changed underneath and refuses to carry on. The solution is to use the iterator **explicitly** and remove with **its** `remove()` method:

```java-run
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));

        Iterator<Integer> it = numbers.iterator();
        while (it.hasNext()) {
            if (it.next() % 2 == 0) {
                it.remove();              // the iterator removes and still knows where it is
            }
        }
        System.out.println(numbers);
    }
}
```

Or, shorter, `numbers.removeIf(n -> n % 2 == 0);`, which does the same inside.

## ListIterator

Lists also offer a **`ListIterator`**, which can go **backwards** and **change** elements:

```java-run
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

public class Main {
    public static void main(String[] args) {
        List<String> words = new ArrayList<>(List.of("hello", "world", "java"));

        ListIterator<String> it = words.listIterator();
        while (it.hasNext()) {
            it.set(it.next().toUpperCase());      // replaces the current element
        }
        System.out.println(words);

        while (it.hasPrevious()) {                // now from back to front
            System.out.print(it.previous() + " ");
        }
        System.out.println();
    }
}
```

## forEach with lambdas

All collections also have a **`forEach`** method that receives a lambda and applies it to each element:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = List.of("Ada", "Alan", "Grace");

        names.forEach(n -> System.out.println("Hello, " + n));
        names.forEach(System.out::println);       // method reference
    }
}
```

## What to use

| You need to… | Use |
| --- | --- |
| Go through without changing anything | for-each |
| Know the element's position (lists only) | `for` with an index |
| Remove some elements | `removeIf`, or an `Iterator` with `remove()` |
| Replace elements or go backwards | `ListIterator` |
| A short action per element | `forEach` with a lambda |

> **Watch out:** Call `next()` **only once** per lap. If you write `if (it.next() > 0) list2.add(it.next());`, the second `next()` moves forward again and you'll be using a different element from the one you checked.

> **Moka:** The iterator separates "which collection" from "how it is traversed". That's why the same for-each works for lists, sets and the collections you invent yourself.
