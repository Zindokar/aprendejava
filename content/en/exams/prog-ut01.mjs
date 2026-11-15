import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`;

export default {
  title: 'Unit 1 exam · Elements of a Java program',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Which method does the execution of a Java program always start with?',
      options: ['`public void start()`', '`public static void main(String[] args)`', '`static int main()`', 'The first line of the file'],
      answer: 1,
      explanation: 'The JVM looks for the `main` method with that exact signature and starts there.',
    },
    {
      id: 'q2',
      prompt: 'What does a `.class` file contain?',
      options: ['Java source code', 'Machine code for the processor', 'Bytecode for the Java Virtual Machine', 'The documentation of the program'],
      answer: 2,
      explanation: '`javac` translates the source code into bytecode, which the JVM runs on any platform.',
    },
    {
      id: 'q3',
      prompt: 'Which of these identifiers is **not** valid in Java?',
      options: ['`_total`', '`price2`', '`café`', '`2price`'],
      answer: 3,
      explanation: 'An identifier cannot start with a digit. Letters such as é are allowed.',
    },
    {
      id: 'q4',
      prompt: 'Which type is the most suitable for storing the number of people on the planet (about 8.1 billion)?',
      options: ['`int`', '`long`', '`short`', '`char`'],
      answer: 1,
      explanation: 'An `int` only goes up to about 2.147 billion; a `long` is needed.',
    },
    {
      id: 'q5',
      prompt: 'What does `System.out.println(17 / 5 + 17 % 5);` print?',
      options: ['`5`', '`5.4`', '`3.4`', '`6`'],
      answer: 0,
      explanation: '`17 / 5` is 3 (integer division) and `17 % 5` is 2. In total, 5.',
    },
    {
      id: 'q6',
      prompt: 'What is the value of `x` at the end?\n\n```java\nint x = 4;\nx += 3;\nx *= 2;\nx--;\n```',
      options: ['`9`', '`13`', '`14`', '`12`'],
      answer: 1,
      explanation: '4 + 3 = 7; 7 × 2 = 14; 14 − 1 = 13.',
    },
    {
      id: 'q7',
      prompt: 'What happens with this code?\n\n```java\nfinal int MAX = 10;\nMAX = 20;\n```',
      options: ['`MAX` becomes 20', 'Compilation error', 'Runtime error', '`MAX` stays at 10 with no error'],
      answer: 1,
      explanation: 'A `final` variable cannot be assigned again; the compiler prevents it.',
    },
    {
      id: 'q8',
      prompt: 'What does `System.out.println("Result: " + 4 + 2);` print?',
      options: ['`Result: 6`', '`Result: 42`', '`Result: 4 2`', 'It doesn\'t compile'],
      answer: 1,
      explanation: 'It is evaluated from left to right: as soon as there is a `String`, `+` concatenates.',
    },
    {
      id: 'q9',
      prompt: 'What is the value of `r`?\n\n```java\nboolean r = 5 > 3 && !(10 % 2 == 0) || 7 == 7;\n```',
      options: ['`true`', '`false`', 'It doesn\'t compile', 'It depends on the JVM'],
      answer: 0,
      explanation: '`5 > 3 && !(true)` is `false`, but `false || 7 == 7` is `true`.',
    },
    {
      id: 'q10',
      prompt: 'After reading an integer with `nextInt()`, you want to read a line of text with `nextLine()`. What must you do?',
      options: [
        'Nothing special: it works directly',
        'Create a second `Scanner`',
        'Call an additional `nextLine()` first to consume the pending line break',
        'Use `nextInt()` twice',
      ],
      answer: 2,
      explanation: '`nextInt()` doesn\'t consume the line break; the next `nextLine()` would return an empty line.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut01-p1',
      title: 'Problem 1 · The clock',
      prompt:
        'Read a whole number of **seconds** and break it down into hours, minutes and seconds.\n\nFor the input `3725` the output must be exactly:\n\n```text\n1 h 2 min 5 s\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int total = keyboard.nextInt();
        int hours = total / 3600;
        int minutes = total % 3600 / 60;
        int seconds = total % 60;
        System.out.println(hours + " h " + minutes + " min " + seconds + " s");
    }
}
`,
      tests: [
        { name: 'Example from the statement', stdin: '3725\n', expected: '1 h 2 min 5 s\n' },
        { name: 'Less than a minute', stdin: '59\n', expected: '0 h 0 min 59 s\n' },
        { name: 'Almost a day', stdin: '86399\n', expected: '23 h 59 min 59 s\n' },
      ],
    },
    {
      id: 'exam-prog-ut01-p2',
      title: 'Problem 2 · The final grade',
      prompt:
        'Read the name of a student (one line) and then the **whole-number** grades of their three exams. Show their average grade with **two decimals**.\n\nInput:\n\n```text\nAda Lovelace\n7 8 10\n```\n\nOutput:\n\n```text\nAda Lovelace: 8.33\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String name = keyboard.nextLine();
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();
        int c = keyboard.nextInt();
        double average = (a + b + c) / 3.0;
        System.out.printf("%s: %.2f%n", name, average);
    }
}
`,
      tests: [
        { name: 'Example from the statement', stdin: 'Ada Lovelace\n7 8 10\n', expected: 'Ada Lovelace: 8.33\n' },
        { name: 'Exact average', stdin: 'Linus\n5 5 5\n', expected: 'Linus: 5.00\n' },
        { name: 'Grades on separate lines', stdin: 'Grace Hopper\n9\n10\n10\n', expected: 'Grace Hopper: 9.67\n' },
      ],
    },
  ],
};
