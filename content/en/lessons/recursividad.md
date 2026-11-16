A method can call other methods. And itself? Also. A method that calls itself is a **recursive** method, and the technique, **recursion**, lets you solve in very few lines problems that are convoluted with loops.

## The idea

Recursion consists of solving a problem by reducing it to **a smaller version of the same problem**. Think of a queue at the cinema: to find out your position, you ask the person in front what theirs is and add one. They do the same with the person in front of them... until you get to the first one, who doesn't ask anybody: they know they are number 1.

There you have the two pieces of every recursive method:

- The **base case**: a situation so simple that it is solved directly, with no more calls (the first person in the queue).
- The **recursive case**: the method calls itself with a **smaller** problem, which gets closer to the base case.

## A first example

A countdown without loops:

```java-run
public class Main {
    public static void main(String[] args) {
        countdown(5);
    }

    static void countdown(int n) {
        if (n == 0) {                    // base case
            System.out.println("Liftoff!");
        } else {                         // recursive case
            System.out.println(n);
            countdown(n - 1);
        }
    }
}
```

Each call prints its number and hands the remaining work to a call with `n - 1`. When `n` reaches 0, the chain stops.

## The factorial

The canonical example. The factorial of `n` is defined mathematically in a recursive way:

- `0! = 1` (base case)
- `n! = n × (n − 1)!` (recursive case)

The code is a literal translation of the definition:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(factorial(5));
    }

    static long factorial(int n) {
        if (n == 0) {
            return 1;
        }
        return n * factorial(n - 1);
    }
}
```

## How it runs: the call stack

To calculate `factorial(3)`, Java needs `factorial(2)`; for that one, `factorial(1)`; and for that one, `factorial(0)`. Each call is left **waiting** until the next one finishes, and each one has **its own local variables** (its own `n`). Java stacks them on the **call stack**:

| Step | What happens |
| --- | --- |
| 1 | `factorial(3)` needs `factorial(2)` and waits |
| 2 | `factorial(2)` needs `factorial(1)` and waits |
| 3 | `factorial(1)` needs `factorial(0)` and waits |
| 4 | `factorial(0)` is the base case: it returns **1** |
| 5 | `factorial(1)` returns 1 × 1 = **1** |
| 6 | `factorial(2)` returns 2 × 1 = **2** |
| 7 | `factorial(3)` returns 3 × 2 = **6** |

There is a journey **down** (the calls are stacked) and one **back up** (they are resolved in reverse order). This program makes it visible:

```java-run
public class Main {
    public static void main(String[] args) {
        downAndUp(3);
    }

    static void downAndUp(int n) {
        if (n == 0) {
            System.out.println("-- base case --");
            return;
        }
        System.out.println("Down: " + n);
        downAndUp(n - 1);
        System.out.println("Up: " + n);
    }
}
```

What comes **before** the recursive call runs on the way down; what comes **after**, on the way back up.

## No base case: StackOverflowError

If the method has no base case, or the calls don't get closer to it, the recursion never ends. But unlike an infinite loop, each call takes up memory on the stack, and the stack runs out:

```java-run
public class Main {
    public static void main(String[] args) {
        infinite(1);
    }

    static void infinite(int n) {
        infinite(n + 1);
    }
}
```

The program stops with a `StackOverflowError`: the stack has overflowed.

> **Watch out:** Before accepting a recursive method, check two things: that it **has a base case** and that **each call gets closer to it**. `factorial(n + 1)` or `factorial(n)` don't get closer to anything.

## More examples

**Adding the digits of a number**: the sum of the digits of 472 is 2 plus the sum of the digits of 47.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(sumDigits(472));
    }

    static int sumDigits(int n) {
        if (n < 10) {
            return n;
        }
        return n % 10 + sumDigits(n / 10);
    }
}
```

**The Fibonacci sequence** (1, 1, 2, 3, 5, 8, 13...): each term is the sum of the two previous ones. Here there are **two** recursive calls:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            System.out.print(fibonacci(i) + " ");
        }
        System.out.println();
    }

    static int fibonacci(int n) {
        if (n <= 2) {
            return 1;
        }
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}
```

## Recursion or loop?

Everything done with recursion can be done with loops, and vice versa. Which one should you choose?

| | Loop (iterative) | Recursive |
| --- | --- | --- |
| Memory | Little | One stack entry per call |
| Speed | Usually higher | Extra cost for each call |
| Clarity | Better for simple repetitions | Better when the problem is recursive by nature |

The recursive `fibonacci` above is elegant but very inefficient: it calculates the same values over and over again (try `fibonacci(45)`). The factorial or a sum are written just as well with a `for`. Recursion shines later on, with structures that are recursive themselves: folders containing folders, trees, "divide and conquer" sorting algorithms.

> **Moka:** To write a recursive method, don't try to follow all the calls in your head. Trust it: assume the method **already works** for the small problem and use it to solve the big one. It is a leap of faith, but it works.
