import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'proyecto-1',
    type: 'code',
    title: 'From class to path',
    prompt:
      'Given the **full name** of a class (with its package), show the path of its source file inside a Maven project (`src/main/java/...`), that of its compiled file (`target/classes/...`) and the `package` line it must have. Folders are separated with `/`. If the class has no package, there is no `package` line: show `(no package)`.\n\nFor the input `com.example.contacts.Contact`:\n\n```text\nsrc/main/java/com/example/contacts/Contact.java\ntarget/classes/com/example/contacts/Contact.class\npackage com.example.contacts;\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String fullName = keyboard.next();

    }
}
`,
    hint: 'Change the dots into slashes with `replace(\'.\', \'/\')`. The package is what comes before the last dot: `lastIndexOf(\'.\')`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String fullName = keyboard.next();

        String path = fullName.replace('.', '/');
        System.out.println("src/main/java/" + path + ".java");
        System.out.println("target/classes/" + path + ".class");

        int dot = fullName.lastIndexOf('.');
        if (dot == -1) {
            System.out.println("(no package)");
        } else {
            System.out.println("package " + fullName.substring(0, dot) + ";");
        }
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'com.example.contacts.Contact\n', expected: 'src/main/java/com/example/contacts/Contact.java\ntarget/classes/com/example/contacts/Contact.class\npackage com.example.contacts;\n' },
      { name: 'No package', stdin: 'Main\n', expected: 'src/main/java/Main.java\ntarget/classes/Main.class\n(no package)\n' },
      { name: 'One level', stdin: 'shop.Product\n', expected: 'src/main/java/shop/Product.java\ntarget/classes/shop/Product.class\npackage shop;\n' },
    ],
  },
  {
    id: 'proyecto-2',
    type: 'quiz',
    title: 'Where the tests go',
    prompt: 'In a Maven project, where are the test classes stored?',
    options: ['`src/main/java`', '`src/test/java`', '`target/test`', 'In the same file as the class being tested'],
    answer: 1,
    explanation: 'The test code goes separately from the application\'s so that it isn\'t included in the program that is delivered.',
  },
  {
    id: 'proyecto-3',
    type: 'quiz',
    title: 'The classpath',
    prompt: 'What is the *classpath*?',
    options: [
      'The folder where the JDK is installed',
      'The list of folders and JARs where the JVM looks for the classes it needs',
      'The name of the main package',
      'A variable with the Java version',
    ],
    answer: 1,
    explanation: 'It is given with `-cp`. The IDE builds it by itself with your classes and the project\'s libraries.',
  },
  {
    id: 'proyecto-4',
    type: 'quiz',
    title: 'Running with packages',
    prompt: 'The class `Main` is in the package `com.example.contacts` and compiled in `out`. Which command runs it?',
    options: ['`java out/Main`', '`java -cp out Main`', '`java -cp out com.example.contacts.Main`', '`java com/example/contacts/Main.java`'],
    answer: 2,
    explanation: 'You say where the classes are (`-cp out`) and the full name of the class, with its package.',
  },
  {
    id: 'proyecto-5',
    type: 'quiz',
    title: 'Warnings',
    prompt: 'The IDE marks in yellow a local variable that is never used. What does it mean?',
    options: ['That the program doesn\'t compile', 'That it compiles, but there is something suspicious worth reviewing', 'That the variable is `null`', 'That the IDE needs restarting'],
    answer: 1,
    explanation: 'Warnings don\'t prevent compiling, but they often reveal errors or leftover code.',
  },
  {
    id: 'proyecto-6',
    type: 'quiz',
    title: 'What isn\'t versioned',
    prompt: 'Which of these folders should **not** be pushed to the Git repository?',
    options: ['`src/main/java`', '`src/test/java`', '`target`', '`src/main/resources`'],
    answer: 2,
    explanation: '`target` contains what is generated when compiling; it is rebuilt from the source code.',
  },
];
