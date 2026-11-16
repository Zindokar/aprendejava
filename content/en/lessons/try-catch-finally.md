Some exceptions can be avoided by checking the data beforehand, as you did in the previous lesson. But others can't: you can't know whether the user will type a number until you try to read it, or whether a file will be available until you open it. For those situations, Java lets you **try** something and **catch** the exception if it occurs.

## try and catch

The code that may fail goes into a **`try`** block. Right after it, a **`catch`** block says what to do if an exception of a particular type occurs:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] inputs = { "42", "hello", "7" };

        for (String in : inputs) {
            try {
                int n = Integer.parseInt(in);
                System.out.println("Twice " + n + " is " + n * 2);
            } catch (NumberFormatException ex) {
                System.out.println("'" + in + "' is not a number");
            }
        }
        System.out.println("End");
    }
}
```

How it runs:

- If the `try` ends without problems, the `catch` **is skipped**.
- If an exception of the given type occurs, the rest of the `try` **is abandoned** and the `catch` runs.
- In both cases, the program **continues** after the block. It no longer dies.

## The exception object

The `catch` receives the exception as a parameter (here `ex`). It is an object with useful methods:

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            int[] data = new int[3];
            data[10] = 1;
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("Message: " + ex.getMessage());
            System.out.println("Full: " + ex);
        }
    }
}
```

| Method | What it returns |
| --- | --- |
| `getMessage()` | The detail message |
| `toString()` | The type and the message |
| `printStackTrace()` | Prints the full trace (on the error output) |

## Reading numbers safely

The most common use in console programs: asking for the value again until it is valid.

```java-run
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int age = 0;
        boolean valid = false;

        while (!valid) {
            System.out.print("Age: ");
            try {
                age = keyboard.nextInt();
                valid = true;
            } catch (InputMismatchException ex) {
                System.out.println("That isn't a number.");
                keyboard.next();                // discard what was mistyped
            }
        }
        System.out.println("You are " + age + " years old");
    }
}
```
```stdin
twenty
20
```

Notice `keyboard.next()` inside the `catch`: when `nextInt()` fails, it **doesn't consume** the wrong text. If you don't discard it, the next `nextInt()` finds it again and the loop never ends.

## Several catches

The same `try` can be followed by **several `catch`es**, one for each type of exception you want to handle differently:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] cases = { "4", "0", "x", "9" };
        int[] table = { 100, 200, 300 };

        for (String c : cases) {
            try {
                int i = Integer.parseInt(c);
                System.out.println(table[i] / i);
            } catch (NumberFormatException ex) {
                System.out.println(c + ": not a number");
            } catch (ArithmeticException ex) {
                System.out.println(c + ": division by zero");
            } catch (ArrayIndexOutOfBoundsException ex) {
                System.out.println(c + ": that position doesn't exist");
            }
        }
    }
}
```

**Only the first one** matching the exception's type runs. If none matches, the exception keeps going up, as if there were no `try`.

When several types are handled the same way, they can be grouped in a single `catch` with `|`:

```java
catch (NumberFormatException | ArithmeticException ex) {
    System.out.println("Invalid value");
}
```

## finally

A **`finally`** block **always** runs when leaving the `try`: whether there is an exception or not, whether it is caught or not, and even if there is a `return` inside.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(divide(10, 2));
        System.out.println(divide(10, 0));
    }

    static String divide(int a, int b) {
        try {
            return "Result: " + a / b;
        } catch (ArithmeticException ex) {
            return "Can't divide";
        } finally {
            System.out.println("(end of the division " + a + "/" + b + ")");
        }
    }
}
```

It is used for **clean-up** code: closing a file, releasing a connection, leaving an object in a consistent state. Whatever goes in `finally` happens no matter what.

The valid combinations are `try-catch`, `try-finally` and `try-catch-finally`. A `try` on its own, without either of the others, doesn't compile.

## What not to do

```java
try {
    // ...
} catch (Exception ex) {
    // nothing
}
```

An empty `catch` **swallows** the error: the program carries on as if nothing had happened, with wrong data, and nobody finds out. It is one of the worst mistakes you can make, because it turns a visible error into an invisible one. If you catch an exception, do something with it: warn, retry, use a sensible default value.

Don't use `try-catch` either for what can be checked with an `if`. Catching `ArrayIndexOutOfBoundsException` instead of checking the index, or `NullPointerException` instead of checking whether something is `null`, hides programming errors instead of fixing them.

> **Watch out:** Variables declared inside the `try` only exist inside it. If you need them afterwards (like `age` in the example), declare them before the block.

> **Moka:** Catch an exception only where you know what to do with it. If you don't know how to fix it there, let it go up to someone who does.
