Until now each class was independent and had a name. But some classes only make sense inside another, or are only used once. Java lets you declare them **inside another class**, or even **without a name**, right where they are used. And when that class has a single method, a **lambda expression** says it in one line.

## Inner classes

An **inner class** is declared inside another one. It has access to everything in the class that contains it, even private members, and it is used to model parts that make no sense outside:

```java-run
public class Main {
    public static void main(String[] args) {
        Car c = new Car("Seat");
        c.start();
    }
}

class Car {
    private String brand;
    private Engine engine;

    Car(String brand) {
        this.brand = brand;
        this.engine = new Engine();
    }

    void start() {
        engine.switchOn();
    }

    class Engine {                         // inner class
        void switchOn() {
            System.out.println("The engine of the " + brand + " starts");   // sees the private attribute
        }
    }
}
```

Each `Engine` is tied to the `Car` that created it, and that's why it can use its `brand`.

## Static nested classes

If the inner class **doesn't need** to access the attributes of the outer object, it is declared `static`. It is a normal class that simply lives inside another to make it clear who it belongs to:

```java-run
public class Main {
    public static void main(String[] args) {
        Order.Line l = new Order.Line("Keyboard", 2, 30);
        System.out.println(l.total());
    }
}

class Order {
    static class Line {
        private String item;
        private int units;
        private double price;

        Line(String item, int units, double price) {
            this.item = item;
            this.units = units;
            this.price = price;
        }

        double total() {
            return units * price;
        }
    }
}
```

From outside it is named `Order.Line`. You'll meet an example from the library: `Map.Entry`, which you'll see in collections.

## Anonymous classes

Sometimes you need an object that implements an interface **just once**, and writing a named class for that is a lot of work. An **anonymous class** is declared and instantiated in the same expression:

```java-run
public class Main {
    public static void main(String[] args) {
        Greeting formal = new Greeting() {             // a nameless class that implements Greeting
            @Override
            public String greet(String name) {
                return "Good morning, " + name;
            }
        };

        Greeting casual = new Greeting() {
            @Override
            public String greet(String name) {
                return "Hi, " + name + "!";
            }
        };

        System.out.println(formal.greet("Ada"));
        System.out.println(casual.greet("Alan"));
    }
}

interface Greeting {
    String greet(String name);
}
```

It looks as though `new Greeting()` is being done on an interface, but no: the braces that follow define a new class, without a name, that implements it.

## Functional interfaces

Look at `Greeting`: it has **a single abstract method**. Interfaces like that are called **functional interfaces**, because deep down they represent a function. They can be marked with `@FunctionalInterface` so that the compiler checks it:

```java
@FunctionalInterface
interface Greeting {
    String greet(String name);
}
```

For them, Java offers a much shorter syntax than the anonymous class.

## Lambda expressions

A **lambda expression** is the implementation of a functional interface written as a function: parameters, arrow `->` and body.

```java-run
public class Main {
    public static void main(String[] args) {
        Greeting formal = name -> "Good morning, " + name;
        Greeting casual = name -> "Hi, " + name + "!";

        System.out.println(formal.greet("Ada"));
        System.out.println(casual.greet("Alan"));
    }
}

@FunctionalInterface
interface Greeting {
    String greet(String name);
}
```

It does exactly the same as the previous example. Of the six-line block only the important part remains: what it receives and what it returns. The compiler deduces the rest (the method, the types) from the interface.

## Lambda syntax

| Form | Example |
| --- | --- |
| One parameter | `x -> x * 2` |
| Several parameters | `(a, b) -> a + b` |
| No parameters | `() -> System.out.println("Hello")` |
| With explicit types | `(int a, int b) -> a + b` |
| Body with several statements | `x -> { int y = x * 2; return y + 1; }` |

If the body is a single expression, its value is returned without writing `return`. If it has braces, `return` is needed (unless the method is `void`).

## Passing behaviour as a parameter

The great use of lambdas is to pass **a piece of code** to a method, just as you pass a value:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] numbers = { 3, 8, 15, 4, 23, 42 };

        showIf(numbers, n -> n % 2 == 0);     // the even ones
        showIf(numbers, n -> n > 10);         // the ones greater than 10
        showIf(numbers, n -> n % 3 == 0);     // the multiples of 3
    }

    static void showIf(int[] data, Condition c) {
        for (int n : data) {
            if (c.holds(n)) {
                System.out.print(n + " ");
            }
        }
        System.out.println();
    }
}

@FunctionalInterface
interface Condition {
    boolean holds(int n);
}
```

A single method `showIf` works for any filter: the criterion is passed in from outside.

## Library functional interfaces

You don't need to invent an interface for every case: the `java.util.function` package comes with the most common ones.

| Interface | Method | What for |
| --- | --- | --- |
| `Predicate<T>` | `boolean test(T t)` | A condition |
| `Function<T, R>` | `R apply(T t)` | Transforming one value into another |
| `Consumer<T>` | `void accept(T t)` | Doing something with a value |
| `Supplier<T>` | `T get()` | Producing a value |
| `BinaryOperator<T>` | `T apply(T a, T b)` | Combining two values |

```java-run
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<String> isLong = s -> s.length() > 5;
        Function<String, String> shout = s -> s.toUpperCase() + "!";

        System.out.println(isLong.test("Java"));
        System.out.println(isLong.test("Programming"));
        System.out.println(shout.apply("hello"));
    }
}
```

You'll see them constantly in the unit on collections, with the Stream API.

## Method references

When a lambda only calls a method that already exists, it can be written even shorter with `::`:

```java
Function<String, String> upper = s -> s.toUpperCase();
Function<String, String> upper2 = String::toUpperCase;      // the same
```

> **Watch out:** A lambda can only use local variables from outside if they are **effectively final**: they don't change after being assigned. If you try to change a counter from inside a lambda, it doesn't compile.

> **Moka:** A lambda is a nameless method you can store in a variable or pass to another method. Once you get the hang of it, you'll see whole loops turn into one line.
