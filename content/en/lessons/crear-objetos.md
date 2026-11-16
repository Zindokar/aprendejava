Objects don't appear by themselves: they have to be **created**. You have done it many times without stopping to think about it, in every `new Scanner(System.in)`. In this lesson you will see what exactly happens on that line.

## The new operator

An object is created with the **`new`** operator followed by the name of the class and some parentheses:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder text = new StringBuilder("Hello");

        text.append(", Java");
        System.out.println(text);
    }
}
```

On the line `StringBuilder text = new StringBuilder("Hello");` **three different things** happen:

| Part | What it does |
| --- | --- |
| `StringBuilder text` | **Declares** a variable able to refer to a `StringBuilder` |
| `new StringBuilder("Hello")` | **Creates** a new object in memory and initialises it |
| `=` | Stores in the variable the **reference** to the newly created object |

Creating an object is also called **instantiating** the class.

## Constructors

What comes after `new` is a call to a **constructor**: a special method with the same name as the class whose job is to leave the newly created object in a valid initial state. The constructor's arguments are the data the object is born with.

A class can offer **several constructors** (they are overloaded), to create objects in different ways:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder empty = new StringBuilder();           // no arguments
        StringBuilder withText = new StringBuilder("abc");   // with an initial text

        System.out.println(empty.length());
        System.out.println(withText.length());
    }
}
```

Another example: the `Random` class generates random numbers. Its constructor without arguments produces a different sequence each time; the one that receives a number (the *seed*) always produces the same sequence, which is very handy for testing:

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random die = new Random(7);

        System.out.println(die.nextInt(6) + 1);
        System.out.println(die.nextInt(6) + 1);
        System.out.println(die.nextInt(6) + 1);
    }
}
```

Run it several times: the same three numbers always come out. Remove the `7` from the constructor and they will be truly random again.

## Each object, its own state

With the same class you can create as many objects as you need, and each one is **independent**: it has its own copy of the attributes.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("one");
        StringBuilder b = new StringBuilder("two");

        a.append("!!!");

        System.out.println(a);
        System.out.println(b);
    }
}
```

Changing `a` doesn't affect `b`: they are two different objects.

## Variables that store references

A variable of an object type **doesn't contain the object**: it contains a **reference**, the information needed to find it in memory. Imagine the object is a balloon and the variable is the string holding it.

```text
   variable                object in memory
  ┌────────┐             ┌──────────────────┐
  │  text  ├────────────▶│  StringBuilder   │
  └────────┘             │  "Hello, Java"   │
                         └──────────────────┘
```

This explains why you can **declare** a variable without creating any object: you have the string, but there is no balloon yet.

```java
StringBuilder text;                   // just the variable: there is no object yet
text = new StringBuilder("Hello");    // now there is
```

## Objects without new

There are three situations in which you get an object without writing `new`:

- **Text literals**: `"Hello"` is already a `String` object. It is a language shortcut because they are used so much.
- Methods that **return** an object: `text.toUpperCase()` returns a new `String`.
- **Factory methods**: some classes don't offer public constructors, but static methods that create the object, like `LocalDate.of(2025, 1, 15)` or `LocalDate.now()`, which you'll see in the lesson on dates.

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2025, 12, 25);
        System.out.println(date);
        System.out.println(date.getDayOfWeek());
    }
}
```

## Primitive types aren't created

Primitive types **are not objects**: they are not instantiated, they have no constructor and the variable stores the value directly.

```java
int age = 18;                                 // primitive: no new
StringBuilder sb = new StringBuilder("18");   // object: it is created
```

> **Watch out:** Declaring is not creating. `Scanner keyboard;` only reserves the variable; if you use it before assigning it an object, the program doesn't compile ("variable might not have been initialised").

> **Moka:** Each `new` makes a new, different object, even if you pass it the same data. Two `new StringBuilder("hello")` are two different balloons with the same drawing.
