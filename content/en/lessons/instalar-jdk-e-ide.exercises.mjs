import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'instalar-1',
    type: 'code',
    title: 'Can it run here?',
    prompt:
      'Each version of Java compiles bytecode with a version number: Java 8 generates 52, and each following version adds one (Java 9 → 53, …, Java 21 → 65). A JVM can run classes of **its own version or earlier ones**.\n\nRead pairs of numbers: the Java version a class was **compiled** with and that of the JVM that **runs** it. Show the bytecode version number and whether it can run (`yes`) or an `UnsupportedClassVersionError` would occur (`no`).\n\nFor the input `3 17 21 21 17 8 11`:\n\n```text\n61 yes\n65 no\n52 yes\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            int compiled = keyboard.nextInt();
            int jvm = keyboard.nextInt();

        }
    }
}
`,
    hint: 'The version number is `compiled + 44`. It can run if `compiled <= jvm`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            int compiled = keyboard.nextInt();
            int jvm = keyboard.nextInt();
            System.out.println((compiled + 44) + " " + (compiled <= jvm ? "yes" : "no"));
        }
    }
}
`,
    tests: [
      { name: 'Example', stdin: '3 17 21 21 17 8 11\n', expected: '61 yes\n65 no\n52 yes\n' },
      { name: 'Same version', stdin: '1 25 25\n', expected: '69 yes\n' },
    ],
  },
  {
    id: 'instalar-2',
    type: 'quiz',
    title: 'JAVA_HOME',
    prompt: 'What is the `JAVA_HOME` environment variable for?',
    options: [
      'For storing Java projects',
      'For telling tools such as Maven or Gradle the JDK\'s root folder',
      'For defining the user\'s home folder',
      'For speeding up the JVM',
    ],
    answer: 1,
    explanation: 'Many tools look for the JDK through `JAVA_HOME`; `PATH` is what lets you type `java` in the terminal.',
  },
  {
    id: 'instalar-3',
    type: 'quiz',
    title: 'javac not found',
    prompt: 'In the terminal, `java -version` works but `javac -version` answers that the command doesn\'t exist. What is probably happening?',
    options: [
      'That the IDE isn\'t installed',
      'That there is only a runtime environment, or the JDK\'s `bin` folder isn\'t on the `PATH`',
      'That the code has errors',
      'That Java needs restarting',
    ],
    answer: 1,
    explanation: 'Compiling needs the JDK, and its `bin` folder must be on the `PATH`.',
  },
  {
    id: 'instalar-4',
    type: 'quiz',
    title: 'LTS versions',
    prompt: 'Why is it recommended to install an LTS version of Java?',
    options: [
      'Because they are the only free ones',
      'Because they receive security updates and fixes for years',
      'Because they are faster',
      'Because they include an IDE',
    ],
    answer: 1,
    explanation: 'LTS means *Long Term Support*: extended support, ideal for projects that must last.',
  },
  {
    id: 'instalar-5',
    type: 'quiz',
    title: 'UnsupportedClassVersionError',
    prompt: 'You compile with Java 21 and a classmate tries to run your `.class` with Java 17. What happens?',
    options: [
      'It works without problems',
      'It fails with `UnsupportedClassVersionError`',
      'It works, but more slowly',
      'Java 17 recompiles it automatically',
    ],
    answer: 1,
    explanation: 'A JVM can\'t run bytecode from a version later than its own.',
  },
  {
    id: 'instalar-6',
    type: 'quiz',
    title: 'Distributions',
    prompt: 'Eclipse Temurin, Amazon Corretto and Microsoft Build of OpenJDK are…',
    options: ['Three different languages', 'Three IDEs', 'Distributions of the same JDK based on OpenJDK', 'Paid versions of Java'],
    answer: 2,
    explanation: 'They all compile and run the same Java; what changes is who packages and supports them.',
  },
];
