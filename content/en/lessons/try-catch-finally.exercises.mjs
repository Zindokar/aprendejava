import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'trycatch-1',
    type: 'code',
    title: 'Converting without breaking',
    prompt:
      'The program reads several words and adds up the ones that are integers. Right now, as soon as it finds one that isn\'t, it stops with a `NumberFormatException`. Catch the exception so that it **ignores** the words that aren\'t numbers and keeps adding.\n\nFor the input `5 3 hello 10 x2`:\n\n```text\nIgnored: hello\nIgnored: x2\nSum: 18\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");
        int sum = 0;

        for (String w : words) {
            sum += Integer.parseInt(w);
        }
        System.out.println("Sum: " + sum);
    }
}
`,
    hint: 'Put `sum += Integer.parseInt(w);` in a `try` and, in `catch (NumberFormatException e)`, print `"Ignored: " + w`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");
        int sum = 0;

        for (String w : words) {
            try {
                sum += Integer.parseInt(w);
            } catch (NumberFormatException e) {
                System.out.println("Ignored: " + w);
            }
        }
        System.out.println("Sum: " + sum);
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*NumberFormatException\\b', message: 'Catch `NumberFormatException`.' }],
    tests: [
      { name: 'With non-numeric words', stdin: '5 3 hello 10 x2\n', expected: 'Ignored: hello\nIgnored: x2\nSum: 18\n' },
      { name: 'All numbers', stdin: '1 2 3\n', expected: 'Sum: 6\n' },
      { name: 'Nothing numeric', stdin: 'a b\n', expected: 'Ignored: a\nIgnored: b\nSum: 0\n' },
      { name: 'Negatives', stdin: '-4 10 3.5\n', expected: 'Ignored: 3.5\nSum: 6\n' },
    ],
  },
  {
    id: 'trycatch-2',
    type: 'code',
    title: 'Asking until it is a number',
    prompt:
      'Complete the method `readInt`: it must read with `nextInt()` and, if the user types something that isn\'t a number, show `Not valid: ` followed by what they typed and try again until it gets an integer.\n\nFor the input `three 3.5 3`:\n\n```text\nNot valid: three\nNot valid: 3.5\nYou typed 3\n```',
    starter: java`
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = readInt(keyboard);
        System.out.println("You typed " + n);
    }

    static int readInt(Scanner keyboard) {
        // Complete
        return keyboard.nextInt();
    }
}
`,
    hint: 'A `while (true)` loop with a `try { return keyboard.nextInt(); }` and a `catch (InputMismatchException e)` that does `System.out.println("Not valid: " + keyboard.next());`',
    solution: java`
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = readInt(keyboard);
        System.out.println("You typed " + n);
    }

    static int readInt(Scanner keyboard) {
        while (true) {
            try {
                return keyboard.nextInt();
            } catch (InputMismatchException e) {
                System.out.println("Not valid: " + keyboard.next());
            }
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*InputMismatchException\\b', message: 'Catch `InputMismatchException`.' }],
    tests: [
      { name: 'Two failed attempts', stdin: 'three 3.5 3\n', expected: 'Not valid: three\nNot valid: 3.5\nYou typed 3\n' },
      { name: 'First time', stdin: '42\n', expected: 'You typed 42\n' },
      { name: 'Negative after an error', stdin: 'minus -7\n', expected: 'Not valid: minus\nYou typed -7\n' },
    ],
  },
  {
    id: 'trycatch-3',
    type: 'code',
    title: 'Each error, its message',
    prompt:
      'The program reads pairs of values: a text with a **position** and a text with a **divisor**. For each pair, it shows `table[position] / divisor`. Add the necessary `catch`es to show:\n\n- `Wrong format` if either is not a number.\n- `No such position` if the position is outside the table.\n- `Division by zero` if the divisor is 0.\n\n`main` reads how many pairs there are and the pairs.\n\nFor the input `4 1 5 9 2 x 3 0 0`:\n\n```text\n4\nNo such position\nWrong format\nDivision by zero\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] table = { 10, 20, 30 };
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            String pos = keyboard.next();
            String div = keyboard.next();
            int p = Integer.parseInt(pos);
            int d = Integer.parseInt(div);
            System.out.println(table[p] / d);
        }
    }
}
`,
    hint: 'Wrap the three lines of the calculation in a `try` and add three `catch`es: `NumberFormatException`, `ArrayIndexOutOfBoundsException` and `ArithmeticException`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] table = { 10, 20, 30 };
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            String pos = keyboard.next();
            String div = keyboard.next();
            try {
                int p = Integer.parseInt(pos);
                int d = Integer.parseInt(div);
                System.out.println(table[p] / d);
            } catch (NumberFormatException e) {
                System.out.println("Wrong format");
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("No such position");
            } catch (ArithmeticException e) {
                System.out.println("Division by zero");
            }
        }
    }
}
`,
    require: [
      { pattern: 'catch\\s*\\([^)]*NumberFormatException', message: 'Catch `NumberFormatException`.' },
      { pattern: 'catch\\s*\\([^)]*ArrayIndexOutOfBoundsException', message: 'Catch `ArrayIndexOutOfBoundsException`.' },
      { pattern: 'catch\\s*\\([^)]*ArithmeticException', message: 'Catch `ArithmeticException`.' },
    ],
    tests: [
      { name: 'One case of each', stdin: '4 1 5 9 2 x 3 0 0\n', expected: '4\nNo such position\nWrong format\nDivision by zero\n' },
      { name: 'All fine', stdin: '2 0 10 2 -3\n', expected: '1\n-10\n' },
      { name: 'Negative position', stdin: '1 -1 1\n', expected: 'No such position\n' },
    ],
  },
  {
    id: 'trycatch-4',
    type: 'code',
    title: 'No matter what',
    prompt:
      'Add a **`finally`** block to the method `process` that prints `Processed: ` followed by the text, whether the conversion works or not.\n\nFor the input `8 eight`:\n\n```text\n16\nProcessed: 8\nError: eight\nProcessed: eight\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        process(keyboard.next());
        process(keyboard.next());
    }

    static void process(String text) {
        try {
            System.out.println(Integer.parseInt(text) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Error: " + text);
        }
    }
}
`,
    hint: '`finally { System.out.println("Processed: " + text); }` right after the `catch`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        process(keyboard.next());
        process(keyboard.next());
    }

    static void process(String text) {
        try {
            System.out.println(Integer.parseInt(text) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Error: " + text);
        } finally {
            System.out.println("Processed: " + text);
        }
    }
}
`,
    require: [{ pattern: '\\bfinally\\s*\\{', message: 'Add a `finally` block.' }],
    tests: [
      { name: 'One right and one wrong', stdin: '8 eight\n', expected: '16\nProcessed: 8\nError: eight\nProcessed: eight\n' },
      { name: 'Both wrong', stdin: 'a b\n', expected: 'Error: a\nProcessed: a\nError: b\nProcessed: b\n' },
    ],
  },
  {
    id: 'trycatch-5',
    type: 'quiz',
    title: 'What is printed',
    prompt: 'What does this code print?\n\n```java\ntry {\n    System.out.print("A");\n    int x = 5 / 0;\n    System.out.print("B");\n} catch (ArithmeticException e) {\n    System.out.print("C");\n} finally {\n    System.out.print("D");\n}\nSystem.out.print("E");\n```',
    options: ['`ABCDE`', '`ACDE`', '`ACD`', '`ABDE`'],
    answer: 1,
    explanation: 'A is printed; the division throws the exception and B is skipped; the catch (C) and the finally (D) run, and the program continues (E).',
  },
  {
    id: 'trycatch-6',
    type: 'quiz',
    title: 'The empty catch',
    prompt: 'Why is it bad practice to write `catch (Exception e) { }` with nothing inside?',
    options: [
      'Because it doesn\'t compile',
      'Because it makes the program slower',
      'Because it hides the error: the program carries on with wrong data and nobody finds out',
      'Because `Exception` can\'t be caught',
    ],
    answer: 2,
    explanation: 'It turns a visible error into an invisible one. If an exception is caught, something has to be done with it.',
  },
];
