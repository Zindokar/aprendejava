What is the method that prints on screen called? `println`. And the one that prints an integer? Also `println`. And a `double`, a `boolean`, a `char`? `println`, always `println`. They are actually different methods that share a name. That technique is called **overloading** and you can use it too.

## Same name, different parameters

A class can have **several methods with the same name** as long as they differ in their **parameter list**: in the number of parameters, in their types or in the order of the types.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2, 3, 4));
        System.out.println(add(2.5, 3.1));
    }

    static int add(int a, int b) {
        return a + b;
    }

    static int add(int a, int b, int c) {
        return a + b + c;
    }

    static double add(double a, double b) {
        return a + b;
    }
}
```

When compiling, Java looks at the **arguments of each call** and chooses the version whose parameters fit: two `int`s, three `int`s or two `double`s.

## What tells methods apart

Remember that the **signature** of a method is its name plus the types of its parameters. Two methods can live together if they have different signatures:

| They differ in... | Does it count as overloading? | Example |
| --- | --- | --- |
| Number of parameters | Yes | `area(int)` and `area(int, int)` |
| Type of the parameters | Yes | `show(int)` and `show(String)` |
| Order of the types | Yes | `repeat(String, int)` and `repeat(int, String)` |
| Only the **names** of the parameters | **No** | `area(int width)` and `area(int side)` |
| Only the **return type** | **No** | `int read()` and `double read()` |

The last two cases don't compile: on seeing a call like `area(5)` or `read()`, the compiler would have no way of knowing which one you mean.

## What it is for

Overloading lets you give **a single name to the same idea**, even if the data changes. Whoever uses the method doesn't have to remember `squareArea`, `rectangleArea`...:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Square: " + area(4));
        System.out.println("Rectangle: " + area(4, 6));
    }

    static int area(int side) {
        return side * side;
    }

    static int area(int width, int height) {
        return width * height;
    }
}
```

## Reusing one version from another

It is very common for one version of the method to **call another**, more general one, giving it a default value. That way the real code is written only once:

```java-run
public class Main {
    public static void main(String[] args) {
        drawLine();
        drawLine(10);
        drawLine(10, '*');
    }

    static void drawLine() {
        drawLine(20);              // by default, 20 dashes
    }

    static void drawLine(int length) {
        drawLine(length, '-');     // by default, dashes
    }

    static void drawLine(int length, char symbol) {
        for (int i = 0; i < length; i++) {
            System.out.print(symbol);
        }
        System.out.println();
    }
}
```

Java doesn't have parameters with default values; this is the usual way of getting the same effect.

## Overloading and conversions

If no version fits the arguments exactly, Java tries the **implicit conversions** (from `int` to `long`, from `int` to `double`...) and chooses the closest version:

```java-run
public class Main {
    public static void main(String[] args) {
        show(5);
        show(5.0);
        show('A');
    }

    static void show(int n) {
        System.out.println("int version: " + n);
    }

    static void show(double n) {
        System.out.println("double version: " + n);
    }
}
```

There is no version for `char`, but a `char` converts to `int` automatically, so the third call uses the `int` version (and shows the code 65).

> **Watch out:** Only overload methods that do **the same thing** with different data. If two methods do different things, they deserve different names, even if Java lets you give them the same one.

> **Moka:** Next time you write `System.out.println(...)` with anything inside, remember: it is not a magic method that accepts everything, it is ten overloaded versions waiting for their turn.
