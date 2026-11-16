Until now your programs have lived inside a single block: `main`. That works while they are short, but a real program has thousands of lines, and nobody can understand thousands of lines in a row. The solution is as old as engineering: **divide and conquer**. In Java, the pieces a program is divided into are called **methods**.

## What a method is

A **method** is a **named** block of code that performs a specific task. It is written once and can be run (we say **called** or **invoked**) as many times as needed.

You have already used many without knowing it: `println`, `nextInt`, `parseInt`... and you have written one in every program: `main`. Now you are going to create your own:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("The program starts");
        greet();
        greet();
        System.out.println("The program ends");
    }

    static void greet() {
        System.out.println("Hello!");
        System.out.println("Welcome to the course");
    }
}
```

## Defining and calling

There are two different moments:

- **Defining** the method: writing its code. It is done **inside the class**, but **outside** `main` and any other method (methods are not nested).
- **Calling** it: writing its name followed by parentheses, `greet();`.

The definition has two parts: the **header** and the **body**.

```java
static void greet() {                // header
    System.out.println("Hello!");    // body
}
```

| Part of the header | Meaning |
| --- | --- |
| `static` | Lets you call it directly from `main`. For now, always include it; you'll understand it when you study classes |
| `void` | The method doesn't return any result (you'll see this in the next lesson) |
| `greet` | The name: an identifier in *lowerCamelCase*, usually a **verb** |
| `()` | The parameters. Empty, for now |

The order in which methods are defined inside the class **doesn't matter**: you can call a method defined further down.

## The flow of execution

When Java finds a call, it **jumps** to the body of the method, runs all of it and **returns** to the exact point it was called from. Follow it with this example:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("1. I'm in main");
        showMenu();
        System.out.println("4. I'm back in main");
    }

    static void showMenu() {
        System.out.println("2. I'm in showMenu");
        drawLine();
        System.out.println("3. I'm back in showMenu");
    }

    static void drawLine() {
        System.out.println("--------------------");
    }
}
```

A method can call other methods. Execution always starts in `main`, and a method that nobody calls never runs.

## Why divide into methods

- **Reuse.** If a task is repeated in three places, it is written once and called three times. And if it needs fixing, it is fixed in one place only.
- **Read better.** A `main` made of calls with good names reads like a table of contents: `readData()`, `calculateMark()`, `showResult()`.
- **Think small.** Each method solves a small problem, which can be written and tested separately.

Compare. This program draws a framed title; first, everything in `main`:

```java
System.out.println("====================");
System.out.println("  LIST OF STUDENTS");
System.out.println("====================");
// ... many lines later ...
System.out.println("====================");
```

And now with a method:

```java-run
public class Main {
    public static void main(String[] args) {
        drawLine();
        System.out.println("  LIST OF STUDENTS");
        drawLine();
        System.out.println("  Ada Lovelace");
        System.out.println("  Alan Turing");
        drawLine();
    }

    static void drawLine() {
        for (int i = 0; i < 20; i++) {
            System.out.print("=");
        }
        System.out.println();
    }
}
```

If tomorrow the line has to be made of dashes, changing one character in one place is enough.

> **Watch out:** Defining a method inside another one is a very common compile error at the beginning. Check the braces: `main` has to be **closed** before the next method starts, and all of them go inside the braces of the class.

> **Moka:** A good sign that you need a method: you have copied and pasted a piece of code. Copy and paste is borrowing from the future; a method is paying cash.
