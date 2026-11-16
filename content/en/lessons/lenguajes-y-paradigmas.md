There are hundreds of programming languages: Java, Python, C, JavaScript, SQL, Kotlin, Rust… They weren't invented on a whim: each one is born for a type of problem and with a way of thinking. Classifying them helps you choose well and learn a new one quickly, because almost all of them share ideas.

## What a programming language is

A **programming language** is a formal language, with precise rules, for expressing algorithms that a computer can run. Like any language, it has:

- **Lexicon**: the valid words and symbols (`if`, `class`, `+`, identifiers, literals).
- **Syntax**: the rules for combining them (`if (condition) { ... }`). A syntax error prevents compiling.
- **Semantics**: the meaning of each construct, what it does when it runs. A program can be syntactically correct and semantically wrong: it compiles, but it doesn't do what you wanted.

## By level of abstraction

| Level | Features | Examples |
| --- | --- | --- |
| **Machine language** | Zeros and ones; what the CPU runs directly; different for each processor | `10110000 01100001` |
| **Low level: assembly** | Each machine instruction with a name (mnemonic); still tied to the processor | `MOV AL, 61h` |
| **High level** | Close to human language and to the problems; independent of the processor | Java, Python, C#, JavaScript |

C is sometimes considered **mid-level**: it is high level, but it lets you manipulate memory directly, which is why it is used for operating systems and drivers.

The higher the level, the more productive the programmer and the more portable the program; the lower, the more control over the hardware.

## By way of execution

- **Compiled**: a compiler translates the whole program before running it (C, C++, Rust, Go).
- **Interpreted**: an interpreter reads and runs the code instruction by instruction (Python, JavaScript originally, PHP).
- **Hybrid or virtual machine**: they are compiled to an intermediate code that a virtual machine runs (Java, C#, Kotlin).

You'll see it in detail in the next lesson.

## By paradigm

A **paradigm** is a style of programming: a way of organizing the program and of thinking about the problem.

### Imperative and structured

The program is a sequence of **orders** that change the state (the variables), step by step. **Structured** programming disciplines it with just three structures: sequence, selection (`if`) and iteration (loops), without arbitrary jumps (`goto`). It's what you did in the first units of Programming.

### Object-oriented

The program is organized into **objects** that combine data and behaviour, and that collaborate with each other. Its pillars are the ones you've studied: **encapsulation**, **inheritance**, **polymorphism** and **abstraction**. Java, C#, Python, Kotlin, C++.

### Functional

The program is built by composing **functions** that transform data without modifying state. Variables that change and side effects are avoided. Haskell, Elixir, Clojure… and, in part, Java's streams and lambdas.

### Logic

You describe **facts** and **rules**, and the system deduces the answers to the questions. Prolog. It is used in classic artificial intelligence.

### Declarative

You describe **what** result you want, not **how** to obtain it. SQL is the best-known example: `SELECT name FROM students WHERE mark >= 5` doesn't say how to go through the table. HTML and CSS are declarative too. The functional and logic paradigms are forms of declarative programming.

## The same problem, two paradigms

Java is **multi-paradigm**: it lets you write the same calculation in an imperative or a functional way.

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> marks = List.of(7, 4, 9, 5, 2, 10);

        // Imperative: how to do it, step by step, changing variables
        int sum = 0;
        int passed = 0;
        for (int n : marks) {
            if (n >= 5) {
                sum += n;
                passed++;
            }
        }
        System.out.println("Imperative: " + (double) sum / passed);

        // Functional: what you want, as a composition of transformations
        double average = marks.stream()
                .filter(n -> n >= 5)
                .mapToInt(n -> n)
                .average()
                .orElse(0);
        System.out.println("Functional: " + average);
    }
}
```

## Other classifications

- **By purpose**: **general**-purpose (Java, Python) or **domain-specific** (SQL for databases, HTML for documents, R for statistics).
- **By typing**: **static**, if types are checked when compiling (Java, C#), or **dynamic**, if they are checked when running (Python, JavaScript). **Strong** or **weak**, depending on how much it lets you mix types without explicit conversion.
- **By generation**: from the 1st (machine) to the 4th (domain-oriented languages, such as SQL) and the 5th (oriented to problem solving, such as Prolog).

## Which language to choose?

There is no language better than all the others: there are languages better suited to each case.

| Need | Usual languages |
| --- | --- |
| Business applications, servers | Java, C#, Kotlin |
| Web in the browser | JavaScript, TypeScript |
| Data science, scripts | Python, R |
| Android / iOS apps | Kotlin / Swift |
| Systems, video games, performance | C, C++, Rust |
| Database queries | SQL |

> **Watch out:** A program compiling only guarantees that its **syntax** is correct. If the condition of an `if` is the wrong way round, the compiler can't know: it's a **semantic** error, and that's what tests are for.

> **Moka:** Learning your second language costs much less than the first. Variables, loops, objects and functions are the same; only the way they are written changes.
