import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'recursos-1',
    type: 'code',
    title: 'A resource that closes itself',
    prompt:
      'Make the `Tap` class implement **`AutoCloseable`**, with a `close()` method that prints `Tap closed`. Then change `main` to use it with **try-with-resources**, so that it is closed without calling `close()` by hand.\n\n```text\nTap open\nWater flows\nTap closed\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Tap t = new Tap();
        t.use();
    }
}

class Tap {
    Tap() {
        System.out.println("Tap open");
    }

    void use() {
        System.out.println("Water flows");
    }
}
`,
    hint: '`class Tap implements AutoCloseable` with `@Override public void close() { ... }`, and in `main`: `try (Tap t = new Tap()) { t.use(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        try (Tap t = new Tap()) {
            t.use();
        }
    }
}

class Tap implements AutoCloseable {
    Tap() {
        System.out.println("Tap open");
    }

    void use() {
        System.out.println("Water flows");
    }

    @Override
    public void close() {
        System.out.println("Tap closed");
    }
}
`,
    require: [
      { pattern: 'implements\\s+AutoCloseable', message: '`Tap` must implement `AutoCloseable`.' },
      { pattern: 'try\\s*\\(\\s*Tap\\s+\\w+\\s*=', message: 'Use try-with-resources: `try (Tap t = new Tap()) { ... }`.' },
    ],
    forbid: [{ pattern: '\\.\\s*close\\s*\\(', message: 'Don\'t call `close()` by hand: let try-with-resources do it.' }],
    tests: [{ name: 'It closes automatically', expected: 'Tap open\nWater flows\nTap closed\n' }],
  },
  {
    id: 'recursos-2',
    type: 'code',
    title: 'Adding up from a text',
    prompt:
      '`main` receives a line with numbers separated by spaces. Create a **`Scanner` over that text** (not over the keyboard) inside a try-with-resources and add up all the numbers with `hasNextInt()` and `nextInt()`.\n\nFor the input `4 8 15 16 23 42`:\n\n```text\nSum: 108\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String line = keyboard.nextLine();
        int sum = 0;

        // Go through "line" with another Scanner, in a try-with-resources

        System.out.println("Sum: " + sum);
    }
}
`,
    hint: '`try (Scanner sc = new Scanner(line)) { while (sc.hasNextInt()) { sum += sc.nextInt(); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String line = keyboard.nextLine();
        int sum = 0;

        try (Scanner sc = new Scanner(line)) {
            while (sc.hasNextInt()) {
                sum += sc.nextInt();
            }
        }

        System.out.println("Sum: " + sum);
    }
}
`,
    require: [{ pattern: 'try\\s*\\(\\s*Scanner\\s+\\w+\\s*=\\s*new\\s+Scanner\\s*\\(\\s*line\\s*\\)', message: 'Create the `Scanner` over `line` inside the parentheses of the `try`.' }],
    tests: [
      { name: 'Six numbers', stdin: '4 8 15 16 23 42\n', expected: 'Sum: 108\n' },
      { name: 'One', stdin: '7\n', expected: 'Sum: 7\n' },
      { name: 'With negatives', stdin: '10 -3 -7\n', expected: 'Sum: 0\n' },
    ],
  },
  {
    id: 'recursos-3',
    type: 'code',
    title: 'Closed before the catch',
    prompt:
      'Complete `main` to use the `Printer` with try-with-resources and print each word of the input. If a word is empty the printer throws `IllegalStateException`: catch it and print `Jam: ` followed by the message. Note that the printer must appear switched off **before** the jam message.\n\n`main` reads a line with words separated by commas.\n\nFor the input `one,,three`:\n\n```text\nPrinter on\none\nPrinter off\nJam: blank sheet\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(",");

        // Use the printer with try-with-resources

    }
}

class Printer implements AutoCloseable {
    Printer() {
        System.out.println("Printer on");
    }

    void print(String text) {
        if (text.isEmpty()) {
            throw new IllegalStateException("blank sheet");
        }
        System.out.println(text);
    }

    @Override
    public void close() {
        System.out.println("Printer off");
    }
}
`,
    hint: '`try (Printer p = new Printer()) { for (String w : words) { p.print(w); } } catch (IllegalStateException e) { ... }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(",");

        try (Printer p = new Printer()) {
            for (String w : words) {
                p.print(w);
            }
        } catch (IllegalStateException e) {
            System.out.println("Jam: " + e.getMessage());
        }
    }
}

class Printer implements AutoCloseable {
    Printer() {
        System.out.println("Printer on");
    }

    void print(String text) {
        if (text.isEmpty()) {
            throw new IllegalStateException("blank sheet");
        }
        System.out.println(text);
    }

    @Override
    public void close() {
        System.out.println("Printer off");
    }
}
`,
    require: [{ pattern: 'try\\s*\\(\\s*Printer\\s+\\w+\\s*=', message: 'Use try-with-resources with the `Printer`.' }],
    forbid: [{ pattern: '\\.\\s*close\\s*\\(', message: 'Don\'t call `close()` by hand.' }],
    tests: [
      { name: 'Jam in the middle', stdin: 'one,,three\n', expected: 'Printer on\none\nPrinter off\nJam: blank sheet\n' },
      { name: 'No jams', stdin: 'a,b\n', expected: 'Printer on\na\nb\nPrinter off\n' },
    ],
  },
  {
    id: 'recursos-4',
    type: 'quiz',
    title: 'Closing order',
    prompt: 'In what order are the resources closed?\n\n```java\ntry (Resource a = new Resource("A");\n     Resource b = new Resource("B");\n     Resource c = new Resource("C")) {\n    // ...\n}\n```',
    options: ['A, B, C', 'C, B, A', 'In any order', 'Only C is closed'],
    answer: 1,
    explanation: 'They are closed in the reverse order of opening: the last one opened may depend on the previous ones.',
  },
  {
    id: 'recursos-5',
    type: 'quiz',
    title: 'What a resource needs',
    prompt: 'What must a class fulfil to be declared in the parentheses of a try-with-resources?',
    options: ['Inherit from `Exception`', 'Implement `AutoCloseable` (or `Closeable`)', 'Have a constructor without parameters', 'Be `final`'],
    answer: 1,
    explanation: 'Java needs to know that the object has a `close()` method to call, and the interface guarantees that.',
  },
  {
    id: 'recursos-6',
    type: 'quiz',
    title: 'Advantage over finally',
    prompt: 'What is the main advantage of try-with-resources over closing the resource in a `finally`?',
    options: [
      'The program runs faster',
      'The resource is always closed, automatically and with less error-prone code',
      'It prevents exceptions from occurring',
      'It lets you use the resource after the block',
    ],
    answer: 1,
    explanation: 'It does the same as a well-written `finally`, but without having to write it, and it handles several resources and failures when closing properly.',
  },
];
