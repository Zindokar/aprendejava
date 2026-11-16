Once you understand streams, saving and retrieving text from a file is a matter of choosing the right classes. In this lesson you'll use the classic ones from `java.io`: **`FileWriter`** and **`BufferedWriter`** to write, **`FileReader`** and **`BufferedReader`** to read.

> **In this playground** each run has an empty, temporary working folder: you can create files with relative paths (`"marks.txt"`), read them and change them, but everything disappears when the program ends. That's why the examples write the file and read it in the same run.

## Writing a text file

```java-run
import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (BufferedWriter out = new BufferedWriter(new FileWriter("shopping.txt"))) {
            out.write("bread");
            out.newLine();
            out.write("milk");
            out.newLine();
            out.write("eggs");
            out.newLine();
            System.out.println("File saved");
        } catch (IOException e) {
            System.out.println("Couldn't write: " + e.getMessage());
        }
    }
}
```

- `new FileWriter("shopping.txt")` **creates** the file, or **empties** it if it already existed.
- `write` writes text as it is; `newLine` adds the system's line break.
- The try-with-resources closes the stream, and closing flushes the buffer to disk.

If you prefer `println` and `printf`, wrap the `FileWriter` in a **`PrintWriter`**:

```java
try (PrintWriter out = new PrintWriter(new FileWriter("marks.txt"))) {
    out.printf("%s;%.2f%n", "Ada", 9.5);
}
```

## Reading a text file

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        // Prepare the file
        try (PrintWriter out = new PrintWriter(new FileWriter("shopping.txt"))) {
            out.println("bread");
            out.println("milk");
            out.println("eggs");
        }

        // Read it line by line
        try (BufferedReader in = new BufferedReader(new FileReader("shopping.txt"))) {
            String line;
            while ((line = in.readLine()) != null) {
                System.out.println("- " + line);
            }
        }
    }
}
```

If the file doesn't exist, the `FileReader` constructor throws **`FileNotFoundException`** (a subclass of `IOException`).

## Appending at the end

To **add** without deleting what's already there, `true` is passed as the second argument of `FileWriter` (*append* mode):

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        log("The program starts");
        log("The user logs in");
        log("The user leaves");

        try (BufferedReader in = new BufferedReader(new FileReader("events.log"))) {
            in.lines().forEach(System.out::println);
        }
    }

    static void log(String message) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("events.log", true))) {
            out.println(message);
        }
    }
}
```

Each call opens the file, adds a line at the end and closes it. Without the `true`, only the last message would remain. Notice also `in.lines()`, which turns the lines of the file into a stream from unit 9.

## The encoding

`FileReader` and `FileWriter` use the platform's default encoding (since Java 18, UTF-8 on all of them). If you have to read a file with another encoding, for example an old Windows one, state it:

```java
new FileReader("old.txt", StandardCharsets.ISO_8859_1)
```

If a text shows strange symbols where there should be accented letters (`camiÃ³n` instead of `camión`), it is almost always because it was read with a different encoding from the one used when writing.

## Structured files: CSV

Many text files store **records**: one line per element and the fields separated by a character. It is the **CSV** format (*comma-separated values*), which any spreadsheet opens. In countries where the comma is the decimal separator, such as Spain, `;` is usually used as the separator.

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("students.csv"))) {
            out.println("name;course;mark");
            out.println("Ada;DAM;9.5");
            out.println("Alan;ASIR;7");
            out.println("Grace;DAM;8.25");
        }

        double sum = 0;
        int count = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("students.csv"))) {
            in.readLine();                              // skip the header
            String line;
            while ((line = in.readLine()) != null) {
                String[] fields = line.split(";");
                String name = fields[0];
                double mark = Double.parseDouble(fields[2]);
                System.out.println(name + " (" + fields[1] + "): " + mark);
                sum += mark;
                count++;
            }
        }
        System.out.printf("Average: %.2f%n", sum / count);
    }
}
```

The scheme is always the same: read a line, split it with `split` and convert each field to its type. The natural thing is to create an object from each line (a `Student`) and store it in a list.

## Checking before reading

The **`File`** class represents a path and lets you query information without opening the file:

```java
File f = new File("data.txt");
if (f.exists() && f.isFile()) {
    System.out.println(f.getName() + ": " + f.length() + " bytes");
}
```

In the next lesson you'll see `Path` and `Files`, which do all this (and more) in a more modern way.

> **Watch out:** Opening a `FileWriter` without `true` **deletes** the contents of the file at that very moment, even if you then don't write anything. Think twice before opening for writing a file you want to keep.

> **Moka:** Reading a file is always the same loop: open with try-with-resources, `readLine` until `null`, process each line. Learn it by heart: you'll write it hundreds of times.
