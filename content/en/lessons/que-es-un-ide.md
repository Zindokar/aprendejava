You can program in Java with a text editor and the terminal: write `Main.java` in Notepad, compile with `javac` and run with `java`. It works, but as soon as the project has more than a couple of files it becomes slow and error-prone. Professionals use an **integrated development environment** (IDE), which brings together in a single application all the tools of the programming cycle.

## What an IDE is

An **IDE** (*Integrated Development Environment*) is an application that integrates the tools needed to write, compile, run, debug and manage the code of a project. "Integrated" is the key: the tools communicate with each other. The editor knows which errors the compiler has found and underlines them while you type; the debugger stops on the editor's line; version control marks which lines you've changed.

## Components of an IDE

| Component | What it's for |
| --- | --- |
| **Code editor** | Writing code with syntax highlighting, automatic indentation, autocompletion and error detection while you type |
| **Compiler / interpreter** | Translating the code; the IDE invokes it for you and shows the errors linked to the line |
| **Debugger** | Running step by step, stopping at breakpoints and inspecting variables (you'll see it in unit 3) |
| **Project explorer** | Seeing and organising the files, packages and resources |
| **Build tool** | Compiling the whole project, managing dependencies and packaging (with Maven or Gradle) |
| **Version control** | Integration with Git: seeing changes, making commits, managing branches (unit 4) |
| **Refactoring** | Renaming, extracting methods, moving classes… changing all the references safely (unit 4) |
| **Terminal** and **console** | Running commands and seeing the program's output |
| **Visual designers** | Building graphical interfaces by dragging components |

## Text editor or IDE

| | Editor + terminal | IDE |
| --- | --- | --- |
| Installation | Minimal | Heavier |
| Resources | Few | Quite a lot of memory |
| Error detection | When compiling | While you type |
| Autocompletion | Basic or none | Complete, it knows all the classes |
| Debugging | With separate tools | Built in |
| Large projects | Difficult | That's what it's designed for |

Learning to compile from the terminal is worthwhile: you understand what the IDE does underneath. But for real work, the IDE multiplies productivity.

## The most used IDEs for Java

| IDE | Features | Licence |
| --- | --- | --- |
| **IntelliJ IDEA** | The most used in the Java industry today. Very powerful autocompletion and refactoring | *Community* free and open source; *Ultimate* paid (free for students) |
| **Eclipse** | Veteran, very extensible with *plugins*, the basis of many commercial environments | Free (EPL) |
| **Visual Studio Code** | Lightweight editor that becomes an IDE with the Java extension pack | Free of charge |
| **NetBeans** | Simple, good for learning and with a Swing interface designer | Free (Apache) |

They all do the essentials. What matters isn't which one you choose, but learning to use the one you use in depth.

## Other environments

Outside Java there are specific IDEs for each platform: **Android Studio** (based on IntelliJ) for Android apps, **Visual Studio** for .NET and C#, **Xcode** for iOS and macOS, **PyCharm** for Python. **Cloud environments**, which work from the browser, are increasingly used too: GitHub Codespaces, Gitpod… and this very playground is a minimal environment: an editor and a runner connected together.

## AI in the IDE

Current IDEs integrate **programming assistants based on artificial intelligence** that suggest code, explain errors or generate tests. They are very useful tools, but they don't replace knowing how to program: you have to understand and review everything they propose, because they can be wrong with complete confidence. While you're learning, use them to understand, not to copy.

> **Watch out:** The IDE not underlining anything in red doesn't mean the program is right: only that it **compiles**. It doesn't detect logic errors; that's what tests are for.

> **Moka:** The IDE is your workbench. Spend time getting to know it: every shortcut you learn is hours you get back.
