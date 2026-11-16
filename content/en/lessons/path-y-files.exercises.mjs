import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'nio-1',
    type: 'code',
    title: 'There and back in two lines',
    prompt:
      'Read a line from the input, save it in the file `note.txt` with **`Files.writeString`** and read it back with **`Files.readString`**. Show what was read in uppercase and the size of the file in bytes with `Files.size`.\n\nFor the input `hello java`:\n\n```text\nHELLO JAVA\n10 bytes\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        Path file = Path.of("note.txt");

    }
}
`,
    hint: '`Files.writeString(file, text);`, `String read = Files.readString(file);` and `Files.size(file)`.',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        Path file = Path.of("note.txt");

        Files.writeString(file, text);
        String read = Files.readString(file);
        System.out.println(read.toUpperCase());
        System.out.println(Files.size(file) + " bytes");
    }
}
`,
    require: [
      { pattern: 'Files\\s*\\.\\s*writeString\\s*\\(', message: 'Write with `Files.writeString`.' },
      { pattern: 'Files\\s*\\.\\s*readString\\s*\\(', message: 'Read with `Files.readString`.' },
    ],
    tests: [
      { name: 'Example', stdin: 'hello java\n', expected: 'HELLO JAVA\n10 bytes\n' },
      { name: 'With an accent (2 bytes in UTF-8)', stdin: 'café\n', expected: 'CAFÉ\n5 bytes\n' },
    ],
  },
  {
    id: 'nio-2',
    type: 'code',
    title: 'The longest line',
    prompt:
      'The program saves the input in `text.txt`. Read it with **`Files.readAllLines`** and show how many lines it has and the **longest** line (if there is a tie, the first one).\n\nFor the input:\n\n```text\none\nthree little pigs\ntwo\n```\n\nThe output is:\n\n```text\n3 lines\nLongest: three little pigs\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("text.txt"), new String(System.in.readAllBytes()).lines().toList());

        // Read text.txt with readAllLines

    }
}
`,
    hint: '`List<String> lines = Files.readAllLines(Path.of("text.txt"));` and go through it looking for the one with the greatest `length()`.',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("text.txt"), new String(System.in.readAllBytes()).lines().toList());

        List<String> lines = Files.readAllLines(Path.of("text.txt"));
        String longest = "";
        for (String l : lines) {
            if (l.length() > longest.length()) {
                longest = l;
            }
        }
        System.out.println(lines.size() + " lines");
        System.out.println("Longest: " + longest);
    }
}
`,
    require: [{ pattern: 'Files\\s*\\.\\s*readAllLines\\s*\\(', message: 'Read the file with `Files.readAllLines`.' }],
    tests: [
      { name: 'Example', stdin: 'one\nthree little pigs\ntwo\n', expected: '3 lines\nLongest: three little pigs\n' },
      { name: 'Tie', stdin: 'abc\nxyz\n', expected: '2 lines\nLongest: abc\n' },
    ],
  },
  {
    id: 'nio-3',
    type: 'code',
    title: 'Tidying up a folder',
    prompt:
      'The program creates several empty files in the working folder with the names from the input. Move them into subfolders according to their **extension** (what comes after the last dot): `photo.png` must end up in `png/photo.png`. Create each folder with `Files.createDirectories` and move with `Files.move`.\n\nAt the end, the program (already written) lists what is in each folder.\n\nFor the input `photo.png notes.txt logo.png list.txt`:\n\n```text\npng: [logo.png, photo.png]\ntxt: [list.txt, notes.txt]\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;
import java.util.TreeSet;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] names = keyboard.nextLine().split(" ");
        for (String n : names) {
            Files.createFile(Path.of(n));
        }

        for (String n : names) {
            // Move the file n to the folder of its extension

        }

        TreeSet<String> folders = new TreeSet<>();
        for (String n : names) {
            folders.add(n.substring(n.lastIndexOf('.') + 1));
        }
        for (String f : folders) {
            TreeSet<String> inside = new TreeSet<>();
            if (Files.isDirectory(Path.of(f))) {
                try (Stream<Path> s = Files.list(Path.of(f))) {
                    s.forEach(p -> inside.add(p.getFileName().toString()));
                }
            }
            System.out.println(f + ": " + inside);
        }
    }
}
`,
    hint: '`String ext = n.substring(n.lastIndexOf(\'.\') + 1);`, `Path folder = Path.of(ext); Files.createDirectories(folder); Files.move(Path.of(n), folder.resolve(n));`',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;
import java.util.TreeSet;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner keyboard = new Scanner(System.in);
        String[] names = keyboard.nextLine().split(" ");
        for (String n : names) {
            Files.createFile(Path.of(n));
        }

        for (String n : names) {
            String ext = n.substring(n.lastIndexOf('.') + 1);
            Path folder = Path.of(ext);
            Files.createDirectories(folder);
            Files.move(Path.of(n), folder.resolve(n));
        }

        TreeSet<String> folders = new TreeSet<>();
        for (String n : names) {
            folders.add(n.substring(n.lastIndexOf('.') + 1));
        }
        for (String f : folders) {
            TreeSet<String> inside = new TreeSet<>();
            if (Files.isDirectory(Path.of(f))) {
                try (Stream<Path> s = Files.list(Path.of(f))) {
                    s.forEach(p -> inside.add(p.getFileName().toString()));
                }
            }
            System.out.println(f + ": " + inside);
        }
    }
}
`,
    require: [
      { pattern: 'Files\\s*\\.\\s*createDirector(y|ies)\\s*\\(', message: 'Create the folders with `Files.createDirectories`.' },
      { pattern: 'Files\\s*\\.\\s*move\\s*\\(', message: 'Move the files with `Files.move`.' },
    ],
    tests: [
      { name: 'Example', stdin: 'photo.png notes.txt logo.png list.txt\n', expected: 'png: [logo.png, photo.png]\ntxt: [list.txt, notes.txt]\n' },
      { name: 'Double dot', stdin: 'backup.tar.gz app.java\n', expected: 'gz: [backup.tar.gz]\njava: [app.java]\n' },
    ],
  },
  {
    id: 'nio-4',
    type: 'code',
    title: 'Counting with Files.lines',
    prompt:
      'The program saves the input in `events.log`. Use **`Files.lines`** (in a try-with-resources) to count how many lines contain the word `ERROR`.\n\nFor the input:\n\n```text\nINFO startup\nERROR disk full\nINFO user logs in\nERROR no network\n```\n\nThe output is:\n\n```text\nErrors: 2\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("events.log"), new String(System.in.readAllBytes()).lines().toList());

        long errors = 0;
        // Count with Files.lines

        System.out.println("Errors: " + errors);
    }
}
`,
    hint: '`try (Stream<String> s = Files.lines(Path.of("events.log"))) { errors = s.filter(l -> l.contains("ERROR")).count(); }`',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("events.log"), new String(System.in.readAllBytes()).lines().toList());

        long errors = 0;
        try (Stream<String> s = Files.lines(Path.of("events.log"))) {
            errors = s.filter(l -> l.contains("ERROR")).count();
        }

        System.out.println("Errors: " + errors);
    }
}
`,
    require: [{ pattern: 'Files\\s*\\.\\s*lines\\s*\\(', message: 'Use `Files.lines`.' }],
    tests: [
      { name: 'Example', stdin: 'INFO startup\nERROR disk full\nINFO user logs in\nERROR no network\n', expected: 'Errors: 2\n' },
      { name: 'No errors', stdin: 'INFO all good\n', expected: 'Errors: 0\n' },
    ],
  },
  {
    id: 'nio-5',
    type: 'quiz',
    title: 'Relative paths',
    prompt: 'Where is a relative path like `Path.of("data/marks.csv")` resolved from?',
    options: ['From the root of the disk', 'From the user\'s home folder', 'From the program\'s working folder', 'From the folder where the `.java` is'],
    answer: 2,
    explanation: 'Relative paths start from the working directory, which is where the program was launched from (in an IDE, usually the project folder).',
  },
  {
    id: 'nio-6',
    type: 'quiz',
    title: 'Huge files',
    prompt: 'You have to count the lines of a 20 GB file. Which method is the right one?',
    options: ['`Files.readString`', '`Files.readAllLines`', '`Files.lines` inside a try-with-resources', 'Any of them: they all read the same way'],
    answer: 2,
    explanation: 'The first two load the whole file into memory. `Files.lines` reads it as needed.',
  },
];
