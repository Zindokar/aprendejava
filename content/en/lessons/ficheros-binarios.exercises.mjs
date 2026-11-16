import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'binarios-1',
    type: 'code',
    title: 'Saving numbers in binary',
    prompt:
      'Read integers from the input and save them in the file `numbers.dat` with a **`DataOutputStream`** (`writeInt`). Then the program (already written) shows the size of the file and reads them.\n\nFor the input `5 1500 -3 2000000`:\n\n```text\n16 bytes\n5 1500 -3 2000000 \n```',
    starter: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);

        // Write the numbers to numbers.dat

        System.out.println(Files.size(Path.of("numbers.dat")) + " bytes");
        try (DataInputStream in = new DataInputStream(new FileInputStream("numbers.dat"))) {
            while (true) {
                System.out.print(in.readInt() + " ");
            }
        } catch (EOFException e) {
            System.out.println();
        }
    }
}
`,
    hint: '`try (DataOutputStream out = new DataOutputStream(new FileOutputStream("numbers.dat"))) { while (keyboard.hasNextInt()) { out.writeInt(keyboard.nextInt()); } }`',
    solution: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);

        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("numbers.dat"))) {
            while (keyboard.hasNextInt()) {
                out.writeInt(keyboard.nextInt());
            }
        }

        System.out.println(Files.size(Path.of("numbers.dat")) + " bytes");
        try (DataInputStream in = new DataInputStream(new FileInputStream("numbers.dat"))) {
            while (true) {
                System.out.print(in.readInt() + " ");
            }
        } catch (EOFException e) {
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*writeInt\\s*\\(', message: 'Write the numbers with `writeInt`.' }],
    tests: [
      { name: 'Example', stdin: '5 1500 -3 2000000\n', expected: '16 bytes\n5 1500 -3 2000000 \n' },
      { name: 'One', stdin: '42\n', expected: '4 bytes\n42 \n' },
    ],
  },
  {
    id: 'binarios-2',
    type: 'code',
    title: 'Reading binary records',
    prompt:
      'The program creates the file `products.dat` with records made up of a text (`writeUTF`), an `int` (units) and a `double` (price). Read it with a **`DataInputStream`** until the end (`EOFException`) and show each product with its amount, and the total.\n\nFor the input `keyboard 2 30 cable 10 4.5`:\n\n```text\nkeyboard: 60.00\ncable: 45.00\nTotal: 105.00\n```',
    starter: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("products.dat"))) {
            while (keyboard.hasNext()) {
                out.writeUTF(keyboard.next());
                out.writeInt(keyboard.nextInt());
                out.writeDouble(keyboard.nextDouble());
            }
        }

        // Read products.dat

    }
}
`,
    hint: 'Inside a `try` with the `DataInputStream`, a `while (true)` that reads `readUTF`, `readInt` and `readDouble` in that order. In the `catch (EOFException e)` show the total.',
    solution: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("products.dat"))) {
            while (keyboard.hasNext()) {
                out.writeUTF(keyboard.next());
                out.writeInt(keyboard.nextInt());
                out.writeDouble(keyboard.nextDouble());
            }
        }

        double total = 0;
        try (DataInputStream in = new DataInputStream(new FileInputStream("products.dat"))) {
            while (true) {
                String name = in.readUTF();
                int units = in.readInt();
                double price = in.readDouble();
                double amount = units * price;
                System.out.printf("%s: %.2f%n", name, amount);
                total += amount;
            }
        } catch (EOFException e) {
            System.out.printf("Total: %.2f%n", total);
        }
    }
}
`,
    require: [
      { pattern: '\\.\\s*readUTF\\s*\\(', message: 'Read the name with `readUTF`.' },
      { pattern: 'catch\\s*\\(\\s*EOFException\\b', message: 'Detect the end with `EOFException`.' },
    ],
    tests: [
      { name: 'Example', stdin: 'keyboard 2 30 cable 10 4.5\n', expected: 'keyboard: 60.00\ncable: 45.00\nTotal: 105.00\n' },
      { name: 'Empty', stdin: '\n', expected: 'Total: 0.00\n' },
    ],
  },
  {
    id: 'binarios-3',
    type: 'code',
    title: 'Jumping to the record',
    prompt:
      'The program saves in `marks.dat` the marks of a class as integers (4 bytes each), with **`RandomAccessFile`**. Complete the method `readMark(f, position)`, which uses `seek` to go **directly** to the mark at that position (starting at 0) and return it; if the position doesn\'t exist, it returns `-1`.\n\nThe input has the marks on one line and, on the next, the positions to look up.\n\nFor the input:\n\n```text\n7 4 9 5 10\n2 0 8\n```\n\nThe output is:\n\n```text\n9\n7\n-1\n```',
    starter: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] marks = keyboard.nextLine().split(" ");
        String[] queries = keyboard.nextLine().split(" ");

        try (RandomAccessFile f = new RandomAccessFile("marks.dat", "rw")) {
            for (String m : marks) {
                f.writeInt(Integer.parseInt(m));
            }
            for (String q : queries) {
                System.out.println(readMark(f, Integer.parseInt(q)));
            }
        }
    }

    static int readMark(RandomAccessFile f, int position) throws IOException {
        // Complete
        return 0;
    }
}
`,
    hint: 'The record starts at byte `position * 4`. It exists if `position >= 0` and `position * 4 < f.length()`. Then: `f.seek(position * 4L); return f.readInt();`',
    solution: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] marks = keyboard.nextLine().split(" ");
        String[] queries = keyboard.nextLine().split(" ");

        try (RandomAccessFile f = new RandomAccessFile("marks.dat", "rw")) {
            for (String m : marks) {
                f.writeInt(Integer.parseInt(m));
            }
            for (String q : queries) {
                System.out.println(readMark(f, Integer.parseInt(q)));
            }
        }
    }

    static int readMark(RandomAccessFile f, int position) throws IOException {
        long start = position * 4L;
        if (position < 0 || start >= f.length()) {
            return -1;
        }
        f.seek(start);
        return f.readInt();
    }
}
`,
    require: [{ pattern: '\\.\\s*seek\\s*\\(', message: 'Use `seek` to go to the position.' }],
    tests: [
      { name: 'Example', stdin: '7 4 9 5 10\n2 0 8\n', expected: '9\n7\n-1\n' },
      { name: 'Last and negative', stdin: '1 2 3\n2 -1 3\n', expected: '3\n-1\n-1\n' },
    ],
  },
  {
    id: 'binarios-4',
    type: 'code',
    title: 'Changing without rewriting',
    prompt:
      'Complete the method `raiseMark(f, position, points)`: it must read the mark stored at that position, add the points to it (without going over 10) and **write it in the same place**, without touching the rest of the file. Each mark is a 4-byte `int`.\n\nThe input has the marks and, after them, `position points` pairs.\n\nFor the input:\n\n```text\n5 8 3\n0 2 1 5\n```\n\nThe output is:\n\n```text\n7 10 3\n```',
    starter: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] marks = keyboard.nextLine().split(" ");
        Scanner changes = new Scanner(keyboard.nextLine());

        try (RandomAccessFile f = new RandomAccessFile("marks.dat", "rw")) {
            for (String m : marks) {
                f.writeInt(Integer.parseInt(m));
            }
            while (changes.hasNextInt()) {
                raiseMark(f, changes.nextInt(), changes.nextInt());
            }
            f.seek(0);
            StringBuilder sb = new StringBuilder();
            while (f.getFilePointer() < f.length()) {
                sb.append(f.readInt()).append(' ');
            }
            System.out.println(sb.toString().trim());
        }
    }

    static void raiseMark(RandomAccessFile f, int position, int points) throws IOException {
        // Complete
    }
}
`,
    hint: '`f.seek(position * 4L); int mark = f.readInt(); mark = Math.min(10, mark + points); f.seek(position * 4L); f.writeInt(mark);` (after reading, the pointer has moved forward: go back before writing).',
    solution: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] marks = keyboard.nextLine().split(" ");
        Scanner changes = new Scanner(keyboard.nextLine());

        try (RandomAccessFile f = new RandomAccessFile("marks.dat", "rw")) {
            for (String m : marks) {
                f.writeInt(Integer.parseInt(m));
            }
            while (changes.hasNextInt()) {
                raiseMark(f, changes.nextInt(), changes.nextInt());
            }
            f.seek(0);
            StringBuilder sb = new StringBuilder();
            while (f.getFilePointer() < f.length()) {
                sb.append(f.readInt()).append(' ');
            }
            System.out.println(sb.toString().trim());
        }
    }

    static void raiseMark(RandomAccessFile f, int position, int points) throws IOException {
        f.seek(position * 4L);
        int mark = f.readInt();
        mark = Math.min(10, mark + points);
        f.seek(position * 4L);
        f.writeInt(mark);
    }
}
`,
    require: [{ pattern: '\\.\\s*seek\\s*\\(', message: 'Use `seek` to position yourself on the record.' }],
    tests: [
      { name: 'Example', stdin: '5 8 3\n0 2 1 5\n', expected: '7 10 3\n' },
      { name: 'The same one twice', stdin: '1 1\n1 3 1 4\n', expected: '1 8\n' },
    ],
  },
  {
    id: 'binarios-5',
    type: 'quiz',
    title: 'Size in binary',
    prompt: 'Three `int`s and two `double`s are written with `DataOutputStream`. How many bytes does the file take up?',
    options: ['5', '20', '28', 'It depends on the values'],
    answer: 2,
    explanation: '3 × 4 + 2 × 8 = 28 bytes. In binary, the size depends on the type, not on the value.',
  },
  {
    id: 'binarios-6',
    type: 'quiz',
    title: 'Reading in another order',
    prompt: 'A program writes `writeInt(5)` and then `writeDouble(2.5)`, and another one reads it with `readDouble()` and then `readInt()`. What happens?',
    options: [
      'It reads 2.5 and 5: Java detects the order',
      'It throws an exception saying the types don\'t match',
      'It reads meaningless values, or reaches the end too early: the file doesn\'t store the types',
      'It doesn\'t compile',
    ],
    answer: 2,
    explanation: 'A binary file is just bytes. Interpreting them correctly depends on reading them in the same order and with the same types.',
  },
];
