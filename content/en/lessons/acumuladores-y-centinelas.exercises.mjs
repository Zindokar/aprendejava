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
    id: 'acumuladores-1',
    type: 'code',
    title: 'Sum up to n',
    prompt:
      'Read a positive integer `n` and calculate the sum of all the numbers from 1 to `n` with a loop and an accumulator.\n\nFor the input `100`:\n\n```text\n5050\n```',
    starter,
    hint: '`int sum = 0;` before the loop and `sum += i;` inside.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int sum = 0;
        for (int i = 1; i <= n; i++) {
            sum += i;
        }
        System.out.println(sum);
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b', message: 'Calculate the sum with a loop.' }],
    tests: [
      { name: 'Up to 100', stdin: '100\n', expected: '5050\n' },
      { name: 'Up to 1', stdin: '1\n', expected: '1\n' },
      { name: 'Up to 10', stdin: '10\n', expected: '55\n' },
    ],
  },
  {
    id: 'acumuladores-2',
    type: 'code',
    title: 'Factorial',
    prompt:
      'The **factorial** of `n` is the product of all the integers from 1 to `n` (for example, 5! = 1 × 2 × 3 × 4 × 5 = 120). Read an integer `n` between 0 and 20 and print its factorial. The factorial of 0 is 1.\n\nFor the input `5`:\n\n```text\n120\n```\n\nThe factorial grows very fast: use a `long` variable for the result.',
    starter,
    hint: 'A product accumulator starts at 1: `long factorial = 1;` and inside the loop `factorial *= i;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        long factorial = 1;
        for (int i = 2; i <= n; i++) {
            factorial *= i;
        }
        System.out.println(factorial);
    }
}
`,
    require: [{ pattern: '\\blong\\b', message: 'Use a `long` variable for the factorial.' }],
    tests: [
      { name: '5!', stdin: '5\n', expected: '120\n' },
      { name: '0!', stdin: '0\n', expected: '1\n' },
      { name: '1!', stdin: '1\n', expected: '1\n' },
      { name: '20! (doesn\'t fit in an int)', stdin: '20\n', expected: '2432902008176640000\n' },
    ],
  },
  {
    id: 'acumuladores-3',
    type: 'code',
    title: 'Maximum and minimum',
    prompt:
      'The first line of the input is the number of temperatures (at least one) and the second, the temperatures (integers, they can be negative). Print the highest and the lowest.\n\nFor the input:\n\n```text\n5\n-8 -3 -12 -5 -9\n```\n\nthe output is:\n\n```text\nHighest: -3\nLowest: -12\n```',
    starter,
    hint: 'Initialise `highest` and `lowest` with the **first** temperature, not with 0, and go through the rest.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();
        int highest = keyboard.nextInt();
        int lowest = highest;
        for (int i = 1; i < amount; i++) {
            int t = keyboard.nextInt();
            if (t > highest) {
                highest = t;
            }
            if (t < lowest) {
                lowest = t;
            }
        }
        System.out.println("Highest: " + highest);
        System.out.println("Lowest: " + lowest);
    }
}
`,
    forbid: [{ pattern: 'Math\\s*\\.\\s*(max|min)', message: 'Solve it with `if`, without `Math.max` or `Math.min`.' }],
    tests: [
      { name: 'All negative', stdin: '5\n-8 -3 -12 -5 -9\n', expected: 'Highest: -3\nLowest: -12\n' },
      { name: 'All positive', stdin: '4\n21 35 18 27\n', expected: 'Highest: 35\nLowest: 18\n' },
      { name: 'Just one', stdin: '1\n7\n', expected: 'Highest: 7\nLowest: 7\n' },
    ],
  },
  {
    id: 'acumuladores-4',
    type: 'code',
    title: 'Average up to the sentinel',
    prompt:
      'Read integer marks until a `-1` arrives (the sentinel, which is **not** a mark). Print how many marks were read and their average with **two decimals**. If there are no marks, print `No marks`.\n\nFor the input `7 8 10 -1`:\n\n```text\nMarks: 3\nAverage: 8.33\n```',
    starter,
    hint: 'Priming read: read a mark before the `while (mark != -1)` and another one at the end of each lap. Inside, add and count. Convert to `double` when dividing.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int sum = 0;
        int amount = 0;
        int mark = keyboard.nextInt();
        while (mark != -1) {
            sum += mark;
            amount++;
            mark = keyboard.nextInt();
        }
        if (amount == 0) {
            System.out.println("No marks");
        } else {
            System.out.println("Marks: " + amount);
            System.out.printf("Average: %.2f%n", (double) sum / amount);
        }
    }
}
`,
    tests: [
      { name: 'Three marks', stdin: '7 8 10 -1\n', expected: 'Marks: 3\nAverage: 8.33\n' },
      { name: 'No marks', stdin: '-1\n', expected: 'No marks\n' },
      { name: 'One mark', stdin: '6 -1\n', expected: 'Marks: 1\nAverage: 6.00\n' },
      { name: 'With zeros', stdin: '0 0 5 5 -1\n', expected: 'Marks: 4\nAverage: 2.50\n' },
    ],
  },
  {
    id: 'acumuladores-5',
    type: 'code',
    title: 'Numeric password',
    prompt:
      'A cash machine accepts as a PIN a number between 1000 and 9999. Read attempts until a valid one arrives; for **each wrong attempt** print `Invalid PIN`. At the end print the accepted PIN and how many attempts were needed in total.\n\nFor the input `12 99999 4321`:\n\n```text\nInvalid PIN\nInvalid PIN\nPIN accepted: 4321\nAttempts: 3\n```',
    starter,
    hint: 'Read the first PIN before the loop with `attempts = 1`. While it is out of range: warn, read another one and add an attempt.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int pin = keyboard.nextInt();
        int attempts = 1;
        while (pin < 1000 || pin > 9999) {
            System.out.println("Invalid PIN");
            pin = keyboard.nextInt();
            attempts++;
        }
        System.out.println("PIN accepted: " + pin);
        System.out.println("Attempts: " + attempts);
    }
}
`,
    require: [{ pattern: '\\b(while|for)\\b', message: 'Repeat the reading with a loop.' }],
    tests: [
      { name: 'Two failures', stdin: '12 99999 4321\n', expected: 'Invalid PIN\nInvalid PIN\nPIN accepted: 4321\nAttempts: 3\n' },
      { name: 'First time', stdin: '1000\n', expected: 'PIN accepted: 1000\nAttempts: 1\n' },
      { name: 'Bounds', stdin: '999 10000 9999\n', expected: 'Invalid PIN\nInvalid PIN\nPIN accepted: 9999\nAttempts: 3\n' },
    ],
  },
  {
    id: 'acumuladores-6',
    type: 'quiz',
    title: 'The initial value',
    prompt: 'You want to calculate the **product** of the numbers a loop reads. What value should the accumulator start with?',
    options: ['`0`', '`1`', 'The largest possible number', 'It doesn\'t need to be initialised'],
    answer: 1,
    explanation: '1 is the identity element of multiplication. If it started at 0, every product would be 0.',
  },
];
