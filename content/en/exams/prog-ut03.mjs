import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 3 exam · Methods and modular programming',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems you have to define the requested methods: `main` is already written and it is checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'What does `void` mean in the header of a method?',
      options: ['That it has no parameters', 'That it doesn\'t return any value', 'That it can\'t be called from `main`', 'That it is empty'],
      answer: 1,
      explanation: '`void` takes the place of the return type and states that the method returns nothing.',
    },
    {
      id: 'q2',
      prompt: 'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.print("1");\n        a();\n        System.out.print("2");\n    }\n\n    static void a() {\n        System.out.print("3");\n        b();\n    }\n\n    static void b() {\n        System.out.print("4");\n    }\n}\n```',
      options: ['`1234`', '`1342`', '`1324`', '`1432`'],
      answer: 1,
      explanation: 'It prints 1, enters `a` (3), which calls `b` (4); when it returns to `main`, it prints 2.',
    },
    {
      id: 'q3',
      prompt: 'In the call `calculate(3, x + 1)`, what are `3` and `x + 1` called?',
      options: ['Parameters', 'Arguments', 'Signatures', 'Returns'],
      answer: 1,
      explanation: 'The values passed in the call are the arguments; the variables declared in the header are the parameters.',
    },
    {
      id: 'q4',
      prompt: 'What does `System.out.println(f(3) + f(4));` print?\n\n```java\nstatic int f(int n) {\n    return n * n - 1;\n}\n```',
      options: ['`23`', '`25`', '`24`', '`815`'],
      answer: 0,
      explanation: '`f(3)` is 8 and `f(4)` is 15. They are integers, so `+` adds them: 23.',
    },
    {
      id: 'q5',
      prompt: 'What is wrong with this method?\n\n```java\nstatic int sign(int n) {\n    if (n > 0) {\n        return 1;\n    }\n    if (n < 0) {\n        return -1;\n    }\n}\n```',
      options: ['It works and returns 0 when `n` is 0', 'It doesn\'t compile: a `return` is missing for the case where `n` is 0', 'It throws an exception when `n` is 0', 'It always returns 1'],
      answer: 1,
      explanation: 'If a method with a return type can end without going through a `return`, the compiler gives the error *missing return statement*.',
    },
    {
      id: 'q6',
      prompt: 'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int x = 3;\n        change(x);\n        System.out.println(x);\n    }\n\n    static void change(int x) {\n        x = x + 10;\n    }\n}\n```',
      options: ['`13`', '`3`', '`10`', 'It doesn\'t compile'],
      answer: 1,
      explanation: 'Java passes arguments by value: the method changes its copy, not the variable in `main`.',
    },
    {
      id: 'q7',
      prompt: 'Which of these pairs is a **valid overload**?',
      options: [
        '`int area(int side)` and `double area(int side)`',
        '`int area(int side)` and `int area(int width, int height)`',
        '`int area(int side)` and `int area(int width)`',
        '`void area()` and `int area()`',
      ],
      answer: 1,
      explanation: 'Overloaded methods must differ in their parameter list. The return type or the names of the parameters are not enough.',
    },
    {
      id: 'q8',
      prompt: 'A variable declared inside a method...',
      options: [
        'can be used from any method of the class',
        'only exists inside that method and is created again on every call',
        'keeps its value between one call and the next',
        'must have a different name from the variables of the other methods',
      ],
      answer: 1,
      explanation: 'It is a local variable: its scope is the method (or the block) where it is declared, and it is born and dies with each call.',
    },
    {
      id: 'q9',
      prompt: 'What does `r(5)` return?\n\n```java\nstatic int r(int n) {\n    if (n == 0) {\n        return 0;\n    }\n    return 2 + r(n - 1);\n}\n```',
      options: ['`5`', '`10`', '`32`', 'It never ends'],
      answer: 1,
      explanation: 'Each call adds 2 until it reaches the base case: five calls, 5 × 2 = 10.',
    },
    {
      id: 'q10',
      prompt: 'What happens when a recursive method without a base case is run?',
      options: [
        'It becomes an infinite loop that uses no memory',
        'The compiler detects it and it doesn\'t compile',
        'The program stops with a `StackOverflowError`',
        'It returns 0',
      ],
      answer: 2,
      explanation: 'Each call takes up space on the call stack; without a base case, the stack overflows.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut03-p1',
      title: 'Problem 1 · Perfect numbers',
      prompt:
        'A number is **perfect** if it equals the sum of its proper divisors (the ones less than it). For example, 6 = 1 + 2 + 3.\n\nDefine two methods:\n\n- `static int sumDivisors(int n)`: returns the sum of the divisors of `n` less than `n`.\n- `static boolean isPerfect(int n)`: returns `true` if `n` is perfect. It must use `sumDivisors`.\n\n`main` reads a limit and prints the perfect numbers up to it.\n\nFor the input `30`:\n\n```text\n6\n28\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int limit = keyboard.nextInt();

        for (int i = 1; i <= limit; i++) {
            if (isPerfect(i)) {
                System.out.println(i);
            }
        }
    }

    // Define the sumDivisors and isPerfect methods here

}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int limit = keyboard.nextInt();

        for (int i = 1; i <= limit; i++) {
            if (isPerfect(i)) {
                System.out.println(i);
            }
        }
    }

    static int sumDivisors(int n) {
        int sum = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                sum += i;
            }
        }
        return sum;
    }

    static boolean isPerfect(int n) {
        return n > 1 && sumDivisors(n) == n;
    }
}
`,
      require: [
        { pattern: 'static\\s+int\\s+sumDivisors\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int sumDivisors(int n)`.' },
        { pattern: 'static\\s+boolean\\s+isPerfect\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static boolean isPerfect(int n)`.' },
      ],
      tests: [
        { name: 'Example from the task', stdin: '30\n', expected: '6\n28\n' },
        { name: 'Up to 500', stdin: '500\n', expected: '6\n28\n496\n' },
        { name: 'Up to 6', stdin: '6\n', expected: '6\n' },
      ],
    },
    {
      id: 'exam-prog-ut03-p2',
      title: 'Problem 2 · Greatest common divisor',
      prompt:
        '**Euclid\'s algorithm** calculates the greatest common divisor (GCD) of two numbers recursively:\n\n- `gcd(a, 0)` is `a`.\n- `gcd(a, b)` is `gcd(b, a % b)`.\n\nDefine the **recursive** method `static int gcd(int a, int b)`, without loops. `main` reads two positive integers and prints their GCD.\n\nFor the input `48 36`:\n\n```text\nGCD: 12\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();
        System.out.println("GCD: " + gcd(a, b));
    }

    // Define the gcd method here

}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();
        System.out.println("GCD: " + gcd(a, b));
    }

    static int gcd(int a, int b) {
        if (b == 0) {
            return a;
        }
        return gcd(b, a % b);
    }
}
`,
      require: [{ pattern: 'gcd\\s*\\([\\s\\S]*gcd\\s*\\([\\s\\S]*gcd\\s*\\(', message: 'The `gcd` method must call itself.' }],
      forbid: [{ pattern: '\\b(for|while)\\b', message: 'No loops: solve it with recursion.' }],
      tests: [
        { name: 'Example from the task', stdin: '48 36\n', expected: 'GCD: 12\n' },
        { name: 'Coprime', stdin: '17 5\n', expected: 'GCD: 1\n' },
        { name: 'One a multiple of the other', stdin: '100 25\n', expected: 'GCD: 25\n' },
        { name: 'Equal', stdin: '9 9\n', expected: 'GCD: 9\n' },
      ],
    },
  ],
};
