With sequences and conditionals you can already make decisions. You are missing the third basic structure of any program: **repetition**. A **loop** runs a block of code several times while a condition holds.

## The while loop

`while` checks the condition and, if it is true, runs the block; then it **checks it again**, and so on until it becomes false:

```java-run
public class Main {
    public static void main(String[] args) {
        int counter = 1;

        while (counter <= 5) {
            System.out.println("Lap " + counter);
            counter++;
        }

        System.out.println("End");
    }
}
```

Every well-built loop has three ingredients:

1. **Initialisation**: a variable with its starting value (`int counter = 1`).
2. **Condition**: the question that decides whether there is another lap (`counter <= 5`).
3. **Update**: something inside the loop that brings the condition closer to being false (`counter++`).

Each run of the block is called an **iteration**.

## The infinite loop

If you forget the update, the condition never changes and the loop never ends. This is the famous **infinite loop**. Run this example: the playground will stop it for you as soon as it sees it won't stop printing.

```java-run
public class Main {
    public static void main(String[] args) {
        int counter = 1;

        while (counter <= 5) {
            System.out.println("Lap " + counter);
        }
    }
}
```

Add `counter++;` inside the loop to fix it.

> **Watch out:** A semicolon after the condition, `while (counter <= 5);`, creates a loop with an empty body. If the condition is true, the program stays there forever without printing anything.

## When you don't know how many laps there will be

`while` shines when the number of repetitions **is not known in advance**: it depends on a calculation or on what the user types. How many times do you have to double an amount to go over a million?

```java-run
public class Main {
    public static void main(String[] args) {
        int amount = 1;
        int times = 0;

        while (amount <= 1_000_000) {
            amount *= 2;
            times++;
        }

        System.out.println("You have to double it " + times + " times");
        System.out.println("You reach " + amount);
    }
}
```

Note that `while` checks the condition **before** each lap. If it is false from the start, the block does not run **even once**.

## Going through the digits of a number

A classic: with `% 10` you get the last digit of a number and with `/ 10` you remove it. Repeating this while there is number left, you go through all its digits:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int number = keyboard.nextInt();
        int digits = 0;

        while (number > 0) {
            System.out.println("Digit: " + number % 10);
            number /= 10;
            digits++;
        }

        System.out.println("Total digits: " + digits);
    }
}
```
```stdin
4096
```

## The do-while loop

`do-while` is the same as `while` but it checks the condition **at the end**. As a result, the block runs **at least once**.

```java-run
public class Main {
    public static void main(String[] args) {
        int attempts = 0;

        do {
            attempts++;
            System.out.println("Attempt number " + attempts);
        } while (attempts < 3);
    }
}
```

Note the semicolon after the final `while`: here it is required.

Its typical use is **asking for a value until it is valid**: you have to ask at least once, and repeat only if it is wrong.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark;

        do {
            System.out.println("Enter a mark (0-10):");
            mark = keyboard.nextInt();
        } while (mark < 0 || mark > 10);

        System.out.println("Mark accepted: " + mark);
    }
}
```
```stdin
15
-2
8
```

The variable `mark` is declared **outside** the loop: if it were declared inside the `do` block, it would not exist in the `while` condition.

## while or do-while?

| Loop | The condition is checked | Minimum number of laps |
| --- | --- | --- |
| `while` | Before each lap | 0 |
| `do-while` | After each lap | 1 |

> **Moka:** Before writing a loop, answer two questions: "what has to happen for it to end?" and "which line makes that eventually happen?". If you can't find the second one, you have an infinite loop.
