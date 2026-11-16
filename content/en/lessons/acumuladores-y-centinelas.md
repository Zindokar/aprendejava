Loops are mainly used to **process data**: adding up a list of prices, counting how many students pass, finding the highest mark. Almost all of those programs are built by combining a few **patterns** that are worth recognising at first sight.

## Counters and accumulators

A **counter** is a variable that goes up by one every time something happens. An **accumulator** keeps adding (or multiplying) values. Both are initialised **before** the loop and updated **inside** it:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();

        int sum = 0;        // accumulator
        int passed = 0;     // counter

        for (int i = 0; i < amount; i++) {
            int mark = keyboard.nextInt();
            sum += mark;
            if (mark >= 5) {
                passed++;
            }
        }

        System.out.println("Sum: " + sum);
        System.out.println("Passed: " + passed);
    }
}
```
```stdin
4
7 3 9 5
```

The initial value depends on the operation: an accumulator for **sums** starts at `0`; one for **products**, at `1` (if it started at 0, the result would always be 0).

> **Watch out:** If you declare the accumulator **inside** the loop, it is reset on every lap and never accumulates anything. It is one of the most common mistakes.

## The average

With an accumulator and the number of values you can calculate the average. Remember to convert to `double` to avoid an integer division:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();
        int sum = 0;

        for (int i = 0; i < amount; i++) {
            sum += keyboard.nextInt();
        }

        double average = (double) sum / amount;
        System.out.printf("Average: %.2f%n", average);
    }
}
```
```stdin
3
7 8 10
```

## Maximum and minimum

To find the largest of a series you keep "the largest seen so far" and compare it with each new value. The trick is in the initial value: the safest option is to start with **the first value**.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();

        int maximum = keyboard.nextInt();   // the first value

        for (int i = 1; i < amount; i++) {
            int value = keyboard.nextInt();
            if (value > maximum) {
                maximum = value;
            }
        }

        System.out.println("Maximum: " + maximum);
    }
}
```
```stdin
5
-8 -3 -12 -5 -9
```

If you initialised `maximum = 0`, with this input of negative numbers the program would answer `0`, a value that is not even in the list. The loop starts at `i = 1` because the first value has already been read.

## Sentinels: reading until a signal

Often you don't know how many values are going to arrive. The solution is to agree on a **sentinel value**: a special value that is not valid as real data and means "that's it". For example, adding numbers until a `0` arrives:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int sum = 0;

        int number = keyboard.nextInt();   // priming read
        while (number != 0) {
            sum += number;
            number = keyboard.nextInt();   // next read
        }

        System.out.println("Sum: " + sum);
    }
}
```
```stdin
5 10 20 0
```

This scheme is called a **priming read**: you read once before the loop and again at the end of each lap. That way the condition always checks a value that has just been read, and the sentinel is never processed.

## Flags

A **flag** is a `boolean` that remembers whether something happened during the loop. It starts as `false` and is set to `true` when it happens:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        boolean hasNegatives = false;

        int number = keyboard.nextInt();
        while (number != 0) {
            if (number < 0) {
                hasNegatives = true;
            }
            number = keyboard.nextInt();
        }

        System.out.println(hasNegatives ? "There is a negative" : "All of them are positive");
    }
}
```
```stdin
4 8 -2 6 0
```

## Validating input

A robust program doesn't trust what it receives. The pattern for **validating** is to repeat the request while the value is wrong, warning about the error:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        int age = keyboard.nextInt();
        while (age < 0 || age > 120) {
            System.out.println("Invalid age, try again");
            age = keyboard.nextInt();
        }

        System.out.println("Age recorded: " + age);
    }
}
```
```stdin
-5 300 42
```

It is a priming read again: the `while` condition is exactly the "wrong value" one.

> **Moka:** Counter, accumulator, maximum, sentinel, flag and validation. With these six patterns you can solve most loop problems; the hard part isn't writing them, but recognising which one each task is asking for.
