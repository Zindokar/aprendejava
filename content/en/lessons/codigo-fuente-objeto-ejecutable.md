The processor only understands binary instructions from its instruction set; people write `if`, `for` and `System.out.println`. Between what the programmer writes and what the machine runs there is a path with several stages, and in each one the program has a different form: **source code**, **object code** and **executable code**.

## Source code

**Source code** is the program as the programmer writes it, in a programming language, in text files: `Main.java`, `app.py`, `program.c`. It is readable by people, it is edited with any editor and it is what is stored in version control.

```java
public class Main {
    public static void main(String[] args) {
        int total = 2 + 3;
        System.out.println(total);
    }
}
```

## Object code

**Object code** is the result of **translating** the source code with a compiler. It is no longer text: it is binary code close to the machine's (or to a virtual machine's), but it still **can't be run** on its own, because pieces are missing: the functions of the libraries it uses, the operating system's start-up code…

In languages like C, compiling `program.c` produces `program.o` (object code).

## Executable code

**Executable code** is obtained by **linking** the object code with the libraries it needs. The **linker** puts all the pieces together and resolves the references between them. The result is a file the operating system can load into memory and run directly: an `.exe` on Windows, an ELF binary on Linux.

```text
  program.c ──[compiler]──► program.o ──┐
                                        ├──[linker]──► program.exe
  libraries (.lib, .a, .so) ────────────┘
   (source code)          (object code)          (executable code)
```

Linking can be:

- **Static**: the libraries' code is copied inside the executable. The file is bigger but doesn't depend on anything external.
- **Dynamic**: the executable only stores references to the libraries (`.dll` on Windows, `.so` on Linux), which are loaded when it runs. It takes up less space and several applications share the same library.

## The case of Java

Java adds an intermediate stage. The `javac` compiler doesn't generate code for a particular processor, but **bytecode**: the object code of an imaginary machine, the **Java virtual machine** (JVM).

```text
  Main.java ──[javac]──► Main.class ──[java (JVM)]──► execution on this processor
  (source)              (bytecode)
```

- `Main.java` is the source code.
- `Main.class` contains **bytecode**: it looks like object code, but it doesn't belong to any real processor.
- There is no native executable: the JVM loads the `.class` files, links them with the Java libraries **at run time** and translates them into the code of whatever processor it's on.

Thanks to that, the same `.class` works on Windows, Linux or macOS, on Intel or on ARM: *"write once, run anywhere"*. Several `.class` files are packaged in a **JAR** file to distribute them, as you'll see in the next unit.

## Checking it from Java

A Java program can find out where and how it is running:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Operating system: " + System.getProperty("os.name"));
        System.out.println("Architecture: " + System.getProperty("os.arch"));
        System.out.println("Java version: " + System.getProperty("java.version"));
        System.out.println("Virtual machine: " + System.getProperty("java.vm.name"));
        System.out.println("Processors: " + Runtime.getRuntime().availableProcessors());
    }
}
```

That same bytecode, run on your computer, would give other values without recompiling anything.

## Summary

| | Source code | Object code | Executable code |
| --- | --- | --- | --- |
| Produced by | The programmer | The compiler | The linker |
| Format | Text | Binary | Binary |
| Can a person read it? | Yes | No | No |
| Can it run? | No | No (pieces are missing) | Yes |
| In C | `program.c` | `program.o` | `program.exe` |
| In Java | `Main.java` | `Main.class` (bytecode) | The JVM "runs" it |

> **Watch out:** What is stored in the Git repository is the **source code**. The `.class`, `.o`, `.exe` and `.jar` files are generated from it and excluded with `.gitignore`: if they can be rebuilt, they aren't versioned.

> **Moka:** Source code is written for people who, incidentally, can translate it for the machine. If you only thought about the machine, you'd write in binary.
