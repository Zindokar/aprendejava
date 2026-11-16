import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'paquetes-1',
    type: 'code',
    title: 'The missing imports',
    prompt:
      'This program doesn\'t compile: it uses three library classes without importing them. Add the necessary `import`s (without changing anything else).\n\nFor the input `2025 3 1`:\n\n```text\n2025-03-01\nSATURDAY\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate date = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        DayOfWeek day = date.getDayOfWeek();

        System.out.println(date);
        System.out.println(day);
    }
}
`,
    hint: '`Scanner` is in `java.util`; `LocalDate` and `DayOfWeek`, in `java.time`.',
    solution: java`
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate date = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        DayOfWeek day = date.getDayOfWeek();

        System.out.println(date);
        System.out.println(day);
    }
}
`,
    require: [{ pattern: '\\bimport\\s+java\\.', message: 'Add the `import` statements.' }],
    tests: [
      { name: '1 March 2025', stdin: '2025 3 1\n', expected: '2025-03-01\nSATURDAY\n' },
      { name: '25 December 2025', stdin: '2025 12 25\n', expected: '2025-12-25\nTHURSDAY\n' },
    ],
  },
  {
    id: 'paquetes-2',
    type: 'code',
    title: 'Reading the documentation',
    prompt:
      'These are three lines from the `String` documentation:\n\n```text\nString   strip()                 Removes the spaces at the beginning and at the end\nboolean  endsWith(String suffix) Tests if the text ends with that suffix\nString   repeat(int count)       Returns the text repeated count times\n```\n\nThe program reads a line. Using **those three methods**, print the text without spaces at the ends, whether it ends in `.java`, and the text (already without spaces) repeated twice.\n\nFor the input `  Main.java  `:\n\n```text\nMain.java\ntrue\nMain.javaMain.java\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();

    }
}
`,
    hint: 'First store `String clean = text.strip();` and work with `clean`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        String clean = text.strip();
        System.out.println(clean);
        System.out.println(clean.endsWith(".java"));
        System.out.println(clean.repeat(2));
    }
}
`,
    require: [
      { pattern: '\\.\\s*strip\\s*\\(\\s*\\)', message: 'Use the `strip()` method.' },
      { pattern: '\\.\\s*endsWith\\s*\\(', message: 'Use the `endsWith()` method.' },
      { pattern: '\\.\\s*repeat\\s*\\(', message: 'Use the `repeat()` method.' },
    ],
    tests: [
      { name: 'A Java file', stdin: '  Main.java  \n', expected: 'Main.java\ntrue\nMain.javaMain.java\n' },
      { name: 'Another file', stdin: 'notes.txt\n', expected: 'notes.txt\nfalse\nnotes.txtnotes.txt\n' },
    ],
  },
  {
    id: 'paquetes-3',
    type: 'quiz',
    title: 'The automatic package',
    prompt: 'Why can you use `String` or `Math` without writing any `import`?',
    options: [
      'Because they are primitive types',
      'Because they are in `java.lang`, which is imported automatically',
      'Because they are in the same file',
      'Because `import` is only needed for static methods',
    ],
    answer: 1,
    explanation: '`java.lang` is the only package Java imports in every file without you having to ask for it.',
  },
  {
    id: 'paquetes-4',
    type: 'quiz',
    title: 'The asterisk',
    prompt: 'Which classes are imported with `import java.time.*;`?',
    options: [
      'All the ones in the `java.time` package and in its subpackages, like `java.time.format`',
      'Only the ones in the `java.time` package, without its subpackages',
      'All Java classes',
      'None: the asterisk isn\'t valid',
    ],
    answer: 1,
    explanation: 'The asterisk imports the classes of that package, but not those of its subpackages: `DateTimeFormatter` (from `java.time.format`) would have to be imported separately.',
  },
  {
    id: 'paquetes-5',
    type: 'quiz',
    title: 'Reading a header',
    prompt: 'This line appears in the `String` documentation. How is the method used?\n\n```text\nstatic String   join(CharSequence delimiter, CharSequence... elements)\n```',
    options: ['`text.join("-")`', '`String.join("-", "a", "b", "c")`', '`new String().join("-")`', '`join.String("-")`'],
    answer: 1,
    explanation: 'The word `static` indicates that it is called on the class, not on an object: `String.join(...)`. It returns a `String`.',
  },
  {
    id: 'paquetes-6',
    type: 'quiz',
    title: 'cannot find symbol',
    prompt: 'When compiling, `error: cannot find symbol ... class Random` appears. What is the most likely cause?',
    options: [
      'The `Random` class doesn\'t exist in Java 21',
      '`import java.util.Random;` is missing at the top of the file',
      'An additional library has to be installed',
      'The name should be in lowercase',
    ],
    answer: 1,
    explanation: 'The compiler doesn\'t know which class you mean because it isn\'t imported or written with its full name.',
  },
];
