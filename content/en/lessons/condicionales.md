Until now your programs always did the same thing: they ran every statement, one after another. A useful program has to **decide**: did the student pass or fail? Is there enough money in the account? Is the password correct? The statements that let a program decide are called **conditionals**.

## The if statement

`if` runs a block of code **only if** a condition is true. The condition goes in parentheses and must be a `boolean` expression:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();

        if (mark >= 5) {
            System.out.println("You passed");
        }

        System.out.println("End of the program");
    }
}
```
```stdin
7
```

Change the input to `3` and run it again: the message disappears, but the last line is still printed because it is **outside** the `if` block.

## if-else: two paths

With `else` you add the block that runs when the condition is false. One of the two always runs, never both:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int number = keyboard.nextInt();

        if (number % 2 == 0) {
            System.out.println(number + " is even");
        } else {
            System.out.println(number + " is odd");
        }
    }
}
```
```stdin
14
```

## else if: several cases

When there are more than two possibilities, you chain conditions with `else if`. Java checks them **in order** and runs only the block of the **first** one that is true; the rest are not even looked at:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();

        if (mark >= 9) {
            System.out.println("Outstanding");
        } else if (mark >= 7) {
            System.out.println("Very good");
        } else if (mark >= 5) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}
```
```stdin
8
```

Order matters. If the first condition were `mark >= 5`, a 10 would come out as "Pass", because that condition is already true and the chain ends there. The final `else` is optional: it catches everything that did not match any of the previous cases.

## Braces and indentation

If the block has a single statement, Java lets you leave out the braces. It is a bad idea:

```java
if (balance < 0)
    System.out.println("Account overdrawn");
    blockCard();   // this ALWAYS runs!
```

The indentation is misleading: without braces, the `if` only controls the first statement. **Always use braces**, even for a single line.

> **Watch out:** Don't put a semicolon after the condition: `if (mark >= 5);` is an `if` with an empty body, and the block that follows will always run. The compiler doesn't warn you.

## Nested conditionals

Inside an `if` block there can be another `if`. Each level adds one level of indentation:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int age = keyboard.nextInt();
        boolean hasTicket = keyboard.nextBoolean();

        if (age >= 18) {
            if (hasTicket) {
                System.out.println("Come in");
            } else {
                System.out.println("You need a ticket");
            }
        } else {
            System.out.println("Adults only");
        }
    }
}
```
```stdin
20 false
```

More than two or three levels of nesting make the code hard to read. In the lesson on compound conditions you will see how to flatten it with `&&` and `||`.

## Variable scope

A variable declared inside a block **only exists inside that block**. Outside its braces, the compiler doesn't know it:

```java-run
public class Main {
    public static void main(String[] args) {
        int mark = 8;

        if (mark >= 5) {
            String message = "Pass";
        }

        System.out.println(message);
    }
}
```

The error is fixed by declaring `message` **before** the `if` and assigning its value inside. The region where a variable is visible is called its **scope**.

> **Moka:** A trick for reading conditionals: read `if` as "if", `else if` as "otherwise, if" and `else` as "otherwise". If the sentence makes no sense out loud, neither does the condition.
