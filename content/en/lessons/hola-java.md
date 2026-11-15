**Java** is one of the most widely used languages in the world: it is behind Android apps, banking, large enterprise systems and even Minecraft. It has been evolving for almost thirty years and is still the language used to learn "serious" programming in vocational degrees such as DAM and DAW.

In this first lesson you will write and run your first program. You don't need to install anything: every code block with a **Run** button is really compiled and executed.

## What is programming?

A **program** is a list of instructions that the computer follows to the letter, one after another. Programming means writing those instructions in a **programming language**: a language with very strict rules that people can read and that a tool can translate into something the machine understands.

The text you write is called **source code**. In Java it is saved in files with the `.java` extension.

> **Moka:** The computer doesn't "understand" what you mean, only what you wrote. If a semicolon is missing, it complains. It's nothing personal.

## Your first program

This is the classic "Hello, world" in Java. Press **Run**:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, world!");
    }
}
```

Try changing the text between the quotes and run it again. The editor is yours.

## The structure of a Java program

Even though it only prints one sentence, the program already has the pieces you will see in every other one:

```java
public class Main {                              // 1. the class
    public static void main(String[] args) {     // 2. the main method
        System.out.println("Hello, world!");     // 3. a statement
    }
}
```

1. **The class.** In Java all code lives inside a class. `public class Main` declares a class called `Main`. The braces `{ }` mark where it starts and where it ends.
2. **The `main` method.** It is the entry point: the execution of any Java program always starts at `public static void main(String[] args)`. For now, write it exactly as it is; every word will be explained later on.
3. **The statements.** They are the instructions. `System.out.println(...)` writes a text on the screen and moves to the next line. Every statement ends with a **semicolon** `;`.

The text between double quotes, `"Hello, world!"`, is a **character string** (a `String`).

> **Watch out:** Java is case-sensitive. `System` is not the same as `system`, nor `Main` the same as `main`. It is the most common mistake in the first few days.

## Blocks and indentation

A **block** is a group of statements enclosed in braces. Blocks go inside other blocks: the block of `main` is inside the block of the class.

By convention, every time you open a brace you add one level of **indentation** (four spaces). Java doesn't care, but whoever reads your code (including you, a week from now) does.

## println and print

`println` moves to a new line after writing; `print` does not:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.print("One, ");
        System.out.print("two ");
        System.out.println("and three.");
        System.out.println("This sentence goes on another line.");
    }
}
```

Statements are executed **in order**, from top to bottom. That is the first structure of any program: the **sequence**.

## From source code to a running program

The computer cannot run a `.java` file directly. Two steps are needed:

| Step | Tool | What it does |
| --- | --- | --- |
| **Compile** | `javac Main.java` | Checks the code and translates it into **bytecode** (`Main.class`) |
| **Run** | `java Main` | The **Java Virtual Machine (JVM)** executes the bytecode |

Bytecode is not the code of any particular processor: it is an intermediate language that the JVM understands. Since there is a JVM for Windows, another for Linux and another for macOS, the same `.class` works everywhere. That is Java's famous motto: *"write once, run anywhere"*.

Both tools come in the **JDK** (*Java Development Kit*), the package you will install on your computer to program. In this course we use **Java 21**.

## When the compiler complains

If the code does not follow the rules of the language, the compiler produces nothing and shows you a **compilation error** pointing to the line. Run this program, read the message and fix it:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Something is missing")
    }
}
```

Reading error messages calmly is one of a programmer's most valuable skills. They almost always tell you **what** is wrong and **where**.

> **Moka:** A compilation error is not a failure: it is the compiler doing its job before the bug reaches anyone else.
