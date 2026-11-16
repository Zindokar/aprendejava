A variable of an object type stores a reference, not the object. Three consequences come out of that simple idea, and they explain a good share of the errors in a Java program: two variables can share an object, a variable can refer to **none**, and an object can be left with nobody holding it.

## Assigning copies the reference, not the object

With primitive types, `b = a` copies the value: afterwards they are independent. With objects, `b = a` copies **the reference**: both variables now point to the **same object**.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("Hello");
        StringBuilder b = a;      // no new object is created

        b.append(" world");

        System.out.println(a);
        System.out.println(b);
    }
}
```

There is only **one** `new`, so there is only **one** object, with two names. Whatever is done through `b` is seen through `a`. This is called having **aliases** or shared references.

```text
   a ───┐
        ├──▶  StringBuilder "Hello world"
   b ───┘
```

If you want two independent objects, you have to create two: `StringBuilder b = new StringBuilder(a);` builds a copy.

## Comparing references: ==

With objects, the `==` operator **doesn't compare the contents**: it compares the references. It answers the question "are they the same object?", not "are they equal?".

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("Java");
        StringBuilder b = new StringBuilder("Java");
        StringBuilder c = a;

        System.out.println(a == b);   // two different objects with the same text
        System.out.println(a == c);   // the same object
    }
}
```

To compare the **contents** of two objects you use the `equals` method, as you'll see with `String`s in the next lesson.

## null: the reference to nothing

A variable of an object type may not point to any object. That "nothing" has a special value: **`null`**.

```java
String name = null;     // the variable exists, but it doesn't refer to any object
```

`null` is only valid for reference types: an `int` can't be `null`. It is used to represent missing data: "not chosen yet", "not found".

## NullPointerException

The problem comes when you try to **use** an object that doesn't exist. If you call a method on a variable that is `null`, the program stops with Java's most famous exception:

```java-run
public class Main {
    public static void main(String[] args) {
        String name = null;
        System.out.println(name.length());
    }
}
```

`NullPointerException` (abbreviated **NPE**) always means the same thing: you put a dot after something that was `null`. The error message tells you which line it happened on and which method was being called.

The way to protect yourself is to **check before using**:

```java-run
public class Main {
    public static void main(String[] args) {
        String name = null;

        if (name != null) {
            System.out.println(name.length());
        } else {
            System.out.println("There is no name");
        }
    }
}
```

Thanks to short-circuit evaluation you can check and use in the same condition, always with the check **first**: `if (name != null && name.length() > 3)`.

## null is not an empty text

Don't confuse these three situations:

| Value | What it means | `length()` |
| --- | --- | --- |
| `null` | There is no object | NullPointerException |
| `""` | There is a `String` with zero characters | `0` |
| `" "` | There is a `String` with one space | `1` |

## The garbage collector

What happens to an object when no variable references it any more? It becomes **unreachable**: the program has no way of using it again.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder text = new StringBuilder("first");
        text = new StringBuilder("second");   // the object "first" is left without references

        System.out.println(text);
    }
}
```

In other languages, like C, the programmer has to free memory by hand, and forgetting to do so causes memory leaks. In Java this is handled by the **garbage collector**: a JVM mechanism that, every now and then, finds unreachable objects and recovers the memory they were using.

Three ideas about the collector:

- It is **automatic**: you don't call it and there is no `delete`.
- An object is a candidate for collection when **there are no references left** to it (for example, when `null` or another object is assigned to the variable, or when the method where the local variable lived ends).
- **You don't know when** it will act: the JVM decides.

## Summary

| Operation | With primitives | With objects |
| --- | --- | --- |
| `b = a` | Copies the value | Copies the reference: same object |
| `a == b` | Compares the values | Compares whether they are the same object |
| "Empty" value | Doesn't exist (there is always a value) | `null` |

> **Watch out:** A `NullPointerException` isn't fixed by "adding a try". It is fixed by finding out **why** that variable was `null`: did you forget the `new`? Did a method return `null` because it didn't find what it was looking for?

> **Moka:** Tony Hoare, who invented the null reference in 1965, years later called it his "billion-dollar mistake", because of all the failures it has caused. Check your `null`s and you'll save yourself your share of the bill.
