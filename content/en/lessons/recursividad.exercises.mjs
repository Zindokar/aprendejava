import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'recursividad-1',
    type: 'code',
    title: 'Sum up to n, without loops',
    prompt:
      'Define the **recursive** method `static int sumUpTo(int n)`, which returns the sum `1 + 2 + ... + n`. You can\'t use loops.\n\n- Base case: `sumUpTo(0)` is 0.\n- Recursive case: `sumUpTo(n)` is `n + sumUpTo(n - 1)`.\n\nFor the input `100`:\n\n```text\n5050\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        System.out.println(sumUpTo(n));
    }

    // Define the sumUpTo method here

}
`,
    hint: '`if (n == 0) return 0;` and then `return n + sumUpTo(n - 1);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        System.out.println(sumUpTo(n));
    }

    static int sumUpTo(int n) {
        if (n == 0) {
            return 0;
        }
        return n + sumUpTo(n - 1);
    }
}
`,
    require: [{ pattern: 'sumUpTo\\s*\\([\\s\\S]*sumUpTo\\s*\\([\\s\\S]*sumUpTo\\s*\\(', message: 'The `sumUpTo` method must call itself.' }],
    forbid: [{ pattern: '\\b(for|while)\\b', message: 'No loops: solve it with recursion.' }],
    tests: [
      { name: 'Up to 100', stdin: '100\n', expected: '5050\n' },
      { name: 'Up to 0', stdin: '0\n', expected: '0\n' },
      { name: 'Up to 4', stdin: '4\n', expected: '10\n' },
    ],
  },
  {
    id: 'recursividad-2',
    type: 'code',
    title: 'Powers',
    prompt:
      'Define the **recursive** method `static long power(int base, int exponent)`, which calculates `base` raised to `exponent` (an integer greater than or equal to 0), without loops and without `Math.pow`.\n\nMaths hint: `b⁰ = 1` and `bⁿ = b × bⁿ⁻¹`.\n\nFor the input `2 10`:\n\n```text\n1024\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int base = keyboard.nextInt();
        int exponent = keyboard.nextInt();
        System.out.println(power(base, exponent));
    }

    // Define the power method here

}
`,
    hint: 'Base case: if `exponent == 0`, return 1. Recursive case: `base * power(base, exponent - 1)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int base = keyboard.nextInt();
        int exponent = keyboard.nextInt();
        System.out.println(power(base, exponent));
    }

    static long power(int base, int exponent) {
        if (exponent == 0) {
            return 1;
        }
        return base * power(base, exponent - 1);
    }
}
`,
    require: [{ pattern: 'power\\s*\\([\\s\\S]*power\\s*\\([\\s\\S]*power\\s*\\(', message: 'The `power` method must call itself.' }],
    forbid: [
      { pattern: '\\b(for|while)\\b', message: 'No loops: solve it with recursion.' },
      { pattern: 'Math\\s*\\.\\s*pow', message: 'No `Math.pow`.' },
    ],
    tests: [
      { name: '2 to the power of 10', stdin: '2 10\n', expected: '1024\n' },
      { name: 'Exponent 0', stdin: '7 0\n', expected: '1\n' },
      { name: '3 to the power of 4', stdin: '3 4\n', expected: '81\n' },
      { name: '2 to the power of 40 (needs long)', stdin: '2 40\n', expected: '1099511627776\n' },
    ],
  },
  {
    id: 'recursividad-3',
    type: 'code',
    title: 'Counting digits',
    prompt:
      'Define the **recursive** method `static int countDigits(int n)`, which returns how many digits a non-negative integer has. No loops.\n\nFor the input `40960`:\n\n```text\n5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        System.out.println(countDigits(n));
    }

    // Define the countDigits method here

}
`,
    hint: 'A number less than 10 has one digit (base case). Otherwise, it has one more than `n / 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        System.out.println(countDigits(n));
    }

    static int countDigits(int n) {
        if (n < 10) {
            return 1;
        }
        return 1 + countDigits(n / 10);
    }
}
`,
    require: [{ pattern: 'countDigits\\s*\\([\\s\\S]*countDigits\\s*\\([\\s\\S]*countDigits\\s*\\(', message: 'The `countDigits` method must call itself.' }],
    forbid: [
      { pattern: '\\b(for|while)\\b', message: 'No loops: solve it with recursion.' },
      { pattern: 'length\\s*\\(|valueOf|toString', message: 'Don\'t convert it to text: solve it with arithmetic.' },
    ],
    tests: [
      { name: 'Five digits', stdin: '40960\n', expected: '5\n' },
      { name: 'One digit', stdin: '7\n', expected: '1\n' },
      { name: 'Zero', stdin: '0\n', expected: '1\n' },
      { name: 'Ten digits', stdin: '2147483647\n', expected: '10\n' },
    ],
  },
  {
    id: 'recursividad-4',
    type: 'code',
    title: 'The lost base case',
    prompt:
      'This recursive method should print the numbers from 1 to `n` in increasing order, but it ends with a `StackOverflowError`. Fix it **without using loops**.\n\nFor the input `4`:\n\n```text\n1\n2\n3\n4\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        count(n);
    }

    static void count(int n) {
        count(n - 1);
        System.out.println(n);
    }
}
`,
    hint: 'The base case is missing: if `n` is 0, the method must do nothing (`return;`). Note that the `println` goes **after** the call: that\'s why they come out in increasing order.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        count(n);
    }

    static void count(int n) {
        if (n == 0) {
            return;
        }
        count(n - 1);
        System.out.println(n);
    }
}
`,
    forbid: [{ pattern: '\\b(for|while)\\b', message: 'No loops: fix the recursion.' }],
    tests: [
      { name: 'Up to 4', stdin: '4\n', expected: '1\n2\n3\n4\n' },
      { name: 'Up to 1', stdin: '1\n', expected: '1\n' },
    ],
  },
  {
    id: 'recursividad-5',
    type: 'quiz',
    title: 'Recursive trace',
    prompt: 'What does `mystery(4)` return?\n\n```java\nstatic int mystery(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n + mystery(n - 2);\n}\n```',
    options: ['`6`', '`7`', '`10`', '`4`'],
    answer: 1,
    explanation: '`mystery(4)` = 4 + `mystery(2)`; `mystery(2)` = 2 + `mystery(0)`; `mystery(0)` = 1. In total 4 + 2 + 1 = 7.',
  },
  {
    id: 'recursividad-6',
    type: 'quiz',
    title: 'Down and back up',
    prompt: 'What does `show(3);` print?\n\n```java\nstatic void show(int n) {\n    if (n == 0) {\n        return;\n    }\n    System.out.print(n);\n    show(n - 1);\n    System.out.print(n);\n}\n```',
    options: ['`321`', '`123321`', '`321123`', '`332211`'],
    answer: 2,
    explanation: 'What comes before the call is printed on the way down (3, 2, 1) and what comes after, on the way back up, in reverse order (1, 2, 3).',
  },
];
