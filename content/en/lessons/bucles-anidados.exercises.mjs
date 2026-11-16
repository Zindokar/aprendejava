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
    id: 'anidados-1',
    type: 'code',
    title: 'A rectangle',
    prompt:
      'Read two integers, `rows` and `columns`, and draw a rectangle of hashes (`#`) with nested loops.\n\nFor the input `3 5`:\n\n```text\n#####\n#####\n#####\n```',
    starter,
    hint: 'The outer loop goes through the rows; the inner one prints `columns` hashes with `print`; at the end of each row, a `println()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int rows = keyboard.nextInt();
        int columns = keyboard.nextInt();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) {
                System.out.print("#");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', message: 'Use two loops, one inside the other.' }],
    forbid: [{ pattern: '"#{2,}"', message: 'Print the hashes one by one with the inner loop.' }],
    tests: [
      { name: '3 x 5', stdin: '3 5\n', expected: '#####\n#####\n#####\n' },
      { name: '2 x 2', stdin: '2 2\n', expected: '##\n##\n' },
      { name: '1 x 7', stdin: '1 7\n', expected: '#######\n' },
    ],
  },
  {
    id: 'anidados-2',
    type: 'code',
    title: 'The number staircase',
    prompt:
      'Read an integer `n` and draw a staircase of `n` rows: row `k` contains the numbers from 1 to `k` separated by a space.\n\nFor the input `4`:\n\n```text\n1\n1 2\n1 2 3\n1 2 3 4\n```',
    starter,
    hint: 'The limit of the inner loop is the variable of the outer one: `for (int i = 1; i <= row; i++)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int row = 1; row <= n; row++) {
            for (int i = 1; i <= row; i++) {
                System.out.print(i + " ");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', message: 'Use two loops, one inside the other.' }],
    tests: [
      { name: 'Four rows', stdin: '4\n', expected: '1\n1 2\n1 2 3\n1 2 3 4\n' },
      { name: 'One row', stdin: '1\n', expected: '1\n' },
      { name: 'Six rows', stdin: '6\n', expected: '1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5\n1 2 3 4 5 6\n' },
    ],
  },
  {
    id: 'anidados-3',
    type: 'code',
    title: 'Is it prime?',
    prompt:
      'A number is **prime** if it is only divisible by 1 and by itself. Read an integer greater than 1 and say whether it is prime, searching for divisors with a loop and leaving with `break` as soon as you find one.\n\nFor the input `91` (which is 7 × 13):\n\n```text\n91 is not prime\n```\n\nFor a prime, for example `13`, print `13 is prime`.',
    starter,
    hint: 'Use a `boolean isPrime = true;`. Try the divisors from 2 to `n - 1`; if one of them divides `n`, set `isPrime = false` and `break`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        boolean isPrime = true;
        for (int i = 2; i < n; i++) {
            if (n % i == 0) {
                isPrime = false;
                break;
            }
        }
        System.out.println(n + (isPrime ? " is prime" : " is not prime"));
    }
}
`,
    require: [
      { pattern: '\\b(for|while)\\b', message: 'Search for the divisors with a loop.' },
      { pattern: '\\bbreak\\b', message: 'Leave the loop with `break` as soon as you find a divisor.' },
    ],
    tests: [
      { name: '91 = 7 x 13', stdin: '91\n', expected: '91 is not prime\n' },
      { name: '13', stdin: '13\n', expected: '13 is prime\n' },
      { name: '2, the first prime', stdin: '2\n', expected: '2 is prime\n' },
      { name: '97', stdin: '97\n', expected: '97 is prime\n' },
      { name: '100', stdin: '100\n', expected: '100 is not prime\n' },
    ],
  },
  {
    id: 'anidados-4',
    type: 'code',
    title: 'Skipping the multiples',
    prompt:
      'Read an integer `n` and print, one per line, the numbers from 1 to `n` **skipping the multiples of 4** with `continue`.\n\nFor the input `9`:\n\n```text\n1\n2\n3\n5\n6\n7\n9\n```',
    starter,
    hint: 'At the start of the body: `if (i % 4 == 0) { continue; }` and then the `println`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 1; i <= n; i++) {
            if (i % 4 == 0) {
                continue;
            }
            System.out.println(i);
        }
    }
}
`,
    require: [{ pattern: '\\bcontinue\\b', message: 'Use `continue` to skip the multiples of 4.' }],
    tests: [
      { name: 'Up to 9', stdin: '9\n', expected: '1\n2\n3\n5\n6\n7\n9\n' },
      { name: 'Up to 4', stdin: '4\n', expected: '1\n2\n3\n' },
    ],
  },
  {
    id: 'anidados-5',
    type: 'quiz',
    title: 'Total laps',
    prompt:
      'How many times is `x` printed?\n\n```java\nfor (int i = 0; i < 4; i++) {\n    for (int j = 0; j < 3; j++) {\n        System.out.print("x");\n    }\n}\n```',
    options: ['7', '12', '16', '9'],
    answer: 1,
    explanation: 'For each of the 4 laps of the outer loop, the inner one does its 3 laps: 4 × 3 = 12.',
  },
];
