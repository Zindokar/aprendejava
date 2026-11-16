Everything your programs have done so far disappears when they end: variables live in memory and the memory is freed. For data to **persist** it has to be stored outside, usually in files. In Java, all data input and output (keyboard, screen, files, network) is done with the same concept: **streams**.

## What a stream is

A **stream** is a channel through which data travels in a single direction, one piece at a time and in order:

- An **input stream** carries data from a source (a file, the keyboard, the network) **to** the program.
- An **output stream** carries data **from** the program to a destination (a file, the screen).

The interesting thing is that the program doesn't need to know what is on the other side: reading from a file or from the keyboard is done with the same methods. You already know them: `System.in` is an input stream and `System.out` an output one.

(Don't confuse these `java.io` streams with the collection *streams* from unit 9: they share the name, but they have nothing to do with each other.)

## Bytes and characters

Java distinguishes two families of streams according to the unit of information they carry:

| | Byte streams | Character streams |
| --- | --- | --- |
| Unit | `byte` (8 bits) | `char` (text) |
| Base classes | `InputStream`, `OutputStream` | `Reader`, `Writer` |
| For | Binary data: images, sound, objects | Text: `.txt`, `.csv`, `.xml`, `.java` |
| Examples | `FileInputStream`, `FileOutputStream` | `FileReader`, `FileWriter` |

Character streams take care of the **encoding**: they translate the bytes of the file into letters according to a character set (UTF-8, ISO-8859-1…). That's why, for text, always use character streams; if you read a text byte by byte, accented letters will break.

## The hierarchy

```plantuml
title Byte streams
left to right direction
skinparam nodesep 12
skinparam ranksep 60
abstract class InputStream
abstract class OutputStream
InputStream <|-- FileInputStream
InputStream <|-- BufferedInputStream
InputStream <|-- DataInputStream
InputStream <|-- ObjectInputStream
OutputStream <|-- FileOutputStream
OutputStream <|-- BufferedOutputStream
OutputStream <|-- DataOutputStream
OutputStream <|-- ObjectOutputStream
OutputStream <|-- PrintStream
note right of PrintStream : the class of System.out
```

```plantuml
title Character streams
left to right direction
skinparam nodesep 12
skinparam ranksep 60
abstract class Reader
abstract class Writer
Reader <|-- InputStreamReader
InputStreamReader <|-- FileReader
Reader <|-- BufferedReader
Reader <|-- StringReader
Writer <|-- OutputStreamWriter
OutputStreamWriter <|-- FileWriter
Writer <|-- BufferedWriter
Writer <|-- PrintWriter
Writer <|-- StringWriter
```

There are many classes, but they follow a simple idea.

## Streams that wrap others

Some classes connect directly to a source or destination (a file, an array, a text). Others **wrap** an existing stream to add a capability to it: a buffer, reading by lines, writing primitive types, writing objects… They are chained like layers:

```java
BufferedReader reader = new BufferedReader(new FileReader("data.txt"));
//                      └─ layer: reads by lines    └─ source: the file
```

You had already done it with the keyboard without knowing: `new Scanner(System.in)` wraps the byte stream `System.in` in an object that knows how to read numbers and words.

## Reading and writing text in memory

To practise without touching the disk, Java has streams whose source or destination is a `String`. They work exactly like the file ones:

```java-run
import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.io.StringReader;
import java.io.StringWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        // Writing to a character stream
        StringWriter destination = new StringWriter();
        try (PrintWriter output = new PrintWriter(destination)) {
            output.println("First line");
            output.printf("Pi is %.2f%n", Math.PI);
            output.println("Last line");
        }

        // Reading from a character stream, line by line
        String text = destination.toString();
        try (BufferedReader input = new BufferedReader(new StringReader(text))) {
            String line;
            int n = 1;
            while ((line = input.readLine()) != null) {
                System.out.println(n + ": " + line);
                n++;
            }
        }
    }
}
```

Notice three things that will be repeated with files:

- `PrintWriter` offers `println` and `printf`, like `System.out`.
- `BufferedReader.readLine()` returns each line **without** the line break, and `null` when there are no more. The `while ((line = ...) != null)` loop is the classic reading pattern.
- Streams are **resources**: they are opened in a **try-with-resources** (unit 8) so that they close by themselves.

## The standard streams

Every program has three streams open from the start:

| Stream | Type | For |
| --- | --- | --- |
| `System.in` | `InputStream` | Standard input (usually, the keyboard) |
| `System.out` | `PrintStream` | Standard output (usually, the screen) |
| `System.err` | `PrintStream` | Error output |

`System.err` is a separate output for error messages. In the terminal they appear mixed with those of `System.out`, but they can be redirected separately. Exception traces come out there.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("This is the normal output");
        System.err.println("This is an error warning");
    }
}
```

## The buffer

Writing to disk character by character is very slow: each operation involves the operating system. A **buffer** accumulates the data in memory and sends it in large blocks. That's why the file stream is almost always wrapped in a `BufferedReader` or `BufferedWriter`.

The consequence: what has been written may stay in the buffer without reaching the destination until **`flush()`** is called or the stream is **closed**. If a program writes to a file and doesn't close it, the file may be left empty or half written. Another reason to always use try-with-resources.

## IOException

Almost every I/O operation can throw **`IOException`**, which is **checked**: the disk may fill up, the file may not exist or may lack permissions. The compiler will force you to catch it or declare it with `throws`, as you saw in unit 8.

> **Watch out:** To read text, don't use `FileInputStream` and convert the bytes by hand: you'll get accented letters wrong. Use character readers stating the encoding, or the `java.nio.file` utilities you'll see in this unit.

> **Moka:** A stream is a pipe: on one side there is data and on the other your program. The good thing is that all pipes are handled the same way, whether they come from a file, the keyboard or the internet.
