Before programming on your computer you need two things: the **JDK**, which compiles and runs Java, and an **IDE** that uses it. In this lesson you'll see what to install, where from and how to check that everything works. The exact steps change with each version, so here you have the concepts and what you must verify.

## Step 1: the JDK

The **JDK** (*Java Development Kit*) contains the `javac` compiler, the virtual machine and the libraries. There are several **distributions** of OpenJDK, all with the same Java:

| Distribution | Maintained by |
| --- | --- |
| **Eclipse Temurin** (Adoptium) | The Eclipse Foundation; free and widely used |
| **Oracle OpenJDK** / **Oracle JDK** | Oracle |
| **Microsoft Build of OpenJDK**, **Amazon Corretto** | Microsoft, Amazon |

Choose an **LTS** (*Long Term Support*) version: they are the ones that receive updates for years. The recent LTS versions are **17**, **21** and **25**. This course uses Java 21.

### Checking the installation

Open a terminal and type:

```text
java -version
javac -version
```

Both commands must answer with the installed version. If `javac` isn't found, you only have a runtime environment or the JDK isn't on the `PATH`.

### Environment variables

Two system variables are involved:

- **`PATH`**: the list of folders where the system looks for the programs you type in the terminal. It must include the JDK's `bin` folder for `java` and `javac` to work.
- **`JAVA_HOME`**: the JDK's root folder (for example, `C:\Program Files\Eclipse Adoptium\jdk-21`). Maven, Gradle and other tools use it to find Java.

Installers usually set them up by themselves (in Temurin, by ticking the corresponding option). A Java program can look them up:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("java.home: " + System.getProperty("java.home"));
        System.out.println("JAVA_HOME: " + System.getenv("JAVA_HOME"));
        String path = System.getenv("PATH");
        System.out.println("Folders on the PATH: " + (path == null ? 0 : path.split(java.io.File.pathSeparator).length));
    }
}
```

## Step 2: the IDE

| IDE | How to install it |
| --- | --- |
| **IntelliJ IDEA** | Download from jetbrains.com (*Community* edition, or *Ultimate* with an educational licence). It can download a JDK itself from *Project Structure → SDK* |
| **Eclipse** | Download the installer from eclipse.org and choose *Eclipse IDE for Java Developers* |
| **Visual Studio Code** | Install VS Code and, inside it, Microsoft's *Extension Pack for Java* |
| **NetBeans** | Download from netbeans.apache.org |

They all need to know **which JDK to use**. They usually detect it; if not, it is set in the project's or the IDE's configuration.

## Step 3: the first project

Check that everything works with the usual program:

1. Create a new Java project (in IntelliJ: *New Project → Java*, choosing the JDK).
2. Create a `Main` class with a `main` that prints something.
3. Run it with the ▶ button or the run shortcut.
4. Check the output in the IDE's console.

If the output window shows your message, the JDK and the IDE are correctly configured.

## Common problems

| Symptom | Likely cause |
| --- | --- |
| `'javac' is not recognized as a command` | The JDK isn't on the `PATH`, or only a JRE was installed |
| The IDE says *Project JDK is not defined* | No JDK has been chosen for the project |
| `UnsupportedClassVersionError` when running | It was compiled with a newer version of Java than the one running it |
| It works in the IDE but not in the terminal | The IDE uses a different JDK from the one on the `PATH` |

The `UnsupportedClassVersionError` case is instructive: a `.class` compiled with Java 21 can't run on a JVM 17, because the bytecode carries the version it was compiled with. The other way round does work.

> **Watch out:** Having several versions of Java installed is normal, but you have to know which one each thing uses. Faced with a strange error, check with `java -version` in the terminal and in the IDE's project configuration.

> **Moka:** Installing the environment properly is the first task of every project. Do it calmly and check each step; you'll save hours of mysterious errors.
