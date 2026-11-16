import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'parametros-1',
    type: 'code',
    title: 'Repeating a text',
    prompt:
      'Define the method `static void repeat(String text, int times)`, which prints `text` as many times as `times` says, one per line. `main` is already written.\n\nExpected output:\n\n```text\nJava\nJava\nJava\nWell done!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        repeat("Java", 3);
        repeat("Well done!", 1);
    }

    // Define the repeat method here

}
`,
    hint: 'Inside the method, a `for` that does `times` laps and prints `text`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        repeat("Java", 3);
        repeat("Well done!", 1);
    }

    static void repeat(String text, int times) {
        for (int i = 0; i < times; i++) {
            System.out.println(text);
        }
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+repeat\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Define `static void repeat(String text, int times)`.' }],
    tests: [{ name: 'Repeats the texts', expected: 'Java\nJava\nJava\nWell done!\n' }],
  },
  {
    id: 'parametros-2',
    type: 'code',
    title: 'The area of a rectangle',
    prompt:
      'Define the method `static int area(int width, int height)`, which **returns** (doesn\'t print) the area of a rectangle. `main` reads two integers and uses your method.\n\nFor the input `6 4`:\n\n```text\nArea: 24\nDouble: 48\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int width = keyboard.nextInt();
        int height = keyboard.nextInt();

        System.out.println("Area: " + area(width, height));
        System.out.println("Double: " + area(width, height) * 2);
    }

    // Define the area method here

}
`,
    hint: 'The return type is `int` and the body is a single line: `return width * height;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int width = keyboard.nextInt();
        int height = keyboard.nextInt();

        System.out.println("Area: " + area(width, height));
        System.out.println("Double: " + area(width, height) * 2);
    }

    static int area(int width, int height) {
        return width * height;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+area\\s*\\(', message: 'Define `static int area(int width, int height)`.' },
      { pattern: '\\breturn\\b', message: 'The method must return the result with `return`.' },
    ],
    tests: [
      { name: '6 x 4', stdin: '6 4\n', expected: 'Area: 24\nDouble: 48\n' },
      { name: '10 x 10', stdin: '10 10\n', expected: 'Area: 100\nDouble: 200\n' },
    ],
  },
  {
    id: 'parametros-3',
    type: 'code',
    title: 'The largest of three',
    prompt:
      'Define the method `static int largest(int a, int b, int c)`, which returns the largest of its three arguments. `main` already reads the three numbers.\n\nFor the input `4 9 2`:\n\n```text\nThe largest is 9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int x = keyboard.nextInt();
        int y = keyboard.nextInt();
        int z = keyboard.nextInt();

        System.out.println("The largest is " + largest(x, y, z));
    }

    // Define the largest method here

}
`,
    hint: 'Keep `a` as the candidate; if `b` is greater than the candidate, change it; the same with `c`. At the end, `return`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int x = keyboard.nextInt();
        int y = keyboard.nextInt();
        int z = keyboard.nextInt();

        System.out.println("The largest is " + largest(x, y, z));
    }

    static int largest(int a, int b, int c) {
        int result = a;
        if (b > result) {
            result = b;
        }
        if (c > result) {
            result = c;
        }
        return result;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+largest\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int largest(int a, int b, int c)`.' }],
    forbid: [{ pattern: 'Math\\s*\\.\\s*max', message: 'Solve it with `if`, without `Math.max`.' }],
    tests: [
      { name: 'The middle one', stdin: '4 9 2\n', expected: 'The largest is 9\n' },
      { name: 'The first one', stdin: '12 3 7\n', expected: 'The largest is 12\n' },
      { name: 'The last one', stdin: '-5 -9 -1\n', expected: 'The largest is -1\n' },
      { name: 'All equal', stdin: '6 6 6\n', expected: 'The largest is 6\n' },
    ],
  },
  {
    id: 'parametros-4',
    type: 'code',
    title: 'Is it prime?',
    prompt:
      'Define the method `static boolean isPrime(int n)`, which returns `true` if `n` is prime (greater than 1 and with no divisors other than 1 and itself). `main` reads a limit and prints all the primes up to it using your method.\n\nFor the input `20`:\n\n```text\n2 3 5 7 11 13 17 19\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int limit = keyboard.nextInt();

        for (int i = 1; i <= limit; i++) {
            if (isPrime(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }

    // Define the isPrime method here

}
`,
    hint: 'If `n < 2`, `return false`. Go through the divisors from 2 to `n - 1`: if one of them divides `n`, `return false` straight away. If the loop ends, `return true`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int limit = keyboard.nextInt();

        for (int i = 1; i <= limit; i++) {
            if (isPrime(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }

    static boolean isPrime(int n) {
        if (n < 2) {
            return false;
        }
        for (int i = 2; i < n; i++) {
            if (n % i == 0) {
                return false;
            }
        }
        return true;
    }
}
`,
    require: [{ pattern: 'static\\s+boolean\\s+isPrime\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static boolean isPrime(int n)`.' }],
    tests: [
      { name: 'Up to 20', stdin: '20\n', expected: '2 3 5 7 11 13 17 19\n' },
      { name: 'Up to 2', stdin: '2\n', expected: '2\n' },
      { name: 'Up to 50', stdin: '50\n', expected: '2 3 5 7 11 13 17 19 23 29 31 37 41 43 47\n' },
    ],
  },
  {
    id: 'parametros-5',
    type: 'quiz',
    title: 'Printing or returning',
    prompt:
      'What happens when this program is compiled?\n\n```java\nstatic void twice(int n) {\n    System.out.println(n * 2);\n}\n\npublic static void main(String[] args) {\n    int result = twice(5);\n}\n```',
    options: [
      'It prints 10 and stores 10 in `result`',
      'It doesn\'t compile: a `void` method returns nothing that can be stored',
      'It compiles, but `result` is 0',
      'It prints 5',
    ],
    answer: 1,
    explanation: 'Printing is not returning. To be able to store the result, the method must have the return type `int` and use `return n * 2;`.',
  },
  {
    id: 'parametros-6',
    type: 'quiz',
    title: 'Unreachable code',
    prompt: 'What does `System.out.println(sign(-8));` print?\n\n```java\nstatic String sign(int n) {\n    if (n > 0) {\n        return "positive";\n    }\n    if (n < 0) {\n        return "negative";\n    }\n    return "zero";\n}\n```',
    options: ['`positive`', '`negative`', '`zero`', '`negative` and then `zero`'],
    answer: 1,
    explanation: '`return` ends the method on the spot: once "negative" is returned nothing else runs.',
  },
];
