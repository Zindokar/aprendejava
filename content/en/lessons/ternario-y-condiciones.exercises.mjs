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
    id: 'ternario-1',
    type: 'code',
    title: 'Is it a valid mark?',
    prompt:
      'Read an integer and say whether it is a valid mark (between 0 and 10, both included) using **a single** compound condition.\n\nFor the input `7`:\n\n```text\nValid mark\n```\n\nOtherwise print `Invalid mark`.',
    starter,
    hint: 'A range is two comparisons joined with `&&`: `mark >= 0 && mark <= 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();
        if (mark >= 0 && mark <= 10) {
            System.out.println("Valid mark");
        } else {
            System.out.println("Invalid mark");
        }
    }
}
`,
    require: [{ pattern: '&&|\\|\\|', message: 'Use a compound condition with `&&` or `||`.' }],
    tests: [
      { name: 'Inside the range', stdin: '7\n', expected: 'Valid mark\n' },
      { name: 'Lower bound', stdin: '0\n', expected: 'Valid mark\n' },
      { name: 'Upper bound', stdin: '10\n', expected: 'Valid mark\n' },
      { name: 'Above', stdin: '11\n', expected: 'Invalid mark\n' },
      { name: 'Negative', stdin: '-1\n', expected: 'Invalid mark\n' },
    ],
  },
  {
    id: 'ternario-2',
    type: 'code',
    title: 'Even or odd, in one line',
    prompt:
      'Read an integer and, using the **ternary operator** (no `if`), print whether it is even or odd.\n\nFor the input `9`:\n\n```text\n9 is odd\n```',
    starter,
    hint: '`String kind = n % 2 == 0 ? "even" : "odd";`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        String kind = n % 2 == 0 ? "even" : "odd";
        System.out.println(n + " is " + kind);
    }
}
`,
    require: [{ pattern: '\\?[^;]*:', message: 'Use the ternary operator `condition ? a : b`.' }],
    forbid: [{ pattern: '\\bif\\b', message: 'No `if`: solve it with the ternary operator.' }],
    tests: [
      { name: 'Odd', stdin: '9\n', expected: '9 is odd\n' },
      { name: 'Even', stdin: '24\n', expected: '24 is even\n' },
      { name: 'Zero', stdin: '0\n', expected: '0 is even\n' },
    ],
  },
  {
    id: 'ternario-3',
    type: 'code',
    title: 'Museum discount',
    prompt:
      'A museum gives a discount to children under 12, to people over 64 and to anyone with a student card. Read the age (integer) and whether they have a card (`true` or `false`) and print whether they get a discount.\n\nFor the input `30 true`:\n\n```text\nDiscount\n```\n\nOtherwise print `No discount`.',
    starter,
    hint: 'Three reasons joined with `||`: `age < 12 || age > 64 || hasCard`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int age = keyboard.nextInt();
        boolean hasCard = keyboard.nextBoolean();
        boolean discount = age < 12 || age > 64 || hasCard;
        System.out.println(discount ? "Discount" : "No discount");
    }
}
`,
    require: [{ pattern: '\\|\\|', message: 'Combine the reasons with `||`.' }],
    tests: [
      { name: 'Adult with a card', stdin: '30 true\n', expected: 'Discount\n' },
      { name: 'Adult without a card', stdin: '30 false\n', expected: 'No discount\n' },
      { name: 'Child', stdin: '8 false\n', expected: 'Discount\n' },
      { name: 'Over 64', stdin: '70 false\n', expected: 'Discount\n' },
      { name: 'Exactly 12', stdin: '12 false\n', expected: 'No discount\n' },
      { name: 'Exactly 64', stdin: '64 false\n', expected: 'No discount\n' },
    ],
  },
  {
    id: 'ternario-4',
    type: 'code',
    title: 'Guarded division',
    prompt:
      'Read two integers: the total points and the number of games. If at least one game has been played **and** the integer average of points per game is at least 50, print `Good player`; otherwise, `Keep practising`.\n\nThe program **must not crash** when the number of games is 0.\n\nFor the input `300 5`:\n\n```text\nGood player\n```',
    starter,
    hint: 'Use short-circuit evaluation: check `games != 0` first and then the division, joined with `&&`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int points = keyboard.nextInt();
        int games = keyboard.nextInt();
        if (games != 0 && points / games >= 50) {
            System.out.println("Good player");
        } else {
            System.out.println("Keep practising");
        }
    }
}
`,
    tests: [
      { name: 'Average of 60', stdin: '300 5\n', expected: 'Good player\n' },
      { name: 'Average of 40', stdin: '200 5\n', expected: 'Keep practising\n' },
      { name: 'No games', stdin: '0 0\n', expected: 'Keep practising\n' },
      { name: 'Average of exactly 50', stdin: '100 2\n', expected: 'Good player\n' },
    ],
  },
  {
    id: 'ternario-5',
    type: 'quiz',
    title: 'De Morgan',
    prompt: 'What is the correct negation of `age >= 18 && hasCard`?',
    options: ['`age < 18 && !hasCard`', '`age < 18 || !hasCard`', '`age <= 18 || !hasCard`', '`age > 18 || hasCard`'],
    answer: 1,
    explanation: 'Negate each part and change `&&` to `||`. The opposite of `>=` is `<`.',
  },
];
