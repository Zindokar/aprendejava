import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ftexto-1',
    type: 'code',
    title: 'Saving and retrieving',
    prompt:
      'The program reads words from the input and calls `save` and then `countLines`. Complete both methods:\n\n- `save(String file, String[] words)`: writes each word on a line of the file, with `BufferedWriter` or `PrintWriter`.\n- `countLines(String file)`: reads the file with `BufferedReader` and returns how many lines it has.\n\nFor the input `sun moon star`:\n\n```text\nSaved 3 lines in words.txt\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");

        save("words.txt", words);
        System.out.println("Saved " + countLines("words.txt") + " lines in words.txt");
    }

    static void save(String file, String[] words) throws IOException {
        // Complete
    }

    static int countLines(String file) throws IOException {
        // Complete
        return 0;
    }
}
`,
    hint: 'To write: `try (PrintWriter out = new PrintWriter(new FileWriter(file))) { for (String w : words) out.println(w); }`. To count: the `readLine` loop with a counter.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");

        save("words.txt", words);
        System.out.println("Saved " + countLines("words.txt") + " lines in words.txt");
    }

    static void save(String file, String[] words) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter(file))) {
            for (String w : words) {
                out.println(w);
            }
        }
    }

    static int countLines(String file) throws IOException {
        int n = 0;
        try (BufferedReader in = new BufferedReader(new FileReader(file))) {
            while (in.readLine() != null) {
                n++;
            }
        }
        return n;
    }
}
`,
    require: [
      { pattern: 'new\\s+FileWriter\\s*\\(', message: 'Write the file with a `FileWriter`.' },
      { pattern: 'new\\s+FileReader\\s*\\(', message: 'Read the file with a `FileReader`.' },
    ],
    tests: [
      { name: 'Three words', stdin: 'sun moon star\n', expected: 'Saved 3 lines in words.txt\n' },
      { name: 'One', stdin: 'hello\n', expected: 'Saved 1 lines in words.txt\n' },
    ],
  },
  {
    id: 'ftexto-2',
    type: 'code',
    title: 'A diary that grows',
    prompt:
      'Complete the method `note(String text)` so that it **adds** a line at the end of the file `diary.txt` (*append* mode), without deleting what was there. `main` calls it with each line of the input and then shows the whole file.\n\nFor the input:\n\n```text\nmonday: exam\ntuesday: lab session\n```\n\nThe output is:\n\n```text\nmonday: exam\ntuesday: lab session\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader keyboard = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = keyboard.readLine()) != null) {
            note(line);
        }

        try (BufferedReader in = new BufferedReader(new FileReader("diary.txt"))) {
            while ((line = in.readLine()) != null) {
                System.out.println(line);
            }
        }
    }

    static void note(String text) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt"))) {
            out.println(text);
        }
    }
}
`,
    hint: 'Pass `true` as the second argument: `new FileWriter("diary.txt", true)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader keyboard = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = keyboard.readLine()) != null) {
            note(line);
        }

        try (BufferedReader in = new BufferedReader(new FileReader("diary.txt"))) {
            while ((line = in.readLine()) != null) {
                System.out.println(line);
            }
        }
    }

    static void note(String text) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diary.txt", true))) {
            out.println(text);
        }
    }
}
`,
    require: [{ pattern: 'new\\s+FileWriter\\s*\\(\\s*"diary\\.txt"\\s*,\\s*true\\s*\\)', message: 'Open the file in append mode: `new FileWriter("diary.txt", true)`.' }],
    tests: [
      { name: 'Two lines', stdin: 'monday: exam\ntuesday: lab session\n', expected: 'monday: exam\ntuesday: lab session\n' },
      { name: 'Three lines', stdin: 'a\nb\nc\n', expected: 'a\nb\nc\n' },
    ],
  },
  {
    id: 'ftexto-3',
    type: 'code',
    title: 'Processing a CSV',
    prompt:
      'The program copies the input into the file `sales.csv` (that\'s already done). Each line has the format `product;units;price`, and the first one is a header. Read it with `BufferedReader`, **skip the header** and show the amount of each line (units × price) and the total. Prices use a decimal point.\n\nFor the input:\n\n```text\nproduct;units;price\nkeyboard;2;30\ncable;10;4.5\n```\n\nThe output is:\n\n```text\nkeyboard: 60.00\ncable: 45.00\nTotal: 105.00\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        copyInput("sales.csv");

        // Read sales.csv and calculate the amounts

    }

    static void copyInput(String file) throws IOException {
        BufferedReader keyboard = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(file))) {
            String line;
            while ((line = keyboard.readLine()) != null) {
                out.println(line);
            }
        }
    }
}
`,
    hint: 'After opening the reader, an `in.readLine();` discards the header. Then, for each line: `String[] c = line.split(";");`, `int u = Integer.parseInt(c[1]);`, `double p = Double.parseDouble(c[2]);`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        copyInput("sales.csv");

        double total = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("sales.csv"))) {
            in.readLine();
            String line;
            while ((line = in.readLine()) != null) {
                String[] c = line.split(";");
                double amount = Integer.parseInt(c[1]) * Double.parseDouble(c[2]);
                System.out.printf("%s: %.2f%n", c[0], amount);
                total += amount;
            }
        }
        System.out.printf("Total: %.2f%n", total);
    }

    static void copyInput(String file) throws IOException {
        BufferedReader keyboard = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(file))) {
            String line;
            while ((line = keyboard.readLine()) != null) {
                out.println(line);
            }
        }
    }
}
`,
    require: [{ pattern: 'new\\s+FileReader\\s*\\(\\s*"sales\\.csv"\\s*\\)', message: 'Read the file `sales.csv` with a `FileReader`.' }],
    tests: [
      { name: 'Example', stdin: 'product;units;price\nkeyboard;2;30\ncable;10;4.5\n', expected: 'keyboard: 60.00\ncable: 45.00\nTotal: 105.00\n' },
      { name: 'Header only', stdin: 'product;units;price\n', expected: 'Total: 0.00\n' },
      { name: 'One line', stdin: 'product;units;price\nchair;3;19.99\n', expected: 'chair: 59.97\nTotal: 59.97\n' },
    ],
  },
  {
    id: 'ftexto-4',
    type: 'code',
    title: 'A file that doesn\'t exist',
    prompt:
      'The method `readFirstLine` fails with an exception if the file doesn\'t exist. Catch the **`FileNotFoundException`** and, in that case, return the text `(doesn\'t exist)`. `main` creates a file named `here.txt` and then tries to read the one given in the input.\n\nFor the input `here.txt`:\n\n```text\ntest contents\n```\n\nFor the input `missing.txt`:\n\n```text\n(doesn\'t exist)\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("here.txt"))) {
            out.println("test contents");
        }
        Scanner keyboard = new Scanner(System.in);
        System.out.println(readFirstLine(keyboard.next()));
    }

    static String readFirstLine(String file) throws IOException {
        try (BufferedReader in = new BufferedReader(new FileReader(file))) {
            return in.readLine();
        }
    }
}
`,
    hint: 'Add to the `try` a `catch (FileNotFoundException e) { return "(doesn\'t exist)"; }`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("here.txt"))) {
            out.println("test contents");
        }
        Scanner keyboard = new Scanner(System.in);
        System.out.println(readFirstLine(keyboard.next()));
    }

    static String readFirstLine(String file) throws IOException {
        try (BufferedReader in = new BufferedReader(new FileReader(file))) {
            return in.readLine();
        } catch (FileNotFoundException e) {
            return "(doesn't exist)";
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*FileNotFoundException\\b', message: 'Catch `FileNotFoundException`.' }],
    tests: [
      { name: 'It exists', stdin: 'here.txt\n', expected: 'test contents\n' },
      { name: 'It doesn\'t exist', stdin: 'missing.txt\n', expected: '(doesn\'t exist)\n' },
    ],
  },
  {
    id: 'ftexto-5',
    type: 'quiz',
    title: 'Opening for writing',
    prompt: 'The file `marks.txt` has 20 lines. What does it contain after running this?\n\n```java\ntry (FileWriter f = new FileWriter("marks.txt")) {\n    f.write("new\\n");\n}\n```',
    options: ['The 20 lines and "new" at the end', 'Only "new"', '"new" and then the 20 lines', 'Nothing: it fails because the file already exists'],
    answer: 1,
    explanation: 'Without the second argument `true`, `FileWriter` empties the file when it opens it.',
  },
  {
    id: 'ftexto-6',
    type: 'quiz',
    title: 'An empty file',
    prompt: 'A program writes several lines with a `BufferedWriter` but never closes it or calls `flush()`. What can happen?',
    options: [
      'Nothing: the data is written straight away',
      'The file may be left empty or incomplete, because the data stays in the buffer',
      'The program doesn\'t compile',
      'The data is written twice',
    ],
    answer: 1,
    explanation: 'The buffer is only flushed to disk when it fills up, when `flush()` is called or when it is closed. With try-with-resources you don\'t have to remember.',
  },
];
