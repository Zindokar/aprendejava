`String` is, by far, the class you are going to use most. You have been writing texts in quotes since the first lesson; now it's time to really get to know it: how two texts are compared, how parts are searched for and extracted, and why a `String` never changes.

## Characters with a position

A `String` is a sequence of characters numbered **from 0**. The last one is at position `length() - 1`:

```text
 J   a   v   a
 0   1   2   3        length() = 4
```

```java-run
public class Main {
    public static void main(String[] args) {
        String word = "Java";

        System.out.println(word.length());
        System.out.println(word.charAt(0));
        System.out.println(word.charAt(word.length() - 1));

        for (int i = 0; i < word.length(); i++) {
            System.out.println(i + ": " + word.charAt(i));
        }
    }
}
```

Asking for a position that doesn't exist (`word.charAt(4)`) stops the program with a `StringIndexOutOfBoundsException`.

## Comparing texts: equals, never ==

It is **the** classic Java mistake. With objects, `==` compares references ("are they the same object?"), not the contents. To find out whether two texts have the same characters you must use **`equals`**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String answer = keyboard.nextLine();

        System.out.println(answer == "yes");
        System.out.println(answer.equals("yes"));
        System.out.println(answer.equalsIgnoreCase("YES"));
    }
}
```
```stdin
yes
```

The `==` gives `false` even though the user typed exactly `yes`: the text that was read and the literal are two different objects. `equalsIgnoreCase` compares without distinguishing uppercase from lowercase.

> **Watch out:** Sometimes `==` between two `String`s "works" (for example, between two equal literals, which Java reuses). Don't trust it: it is a coincidence of the implementation. To compare texts, **always `equals`**.

To sort alphabetically there is `compareTo`, which returns a negative number, zero or a positive number depending on whether the first text comes before, is equal or comes after:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("ana".compareTo("luis"));   // negative: "ana" comes first
        System.out.println("luis".compareTo("ana"));   // positive
        System.out.println("ana".compareTo("ana"));    // zero
    }
}
```

## Searching inside a text

| Method | Returns |
| --- | --- |
| `contains("va")` | `true` if the text contains that fragment |
| `startsWith("Ja")`, `endsWith("va")` | Whether it starts or ends like that |
| `indexOf("a")` | The position of the **first** occurrence, or `-1` if it isn't there |
| `lastIndexOf("a")` | The position of the **last** occurrence, or `-1` |
| `isEmpty()` | `true` if its length is 0 |
| `isBlank()` | `true` if it is empty or only has spaces |

```java-run
public class Main {
    public static void main(String[] args) {
        String email = "ada@example.com";

        System.out.println(email.contains("@"));
        System.out.println(email.indexOf("@"));
        System.out.println(email.indexOf("#"));
        System.out.println(email.endsWith(".com"));
    }
}
```

## Extracting parts: substring

`substring(start, end)` returns the fragment that goes from position `start` **included** up to `end` **not included**. With a single argument it goes to the end:

```java-run
public class Main {
    public static void main(String[] args) {
        String email = "ada@example.com";
        int at = email.indexOf("@");

        String user = email.substring(0, at);
        String domain = email.substring(at + 1);

        System.out.println(user);
        System.out.println(domain);
    }
}
```

A trick to avoid mistakes: the length of the result is always `end - start`.

## Methods that "transform"

| Method | Result for `"  Hello World  "` |
| --- | --- |
| `toUpperCase()` | `"  HELLO WORLD  "` |
| `toLowerCase()` | `"  hello world  "` |
| `trim()` | `"Hello World"` (without spaces at the ends) |
| `replace("o", "0")` | `"  Hell0 W0rld  "` |
| `repeat(2)` | The text twice in a row |

You can also split a text with `split`, which returns its parts in an array, and join texts with `String.join`:

```java-run
public class Main {
    public static void main(String[] args) {
        String line = "apple,pear,grape";
        String[] fruits = line.split(",");

        System.out.println(fruits.length);
        System.out.println(fruits[0]);
        System.out.println(String.join(" + ", fruits));
    }
}
```

## Strings are immutable

Notice that I wrote "transform" in quotes. A `String`, once created, **never changes**: it is **immutable**. No method changes the original text; they all return a **new** `String`.

```java-run
public class Main {
    public static void main(String[] args) {
        String name = "ada";

        name.toUpperCase();            // the result is lost
        System.out.println(name);

        name = name.toUpperCase();     // the new String is kept
        System.out.println(name);
    }
}
```

The first call does nothing useful: it creates `"ADA"` and throws it away. To "change" a text you have to **assign the result** to the variable.

## Building texts: StringBuilder

Since each concatenation creates a new `String`, building a long text inside a loop with `+=` generates thousands of intermediate objects. That's what **`StringBuilder`** is for: a **mutable** text designed to be modified step by step:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

        for (int i = 1; i <= 5; i++) {
            sb.append(i).append(" ");
        }

        String result = sb.toString();
        System.out.println(result);
    }
}
```

`append` accepts any type and returns the `StringBuilder` itself, which is why it can be chained. At the end, `toString()` delivers the final `String`.

## Texts and numbers

- From number to text: `String.valueOf(42)` or, shorter, `"" + 42`.
- From text to number: `Integer.parseInt("42")`, `Double.parseDouble("3.5")`.
- With a format: `String.format("%.2f", 3.14159)` works like `printf`, but it **returns** the text instead of printing it.

> **Moka:** Two sentences to burn into your memory: "texts are compared with `equals`" and "`String` methods don't change the text, they return another one". Between them they explain half of the faults in programs that handle text.
