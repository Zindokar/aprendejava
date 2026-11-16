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
    id: 'for-1',
    type: 'code',
    title: 'The multiplication table',
    prompt:
      'Read an integer and print its multiplication table from 1 to 10 with a `for` loop.\n\nFor the input `6`, the first three lines are:\n\n```text\n6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n```\n\nand so on up to `6 x 10 = 60`.',
    starter,
    hint: '`for (int i = 1; i <= 10; i++)` and inside a `println` that concatenates the number, `i` and the product.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " x " + i + " = " + n * i);
        }
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Use a `for` loop.' }],
    tests: [
      {
        name: 'Table of 6',
        stdin: '6\n',
        expected: '6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60\n',
      },
      {
        name: 'Table of 1',
        stdin: '1\n',
        expected: '1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10\n',
      },
    ],
  },
  {
    id: 'for-2',
    type: 'code',
    title: 'Only the even ones',
    prompt:
      'Read an integer `n` and print, on a single line and separated by a space, all the **even** numbers from 2 to `n` (included if it is even).\n\nFor the input `11`:\n\n```text\n2 4 6 8 10\n```',
    starter,
    hint: 'You can go up in twos: `for (int i = 2; i <= n; i += 2)`. Use `print(i + " ")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 2; i <= n; i += 2) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Use a `for` loop.' }],
    tests: [
      { name: 'Up to 11', stdin: '11\n', expected: '2 4 6 8 10\n' },
      { name: 'Up to 6 (included)', stdin: '6\n', expected: '2 4 6\n' },
      { name: 'Up to 2', stdin: '2\n', expected: '2\n' },
    ],
  },
  {
    id: 'for-3',
    type: 'code',
    title: 'Off by one',
    prompt:
      'This program should print **exactly five** asterisks on one line, but it prints one too many. Fix the loop (without writing the asterisks by hand):\n\n```text\n*****\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i <= 5; i++) {
            System.out.print("*");
        }
        System.out.println();
    }
}
`,
    hint: 'Starting at 0, the condition for five laps is `i < 5`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            System.out.print("*");
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Keep the `for` loop.' }],
    forbid: [{ pattern: '"\\*{2,}"', message: 'Don\'t write the asterisks by hand: let the loop print them.' }],
    tests: [{ name: 'Five asterisks', expected: '*****\n' }],
  },
  {
    id: 'for-4',
    type: 'code',
    title: 'FizzBuzz',
    prompt:
      'The most famous job-interview exercise. Read an integer `n` and go through the numbers from 1 to `n`, printing one per line:\n\n- `FizzBuzz` if it is a multiple of 3 **and** of 5,\n- `Fizz` if it is only a multiple of 3,\n- `Buzz` if it is only a multiple of 5,\n- the number itself in any other case.\n\nFor the input `5`:\n\n```text\n1\n2\nFizz\n4\nBuzz\n```',
    starter,
    hint: 'Check the case of both multiples **first** (`i % 15 == 0`); otherwise you will never reach it.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) {
                System.out.println("FizzBuzz");
            } else if (i % 3 == 0) {
                System.out.println("Fizz");
            } else if (i % 5 == 0) {
                System.out.println("Buzz");
            } else {
                System.out.println(i);
            }
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b', message: 'Go through the numbers with a loop.' }],
    tests: [
      { name: 'Up to 5', stdin: '5\n', expected: '1\n2\nFizz\n4\nBuzz\n' },
      { name: 'Up to 15', stdin: '15\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
    ],
  },
  {
    id: 'for-5',
    type: 'quiz',
    title: 'Counting laps',
    prompt: 'How many times does the body of this loop run?\n\n```java\nfor (int i = 3; i < 12; i += 3) {\n    System.out.println(i);\n}\n```',
    options: ['2', '3', '4', '9'],
    answer: 1,
    explanation: '`i` takes the values 3, 6 and 9. With 12 the condition `i < 12` is already false.',
  },
];
