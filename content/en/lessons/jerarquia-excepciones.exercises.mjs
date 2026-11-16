import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jerarquia-1',
    type: 'code',
    title: 'Order matters',
    prompt:
      'This program doesn\'t compile because the general `catch` comes before the specific one. Reorder them so that it compiles and shows a different message for each case.\n\nFor the input `x 0`:\n\n```text\nNot a number\nOther error: ArithmeticException\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        for (int i = 0; i < 2; i++) {
            String text = keyboard.next();
            try {
                System.out.println(100 / Integer.parseInt(text));
            } catch (Exception e) {
                System.out.println("Other error: " + e.getClass().getSimpleName());
            } catch (NumberFormatException e) {
                System.out.println("Not a number");
            }
        }
    }
}
`,
    hint: 'Put `catch (NumberFormatException e)` first and then `catch (Exception e)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        for (int i = 0; i < 2; i++) {
            String text = keyboard.next();
            try {
                System.out.println(100 / Integer.parseInt(text));
            } catch (NumberFormatException e) {
                System.out.println("Not a number");
            } catch (Exception e) {
                System.out.println("Other error: " + e.getClass().getSimpleName());
            }
        }
    }
}
`,
    tests: [
      { name: 'Format and division', stdin: 'x 0\n', expected: 'Not a number\nOther error: ArithmeticException\n' },
      { name: 'All fine', stdin: '4 -50\n', expected: '25\n-2\n' },
    ],
  },
  {
    id: 'jerarquia-2',
    type: 'code',
    title: 'A checked exception',
    prompt:
      'The method `pause` uses `Thread.sleep`, which throws the **checked** exception `InterruptedException`, and that\'s why the program doesn\'t compile. Catch it inside `pause`; if it occurs, print `Interrupted`.\n\n```text\nReady\nSteady\nGo\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Ready");
        pause(100);
        System.out.println("Steady");
        pause(100);
        System.out.println("Go");
    }

    static void pause(int milliseconds) {
        Thread.sleep(milliseconds);
    }
}
`,
    hint: '`try { Thread.sleep(milliseconds); } catch (InterruptedException e) { System.out.println("Interrupted"); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Ready");
        pause(100);
        System.out.println("Steady");
        pause(100);
        System.out.println("Go");
    }

    static void pause(int milliseconds) {
        try {
            Thread.sleep(milliseconds);
        } catch (InterruptedException e) {
            System.out.println("Interrupted");
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*InterruptedException\\b', message: 'Catch `InterruptedException`.' }],
    tests: [{ name: 'It compiles and waits', expected: 'Ready\nSteady\nGo\n' }],
  },
  {
    id: 'jerarquia-3',
    type: 'code',
    title: 'One catch for the family',
    prompt:
      'The method `valueAt` can fail in two ways: with `StringIndexOutOfBoundsException` (position outside the text) or with `ArrayIndexOutOfBoundsException` (position outside the array). Both inherit from **`IndexOutOfBoundsException`**. Catch them with **a single `catch`** of that superclass and return `-1`.\n\n`main` reads a text and a position.\n\nFor the input `hello 7`:\n\n```text\n-1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.next();
        int position = keyboard.nextInt();
        System.out.println(valueAt(text, position));
    }

    static int valueAt(String text, int position) {
        int[] weights = { 1, 2, 3, 4, 5 };
        char c = text.charAt(position);
        return weights[position] * c;
    }
}
`,
    hint: 'Wrap the body in `try { ... } catch (IndexOutOfBoundsException e) { return -1; }`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.next();
        int position = keyboard.nextInt();
        System.out.println(valueAt(text, position));
    }

    static int valueAt(String text, int position) {
        int[] weights = { 1, 2, 3, 4, 5 };
        try {
            char c = text.charAt(position);
            return weights[position] * c;
        } catch (IndexOutOfBoundsException e) {
            return -1;
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*IndexOutOfBoundsException\\b', message: 'Catch the superclass `IndexOutOfBoundsException`.' }],
    forbid: [{ pattern: 'catch\\s*\\([^)]*(String|Array)IndexOutOfBoundsException', message: 'Use a single `catch` of the superclass, not the subclasses.' }],
    tests: [
      { name: 'Outside the text', stdin: 'hello 7\n', expected: '-1\n' },
      { name: 'Outside the array', stdin: 'abcdefgh 6\n', expected: '-1\n' },
      { name: 'Valid', stdin: 'abc 1\n', expected: '196\n' },
    ],
  },
  {
    id: 'jerarquia-4',
    type: 'quiz',
    title: 'Checked or unchecked',
    prompt: 'Which of these exceptions is **checked** (the compiler forces you to handle it)?',
    options: ['`NullPointerException`', '`IOException`', '`ArithmeticException`', '`NumberFormatException`'],
    answer: 1,
    explanation: '`IOException` inherits from `Exception` but not from `RuntimeException`. The other three are subclasses of `RuntimeException`.',
  },
  {
    id: 'jerarquia-5',
    type: 'quiz',
    title: 'What it catches',
    prompt: 'Which of these exceptions is **not** caught by a `catch (RuntimeException e)`?',
    options: ['`ClassCastException`', '`IllegalArgumentException`', '`InterruptedException`', '`ArrayIndexOutOfBoundsException`'],
    answer: 2,
    explanation: '`InterruptedException` inherits directly from `Exception`: it is checked and isn\'t part of the `RuntimeException` branch.',
  },
  {
    id: 'jerarquia-6',
    type: 'quiz',
    title: 'What checked exceptions are for',
    prompt: 'Why does Java force you to handle checked exceptions and not unchecked ones?',
    options: [
      'Because checked ones are more serious than `Error`s',
      'Because checked ones represent external problems that can happen even if the code is correct',
      'Because unchecked ones can\'t be caught',
      'For compatibility with old versions, without any design reason',
    ],
    answer: 1,
    explanation: 'A file that doesn\'t exist or a network that is down doesn\'t depend on you; a miscalculated index does, and what you have to do is fix it.',
  },
];
