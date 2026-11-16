import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jar-1',
    type: 'code',
    title: 'Packaging with a manifest',
    prompt:
      'Create the file `app.jar` with a **manifest** whose main class (`Main-Class`) is the one read on the first line of the input, and with one entry (file) for each of the names on the second line; the contents of each file are its own name. The program (already written) opens the JAR and shows what it contains.\n\nFor the input:\n\n```text\ncom.example.Game\nlogo.txt config.properties\n```\n\nThe output is:\n\n```text\nMain-Class: com.example.Game\nMETA-INF/MANIFEST.MF\nlogo.txt\nconfig.properties\n```',
    starter: java`
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String mainClass = keyboard.nextLine().trim();
        String[] files = keyboard.nextLine().trim().split(" ");

        // Create app.jar

        try (JarFile jar = new JarFile("app.jar")) {
            System.out.println("Main-Class: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println(e.getName()));
        }
    }
}
`,
    hint: 'Create a `Manifest`, set `Attributes.Name.MANIFEST_VERSION` to `"1.0"` and `Attributes.Name.MAIN_CLASS` to the class. With `new JarOutputStream(new FileOutputStream("app.jar"), manifest)`, for each file: `putNextEntry(new JarEntry(name))`, `write(...)` and `closeEntry()`.',
    solution: java`
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String mainClass = keyboard.nextLine().trim();
        String[] files = keyboard.nextLine().trim().split(" ");

        Manifest manifest = new Manifest();
        manifest.getMainAttributes().put(Attributes.Name.MANIFEST_VERSION, "1.0");
        manifest.getMainAttributes().put(Attributes.Name.MAIN_CLASS, mainClass);
        try (JarOutputStream jar = new JarOutputStream(new FileOutputStream("app.jar"), manifest)) {
            for (String f : files) {
                jar.putNextEntry(new JarEntry(f));
                jar.write(f.getBytes(StandardCharsets.UTF_8));
                jar.closeEntry();
            }
        }

        try (JarFile jar = new JarFile("app.jar")) {
            System.out.println("Main-Class: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println(e.getName()));
        }
    }
}
`,
    require: [{ pattern: 'MAIN_CLASS', message: 'Set the main class in the manifest with `Attributes.Name.MAIN_CLASS`.' }],
    tests: [
      { name: 'Example', stdin: 'com.example.Game\nlogo.txt config.properties\n', expected: 'Main-Class: com.example.Game\nMETA-INF/MANIFEST.MF\nlogo.txt\nconfig.properties\n' },
      { name: 'One file', stdin: 'Main\nreadme.md\n', expected: 'Main-Class: Main\nMETA-INF/MANIFEST.MF\nreadme.md\n' },
    ],
  },
  {
    id: 'jar-2',
    type: 'quiz',
    title: 'What a JAR is',
    prompt: 'What, technically, is a `.jar` file?',
    options: ['A native Windows executable', 'A ZIP file with classes, resources and a manifest', 'A text file with the source code', 'A disk image'],
    answer: 1,
    explanation: 'That\'s why it can be opened with any unzipping tool.',
  },
  {
    id: 'jar-3',
    type: 'quiz',
    title: 'Executable JAR',
    prompt: 'When running `java -jar contacts.jar`, `no main manifest attribute` appears. What is missing?',
    options: ['The JDK', 'The `Main-Class` line in the manifest', 'The dependencies', 'The source code inside the JAR'],
    answer: 1,
    explanation: 'Without `Main-Class`, the JVM doesn\'t know which class to run: the JAR is just a library.',
  },
  {
    id: 'jar-4',
    type: 'quiz',
    title: 'Fat JAR',
    prompt: 'What is a *fat JAR*?',
    options: [
      'A JAR compressed to the maximum',
      'A single JAR that includes the application\'s classes and those of all its dependencies',
      'A JAR with the source code',
      'A JAR that only works on servers',
    ],
    answer: 1,
    explanation: 'A single file is distributed that works without having to manage the libraries separately.',
  },
  {
    id: 'jar-5',
    type: 'quiz',
    title: 'Native installers',
    prompt: 'You want to distribute your application as a Windows `.msi` installer that doesn\'t force the user to install Java. Which JDK tool do you use?',
    options: ['`javac`', '`javadoc`', '`jpackage`', '`jar`'],
    answer: 2,
    explanation: '`jpackage` generates native installers that include their own runtime environment.',
  },
  {
    id: 'jar-6',
    type: 'quiz',
    title: 'Missing dependencies',
    prompt: 'The JAR starts, but on reaching a certain part it fails with `NoClassDefFoundError: com/google/gson/Gson`. What is happening?',
    options: [
      'The code has a syntax error',
      'The Gson library is missing from the classpath at run time',
      'The Java version is too new',
      'The manifest has no `Main-Class`',
    ],
    answer: 1,
    explanation: 'It compiled because the library was available when compiling, but it hasn\'t been included when distributing.',
  },
];
