import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 10 exam · Input/output, files and graphical interfaces',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs. Each run has an empty working folder where you can create files.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Which family of classes is right for reading a `.csv` file?',
      options: ['`InputStream` (bytes)', '`Reader` (characters)', '`ObjectInputStream`', '`RandomAccessFile`'],
      answer: 1,
      explanation: 'A CSV is text: it is read with character streams, which handle the encoding.',
    },
    {
      id: 'q2',
      prompt: 'What does `readLine()` of a `BufferedReader` return on reaching the end of the file?',
      options: ['`""`', '`null`', '`-1`', 'It throws `EOFException`'],
      answer: 1,
      explanation: 'That\'s why the reading loop is `while ((line = in.readLine()) != null)`.',
    },
    {
      id: 'q3',
      prompt: 'What does `new FileWriter("data.txt", true)` do?',
      options: [
        'It opens the file only if it exists',
        'It opens the file to append at the end, without deleting its contents',
        'It creates a backup before writing',
        'It opens the file in binary mode',
      ],
      answer: 1,
      explanation: 'The second argument turns on *append* mode. Without it, the file is emptied when it is opened.',
    },
    {
      id: 'q4',
      prompt: 'What advantage does `Files.lines(path)` have over `Files.readAllLines(path)` with very large files?',
      options: [
        'None: they do the same',
        'It reads the lines as they are needed instead of loading the whole file into memory',
        'It sorts the lines',
        'It doesn\'t need to handle exceptions',
      ],
      answer: 1,
      explanation: '`readAllLines` returns a list with the whole file; `lines` is a lazy stream that has to be closed.',
    },
    {
      id: 'q5',
      prompt: 'With `DataOutputStream` an `int`, a `double` and a `boolean` are written, in that order. How must they be read?',
      options: [
        'In any order',
        '`readInt`, `readDouble`, `readBoolean`, in that order',
        'With `readLine`, converting each line',
        'With `readObject`',
      ],
      answer: 1,
      explanation: 'A binary file doesn\'t store the types: you have to read in the same order and with the same types.',
    },
    {
      id: 'q6',
      prompt: 'In a `RandomAccessFile` with 52-byte records, at which byte does record number 10 start (counting from 0)?',
      options: ['10', '52', '520', '572'],
      answer: 2,
      explanation: 'Record `n` starts at `n × size`: 10 × 52 = 520. With `seek(520)` you jump straight to it.',
    },
    {
      id: 'q7',
      prompt: 'What happens to an attribute marked as `transient` when an object is serialised?',
      options: [
        'It is saved encrypted',
        'It isn\'t saved; when the object is retrieved it has its default value',
        'It is saved only if it isn\'t `null`',
        'It causes `NotSerializableException`',
      ],
      answer: 1,
      explanation: '`transient` excludes the attribute from serialisation.',
    },
    {
      id: 'q8',
      prompt: 'What does `System.out.printf("[%-6s|%6.1f]", "ab", 2.25);` print with US English regional settings?',
      options: ['`[ab    |   2.3]`', '`[    ab|2.3   ]`', '`[ab|2.25]`', '`[ab    |   2,3]`'],
      answer: 0,
      explanation: '`%-6s` aligns to the left in 6 characters and `%6.1f` to the right with one decimal, using a point in US English.',
    },
    {
      id: 'q9',
      prompt: 'In a Swing program, what is registered on a `JButton` to react when it is pressed?',
      options: ['A `Runnable`', 'An `ActionListener`', 'A `Comparator`', 'A `Thread`'],
      answer: 1,
      explanation: 'With `addActionListener`. Swing calls `actionPerformed` on each press.',
    },
    {
      id: 'q10',
      prompt: 'Why should a data file (CSV, configuration) write decimals with a point, and not with the local format?',
      options: [
        'Because the point takes up less space',
        'Because another program, or the same one with other regional settings, might not understand the comma',
        'Because Java can\'t write commas',
        'It doesn\'t matter: all programs understand both formats',
      ],
      answer: 1,
      explanation: 'Data must have a fixed format; the local format is for what is shown to the user.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut10-p1',
      type: 'code',
      title: 'Marks report from a CSV',
      prompt:
        'The program copies the input into the file `marks.csv` (that\'s already done). Each line has the format `student;mark` (mark with a decimal point) and **there is no header**. There may be empty lines, which are ignored, and lines with a mark that isn\'t a number, which are counted as wrong.\n\nRead the file and write a **new file** `report.txt` with one line per valid student, in the format `student: PASS` or `student: FAIL` (pass if the mark is 5 or more). Then the program (already written) shows the report. At the end, show on screen how many wrong lines there were.\n\nFor the input:\n\n```text\nAda;9.5\nAlan;4.25\n\nGrace;ten\nLinus;5\n```\n\nThe output is:\n\n```text\nAda: PASS\nAlan: FAIL\nLinus: PASS\nWrong: 1\n```',
      starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        copyInput("marks.csv");

        int wrong = 0;
        // Read marks.csv and write report.txt

        System.out.print(Files.readString(Path.of("report.txt")));
        System.out.println("Wrong: " + wrong);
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
      hint: 'Open both files in the same try-with-resources (one for reading, another for writing). Skip the lines with `line.isBlank()`. For the mark, `Double.parseDouble` inside a `try` that catches `NumberFormatException` and adds one wrong line.',
      solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        copyInput("marks.csv");

        int wrong = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("marks.csv"));
             PrintWriter out = new PrintWriter(new FileWriter("report.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                if (line.isBlank()) {
                    continue;
                }
                String[] fields = line.split(";");
                try {
                    double mark = Double.parseDouble(fields[1].trim());
                    out.println(fields[0] + ": " + (mark >= 5 ? "PASS" : "FAIL"));
                } catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
                    wrong++;
                }
            }
        }

        System.out.print(Files.readString(Path.of("report.txt")));
        System.out.println("Wrong: " + wrong);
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
      require: [{ pattern: 'report\\.txt"\\s*\\)', message: 'Write the result to the file `report.txt`.' }],
      tests: [
        { name: 'Example', stdin: 'Ada;9.5\nAlan;4.25\n\nGrace;ten\nLinus;5\n', expected: 'Ada: PASS\nAlan: FAIL\nLinus: PASS\nWrong: 1\n' },
        { name: 'No errors', stdin: 'A;5\nB;4.99\n', expected: 'A: PASS\nB: FAIL\nWrong: 0\n' },
        { name: 'All wrong', stdin: 'X;?\nY;\n', expected: 'Wrong: 2\n' },
      ],
    },
    {
      id: 'exam-prog-ut10-p2',
      type: 'code',
      title: 'Saving and loading the game',
      prompt:
        'Make the class `Game` **serializable**, without saving the attribute `lastMessage` (it\'s temporary). Then complete `save(Game g, String file)` and `load(String file)` with `ObjectOutputStream` and `ObjectInputStream`.\n\n`main` plays a game with the moves from the input, saves it, retrieves it and carries on with the retrieved one.\n\nFor the input `Ada 10 25 -5`:\n\n```text\nAda: 30 points, 3 moves, message: null\nAda: 31 points, 4 moves, message: +1\n```',
      starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        Game g = new Game(keyboard.next());
        while (keyboard.hasNextInt()) {
            g.play(keyboard.nextInt());
        }

        save(g, "game.dat");
        Game retrieved = load("game.dat");
        System.out.println(retrieved);

        retrieved.play(1);
        System.out.println(retrieved);
    }

    static void save(Game g, String file) throws IOException {
        // Complete
    }

    static Game load(String file) throws IOException, ClassNotFoundException {
        // Complete
        return null;
    }
}

