import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'entrada-salida-1',
    type: 'code',
    title: 'Personalised greeting',
    prompt:
      'Read a name (one line) and greet that person. If the input is `Grace Hopper`, the output must be:\n\n```text\nHello, Grace Hopper!\n```\n\nYour program will be tested with several different names. Don\'t print any other text.',
    starter,
    hint: 'Use `keyboard.nextLine()` to read the whole line (with `next()` you would only read the first word).',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String name = keyboard.nextLine();
        System.out.println("Hello, " + name + "!");
    }
}
`,
    tests: [
      { name: 'Grace Hopper', stdin: 'Grace Hopper\n', expected: 'Hello, Grace Hopper!\n' },
      { name: 'Linus', stdin: 'Linus\n', expected: 'Hello, Linus!\n' },
    ],
  },
  {
    id: 'entrada-salida-2',
    type: 'code',
    title: 'Minimal calculator',
    prompt:
      'Read two integers and print their sum, their product and the remainder of dividing the first by the second. For the input `17 5`:\n\n```text\nSum: 22\nProduct: 85\nRemainder: 2\n```',
    starter,
    hint: 'Two calls to `keyboard.nextInt()`. Remember the parentheses when concatenating a sum: `"Sum: " + (a + b)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();
        System.out.println("Sum: " + (a + b));
        System.out.println("Product: " + a * b);
        System.out.println("Remainder: " + a % b);
    }
}
`,
    tests: [
      { name: '17 and 5', stdin: '17 5\n', expected: 'Sum: 22\nProduct: 85\nRemainder: 2\n' },
      { name: '8 and 3 (on separate lines)', stdin: '8\n3\n', expected: 'Sum: 11\nProduct: 24\nRemainder: 2\n' },
    ],
  },
  {
    id: 'entrada-salida-3',
    type: 'code',
    title: 'From Celsius to Fahrenheit',
    prompt:
      'Read a temperature in degrees Celsius (a `double`) and show it in Fahrenheit with **one decimal** using `printf`. The formula is `F = C × 9 / 5 + 32`.\n\nFor the input `36.6`:\n\n```text\n36.6 °C = 97.9 °F\n```',
    starter,
    hint: 'Read with `nextDouble()` and use two `%.1f` specifiers: `printf("%.1f °C = %.1f °F%n", c, f)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double celsius = keyboard.nextDouble();
        double fahrenheit = celsius * 9 / 5 + 32;
        System.out.printf("%.1f °C = %.1f °F%n", celsius, fahrenheit);
    }
}
`,
    require: [{ pattern: 'printf|String\\s*\\.\\s*format|formatted', message: 'Use `printf` to format the output.' }],
    tests: [
      { name: '36.6 °C', stdin: '36.6\n', expected: '36.6 °C = 97.9 °F\n' },
      { name: '0 °C', stdin: '0\n', expected: '0.0 °C = 32.0 °F\n' },
      { name: '-40 °C', stdin: '-40\n', expected: '-40.0 °C = -40.0 °F\n' },
    ],
  },
  {
    id: 'entrada-salida-4',
    type: 'code',
    title: 'The student record',
    prompt:
      'Read, **in this order**: the age (integer), the full name (one line) and the average grade (decimal). Then print the record with the grade to **two decimals**.\n\nInput:\n\n```text\n19\nAda Lovelace\n8.756\n```\n\nOutput:\n\n```text\nStudent: Ada Lovelace\nAge: 19\nAverage grade: 8.76\n```',
    starter,
    hint: 'After `nextInt()` there is a pending line break: consume it with an extra `nextLine()` before reading the name.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int age = keyboard.nextInt();
        keyboard.nextLine();
        String name = keyboard.nextLine();
        double grade = keyboard.nextDouble();
        System.out.println("Student: " + name);
        System.out.println("Age: " + age);
        System.out.printf("Average grade: %.2f%n", grade);
    }
}
`,
    tests: [
      { name: 'Ada Lovelace', stdin: '19\nAda Lovelace\n8.756\n', expected: 'Student: Ada Lovelace\nAge: 19\nAverage grade: 8.76\n' },
      { name: 'Alan Turing', stdin: '23\nAlan Mathison Turing\n10\n', expected: 'Student: Alan Mathison Turing\nAge: 23\nAverage grade: 10.00\n' },
    ],
  },
  {
    id: 'entrada-salida-5',
    type: 'quiz',
    title: 'Specifiers',
    prompt: 'What does `System.out.printf("%d of %d (%.1f%%)%n", 3, 4, 75.0);` print with a US English locale?',
    options: ['`3 of 4 (75,0%)`', '`3 of 4 (75.0%)`', '`3 of 4 (75.0%%)`', '`%d of %d (75.0)`'],
    answer: 1,
    explanation: '`%d` is replaced by the integers, `%.1f` by the decimal with one digit (and a point, because of the locale) and `%%` writes a single % symbol.',
  },
];
