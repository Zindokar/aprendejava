When the program is finished, it has to be **delivered**. Handing out a folder full of `.class` files isn't practical: Java packages applications in a single **JAR** file, which can be run with a double click or with a command.

## What a JAR is

A **JAR** (*Java ARchive*) is a **ZIP** file with the `.jar` extension that contains:

- The compiled classes (`.class`), with their package structure.
- The resources: images, configuration files, translated texts…
- A special folder, `META-INF`, with the **manifest** (`MANIFEST.MF`), which describes the JAR.

```text
contacts.jar
├── META-INF/
│   └── MANIFEST.MF
├── com/example/contacts/
│   ├── Main.class
│   └── Contact.class
└── messages.properties
```

Since it's a ZIP, you can open it with any unzipping tool to see what's inside.

## The manifest

The manifest is a text file with `Key: value` lines. The most important one is **`Main-Class`**, which indicates which class has the `main` that must be run:

```text
Manifest-Version: 1.0
Main-Class: com.example.contacts.Main
Created-By: 21 (Eclipse Adoptium)
```

A JAR with `Main-Class` is an **executable JAR**: it is launched with

```text
java -jar contacts.jar
```

Without that line, the JAR is a **library**: it contains classes for other programs to use, by adding it to the classpath.

## Creating a JAR

### With the JDK's jar tool

```text
javac -d out src/com/example/contacts/*.java
jar --create --file contacts.jar --main-class com.example.contacts.Main -C out .
java -jar contacts.jar
```

`-C out .` means "go into `out` and add everything there". With `jar --list --file contacts.jar` you see its contents.

### From the IDE

- **IntelliJ IDEA**: *File → Project Structure → Artifacts → + → JAR → From modules with dependencies*, choosing the main class; then *Build → Build Artifacts*.
- **Eclipse**: *File → Export → Java → Runnable JAR file*.

### With Maven or Gradle

It's the usual way in real projects: `mvn package` or `gradle jar` generate the JAR in `target/` or `build/libs/`. The main class is set in the `pom.xml` or `build.gradle`.

## The dependencies

If your program uses external libraries (for example, a database connector), the JAR needs them too when it runs. There are two options:

- **JAR with the dependencies separate**: the libraries' JARs are distributed alongside yours and listed in the manifest with `Class-Path: lib/gson.jar lib/other.jar`.
- **Fat JAR** (*uber JAR*): a single JAR that also carries inside it the classes of all the libraries. It's the most convenient to distribute. It is generated with plugins such as *Maven Shade* or *Maven Assembly*.

## Creating a JAR from Java

The `java.util.jar` package lets you create and read JARs from a program. This example creates one with a manifest and a resource file, and then inspects it:

```java-run
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Manifest manifest = new Manifest();
        manifest.getMainAttributes().put(Attributes.Name.MANIFEST_VERSION, "1.0");
        manifest.getMainAttributes().put(Attributes.Name.MAIN_CLASS, "com.example.contacts.Main");

        try (JarOutputStream jar = new JarOutputStream(new FileOutputStream("contacts.jar"), manifest)) {
            jar.putNextEntry(new JarEntry("messages.properties"));
            jar.write("greeting=Hello\n".getBytes(StandardCharsets.UTF_8));
            jar.closeEntry();
        }

        try (JarFile jar = new JarFile("contacts.jar")) {
            System.out.println("Main class: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println("  " + e.getName() + " (" + e.getSize() + " bytes)"));
        }
    }
}
```

## Other ways of distributing

- **jlink**: creates a reduced version of the runtime environment with only the modules your application uses, to distribute it with the application without the user having to install Java.
- **jpackage**: generates a **native installer** (`.exe`/`.msi` on Windows, `.dmg` on macOS, `.deb` on Linux) that includes the application and its own runtime environment.
- **WAR**: the format for Java web applications deployed on an application server.
- **Container images** (Docker): the JAR and the runtime environment packaged together to deploy on servers.

> **Watch out:** If `no main manifest attribute` appears when running `java -jar`, the manifest doesn't have the `Main-Class` line. And if `NoClassDefFoundError` appears, some dependency is missing from the classpath.

> **Moka:** Your program isn't finished until another person can run it without your help. Packaging it well is the last step of development.
