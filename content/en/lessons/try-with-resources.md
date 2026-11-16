Many objects take up system **resources** that have to be given back at the end: an open file, a connection to a database, a `Scanner` over a data stream. If they aren't closed, the program keeps piling them up until the system runs out. Closing properly, even when something fails, is harder than it seems, and that's what **try-with-resources** is for.

## The problem of closing

A resource is opened, used and closed with `close()`. The naive way would be this:

```java
Resource r = new Resource();
r.use();          // if this throws an exception...
r.close();        // ...this never runs
```

If `use()` fails, `close()` never gets to run and the resource is left open. The classic solution was `finally`:

```java
Resource r = null;
try {
    r = new Resource();
    r.use();
} finally {
    if (r != null) {
        r.close();
    }
}
```

It works, but it is long, easy to get wrong and gets very complicated when there are two or three resources.

## try-with-resources

Since Java 7, resources are declared **in parentheses** right after `try`. Java closes them **automatically** when leaving the block, whether there is an exception or not:

```java-run
public class Main {
    public static void main(String[] args) {
        try (Connection c = new Connection("server-1")) {
            c.send("Hello");
            c.send("Goodbye");
        }
        System.out.println("End of the program");
    }
}

class Connection implements AutoCloseable {
    private String name;

    Connection(String name) {
        this.name = name;
        System.out.println("Opening " + name);
    }

    void send(String message) {
        System.out.println("  " + name + " <- " + message);
    }

    @Override
    public void close() {
        System.out.println("Closing " + name);
    }
}
```

There is no call to `close()` in `main`, and yet it runs. The resource only exists inside the block: outside, the variable `c` can no longer be used.

## AutoCloseable

To be used in a try-with-resources, the class must implement the **`AutoCloseable`** interface (or its subinterface `Closeable`), which has a single method: `close()`. All the resources in the Java library implement it: `Scanner`, file readers and writers, JDBC connections…

## It closes even if there is an exception

The big advantage: if something fails inside the block, the resource **is closed before** the exception reaches the `catch`:

```java-run
public class Main {
    public static void main(String[] args) {
        try (Connection c = new Connection("server-2")) {
            c.send("First message");
            c.send(null);                     // causes an exception
            c.send("Never arrives");
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class Connection implements AutoCloseable {
    private String name;

    Connection(String name) {
        this.name = name;
        System.out.println("Opening " + name);
    }

    void send(String message) {
        if (message == null) {
            throw new IllegalArgumentException("empty message");
        }
        System.out.println("  " + name + " <- " + message);
    }

    @Override
    public void close() {
        System.out.println("Closing " + name);
    }
}
```

Look at the order of the output: first `Closing`, then `Error`. When the `catch` runs, the resource is already closed.

## Several resources

Several can be declared, separated by `;`. They are closed **in the reverse order** of opening: the last one opened is the first one closed, because it may depend on the previous ones.

```java-run
public class Main {
    public static void main(String[] args) {
        try (Connection a = new Connection("database");
             Connection b = new Connection("log")) {
            a.send("query");
            b.send("query done");
        }
    }
}

class Connection implements AutoCloseable {
    private String name;

    Connection(String name) {
        this.name = name;
        System.out.println("Opening " + name);
    }

    void send(String message) {
        System.out.println("  " + name + " <- " + message);
    }

    @Override
    public void close() {
        System.out.println("Closing " + name);
    }
}
```

## With a Scanner

`Scanner` is a resource. Here it reads from a text instead of the keyboard, and try-with-resources closes it at the end:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String data = "Ada 9\nAlan 7\nGrace 10";
        int sum = 0;

        try (Scanner sc = new Scanner(data)) {
            while (sc.hasNext()) {
                String name = sc.next();
                int mark = sc.nextInt();
                System.out.println(name + ": " + mark);
                sum += mark;
            }
        }
        System.out.println("Total: " + sum);
    }
}
```

It is exactly the scheme you'll use in the unit on files, replacing the text with a file on disk.

> **Watch out:** Don't close a `Scanner` that reads from `System.in` if you are going to read from the keyboard again later: closing it also closes the standard input, and it can't be reopened. `Scanner`s over files or texts, on the other hand, always close them.

## When to use it

**Always** when you work with something that has a `close()` method. It is shorter, clearer and safer than `finally`. If `close()` throws a checked exception (as happens with files, which throw `IOException`), it will have to be caught or declared like any other.

| | `try-finally` | `try-with-resources` |
| --- | --- | --- |
| Closing | By hand in `finally` | Automatic |
| With several resources | Very convoluted | Separated by `;` |
| If closing also fails | The original exception is lost | The original is kept |
| Requirement | None | The resource implements `AutoCloseable` |

> **Moka:** Open as late as possible, close as soon as possible. And if you can, let Java do the closing.
