A chain of `else if` that compares **the same variable** against a list of fixed values is hard to read and even harder to write. For that specific case Java has a dedicated structure: `switch`.

## switch with arrows

Since Java 14 there is a modern form of `switch`, with arrows `->`. The expression in parentheses is evaluated and **only** the case (`case`) whose value matches is run:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int day = keyboard.nextInt();

        switch (day) {
            case 1 -> System.out.println("Monday");
            case 2 -> System.out.println("Tuesday");
            case 3 -> System.out.println("Wednesday");
            case 4 -> System.out.println("Thursday");
            case 5 -> System.out.println("Friday");
            case 6, 7 -> System.out.println("Weekend");
            default -> System.out.println("Invalid day");
        }
    }
}
```
```stdin
3
```

Three details:

- A `case` can group **several values** separated by commas (`case 6, 7`).
- `default` is the "everything else" case, like the final `else`. It is optional, but it is a good idea to include it.
- If a case needs more than one statement, they are wrapped in braces: `case 1 -> { ...; ...; }`.

## What you can switch on

The expression of a `switch` can be an integer (`int`, `byte`, `short`), a `char`, a `String` or an enumerated type (you will see them later). A `double`, a `boolean` or a condition like `mark >= 5` are **not** allowed: `switch` compares against specific values, not ranges.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String command = keyboard.next();

        switch (command) {
            case "north" -> System.out.println("You walk towards the forest");
            case "south" -> System.out.println("You go back to the village");
            case "east", "west" -> System.out.println("There is a wall");
            default -> System.out.println("I don't understand that command");
        }
    }
}
```
```stdin
north
```

## switch as an expression

The arrow `switch` can **return a value**, which is stored in a variable. In that case it ends with a semicolon and must cover every possible value (that's why it needs `default`):

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int month = keyboard.nextInt();

        int days = switch (month) {
            case 2 -> 28;
            case 4, 6, 9, 11 -> 30;
            default -> 31;
        };

        System.out.println("Month " + month + " has " + days + " days");
    }
}
```
```stdin
4
```

Compare it with what you would do with `if`: declare the variable, three blocks and three assignments. When what you want is to **choose a value**, the `switch` expression is the clearest way.

## The classic switch and break

In older code (and in many exams) you will see the classic form, with colons:

```java-run
public class Main {
    public static void main(String[] args) {
        int option = 2;

        switch (option) {
            case 1:
                System.out.println("One");
                break;
            case 2:
                System.out.println("Two");
            case 3:
                System.out.println("Three");
                break;
            default:
                System.out.println("Other");
        }
    }
}
```

Run it: it prints "Two" **and** "Three". In the classic `switch`, once execution enters a `case` it **keeps going down** through the following cases until it finds a `break`. This is called *fall-through*, and forgetting a `break` is one of the most classic Java mistakes.

> **Watch out:** In the classic `switch` every case must end with `break`, unless you want the fall-through on purpose. The arrow form doesn't have this problem: use it whenever you write new code.

## switch or if?

| Situation | Best choice |
| --- | --- |
| Compare a variable with specific values (menu, day, month, letter) | `switch` |
| Ranges (`mark >= 5`), conditions with `&&` or `\|\|`, decimals | `if` / `else if` |
| Only two cases | `if` / `else` |

> **Moka:** If you catch yourself writing `if (x == 1) ... else if (x == 2) ... else if (x == 3) ...`, that code is screaming for a `switch`.
