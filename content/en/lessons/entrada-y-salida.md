Until now all the data was written inside the code. A real program **talks** to whoever uses it: it asks for data (input) and shows results (output). In this lesson you will learn to read from the keyboard with `Scanner` and to format what you print.

## The standard streams

Every console program has three "channels" connected to it:

| Stream | In Java | What for |
| --- | --- | --- |
| Standard input | `System.in` | What the user types on the keyboard |
| Standard output | `System.out` | The results the program shows |
| Standard error | `System.err` | Error messages |

## Reading from the keyboard with Scanner

`System.in` delivers the data in raw form. The **`Scanner`** class takes care of splitting it up and converting it to the type you ask for. Using it takes three steps:

```java-run
import java.util.Scanner;                            // 1. import the class

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);   // 2. create the Scanner

        System.out.print("What is your name? ");
        String name = keyboard.nextLine();           // 3. read

        System.out.println("Hello, " + name + "!");
    }
}
```
```stdin
Ada
```

1. **`import java.util.Scanner;`** goes at the top of the file, before the class. `Scanner` is not part of the core of the language: it lives in the `java.util` package and you have to say that you are going to use it.
2. **`new Scanner(System.in)`** creates a `Scanner` object connected to the keyboard. We store it in a variable (`keyboard`) to use it later.
3. **`keyboard.nextLine()`** waits for the user to type a line and returns it as a `String`.

> **Moka:** On this website there is no "live" keyboard: what the program is going to read is typed **beforehand** in the *Input* box under the editor. Change the name and run it again.

## Reading numbers

Each type has its own reading method:

| Method | Reads | Returns |
| --- | --- | --- |
| `nextLine()` | A whole line | `String` |
| `next()` | One word (up to a space) | `String` |
| `nextInt()` | An integer | `int` |
| `nextLong()` | A long integer | `long` |
| `nextDouble()` | A decimal number | `double` |
| `nextBoolean()` | `true` or `false` | `boolean` |

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        System.out.print("Base: ");
        int base = keyboard.nextInt();
        System.out.print("Height: ");
        int height = keyboard.nextInt();

        System.out.println();
        System.out.println("Area: " + base * height);
    }
}
```
```stdin
6
4
```

The numbers can come on separate lines or on the same line separated by spaces: `nextInt()` doesn't mind. If the user types something that is not a number, the program stops with an `InputMismatchException`.

## The decimal separator

There is a trap here that causes a lot of headaches. In the **source code** decimals are always written with a **point** (`7.5`). But `Scanner` reads data according to the computer's **locale** (its regional settings), and not every country writes decimals the same way: in the United States or the United Kingdom the separator is the **point**, while in Spain, Brazil and most of Europe it is the **comma**.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double price = keyboard.nextDouble();
        System.out.println(price * 2);
    }
}
```
```stdin
2.5
```

Try changing the input to `2,5`: you will get an `InputMismatchException`. The English version of this course runs your programs with a US English locale, so **type decimals with a point**. On a computer configured in Spanish, the very same program would expect `2,5`.

## The line break that gets left behind

`nextInt()` and `nextDouble()` read the number, but they **leave unread the line break** the user pressed afterwards. If you then call `nextLine()`, it finds that line break and returns an empty line:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        int age = keyboard.nextInt();
        keyboard.nextLine();   // consumes the pending line break
        String name = keyboard.nextLine();

        System.out.println(name + " is " + age + " years old");
    }
}
```
```stdin
19
Ada Lovelace
```

Remove the stand-alone `keyboard.nextLine();` line and run it again to see the problem. The solution is exactly that: an extra `nextLine()` that "clears" the pending line break.

## Formatted output: printf

Concatenating with `+` becomes awkward as soon as there is a lot of data or you want to control the decimals. **`printf`** writes a text with "gaps" (**format specifiers**) that are filled in with the values you pass after it, in order:

```java-run
public class Main {
    public static void main(String[] args) {
        String product = "Keyboard";
        int units = 3;
        double price = 24.5;

        System.out.printf("%s x%d: %.2f euros%n", product, units, units * price);
    }
}
```

| Specifier | For | Example |
| --- | --- | --- |
| `%d` | Integers | `42` |
| `%f` | Decimals (6 by default) | `3.141593` |
| `%.2f` | Decimals with 2 digits (rounds) | `3.14` |
| `%s` | Texts | `hello` |
| `%c` | One character | `A` |
| `%b` | Booleans | `true` |
| `%n` | Line break | |
| `%%` | The `%` symbol | |

Three things to bear in mind:

- `printf` **does not move to a new line** at the end: you have to add `%n`.
- With `%f`, the output also follows the locale: here it appears with a **decimal point**, but with a Spanish locale it would be a comma. `println(24.5)`, on the other hand, always prints with a point.
- You can give a **minimum width** to line up columns: `%5d` takes up at least 5 characters, right-aligned, and `%-10s` takes up 10, left-aligned.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.printf("%-10s%8s%n", "Product", "Price");
        System.out.printf("%-10s%8.2f%n", "Keyboard", 24.5);
        System.out.printf("%-10s%8.2f%n", "Monitor", 189.99);
        System.out.printf("Discount: %d%%%n", 15);
    }
}
```

## A complete program

With everything you have seen in this unit you can already write programs with the classic **input → process → output** structure:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        final double VAT = 0.21;
        Scanner keyboard = new Scanner(System.in);

        // Input
        System.out.print("Price without VAT: ");
        double price = keyboard.nextDouble();
        System.out.println();

        // Process
        double tax = price * VAT;
        double total = price + tax;

        // Output
        System.out.printf("VAT (21%%): %.2f euros%n", tax);
        System.out.printf("Total: %.2f euros%n", total);
    }
}
```
```stdin
100
```

> **Moka:** Unit finished! You have learned all the basic elements of a Java program. Solve the exercises and then take on the **Unit 1 exam**.
