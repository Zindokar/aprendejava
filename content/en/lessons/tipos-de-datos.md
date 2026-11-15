Every Java variable has a **type**, and the type decides three things: which values it can hold, how much memory it takes up and which operations can be performed on it. Choosing the right type is the first design decision you make in any program.

## The eight primitive types

Java has eight **primitive types**: the most basic ones, those the language comes with "out of the box".

| Type | What it holds | Size | Range or example |
| --- | --- | --- | --- |
| `byte` | Integer | 8 bits | from -128 to 127 |
| `short` | Integer | 16 bits | from -32,768 to 32,767 |
| `int` | Integer | 32 bits | approx. ±2,147,483,647 |
| `long` | Integer | 64 bits | approx. ±9.2 quintillion |
| `float` | Decimal | 32 bits | about 7 significant digits |
| `double` | Decimal | 64 bits | about 15 significant digits |
| `char` | One character | 16 bits | `'A'`, `'ñ'`, `'7'` |
| `boolean` | True or false | — | `true`, `false` |

In practice you will almost always use four: **`int`** for integers, **`double`** for decimals, **`boolean`** for conditions and **`char`** for single characters.

> **Moka:** `String` is not in the table because it is not a primitive type: it is a **class**. That is why it is written with a capital letter. We will study it in depth in the unit on objects.

## Literals: values written in the code

A **literal** is a value written directly in the source code. Each type has its own way of writing them:

```java-run
public class Main {
    public static void main(String[] args) {
        int students = 30;
        long worldPopulation = 8_100_000_000L;    // the L means long
        double grade = 7.5;                       // decimal point, never a comma
        float temperature = 36.6f;                // the f means float
        char letter = 'J';                        // single quotes
        boolean passed = true;
        String module = "Programming";            // double quotes

        System.out.println(students);
        System.out.println(worldPopulation);
        System.out.println(grade);
        System.out.println(temperature);
        System.out.println(letter);
        System.out.println(passed);
        System.out.println(module);
    }
}
```

Details worth memorising:

- An integer literal is an `int` by default. If it doesn't fit in an `int`, it needs the **`L`** suffix.
- A literal with decimals is a `double` by default. For `float` you have to add **`f`**.
- The underscores (`8_100_000_000L`) are only there to make long numbers easier to read.
- **`'J'`** (single quotes) is a `char`; **`"J"`** (double quotes) is a `String`. They are not interchangeable.

## Integers that overflow

Every type has a limited range. What happens if you go past it? Java doesn't warn you: the value **wraps around**, like the odometer of an old car. It is called **overflow**:

```java-run
public class Main {
    public static void main(String[] args) {
        int maximum = Integer.MAX_VALUE;
        System.out.println(maximum);
        System.out.println(maximum + 1);

        long noProblem = maximum + 1L;
        System.out.println(noProblem);
    }
}
```

`Integer.MAX_VALUE` is the largest value that fits in an `int`. Adding 1 to it produces the most negative number possible. If you expect a calculation to exceed two billion, use `long`.

## Decimals: precise, but not exact

`double` and `float` store numbers in binary, and many ordinary decimals (such as 0.1) have no exact binary representation. The result is surprising the first time:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        System.out.println(0.1 + 0.2 == 0.3);
    }
}
```

It is not a bug in Java: it happens in almost every language. The practical lesson is twofold: **don't compare decimals with `==`** and don't use `double` for money in real applications (the `BigDecimal` class exists for that).

## char: a character is a number

A `char` holds a single character, but internally it is a number: its **Unicode** code. That is why it supports some special characters through **escape sequences**:

| Escape | Meaning |
| --- | --- |
| `\n` | New line |
| `\t` | Tab |
| `\"` | Double quotes inside a `String` |
| `\\` | A backslash |

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Line 1\nLine 2");
        System.out.println("Name:\tAda");
        System.out.println("She said: \"Hello\"");
    }
}
```

## boolean: yes or no

A `boolean` can only be `true` or `false`. It doesn't look like much, but every decision in a program ("did they pass?", "are there lives left?") ends up being a `boolean`.

```java
boolean isAdult = true;
boolean hasScholarship = false;
```

By convention, their names usually start with `is`, `has`, `can`...

## Which type do I choose?

- Can it be counted on your fingers (units, ages, quantities)? → **`int`**.
- Could it exceed two billion? → **`long`**.
- Does it have decimals (averages, prices, measurements)? → **`double`**.
- Is it a yes or a no? → **`boolean`**.
- Is it a single letter or symbol? → **`char`**.
- Is it a text? → **`String`**.

> **Watch out:** A phone number or a postcode are not numbers you are going to do arithmetic with, and they can start with zero. Store them as a `String`.
