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
    id: 'while-1',
    type: 'code',
    title: 'Countdown',
    prompt:
      'Read a positive integer `n` and, with a `while` loop, print the countdown from `n` to 1 (one number per line) and at the end `Liftoff!`.\n\nFor the input `3`:\n\n```text\n3\n2\n1\nLiftoff!\n```',
    starter,
    hint: 'While `n >= 1`: print `n` and then subtract 1 with `n--`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        while (n >= 1) {
            System.out.println(n);
            n--;
        }
        System.out.println("Liftoff!");
    }
}
`,
    require: [{ pattern: '\\bwhile\\b', message: 'Use a `while` loop.' }],
    tests: [
      { name: 'From 3', stdin: '3\n', expected: '3\n2\n1\nLiftoff!\n' },
      { name: 'From 5', stdin: '5\n', expected: '5\n4\n3\n2\n1\nLiftoff!\n' },
      { name: 'From 1', stdin: '1\n', expected: '1\nLiftoff!\n' },
    ],
  },
  {
    id: 'while-2',
    type: 'code',
    title: 'The never-ending loop',
    prompt:
      'This program should print the powers of 2 lower than 100, but it gets stuck in an **infinite loop**. Fix it so that it prints:\n\n```text\n1\n2\n4\n8\n16\n32\n64\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int power = 1;

        while (power < 100) {
            System.out.println(power);
        }
    }
}
`,
    hint: 'The update is missing: inside the loop, multiply `power` by 2.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int power = 1;

        while (power < 100) {
            System.out.println(power);
            power *= 2;
        }
    }
}
`,
    require: [{ pattern: '\\bwhile\\b', message: 'Keep the `while` loop.' }],
    forbid: [{ pattern: 'println\\s*\\(\\s*(2|4|8|16|32|64)\\s*\\)', message: 'Don\'t print the numbers by hand: let the loop calculate them.' }],
    tests: [{ name: 'Powers of 2 lower than 100', expected: '1\n2\n4\n8\n16\n32\n64\n' }],
  },
  {
    id: 'while-3',
    type: 'code',
    title: 'Sum of digits',
    prompt:
      'Read a positive integer and calculate the **sum of its digits** with a loop.\n\nFor the input `4096` (4 + 0 + 9 + 6):\n\n```text\n19\n```',
    starter,
    hint: 'While the number is greater than 0: add `number % 10` and then do `number /= 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int number = keyboard.nextInt();
        int sum = 0;
        while (number > 0) {
            sum += number % 10;
            number /= 10;
        }
        System.out.println(sum);
    }
}
`,
    require: [{ pattern: '\\b(while|for)\\b', message: 'Use a loop to go through the digits.' }],
    tests: [
      { name: '4096', stdin: '4096\n', expected: '19\n' },
      { name: 'A single digit', stdin: '7\n', expected: '7\n' },
      { name: '99999', stdin: '99999\n', expected: '45\n' },
    ],
  },
  {
    id: 'while-4',
    type: 'code',
    title: 'Until it is valid',
    prompt:
      'Read integers until one arrives that is **between 1 and 12** (a valid month). The previous ones are ignored. At the end print the accepted month. Use a `do-while` loop.\n\nFor the input `0 15 -3 7`:\n\n```text\nMonth: 7\n```',
    starter,
    hint: 'Declare `int month;` before the `do`. The condition to **repeat** is that it is out of range: `month < 1 || month > 12`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int month;
        do {
            month = keyboard.nextInt();
        } while (month < 1 || month > 12);
        System.out.println("Month: " + month);
    }
}
`,
    require: [{ pattern: '\\bdo\\b[\\s\\S]*\\bwhile\\b', message: 'Use a `do-while` loop.' }],
    tests: [
      { name: 'Three failed attempts', stdin: '0 15 -3 7\n', expected: 'Month: 7\n' },
      { name: 'Valid on the first try', stdin: '12\n', expected: 'Month: 12\n' },
      { name: 'Lower bound', stdin: '13 1\n', expected: 'Month: 1\n' },
    ],
  },
  {
    id: 'while-5',
    type: 'quiz',
    title: 'How many laps',
    prompt: 'How many times is `Hello` printed?\n\n```java\nint i = 10;\ndo {\n    System.out.println("Hello");\n    i++;\n} while (i < 5);\n```',
    options: ['None', 'Once', 'Five', 'Infinitely many'],
    answer: 1,
    explanation: '`do-while` checks the condition at the end, so the block runs once even though `10 < 5` is false.',
  },
];
