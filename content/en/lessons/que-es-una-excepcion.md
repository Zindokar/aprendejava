You have already come across many of them: `ArrayIndexOutOfBoundsException` when going outside an array, `NullPointerException` when using an empty reference, `InputMismatchException` when the user types letters where you expected a number. Until now, when they appeared, the program ended abruptly. In this unit you'll learn to **control them**.

## What an exception is

An **exception** is an event that occurs during execution and **interrupts the normal flow** of the program: a division by zero, a file that doesn't exist, a value with the wrong format. In Java, an exception is also an **object** that describes what happened.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Before");
        int[] data = new int[3];
        data[5] = 10;                         // the exception is thrown here
        System.out.println("After");          // never runs
    }
}
```

The output shows `Before` and, then, an error message. `After` doesn't appear: as soon as the exception occurs, the program abandons what it was doing.

## Compile errors and exceptions

Don't confuse two kinds of failure:

| | Compile error | Exception |
| --- | --- | --- |
| When | Before running | During execution |
| Who detects it | The compiler | The JVM |
| Example | A missing `;`, a wrong type | Dividing by 0, index out of range |
| Can it run? | No | Yes, up to the moment of failure |

A program that compiles can fail at run time with some data and work perfectly with other data. That's why exceptions are so treacherous: they often only appear with the input you didn't test.

## Reading an exception's message

When an exception isn't controlled, the JVM prints a report. Learning to read it is half the work of debugging:

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.divide(Main.java:9)
	at Main.calculateAverage(Main.java:5)
	at Main.main(Main.java:2)
```

- **Type**: `java.lang.ArithmeticException`. It says what kind of problem it is.
- **Message**: `/ by zero`. The detail.
- **Stack trace**: the `at ...` lines. They say **where** it happened and **how it got there**.

## The call stack

When `main` calls a method, and that method calls another, the JVM keeps stacking the pending calls, like plates: each new call is put on top, and when it finishes it is removed. That structure is the **call stack**.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(calculateAverage(10, 0));
    }

    static int calculateAverage(int sum, int count) {
        return divide(sum, count);
    }

    static int divide(int a, int b) {
        return a / b;
    }
}
```

The trace is read **top down**: the first `at` line is where it blew up (`divide`), and the following ones, who called it (`calculateAverage`) and who called that one (`main`). The line number takes you straight to the spot. The fault almost always has to be looked for in the first line that belongs to **your** code.

## How it propagates

When an exception occurs in a method, Java looks for someone to control it:

1. If the method itself controls it, it is handled there.
2. If not, the method ends immediately and the exception **goes up** to the method that called it.
3. And so on, down the stack.
4. If it reaches `main` and nobody controls it, the program ends and prints the trace.

In the previous example, the exception is born in `divide`, goes through `calculateAverage` and leaves through `main`. None of them controls it, so the program dies.

## The most frequent exceptions

| Exception | When it occurs |
| --- | --- |
| `ArithmeticException` | Integer division by zero |
| `ArrayIndexOutOfBoundsException` | Index outside the array |
| `StringIndexOutOfBoundsException` | Position outside the text (`charAt`, `substring`) |
| `NullPointerException` | Using a reference that is `null` |
| `NumberFormatException` | `Integer.parseInt("hello")` |
| `InputMismatchException` | `nextInt()` when the user doesn't type a number |
| `ClassCastException` | A cast to a type the object isn't |
| `IllegalArgumentException` | A method receives an invalid argument |

```java-run
public class Main {
    public static void main(String[] args) {
        String text = "12a";
        int n = Integer.parseInt(text);
        System.out.println(n * 2);
    }
}
```

## Error or exception?

In Java there are two big families of problems, both descending from the class `Throwable`:

- **`Exception`**: situations a program can foresee and recover from. These are the ones you'll learn to control.
- **`Error`**: serious failures of the virtual machine, like running out of memory (`OutOfMemoryError`) or an infinite recursion (`StackOverflowError`). They shouldn't be caught: the program can't do anything sensible.

```java-run
public class Main {
    public static void main(String[] args) {
        infinite(1);
    }

    static int infinite(int n) {
        return infinite(n + 1);       // never ends: the stack overflows
    }
}
```

> **Watch out:** Your program not throwing exceptions with the test data doesn't mean it's right. Always ask yourself what happens with a 0, with an empty text, with an array of size 0 or with a `null`.

> **Moka:** An exception's trace isn't a punishment: it is a map with an X marking the spot. Read all of it before touching the code.
