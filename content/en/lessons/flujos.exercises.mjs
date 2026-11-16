import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'flujos-1',
    type: 'code',
    title: 'Numbering lines',
    prompt:
      'The program reads everything arriving on the standard input by wrapping `System.in` in a `BufferedReader`. Use `readLine()` in a loop until it returns `null` and show each line preceded by its number and `: `.\n\nFor the input:\n\n```text\nhello\nworld\n\nend\n```\n\nThe output is:\n\n```text\n1: hello\n2: world\n3: \n4: end\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: '`String line; int n = 1; while ((line = input.readLine()) != null) { System.out.println(n + ": " + line); n++; }`',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));

        String line;
        int n = 1;
        while ((line = input.readLine()) != null) {
            System.out.println(n + ": " + line);
            n++;
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*readLine\\s*\\(', message: 'Read the lines with `readLine()`.' }],
    tests: [
      { name: 'Example', stdin: 'hello\nworld\n\nend\n', expected: '1: hello\n2: world\n3: \n4: end\n' },
      { name: 'One line', stdin: 'alone\n', expected: '1: alone\n' },
      { name: 'Empty', stdin: '', expected: '' },
    ],
  },
  {
    id: 'flujos-2',
    type: 'code',
    title: 'Writing to a PrintWriter',
    prompt:
      'Complete the method `table(int n)`: it must write the multiplication table of `n` (from 1 to 5) to a `PrintWriter` that wraps a `StringWriter`, and return the resulting text. `main` prints it.\n\nFor the input `7`:\n\n```text\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n```',
    starter: java`
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        System.out.print(table(keyboard.nextInt()));
    }

    static String table(int n) {
        StringWriter destination = new StringWriter();
        // Write with a PrintWriter over destination

        return destination.toString();
    }
}
`,
    hint: '`try (PrintWriter out = new PrintWriter(destination)) { for (int i = 1; i <= 5; i++) { out.println(n + " x " + i + " = " + n * i); } }`',
    solution: java`
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        System.out.print(table(keyboard.nextInt()));
    }

    static String table(int n) {
        StringWriter destination = new StringWriter();
        try (PrintWriter out = new PrintWriter(destination)) {
            for (int i = 1; i <= 5; i++) {
                out.println(n + " x " + i + " = " + n * i);
            }
        }
        return destination.toString();
    }
}
`,
    require: [{ pattern: 'new\\s+PrintWriter\\s*\\(\\s*destination\\s*\\)', message: 'Create a `PrintWriter` over `destination`.' }],
    tests: [
      { name: 'Table of 7', stdin: '7\n', expected: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n' },
      { name: 'Table of 0', stdin: '0\n', expected: '0 x 1 = 0\n0 x 2 = 0\n0 x 3 = 0\n0 x 4 = 0\n0 x 5 = 0\n' },
    ],
  },
  {
    id: 'flujos-3',
    type: 'code',
    title: 'Normal output and error output',
    prompt:
      'Read integers, one per line, until the end of the input. Write on **`System.out`** twice each valid number, and on **`System.err`** a warning for each line that isn\'t a number. At the end, show on `System.out` how many lines were valid.\n\n(Only the standard output is checked.)\n\nFor the input:\n\n```text\n4\nhello\n10\n```\n\nThe standard output is:\n\n```text\n8\n20\nValid: 2\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Inside the `readLine` loop, a `try { int n = Integer.parseInt(line.trim()); ... } catch (NumberFormatException e) { System.err.println("Not a number: " + line); }`',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));

        String line;
        int valid = 0;
        while ((line = input.readLine()) != null) {
            try {
                int n = Integer.parseInt(line.trim());
                System.out.println(n * 2);
                valid++;
            } catch (NumberFormatException e) {
                System.err.println("Not a number: " + line);
            }
        }
        System.out.println("Valid: " + valid);
    }
}
`,
    require: [{ pattern: 'System\\s*\\.\\s*err\\s*\\.\\s*print', message: 'Write the warnings on `System.err`.' }],
    tests: [
      { name: 'Example', stdin: '4\nhello\n10\n', expected: '8\n20\nValid: 2\n' },
      { name: 'None valid', stdin: 'a\nb\n', expected: 'Valid: 0\n' },
    ],
  },
  {
    id: 'flujos-4',
    type: 'quiz',
    title: 'Bytes or characters',
    prompt: 'Which kind of stream is right for reading a text file with accented letters?',
    options: ['A byte stream (`InputStream`)', 'A character stream (`Reader`)', '`System.out`', 'It doesn\'t matter: they are equivalent'],
    answer: 1,
    explanation: 'Character streams convert bytes into letters according to the encoding; reading bytes, the characters that take up more than one break.',
  },
  {
    id: 'flujos-5',
    type: 'quiz',
    title: 'The end of the file',
    prompt: 'What does `BufferedReader.readLine()` return when there are no lines left?',
    options: ['An empty string `""`', '`null`', 'It throws `EOFException`', '`-1`'],
    answer: 1,
    explanation: 'That\'s why the typical loop is `while ((line = reader.readLine()) != null)`. An empty line returns `""`, which is different.',
  },
  {
    id: 'flujos-6',
    type: 'quiz',
    title: 'Wrapping streams',
    prompt: 'In `new BufferedReader(new FileReader("a.txt"))`, what role does each object have?',
    options: [
      '`FileReader` adds the buffer and `BufferedReader` opens the file',
      '`FileReader` reads characters from the file and `BufferedReader` wraps it to add a buffer and reading by lines',
      'Both open the file twice',
      '`BufferedReader` turns the file into binary',
    ],
    answer: 1,
    explanation: 'Streams are chained like layers: one connects to the source and the others add capabilities to it.',
  },
];
