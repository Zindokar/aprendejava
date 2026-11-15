import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'hola-java-1',
    type: 'code',
    title: 'Say hello to Java',
    prompt: 'Complete the program so that it prints exactly:\n\n```text\nHello, Java!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Write your statement here

    }
}
`,
    hint: 'Use `System.out.println("...")` with the text between double quotes and end with a semicolon.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}
`,
    tests: [{ name: 'Prints the greeting', expected: 'Hello, Java!\n' }],
  },
  {
    id: 'hola-java-2',
    type: 'code',
    title: 'Your student card',
    prompt:
      'Write a program that shows this card on **three lines**, using three `println` statements:\n\n```text\nName: Ada Lovelace\nDegree: DAM\nYear: 1\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: 'Statements are executed in order. Each `println` writes one line.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Name: Ada Lovelace");
        System.out.println("Degree: DAM");
        System.out.println("Year: 1");
    }
}
`,
    tests: [{ name: 'Shows the three lines', expected: 'Name: Ada Lovelace\nDegree: DAM\nYear: 1\n' }],
  },
  {
    id: 'hola-java-3',
    type: 'code',
    title: 'Hunt the errors',
    prompt:
      'This program has **three compilation errors**. Run it, read the compiler messages and fix it until it prints:\n\n```text\nCompiles first time\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        system.out.Println("Compiles first time)
    }
}
`,
    hint: 'Check the capital letters in `System` and `println`, the closing quotes and the final semicolon.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Compiles first time");
    }
}
`,
    tests: [{ name: 'Compiles and prints the sentence', expected: 'Compiles first time\n' }],
  },
  {
    id: 'hola-java-4',
    type: 'quiz',
    title: 'From source to bytecode',
    prompt: 'What does the `javac` compiler produce from `Main.java`?',
    options: [
      'A Windows-specific `Main.exe` executable',
      'A `Main.class` file with bytecode that the JVM executes',
      'Nothing: Java is a language interpreted line by line',
      'Machine code for the processor it is compiled on',
    ],
    answer: 1,
    explanation: 'Bytecode is platform-independent; each system has its own JVM, which is what executes it.',
  },
];
