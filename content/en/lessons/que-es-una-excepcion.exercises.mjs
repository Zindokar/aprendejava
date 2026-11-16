import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'excepcion-1',
    type: 'code',
    title: 'Avoiding the division by zero',
    prompt:
      'This program calculates the average of some marks, but if the number of marks is 0 it throws an `ArithmeticException`. Fix it **without catching the exception**: check the case beforehand and, if there are no marks, print `No marks`.\n\n`main` reads how many marks there are and the marks (integers).\n\nFor the input `3 6 8 10`:\n\n```text\nAverage: 8\n```\n\nFor the input `0`:\n\n```text\nNo marks\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += keyboard.nextInt();
        }
        System.out.println("Average: " + sum / n);
    }
}
`,
    hint: '`if (n == 0) { System.out.println("No marks"); } else { ... }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += keyboard.nextInt();
        }
        if (n == 0) {
            System.out.println("No marks");
        } else {
            System.out.println("Average: " + sum / n);
        }
    }
}
`,
    forbid: [{ pattern: '\\bcatch\\b', message: 'Don\'t catch the exception: prevent it by checking the value first.' }],
    tests: [
      { name: 'With marks', stdin: '3 6 8 10\n', expected: 'Average: 8\n' },
      { name: 'No marks', stdin: '0\n', expected: 'No marks\n' },
      { name: 'One mark', stdin: '1 5\n', expected: 'Average: 5\n' },
    ],
  },
  {
    id: 'excepcion-2',
    type: 'code',
    title: 'An index that goes out',
    prompt:
      'The method `last` should return the last element of the array, but it throws `ArrayIndexOutOfBoundsException`. Find the fault and fix it. If the array is empty, it must return `-1`.\n\n`main` reads how many numbers there are and the numbers.\n\nFor the input `4 7 3 9 2`:\n\n```text\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
        System.out.println(last(data));
    }

    static int last(int[] data) {
        return data[data.length];
    }
}
`,
    hint: 'The last valid index is `data.length - 1`. And if `length` is 0, there is none.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
        System.out.println(last(data));
    }

    static int last(int[] data) {
        if (data.length == 0) {
            return -1;
        }
        return data[data.length - 1];
    }
}
`,
    tests: [
      { name: 'Four numbers', stdin: '4 7 3 9 2\n', expected: '2\n' },
      { name: 'Just one', stdin: '1 42\n', expected: '42\n' },
      { name: 'Empty', stdin: '0\n', expected: '-1\n' },
    ],
  },
  {
    id: 'excepcion-3',
    type: 'code',
    title: 'Preventing the NullPointerException',
    prompt:
      'The method `length` returns how many characters a text has, but it fails with a `NullPointerException` when the text is `null`. Make it return `0` in that case.\n\n```text\n4\n0\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(length("Java"));
        System.out.println(length(""));
        System.out.println(length(null));
    }

    static int length(String text) {
        return text.length();
    }
}
`,
    hint: '`if (text == null) { return 0; }` before calling `length()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(length("Java"));
        System.out.println(length(""));
        System.out.println(length(null));
    }

    static int length(String text) {
        if (text == null) {
            return 0;
        }
        return text.length();
    }
}
`,
    forbid: [{ pattern: '\\bcatch\\b', message: 'Don\'t catch the exception: check first whether the text is `null`.' }],
    tests: [{ name: 'With text, empty and null', expected: '4\n0\n0\n' }],
  },
  {
    id: 'excepcion-4',
    type: 'quiz',
    title: 'Reading the trace',
    prompt: 'An exception shows this trace. In which method and line did it occur?\n\n```text\nException in thread "main" java.lang.NullPointerException\n\tat Main.format(Main.java:14)\n\tat Main.print(Main.java:9)\n\tat Main.main(Main.java:4)\n```',
    options: ['In `main`, line 4', 'In `print`, line 9', 'In `format`, line 14', 'It can\'t be known'],
    answer: 2,
    explanation: 'The first `at` line is where it occurred; the following ones show who called whom.',
  },
  {
    id: 'excepcion-5',
    type: 'quiz',
    title: 'Compile time or run time?',
    prompt: 'Which of these failures is an **exception** (and not a compile error)?',
    options: ['`int x = "hello";`', 'Forgetting the `;` at the end of a statement', '`Integer.parseInt("12a")`', 'Calling a method that doesn\'t exist'],
    answer: 2,
    explanation: 'The code compiles perfectly; the problem appears at run time, when the text can\'t be converted: `NumberFormatException`.',
  },
  {
    id: 'excepcion-6',
    type: 'quiz',
    title: 'Propagation',
    prompt: '`main` calls `a()`, `a()` calls `b()` and in `b()` an exception occurs that nobody controls. What happens?',
    options: [
      'Only `b()` is interrupted; `a()` continues with its next line',
      '`b()`, `a()` and `main` end one after another, and the program finishes showing the trace',
      'The program restarts from `main`',
      'The exception is ignored if `b()` is `void`',
    ],
    answer: 1,
    explanation: 'The exception goes up the call stack looking for someone to control it; if nobody does, the program ends.',
  },
];
