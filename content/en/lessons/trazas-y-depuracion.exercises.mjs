import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'trazas-1',
    type: 'quiz',
    title: 'Tracing a loop',
    prompt:
      'Trace it by hand. What does this code print?\n\n```java\nint x = 1;\nint y = 20;\nwhile (x < y) {\n    x *= 2;\n    y -= 3;\n}\nSystem.out.println(x + " " + y);\n```',
    options: ['`8 11`', '`16 8`', '`16 11`', '`32 5`'],
    answer: 1,
    explanation: 'Laps: (2, 17), (4, 14), (8, 11) and (16, 8). With 16 and 8 the condition `x < y` is already false.',
  },
  {
    id: 'trazas-2',
    type: 'code',
    title: 'The average that won\'t come out',
    prompt:
      'This program reads a number of marks and then the marks, and it should print the average with two decimals. It has **two logic errors**. Find them with a trace and fix them.\n\nFor the input:\n\n```text\n4\n5 6 8 7\n```\n\nthe correct output is:\n\n```text\nAverage: 6.50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();

        for (int i = 0; i < amount; i++) {
            int sum = 0;
            sum += keyboard.nextInt();
        }

        double average = sum / amount;
        System.out.printf("Average: %.2f%n", average);
    }
}
`,
    hint: 'The accumulator is declared inside the loop (it is reset on every lap and doesn\'t exist outside), and the average is calculated with an integer division.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();

        int sum = 0;
        for (int i = 0; i < amount; i++) {
            sum += keyboard.nextInt();
        }

        double average = (double) sum / amount;
        System.out.printf("Average: %.2f%n", average);
    }
}
`,
    tests: [
      { name: 'Four marks', stdin: '4\n5 6 8 7\n', expected: 'Average: 6.50\n' },
      { name: 'Average with decimals', stdin: '3\n7 8 10\n', expected: 'Average: 8.33\n' },
      { name: 'One mark', stdin: '1\n9\n', expected: 'Average: 9.00\n' },
    ],
  },
  {
    id: 'trazas-3',
    type: 'code',
    title: 'Counting the vowels... I mean, the evens',
    prompt:
      'The program reads numbers until a `0` arrives and it should count how many are **even** (not counting the final zero). It compiles, but the result is wrong. Debug it.\n\nFor the input `4 7 10 3 8 0`:\n\n```text\nEven: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int evens = 0;

        int number = keyboard.nextInt();
        while (number != 0) {
            if (number % 2 == 1) {
                evens++;
            }
            number = keyboard.nextInt();
        }

        System.out.println("Even: " + evens + 1);
    }
}
`,
    hint: 'There are two faults: the `if` condition counts the odd ones, and in the `println` the `+ 1` is concatenated as text.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int evens = 0;

        int number = keyboard.nextInt();
        while (number != 0) {
            if (number % 2 == 0) {
                evens++;
            }
            number = keyboard.nextInt();
        }

        System.out.println("Even: " + evens);
    }
}
`,
    tests: [
      { name: 'Three evens', stdin: '4 7 10 3 8 0\n', expected: 'Even: 3\n' },
      { name: 'None', stdin: '1 3 5 0\n', expected: 'Even: 0\n' },
      { name: 'No data', stdin: '0\n', expected: 'Even: 0\n' },
      { name: 'With negatives', stdin: '-4 -3 6 0\n', expected: 'Even: 2\n' },
    ],
  },
  {
    id: 'trazas-4',
    type: 'code',
    title: 'The treacherous semicolon',
    prompt:
      'This program should print the numbers from 1 to `n` and then `End`, but it prints something very different. Find the fault (it is **a single character**) and fix it.\n\nFor the input `3`:\n\n```text\n1\n2\n3\nEnd\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int i;

        for (i = 1; i <= n; i++); {
            System.out.println(i);
        }

        System.out.println("End");
    }
}
`,
    hint: 'Look right after the `for` parenthesis: that semicolon is the (empty) body of the loop.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int i;

        for (i = 1; i <= n; i++) {
            System.out.println(i);
        }

        System.out.println("End");
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Keep the `for` loop.' }],
    tests: [
      { name: 'Up to 3', stdin: '3\n', expected: '1\n2\n3\nEnd\n' },
      { name: 'Up to 1', stdin: '1\n', expected: '1\nEnd\n' },
    ],
  },
  {
    id: 'trazas-5',
    type: 'quiz',
    title: 'What kind of error',
    prompt:
      'A program calculates the price with VAT by multiplying by `0.21` instead of by `1.21`. It compiles and runs without exceptions, but the prices come out wrong. What kind of error is it?',
    options: ['Compile-time', 'Runtime', 'Logic', 'It isn\'t an error: the program ends fine'],
    answer: 2,
    explanation: 'The compiler and the JVM don\'t know what you wanted to calculate: a wrong result without any warning is a logic error, and it can only be detected by checking the results.',
  },
  {
    id: 'trazas-6',
    type: 'quiz',
    title: 'The debugger',
    prompt: 'What is a breakpoint for in a debugger?',
    options: [
      'To delete a line that gives an error',
      'To stop execution at a line so you can inspect the variables',
      'To make the program run faster',
      'To fix logic errors automatically',
    ],
    answer: 1,
    explanation: 'The debugger doesn\'t fix anything: it stops the program where you tell it so you can see what values the variables have and move forward step by step.',
  },
];
