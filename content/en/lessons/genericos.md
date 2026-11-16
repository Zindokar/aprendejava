In `ArrayList<String>`, that `<String>` is a **type parameter**: the same `ArrayList` class can store texts, numbers or students, and in each case the compiler knows what's inside. Classes and methods that work like this are called **generics**, and you can write them too.

## Before generics

Before Java 5 lists stored `Object`, anything at all. When taking an element out you had to make a cast, and nothing stopped you from putting in the wrong type:

```java
ArrayList list = new ArrayList();       // no type (don't do it)
list.add("hello");
list.add(42);                           // nobody complains
String s = (String) list.get(1);        // ClassCastException at run time
```

With generics, the error appears **when compiling**, and the casts disappear:

```java
ArrayList<String> list = new ArrayList<>();
list.add("hello");
list.add(42);                           // doesn't compile
String s = list.get(0);                 // no cast
```

That is the advantage of generics: **type safety** checked by the compiler.

## Writing a generic class

A generic class declares one or more type parameters between `< >` after its name. Inside, that name is used as if it were any type:

```java-run
public class Main {
    public static void main(String[] args) {
        Box<String> b1 = new Box<>("a present");
        Box<Integer> b2 = new Box<>(42);

        String s = b1.open();             // no cast
        int n = b2.open() + 1;

        System.out.println(s);
        System.out.println(n);
    }
}

class Box<T> {
    private T contents;

    public Box(T contents) {
        this.contents = contents;
    }

    public T open() {
        return contents;
    }
}
```

`T` is a gap that is filled in when the class is used: in `Box<String>`, `T` is `String`; in `Box<Integer>`, it is `Integer`. A single class works for any type, and every use is safe.

By convention, type parameters are **a single uppercase letter**:

| Letter | Usual use |
| --- | --- |
| `T` | Type |
| `E` | Element of a collection |
| `K`, `V` | Key and value of a map |
| `R` | Result (*return*) |

## Several type parameters

```java-run
public class Main {
    public static void main(String[] args) {
        Pair<String, Integer> age = new Pair<>("Ada", 36);
        Pair<String, Double> mark = new Pair<>("Alan", 9.5);

        System.out.println(age);
        System.out.println(mark.getFirst() + " got " + mark.getSecond());
    }
}

class Pair<A, B> {
    private final A first;
    private final B second;

    public Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    public A getFirst() {
        return first;
    }

    public B getSecond() {
        return second;
    }

    @Override
    public String toString() {
        return "(" + first + ", " + second + ")";
    }
}
```

`Map<K, V>`, which you'll see soon, is exactly this: a collection of key-value pairs.

## Generic methods

A method can also be generic, even if its class isn't. The type parameter is declared **before the return type**:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        String[] names = { "Ada", "Alan", "Grace" };
        Integer[] numbers = { 4, 8, 15 };

        System.out.println(last(names));
        System.out.println(last(numbers));

        List<String> list = toList(names);
        System.out.println(list);
    }

    static <T> T last(T[] data) {
        return data[data.length - 1];
    }

    static <T> List<T> toList(T[] data) {
        List<T> result = new ArrayList<>();
        for (T d : data) {
            result.add(d);
        }
        return result;
    }
}
```

You don't need to say what `T` is when calling: the compiler deduces it from the arguments.

## Bounded types

Sometimes the method needs `T` to be able to do something. For example, to find the largest you have to be able to **compare**. With `extends` you limit which types are accepted:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(larger(3, 9));
        System.out.println(larger("pear", "apple"));
        System.out.println(larger(2.5, -1.0));
    }

    static <T extends Comparable<T>> T larger(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }
}
```

`<T extends Comparable<T>>` means: "`T` can be any type that knows how to compare itself with another `T`". `Integer`, `String` and `Double` meet it. In the lesson on sorting you'll see how to make your own classes meet it too.

In generics, `extends` works for both classes and interfaces.

## The wildcard ?

A `List<Integer>` **is not** a `List<Number>`, even though `Integer` inherits from `Number`. If a method must accept lists of several related types, the **`?`** wildcard is used:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> integers = List.of(1, 2, 3);
        List<Double> decimals = List.of(1.5, 2.5);

        System.out.println(sum(integers));
        System.out.println(sum(decimals));
    }

    static double sum(List<? extends Number> numbers) {
        double total = 0;
        for (Number n : numbers) {
            total += n.doubleValue();
        }
        return total;
    }
}
```

`List<? extends Number>` accepts a list of `Number` or of any subclass. `List.of(...)` creates a small, **immutable** list, very handy for examples.

> **Watch out:** Don't use "raw" collections, without `< >` (`ArrayList list = new ArrayList();`). They compile for compatibility with old code, but you lose all the type checking and the compiler will give you a *warning*.

> **Moka:** Generics let you write the code once and have the compiler watch every use. A `Box<T>` works for everything, and a `Box<String>` will never contain anything else.
