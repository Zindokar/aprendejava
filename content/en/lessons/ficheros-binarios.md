A text file stores data as readable characters: the number 1500 takes up four characters, `1`, `5`, `0` and `0`. A **binary file** stores data just as it is in memory: an `int` always takes up 4 bytes, whether it's 7 or 2,000,000. They can't be read with a text editor, but they are more compact, faster to process and allow something text doesn't: **jumping directly** to a specific record.

## Text or binary

| | Text file | Binary file |
| --- | --- | --- |
| Contents | Characters | Bytes as they are |
| Opens with an editor | Yes | No (you see garbage) |
| An `int` takes up | Depends on its digits | Always 4 bytes |
| Examples | `.txt`, `.csv`, `.xml`, `.java` | `.png`, `.mp3`, `.class`, `.zip` |
| Classes | `Reader`, `Writer` | `InputStream`, `OutputStream` |

## Copying bytes

The simplest case: copying any file, whatever its type, by reading blocks of bytes:

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileOutputStream out = new FileOutputStream("source.bin")) {
            for (int i = 0; i < 1000; i++) {
                out.write(i % 256);              // writes one byte
            }
        }

        long copied = 0;
        try (FileInputStream in = new FileInputStream("source.bin");
             FileOutputStream out = new FileOutputStream("copy.bin")) {
            byte[] block = new byte[256];
            int read;
            while ((read = in.read(block)) != -1) {    // -1: end of file
                out.write(block, 0, read);
                copied += read;
            }
        }
        System.out.println("Copied " + copied + " bytes");
    }
}
```

`read(block)` fills the array and returns how many bytes it has read (it may be fewer than its size in the last block), or **`-1`** on reaching the end. That's why `block, 0, read` is written, and not the whole array.

## Primitive types: DataOutputStream and DataInputStream

To save numbers, booleans and texts in binary, without converting them to text, the stream is wrapped in a **`DataOutputStream`** and read with a **`DataInputStream`**:

```java-run
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("students.dat"))) {
            out.writeUTF("Ada");     out.writeInt(19);  out.writeDouble(9.5);
            out.writeUTF("Alan");    out.writeInt(23);  out.writeDouble(7.25);
        }

        try (DataInputStream in = new DataInputStream(new FileInputStream("students.dat"))) {
            while (true) {
                String name = in.readUTF();
                int age = in.readInt();
                double mark = in.readDouble();
                System.out.println(name + ", " + age + " years old, " + mark);
            }
        } catch (EOFException e) {
            System.out.println("End of file");
        }
    }
}
```

| Write | Read | Takes up |
| --- | --- | --- |
| `writeInt` | `readInt` | 4 bytes |
| `writeLong` | `readLong` | 8 bytes |
| `writeDouble` | `readDouble` | 8 bytes |
| `writeBoolean` | `readBoolean` | 1 byte |
| `writeChar` | `readChar` | 2 bytes |
| `writeUTF` | `readUTF` | 2 bytes of length + the text |

Two important rules:

- You have to read **in the same order and with the same types** as it was written. The file doesn't store what each thing is: if you write an `int` and read a `double`, you'll get a meaningless value, without any error.
- On reaching the end, the `read...` methods throw **`EOFException`** (*end of file*). It is the way to detect the end in these streams.

## Random access

All the streams seen so far are **sequential**: to reach record 1000 you have to read the previous 999. **`RandomAccessFile`** lets you move to **any position** in the file, and read and write there:

```java-run
import java.io.IOException;
import java.io.RandomAccessFile;

public class Main {
    public static void main(String[] args) throws IOException {
        try (RandomAccessFile f = new RandomAccessFile("temperatures.dat", "rw")) {
            // Seven temperatures: 4 bytes each
            int[] week = { 18, 21, 19, 25, 24, 17, 20 };
            for (int t : week) {
                f.writeInt(t);
            }
            System.out.println("Size: " + f.length() + " bytes");

            // Read Thursday directly (position 3): byte 3 * 4 = 12
            f.seek(3 * 4);
            System.out.println("Thursday: " + f.readInt());

            // Correct Monday without touching the rest
            f.seek(0);
            f.writeInt(16);

            // Read everything again
            f.seek(0);
            while (f.getFilePointer() < f.length()) {
                System.out.print(f.readInt() + " ");
            }
            System.out.println();
        }
    }
}
```

- Mode `"r"` opens for reading only; `"rw"` for reading and writing (and creates the file if it doesn't exist).
- **`seek(position)`** moves the pointer to the given byte.
- **`getFilePointer()`** tells you which byte you're at and **`length()`** how long the file is.

## Fixed-size records

Random access only works well if all records **take up the same space**: then record number `n` starts at byte `n × size`. With numbers it's easy; with texts, you have to fix a length and pad:

```java
// Record: code (int, 4 bytes) + name (20 chars, 40 bytes) + price (double, 8 bytes) = 52 bytes
static final int SIZE = 4 + 20 * 2 + 8;

static void write(RandomAccessFile f, int n, int code, String name, double price) throws IOException {
    f.seek((long) n * SIZE);
    f.writeInt(code);
    StringBuilder sb = new StringBuilder(name);
    sb.setLength(20);                  // cuts or pads to 20 characters
    f.writeChars(sb.toString());
    f.writeDouble(price);
}
```

It is the principle databases are based on: locating a record without reading the whole file.

> **Watch out:** A binary file is only understood by the program that knows its format. If you change the order or type of the fields, the old files can no longer be read correctly, and without any error message.

> **Moka:** Text for what people or other programs have to read; binary for what only your program reads and has to be fast or compact.