class Game {
    private String player;
    private int points;
    private int moves;
    private String lastMessage;

    Game(String player) {
        this.player = player;
    }

    void play(int value) {
        points += value;
        moves++;
        lastMessage = (value >= 0 ? "+" : "") + value;
    }

    @Override
    public String toString() {
        return player + ": " + points + " points, " + moves + " moves, message: " + lastMessage;
    }
}
`,
      hint: '`class Game implements Serializable` with `private transient String lastMessage;`. In `load`: `return (Game) in.readObject();`.',
      solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        Game g = new Game(keyboard.next());
        while (keyboard.hasNextInt()) {
            g.play(keyboard.nextInt());
        }

        save(g, "game.dat");
        Game retrieved = load("game.dat");
        System.out.println(retrieved);

        retrieved.play(1);
        System.out.println(retrieved);
    }

    static void save(Game g, String file) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(file))) {
            out.writeObject(g);
        }
    }

    static Game load(String file) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(file))) {
            return (Game) in.readObject();
        }
    }
}

class Game implements Serializable {
    private String player;
    private int points;
    private int moves;
    private transient String lastMessage;

    Game(String player) {
        this.player = player;
    }

    void play(int value) {
        points += value;
        moves++;
        lastMessage = (value >= 0 ? "+" : "") + value;
    }

    @Override
    public String toString() {
        return player + ": " + points + " points, " + moves + " moves, message: " + lastMessage;
    }
}
`,
      require: [
        { pattern: 'class\\s+Game\\s+implements\\s+Serializable', message: '`Game` must implement `Serializable`.' },
        { pattern: 'transient\\s+String\\s+lastMessage', message: '`lastMessage` must not be serialised: mark it as `transient`.' },
      ],
      tests: [
        { name: 'Example', stdin: 'Ada 10 25 -5\n', expected: 'Ada: 30 points, 3 moves, message: null\nAda: 31 points, 4 moves, message: +1\n' },
        { name: 'No moves', stdin: 'Alan\n', expected: 'Alan: 0 points, 0 moves, message: null\nAlan: 1 points, 1 moves, message: +1\n' },
      ],
    },
  ],
};
