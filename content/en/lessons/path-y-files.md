The `java.io` classes have been in Java since the beginning and you'll find them in a lot of code. But since Java 7 there is a more modern and much more convenient API for working with files and folders: **`java.nio.file`**, with two main characters: **`Path`**, which represents a path, and **`Files`**, a utility class with static methods for almost everything.

## Path: a path

A **`Path`** represents the location of a file or folder, whether it exists or not. It is created with `Path.of` (or `Paths.get`, its old name):

```java-run
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        Path p = Path.of("data", "2025", "marks.csv");

        System.out.println(p);                       // data/2025/marks.csv
        System.out.println(p.getFileName());         // marks.csv
        System.out.println(p.getParent());           // data/2025
        System.out.println(p.isAbsolute());          // false: it's relative
        System.out.println(p.toAbsolutePath());      // the full path
        System.out.println(p.resolveSibling("absences.csv"));
    }
}
```

`Path.of` joins the parts with the operating system's correct separator (`/` on Linux and macOS, `\` on Windows), so the same code works on all of them.

| Path | Example | Resolved from |
| --- | --- | --- |
| **Absolute** | `/home/ada/marks.csv`, `C:\data\marks.csv` | The root of the disk |
| **Relative** | `marks.csv`, `data/marks.csv` | The program's working folder |

## Reading and writing in one line

The great advantage of `Files`: the usual operations with small files are done in **a single call**, without opening or closing streams by hand:

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Path.of("greeting.txt");

        // Write a whole text
        Files.writeString(file, "Hello\nworld\n");

        // Read it whole
        String contents = Files.readString(file);
        System.out.print(contents);

        // Write a list of lines
        Files.write(Path.of("cities.txt"), List.of("Seville", "Cádiz", "Huelva"));

        // Read all the lines into a list
        List<String> lines = Files.readAllLines(Path.of("cities.txt"));
        System.out.println(lines.size() + " cities: " + lines);
    }
}
```

| Method | What it does |
| --- | --- |
| `Files.readString(p)` | Returns all the contents as a `String` |
| `Files.readAllLines(p)` | Returns a `List<String>` with the lines |
| `Files.lines(p)` | A `Stream<String>` of lines (for large files) |
| `Files.writeString(p, text)` | Writes the text (creates or replaces the file) |
| `Files.write(p, lines)` | Writes a collection of lines |

They all use UTF-8 by default and throw `IOException`.

To **append** at the end instead of replacing, an option is passed:

```java
Files.writeString(p, "another line\n", StandardOpenOption.CREATE, StandardOpenOption.APPEND);
```

## Large files: lines and streams

`readAllLines` loads the whole file into memory. With huge files it is better to use **`Files.lines`**, which reads as needed and returns a stream from unit 9. Since it opens the file, it is used in a try-with-resources:

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("marks.txt"), List.of("7", "4", "9", "5", "10", "3"));

        try (Stream<String> lines = Files.lines(Path.of("marks.txt"))) {
            long passed = lines.mapToInt(Integer::parseInt).filter(n -> n >= 5).count();
            System.out.println("Passed: " + passed);
        }
    }
}
```

## Querying and managing files

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public class Main {
    public static void main(String[] args) throws IOException {
        Path folder = Path.of("backups");
        Path original = Path.of("report.txt");

        Files.writeString(original, "Quarterly report");
        Files.createDirectories(folder);                   // creates the folder (and the intermediate ones)

        Path copy = folder.resolve("report-copy.txt");     // backups/report-copy.txt
        Files.copy(original, copy, StandardCopyOption.REPLACE_EXISTING);

        System.out.println(Files.exists(copy));
        System.out.println(Files.isDirectory(folder));
        System.out.println(Files.size(copy) + " bytes");

        Files.move(copy, folder.resolve("report-final.txt"));
        Files.delete(original);
        System.out.println(Files.exists(original));

        try (var contents = Files.list(folder)) {          // list a folder
            contents.forEach(System.out::println);
        }
    }
}
```

| Method | What it does |
| --- | --- |
| `Files.exists(p)`, `Files.isDirectory(p)`, `Files.isRegularFile(p)` | Queries |
| `Files.size(p)` | Size in bytes |
| `Files.createDirectory(p)` / `createDirectories(p)` | Create a folder / with its intermediate ones |
| `Files.copy(source, target)` | Copy |
| `Files.move(source, target)` | Move or rename |
| `Files.delete(p)` / `deleteIfExists(p)` | Delete (a folder, only if it's empty) |
| `Files.list(folder)` | Stream with the contents of a folder |
| `Files.walk(folder)` | Stream with everything inside, recursively |

`folder.resolve("name")` builds the path of something that is **inside** `folder`.

## Common errors

The exceptions of `Files` are more precise than those of `java.io`, all of them subclasses of `IOException`:

| Exception | When |
| --- | --- |
| `NoSuchFileException` | The file or folder doesn't exist |
| `FileAlreadyExistsException` | The target already exists (`copy`, `move`, `createDirectory`) |
| `DirectoryNotEmptyException` | You try to delete a folder with contents |
| `AccessDeniedException` | No permissions |

## java.io or java.nio.file?

| You need… | Use |
| --- | --- |
| To read or write a small text file in one go | `Files.readString`, `readAllLines`, `writeString`, `write` |
| To process a large file line by line | `Files.lines` or `Files.newBufferedReader(p)` |
| To copy, move, delete, list folders | `Files` |
| To maintain old code | `java.io` (`File`, `FileReader`…) |

`Files.newBufferedReader(p)` and `Files.newBufferedWriter(p)` return the same `BufferedReader` and `BufferedWriter` from the previous lesson, so you can mix both APIs. If you come across an old `File`, `file.toPath()` turns it into a `Path`.

> **Watch out:** `Files.delete` deletes **for real**: it doesn't go through the recycle bin. And `Files.copy` without `REPLACE_EXISTING` fails if the target exists, which is a useful protection.

> **Moka:** For everyday work, `Files` solves in one line what took ten with `java.io`. Keep the classic streams for when you need fine control.
