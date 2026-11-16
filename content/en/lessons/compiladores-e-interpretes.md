For a program written in a high-level language to run, someone has to translate it into the machine's language. There are two main strategies, **compiling** and **interpreting**, and a third, Java's, which combines the two with a **virtual machine**.

## Compilers

A **compiler** translates the **whole** program before running it. If it finds errors, it generates nothing; if there are none, it produces a file in another language (usually object code or an executable) which is then run without needing the compiler.

A compiler works in **phases**:

| Phase | What it does | Detects |
| --- | --- | --- |
| **Lexical analysis** | Splits the text into *tokens*: keywords, identifiers, numbers, operators | Invalid symbols (`int 3x;`) |
| **Syntax analysis** | Checks that the tokens follow the grammar and builds a tree | Missing `;` or parentheses |
| **Semantic analysis** | Checks that the program makes sense: types, declared variables… | `int x = "hello";`, undeclared variable |
| **Intermediate code generation** | Translates the tree into an internal representation | — |
| **Optimisation** | Improves that code: removes unnecessary calculations, simplifies | — |
| **Final code generation** | Produces the object code | — |

The first three make up the **analysis** (or *front end*); the last three, the **synthesis** (*back end*). The error messages of `javac` come from the analysis phases.

## Interpreters

An **interpreter** reads the program and **runs it directly**, instruction by instruction, without generating a translated file. Each time the program runs it has to be interpreted again.

| | Compiler | Interpreter |
| --- | --- | --- |
| When it translates | Everything, before running | On the fly, while running |
| Result | An executable file | None: just the execution |
| Execution speed | High | Lower |
| Errors | All compilation errors are detected before starting | They appear when the failing line is reached |
| To run it you need | Only the executable | The interpreter installed |
| Portability | You have to compile for each platform | The same code, wherever there is an interpreter |

## The Java virtual machine

Java combines both ideas:

1. **`javac` compiles** the source code into **bytecode** (`.class`), with all the checks of a compiler.
2. The **JVM** (*Java Virtual Machine*) **runs** that bytecode on any platform.

The JVM is a program that simulates a computer with its own instruction set. To be fast, it doesn't just interpret: it uses a **JIT** (*just-in-time*) compiler which, while the program runs, detects the parts that are repeated most (the "hot spots") and translates them into native machine code. That's why a Java program starts somewhat slowly and speeds up as it runs.

```java-run
public class Main {
    public static void main(String[] args) {
        for (int round = 1; round <= 5; round++) {
            long start = System.nanoTime();
            long sum = 0;
            for (int i = 0; i < 5_000_000; i++) {
                sum += i % 7;
            }
            long micros = (System.nanoTime() - start) / 1000;
            System.out.println("Round " + round + ": " + micros + " µs (sum " + sum + ")");
        }
    }
}
```

Run it several times: the first rounds usually take longer than the last ones, when the JIT has already compiled the loop into native code. (Times vary from one run to another.)

## Components of the Java platform

| Acronym | What it is | Contains |
| --- | --- | --- |
| **JVM** | The virtual machine that runs bytecode | Class loader, verifier, interpreter, JIT, garbage collector |
| **JRE** | Runtime environment: what's needed to **run** Java programs | JVM + standard libraries |
| **JDK** | Development kit: what's needed to **create** Java programs | JRE + `javac`, `jar`, `javadoc`, `jdb`… |

Nowadays you download the **JDK** directly (for example, from OpenJDK, Eclipse Temurin or Oracle), which includes everything.

The JVM also does other important tasks:

- It **loads** the classes as they are needed.
- It **verifies** the bytecode before running it, so that a tampered `.class` can't harm the system.
- It manages memory with the **garbage collector**: it automatically frees the objects no reference points to any more. That's why in Java you never free memory by hand.

## From the IDE to execution

When you press "Run" in the development environment, this happens:

```text
Main.java ──[javac]──► Main.class ──[java Main]──► JVM: load, verify, interpret/JIT ──► result
```

From the terminal it is done with two commands:

```text
javac Main.java
java Main
```

Since Java 11 you can also launch `java Main.java` directly: it compiles in memory and runs, without leaving the `.class`. It's exactly what this playground does with your code.

> **Watch out:** Don't confuse the **JVM** (it runs) with the **JDK** (it develops). To program you need the JDK; for someone to run your program, a runtime environment is enough.

> **Moka:** The JVM is an invented computer that exists inside every real computer. You compile once for it, and it takes care of the rest.
