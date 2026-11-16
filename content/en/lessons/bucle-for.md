A great many loops follow the same pattern: a counter that starts at a value, goes up one by one and stops when it reaches a limit. For that case there is a loop that brings the three ingredients together in a single line: `for`.

## Anatomy of a for loop

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println("Lap " + i);
        }
    }
}
```

Inside the parentheses there are three parts separated by semicolons:

| Part | In the example | When it runs |
| --- | --- | --- |
| **Initialisation** | `int i = 1` | Just once, at the start |
| **Condition** | `i <= 5` | Before each lap; if it is false, the loop ends |
| **Update** | `i++` | At the end of each lap |

It is exactly the same as this `while`, but with everything visible in the header:

```java
int i = 1;
while (i <= 5) {
    System.out.println("Lap " + i);
    i++;
}
```

The variable `i` (for *index*) only exists inside the `for`: its scope is the loop.

## Counting in other ways

The update doesn't have to be `i++`. You can count backwards, in twos or however you need:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 10; i >= 0; i -= 2) {
            System.out.print(i + " ");
        }
        System.out.println();

        for (int i = 1; i <= 100; i *= 3) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

## Starting at 0 or at 1

Programmers usually count from zero. These two loops do **the same ten laps**:

```java
for (int i = 0; i < 10; i++) { ... }    // i is 0, 1, 2 ... 9
for (int i = 1; i <= 10; i++) { ... }   // i is 1, 2, 3 ... 10
```

The form `i = 0; i < n` is the most common one (and it will be essential when you get to arrays). The important thing is not to mix them: `i = 0; i <= 10` does **eleven** laps. That mistake, doing one lap too many or too few, is so common that it has a name: the **off-by-one error**.

## Using the counter inside the loop

The counter doesn't just count laps: it is one more piece of data to work with. The multiplication table of a number is obtained by multiplying it by the counter:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int number = keyboard.nextInt();

        for (int i = 1; i <= 10; i++) {
            System.out.println(number + " x " + i + " = " + number * i);
        }
    }
}
```
```stdin
7
```

## A limit chosen by the user

The limit can be a variable. That way the same loop works for any amount:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 1; i <= n; i++) {
            if (i % 3 == 0) {
                System.out.println(i + " is a multiple of 3");
            }
        }
    }
}
```
```stdin
10
```

Any statement can go inside a loop: an `if`, a `switch`, another loop...

## for or while?

Any loop can be written either way. The choice is a matter of clarity:

| Situation | Loop |
| --- | --- |
| You know how many laps to do (or there is a clear counter) | `for` |
| It repeats while a condition holds, with no obvious counter | `while` |
| The block must run at least once | `do-while` |

> **Watch out:** Don't change the counter inside the body of a `for`. The update is in the header; if you also touch it inside, the loop does things nobody expects when reading it.

> **Moka:** To check a `for`, ask yourself what the counter is on the **first** lap, what it is on the **last** one and how many laps there are in between. Off-by-one errors live in those three numbers.
