In a real program data changes type all the time: an integer ends up in an average with decimals, a text typed by the user has to become a number... Java is very strict about types, so it is worth knowing when it converts by itself and when you have to ask for it.

## Implicit conversion (widening)

When you store a value in a **larger** type, no information can be lost, so Java converts it automatically:

```java-run
public class Main {
    public static void main(String[] args) {
        int integer = 42;
        long longValue = integer;     // int → long
        double decimal = integer;     // int → double

        System.out.println(longValue);
        System.out.println(decimal);
    }
}
```

The path of automatic conversions always goes "upwards":

```text
byte → short → int → long → float → double
               ↑
              char
```

## Explicit conversion: casting

In the opposite direction information **can** be lost (the decimals, or part of the number), and Java doesn't want to do that behind your back. If you try, it doesn't compile:

```java-run
public class Main {
    public static void main(String[] args) {
        double grade = 7.89;
        int wholeGrade = grade;
        System.out.println(wholeGrade);
    }
}
```

To convert, you have to say so yourself with a **cast**: the destination type in parentheses in front of the value. It is your way of telling the compiler "I know what I'm doing". Fix the previous example by writing `(int) grade` and look at the result.

```java-run
public class Main {
    public static void main(String[] args) {
        double grade = 7.89;
        int wholeGrade = (int) grade;
        System.out.println(wholeGrade);

        System.out.println((int) 9.99);
        System.out.println((int) -9.99);
    }
}
```

> **Watch out:** Casting to an integer **truncates**, it doesn't round: `(int) 9.99` is `9`. To round there is `Math.round(9.99)`.

## Promotion in expressions

When an operator works with two different types, Java **promotes** the "small" operand to the type of the "big" one before operating, and the result is of that type:

- `int` with `double` → the operation is done in `double`.
- `int` with `long` → the operation is done in `long`.

This explains how to avoid integer division. To calculate an average with decimals it is enough to convert **one** of the operands:

```java-run
public class Main {
    public static void main(String[] args) {
        int sum = 17;
        int count = 2;

        System.out.println(sum / count);
        System.out.println((double) sum / count);
        System.out.println((double) (sum / count));
    }
}
```

Look closely at the third line: the parentheses make the integer division happen **first** (8) and the conversion **afterwards** (8.0). Casting has higher precedence than division, so in `(double) sum / count` it is `sum` that is converted, and then the division is done.

## char and int: letters that are numbers

A `char` is, inside, the numeric code of the character. That is why it converts to `int` without a cast, and from `int` to `char` with one:

```java-run
public class Main {
    public static void main(String[] args) {
        char letter = 'A';
        int code = letter;
        System.out.println(code);

        char next = (char) (letter + 1);
        System.out.println(next);
    }
}
```

`letter + 1` is an operation between a `char` and an `int`, so the result is an `int` (66). To get a letter back you need the cast.

## Numbers and text: concatenation

You have already used `+` to join texts. The rule is: **if either operand is a `String`, `+` concatenates**; the other operand is converted to text automatically. Since evaluation goes from left to right, the order matters:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Total: " + 2 + 3);
        System.out.println("Total: " + (2 + 3));
        System.out.println(2 + 3 + " is the total");
    }
}
```

In the first line, `"Total: " + 2` is already a text (`"Total: 2"`), so the `3` is joined on as well. With parentheses you force the addition to happen first.

## From text to number

A `String` such as `"2024"` **is not a number**: you can't add 1 to it. And casting is no use here, because `String` is not a primitive type. Conversion methods are used instead:

| Conversion | Method |
| --- | --- |
| `String` → `int` | `Integer.parseInt("2024")` |
| `String` → `double` | `Double.parseDouble("7.5")` |
| `String` → `boolean` | `Boolean.parseBoolean("true")` |
| Any value → `String` | `String.valueOf(2024)` |

```java-run
public class Main {
    public static void main(String[] args) {
        String text = "2024";
        int year = Integer.parseInt(text);

        System.out.println(text + 1);
        System.out.println(year + 1);
    }
}
```

If the text doesn't contain a valid number (`Integer.parseInt("hello")`), the program stops with a `NumberFormatException`. You will learn how to handle it in the unit on exceptions.

> **Moka:** Pocket summary: from small to big, Java converts by itself. From big to small, cast. From text to number, `parse`.
