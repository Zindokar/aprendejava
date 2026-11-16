Real decisions rarely depend on a single check: "if they are an adult **and** have a ticket", "if it is Saturday **or** Sunday". In this lesson you will combine conditions with the logical operators and meet the ternary operator, a miniature `if-else`.

## Compound conditions

You already know the logical operators `&&` (AND), `||` (OR) and `!` (NOT). Inside an `if` they let you replace nested conditionals with a single condition:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int age = keyboard.nextInt();
        boolean hasTicket = keyboard.nextBoolean();

        if (age >= 18 && hasTicket) {
            System.out.println("Come in");
        } else {
            System.out.println("You can't come in");
        }
    }
}
```
```stdin
20 true
```

## Checking a range

In maths you write `0 <= mark <= 10`. In Java that **doesn't compile**: you have to split it into two comparisons joined with `&&`.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();

        if (mark >= 0 && mark <= 10) {
            System.out.println("Valid mark");
        } else {
            System.out.println("Mark out of range");
        }
    }
}
```
```stdin
11
```

To check that a value is **outside** the range you use `||`: `mark < 0 || mark > 10`.

## Negating a condition: De Morgan's laws

Negating a compound condition is tricky. "Not (it's a holiday **and** it's raining)" is not the same as "it's not a holiday **and** it's not raining". **De Morgan's laws** tell you how to do it: negate each part and swap the operator.

| Condition | Its negation |
| --- | --- |
| `a && b` | `!a \|\| !b` |
| `a \|\| b` | `!a && !b` |
| `x >= 0 && x <= 10` | `x < 0 \|\| x > 10` |

And remember that the opposite of `>` is `<=` (not `<`), and the opposite of `>=` is `<`.

```java-run
public class Main {
    public static void main(String[] args) {
        int x = 15;
        System.out.println(!(x >= 0 && x <= 10));
        System.out.println(x < 0 || x > 10);
    }
}
```

## Short-circuit evaluation

`&&` and `||` evaluate from left to right and **stop as soon as they know the result**. Besides saving work, this lets you guard dangerous operations:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int total = keyboard.nextInt();
        int people = keyboard.nextInt();

        if (people != 0 && total / people >= 10) {
            System.out.println("Each gets 10 or more");
        } else {
            System.out.println("Each gets less than 10 (or there is nobody)");
        }
    }
}
```
```stdin
50 0
```

If `people` is 0, the first part is already false and the division **is not even attempted**. With the order reversed (`total / people >= 10 && people != 0`) the program would stop with an `ArithmeticException`.

## Named boolean variables

When a condition grows, store it in parts in `boolean` variables with good names. The `if` then reads almost like a sentence:

```java
boolean isWeekend = day == 6 || day == 7;
boolean isOnHoliday = month == 8;

if (isWeekend || isOnHoliday) {
    System.out.println("No school today");
}
```

> **Watch out:** Don't write `if (isWeekend == true)`. The variable is already a `boolean`: `if (isWeekend)` is enough. And for the opposite, `if (!isWeekend)`.

## The ternary operator

The **ternary operator** chooses between two values depending on a condition. It has three parts: `condition ? valueIfTrue : valueIfFalse`.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();

        String result = mark >= 5 ? "Pass" : "Fail";
        System.out.println(result);

        int a = 7, b = 12;
        int larger = a > b ? a : b;
        System.out.println("The larger is " + larger);
    }
}
```
```stdin
4
```

It is an **expression**: it produces a value, so it can be used in an assignment or directly inside a `println`. It is very handy for choosing a simple value, for example a singular or a plural:

```java
System.out.println(points + (points == 1 ? " point" : " points"));
```

> **Moka:** The ternary is for **choosing a value**, not for replacing every `if`. If you find yourself nesting one ternary inside another, go back to `if-else`: the compiler understands it, but your teammates won't.
