Exceptions are objects, and their classes form an **inheritance hierarchy** like the ones you built in the previous unit. Understanding it explains two important things: why a `catch` catches exceptions it doesn't name, and why with some methods the compiler **forces** you to use `try-catch`.

## The exception tree

```text
                       Throwable
                      /         \
                 Error           Exception
                   |            /    |     \
     OutOfMemoryError    IOException  ...  RuntimeException
     StackOverflowError       |              /      |       \
                    FileNotFoundException  Arithmetic  NullPointer  IllegalArgument
                                                                      |
                                                              NumberFormatException
```

- **`Throwable`** is the root: only objects of this class (or its subclasses) can be thrown and caught.
- **`Error`**: serious problems of the virtual machine. They aren't caught.
- **`Exception`**: situations the program can recover from.
- **`RuntimeException`**: a special subclass of `Exception`, which groups programming errors.

## Catching by the superclass

A `catch` catches its type **and all its subclasses**. It's pure polymorphism: a `NumberFormatException` *is an* `IllegalArgumentException`, which *is a* `RuntimeException`, which *is an* `Exception`.

```java-run
public class Main {
    public static void main(String[] args) {
        String[] cases = { "abc", "-5" };

        for (String c : cases) {
            try {
                int n = Integer.parseInt(c);
                int[] data = new int[n];
            } catch (RuntimeException e) {
                System.out.println("Caught: " + e.getClass().getSimpleName());
            }
        }
    }
}
```

A single `catch (RuntimeException e)` has caught a `NumberFormatException` and a `NegativeArraySizeException`. And a `catch (Exception e)` would catch almost everything.

## The order of the catches

That's why, when there are several `catch`es, the **more specific types go first**. If the general one came first, it would take everything and the following ones would never be reached:

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            Integer.parseInt("x");
        } catch (Exception e) {
            System.out.println("General");
        } catch (NumberFormatException e) {       // unreachable
            System.out.println("Format");
        }
    }
}
```

It doesn't compile: `exception NumberFormatException has already been caught`. The compiler detects the dead `catch`. The other way round, first `NumberFormatException` and then `Exception`, is correct.

## Checked and unchecked

Here is the big difference between branches of the tree:

| | Unchecked | Checked |
| --- | --- | --- |
| Classes | `RuntimeException`, `Error` and their subclasses | All the other subclasses of `Exception` |
| Does the compiler force you to handle them? | **No** | **Yes** |
| What they usually indicate | A programming error | An external problem that can happen even if the code is right |
| Examples | `NullPointerException`, `ArithmeticException`, `IndexOutOfBounds` | `IOException`, `FileNotFoundException`, `SQLException`, `InterruptedException` |

The idea is this:

- **Unchecked** ones are due to faults in your code: a miscalculated index, an uninitialised reference. The solution isn't to catch them, but to **fix the code**. That's why the compiler doesn't insist.
- **Checked** ones are due to things you don't control: the disk is full, the file doesn't exist, the network goes down. They can happen even if your program is perfect, so the compiler **forces you to think about them**.

## What the compiler demands

If you call a method that can throw a checked exception, you have two options, and the compiler won't let you go on without choosing one:

1. **Catch it** with `try-catch`.
2. **Declare** that your method can also throw it, with `throws` (you'll see it in the next lesson).

`Thread.sleep`, which pauses the program, throws the checked exception `InterruptedException`:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Wait...");
        Thread.sleep(500);
        System.out.println("Go!");
    }
}
```

It doesn't compile: `unreported exception InterruptedException; must be caught or declared to be thrown`. With `try-catch` it does:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Wait...");
        try {
            Thread.sleep(500);
        } catch (InterruptedException e) {
            System.out.println("I was interrupted");
        }
        System.out.println("Go!");
    }
}
```

The same will happen to you in the unit on files with `IOException`: anything that reads or writes to disk can fail, and Java won't let you forget it.

## How to know what a method throws

The documentation of each method (the Javadoc) lists its exceptions in the *Throws* section. In the development environment, you'll see it when hovering over a method. And if it is checked and you don't handle it, the compiler will tell you.

## Catching Exception?

Catching `Exception` wholesale is tempting, but it is usually a mistake: it also traps the unchecked ones, which point to programming faults you should see and fix. Catch the specific types you expect. `catch (Exception e)` makes sense in very specific places, like the top level of a program, to log any unexpected failure before ending.

> **Watch out:** `Error` doesn't inherit from `Exception`, so `catch (Exception e)` doesn't catch a `StackOverflowError`. And it's good that it doesn't: you shouldn't try to recover from something like that.

> **Moka:** If the compiler forces you to handle an exception, it isn't bothering you: it is reminding you that the outside world fails, and asking you what you want to do when it does.
