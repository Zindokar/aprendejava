A list stores everything you give it, in order and with repeats. But very often what matters is **which elements there are**, without repeats: the tags of an article, the students who have handed in an assignment, the different words of a text. That's what **sets** (`Set`) are for.

## A set doesn't allow repeats

```java-run
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> handedIn = new HashSet<>();

        System.out.println(handedIn.add("Ada"));      // true: added
        System.out.println(handedIn.add("Alan"));     // true
        System.out.println(handedIn.add("Ada"));      // false: it was already there

        System.out.println(handedIn.size());
        System.out.println(handedIn.contains("Alan"));
    }
}
```

`add` returns `false` when the element was already there, and the set doesn't change. There's no need to check first with `contains`: the set itself takes care of it.

Sets **have no positions**: there is no `get(i)`. They are traversed with for-each or with an iterator.

## HashSet: fast, without order

**`HashSet`** is the most used implementation. It is very fast at adding, removing and checking whether something is there, even with millions of elements. In exchange, it **guarantees no order** when traversed:

```java-run
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> fruits = new HashSet<>();
        fruits.add("pear");
        fruits.add("apple");
        fruits.add("grape");
        fruits.add("kiwi");

        System.out.println(fruits);      // in an order you don't control
    }
}
```

The order depends on the `hashCode` of each element and can change from one Java version to another. Never write a program that depends on it.

## TreeSet: always sorted

**`TreeSet`** keeps the elements **sorted** naturally: numbers from smallest to largest, texts alphabetically. It is somewhat slower than `HashSet`, but offers methods that take advantage of the order:

```java-run
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> marks = new TreeSet<>();
        marks.add(7);
        marks.add(3);
        marks.add(10);
        marks.add(5);
        marks.add(7);

        System.out.println(marks);
        System.out.println("Lowest: " + marks.first());
        System.out.println("Highest: " + marks.last());
        System.out.println("Less than 7: " + marks.headSet(7));
        System.out.println("From 5: " + marks.tailSet(5));
        System.out.println("First greater than 5: " + marks.higher(5));
    }
}
```

## LinkedHashSet: order of arrival

There is a third option, **`LinkedHashSet`**, which keeps the **order in which the elements were added**. It is perfect for removing repeats from a list without scrambling it:

```java-run
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        List<String> visits = List.of("home", "shop", "home", "cart", "shop", "payment");

        Set<String> pages = new LinkedHashSet<>(visits);
        System.out.println(pages);

        List<String> noRepeats = new ArrayList<>(pages);
        System.out.println(noRepeats.get(2));
    }
}
```

Every collection has a constructor that receives another collection and copies its elements. That's how you go from list to set and vice versa.

| Implementation | Order when traversing | Speed |
| --- | --- | --- |
| `HashSet` | None guaranteed | The fastest |
| `LinkedHashSet` | Insertion order | Almost the same |
| `TreeSet` | Sorted (natural or with a `Comparator`) | Somewhat slower |

## Set operations

The operations of set theory are done with `Collection` methods. Since they **change** the set they are called on, you usually work on a copy:

```java-run
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Set<String> programming = new TreeSet<>(Set.of("Ada", "Alan", "Grace", "Linus"));
        Set<String> environments = new TreeSet<>(Set.of("Alan", "Linus", "Margaret"));

        Set<String> union = new TreeSet<>(programming);
        union.addAll(environments);
        System.out.println("In either: " + union);

        Set<String> intersection = new TreeSet<>(programming);
        intersection.retainAll(environments);
        System.out.println("In both: " + intersection);

        Set<String> difference = new TreeSet<>(programming);
        difference.removeAll(environments);
        System.out.println("Only in Programming: " + difference);
    }
}
```

| Operation | Method |
| --- | --- |
| Union A ∪ B | `a.addAll(b)` |
| Intersection A ∩ B | `a.retainAll(b)` |
| Difference A − B | `a.removeAll(b)` |
| B ⊆ A? | `a.containsAll(b)` |

## Sets of your own objects

To know whether an element is already there, a `HashSet` uses **`hashCode` and `equals`**. If you store objects of a class of yours that doesn't redefine them, two objects with the same data will be considered different and both will go in:

```java-run
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<Student> group = new HashSet<>();
        group.add(new Student("111A", "Ada"));
        group.add(new Student("111A", "Ada Lovelace"));    // same ID: it doesn't go in
        group.add(new Student("222B", "Alan"));

        System.out.println(group.size());
    }
}

class Student {
    private String id;
    private String name;

    Student(String id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof Student s && id.equals(s.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
```

Delete both methods and you'll see the size become 3. This is the practical reason for the rule from unit 6: **if you redefine `equals`, redefine `hashCode`**.

A `TreeSet`, on the other hand, doesn't use `hashCode`: it needs to know how to **compare** the elements, as you'll see in the lesson on sorting.

> **Watch out:** Don't change an object that is inside a `HashSet` in a way that changes its `hashCode`: the set will look for it in the wrong place and will stop finding it. The safest thing is to store immutable objects in sets (texts, numbers, records).

> **Moka:** If you find yourself writing `if (!list.contains(x)) list.add(x);`, what you need is a set.
