The Java library comes with a huge number of common tasks already solved. In this lesson you'll meet three tools you will use every day: the `Math` class for calculations, `Random` for chance, and the wrapper classes, which turn primitive types into objects.

## The Math class

`Math` gathers the mathematical operations. All its methods are **static**: no object is created, they are called directly on the class.

| Method | What it calculates | Example | Result |
| --- | --- | --- | --- |
| `Math.abs(x)` | Absolute value | `Math.abs(-7)` | `7` |
| `Math.max(a, b)` / `Math.min(a, b)` | Larger / smaller | `Math.max(3, 9)` | `9` |
| `Math.pow(base, exp)` | Power | `Math.pow(2, 10)` | `1024.0` |
| `Math.sqrt(x)` | Square root | `Math.sqrt(144)` | `12.0` |
| `Math.round(x)` | Rounding to the nearest integer | `Math.round(2.5)` | `3` |
| `Math.floor(x)` | Rounding down | `Math.floor(2.9)` | `2.0` |
| `Math.ceil(x)` | Rounding up | `Math.ceil(2.1)` | `3.0` |
| `Math.PI` | The constant π | | `3.14159...` |

```java-run
public class Main {
    public static void main(String[] args) {
        double radius = 5;
        double area = Math.PI * Math.pow(radius, 2);

        System.out.println(area);
        System.out.println(Math.round(area));
        System.out.printf("%.2f%n", area);

        System.out.println(Math.sqrt(144));
        System.out.println(Math.abs(3 - 10));
    }
}
```

Watch the types: `pow` and `sqrt` always return `double`, and `round` returns a `long`. If you want an `int` you need a cast: `int n = (int) Math.round(7.6);`.

## Rounding is not truncating

There are four ways of going from a decimal to an integer and they don't give the same result:

```java-run
public class Main {
    public static void main(String[] args) {
        double x = 7.6;

        System.out.println((int) x);        // truncates
        System.out.println(Math.round(x));  // to the nearest
        System.out.println(Math.floor(x));  // down
        System.out.println(Math.ceil(x));   // up
    }
}
```

Change `x` to `-7.6` and watch how the results change: truncating and rounding down no longer match.

## Random numbers: Random

To simulate a die, shuffle or pick at random you use the `Random` class, from the `java.util` package. You create an object and keep asking it for numbers:

| Method | Returns |
| --- | --- |
| `nextInt(n)` | An integer between `0` and `n - 1` |
| `nextInt(a, b)` | An integer between `a` and `b - 1` |
| `nextDouble()` | A decimal between `0.0` and `1.0` (never reaching 1) |
| `nextBoolean()` | `true` or `false` |

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random random = new Random();

        int die = random.nextInt(6) + 1;         // from 1 to 6
        int mark = random.nextInt(0, 11);        // from 0 to 10
        boolean heads = random.nextBoolean();

        System.out.println("Die: " + die);
        System.out.println("Mark: " + mark);
        System.out.println(heads ? "Heads" : "Tails");
    }
}
```

Run it several times: something different comes out each time. The upper limit is **never included**: for a die you ask for `nextInt(6)`, which gives 0 to 5, and add 1.

> **Watch out:** The general formula for an integer between `min` and `max`, both included, is `random.nextInt(max - min + 1) + min`. Forgetting the `+ 1` is a classic off-by-one error: the maximum would never come out.

You'll also see code that uses `Math.random()`, which returns a `double` between 0 and 1. It works, but `Random` is handier and clearer.

## Wrapper classes

Primitive types are not objects: they have no methods and there are places where they can't be used (for example, in the collections you'll see later). For that, each primitive has a **wrapper class** that stores its value inside an object:

| Primitive | Wrapper |
| --- | --- |
| `int` | `Integer` |
| `long` | `Long` |
| `double` | `Double` |
| `char` | `Character` |
| `boolean` | `Boolean` |

They have the same name but with a capital letter, except `Integer` and `Character`.

## Autoboxing

Java converts between the primitive and its wrapper **automatically**. Putting an `int` into an `Integer` is called *autoboxing*; taking it out, *unboxing*:

```java-run
public class Main {
    public static void main(String[] args) {
        Integer wrapped = 42;      // autoboxing: int → Integer
        int plain = wrapped;       // unboxing: Integer → int

        System.out.println(wrapped + plain);
    }
}
```

An important difference: an `Integer` is an object, so it **can be `null`**, and unboxing a `null` causes a `NullPointerException`. And, as with any object, two `Integer`s are compared with `equals`, not with `==`.

## The most useful part: their static methods

In everyday work, wrapper classes are mainly used for their static methods and their constants:

```java-run
public class Main {
    public static void main(String[] args) {
        // Conversions between text and number
        int n = Integer.parseInt("2025");
        double d = Double.parseDouble("3.5");
        String text = Integer.toString(255);

        System.out.println(n + 1);
        System.out.println(d * 2);
        System.out.println(text.length());

        // Limits of each type
        System.out.println(Integer.MAX_VALUE);
        System.out.println(Integer.MIN_VALUE);

        // Other bases
        System.out.println(Integer.toBinaryString(10));
        System.out.println(Integer.parseInt("ff", 16));
    }
}
```

`Character` also has methods to classify characters, very handy when processing text:

```java-run
public class Main {
    public static void main(String[] args) {
        String password = "Java21!";
        int letters = 0;
        int digits = 0;

        for (int i = 0; i < password.length(); i++) {
            char c = password.charAt(i);
            if (Character.isLetter(c)) {
                letters++;
            } else if (Character.isDigit(c)) {
                digits++;
            }
        }

        System.out.println("Letters: " + letters + ", digits: " + digits);
        System.out.println(Character.toUpperCase('a'));
        System.out.println(Character.isUpperCase('J'));
    }
}
```

> **Moka:** Before programming a "good old" calculation (a power, a maximum, a rounding), ask yourself whether it already exists in `Math`. It almost always does, it is tested and it is faster than yours.
