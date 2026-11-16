Any statement can go inside a loop, including **another loop**. Nested loops are the tool for working with anything that has rows and columns: tables, boards, combinations. In this lesson you will also see two statements that change the normal flow of a loop: `break` and `continue`.

## A loop inside another

For **each** lap of the outer loop, the inner loop does **all** of its laps:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int row = 1; row <= 3; row++) {
            for (int column = 1; column <= 4; column++) {
                System.out.print("(" + row + "," + column + ") ");
            }
            System.out.println();
        }
    }
}
```

The empty `println()` goes **outside** the inner loop but **inside** the outer one: it starts a new line at the end of each row. In total the `print` runs 3 × 4 = 12 times. Think of a clock: for every turn of the hour hand, the minute hand does a full turn.

## Drawing with loops

The outer loop decides how many rows there are; the inner one, what is drawn on each. If the limit of the inner loop **depends on the row**, the shape is no longer a rectangle:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int row = 1; row <= 5; row++) {
            for (int i = 1; i <= row; i++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}
```

On row 1 the inner loop does one lap; on row 2, two; and so on.

## Multiplication tables

The tables from 1 to 3, each one with its ten lines:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int table = 1; table <= 3; table++) {
            System.out.println("Table of " + table);
            for (int i = 1; i <= 10; i++) {
                System.out.println("  " + table + " x " + i + " = " + table * i);
            }
        }
    }
}
```

> **Watch out:** Each loop needs **its own** control variable. If you use `i` in both, the inner one messes up the outer one's count. Use meaningful names (`row`, `column`) or the classic pair `i`, `j`.

## break: leaving the loop

`break` ends the loop **immediately**, even if the condition is still true. It is used to stop searching as soon as you find what you wanted. What is the first divisor of a number (other than 1)?

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int number = keyboard.nextInt();

        for (int i = 2; i <= number; i++) {
            if (number % i == 0) {
                System.out.println("The first divisor of " + number + " is " + i);
                break;
            }
        }
    }
}
```
```stdin
91
```

Without the `break` every divisor would be printed, not just the first one.

## continue: skipping to the next lap

`continue` doesn't leave the loop: it **abandons the current lap** and goes straight to the next one (in a `for`, running the update first).

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 3 == 0) {
                continue;
            }
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

The multiples of 3 are not printed because the `continue` skips the `print`.

## break and continue in nested loops

Both statements affect **only the innermost loop** that contains them. A `break` in the inner loop doesn't stop the outer one:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int row = 1; row <= 3; row++) {
            for (int column = 1; column <= 5; column++) {
                if (column == 3) {
                    break;
                }
                System.out.print(column + " ");
            }
            System.out.println("<- end of row " + row);
        }
    }
}
```

## In moderation

`break` and `continue` break the rule that a loop ends when its condition is false, and a loop with several exit points is harder to understand. There is almost always an equally clear alternative: an `if` that wraps the code instead of a `continue`, or a more complete condition instead of a `break`.

> **Moka:** Rule of thumb: one `break` to stop searching is perfectly reasonable. Three `break`s and two `continue`s in the same loop are a sign that it needs rethinking.
