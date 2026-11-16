**FizzBuzz** is a children's game for learning division, and also one of the most famous programming tests: many companies use it in their interviews to check that someone can really program. It looks trivial, but it requires combining loops, conditions and the modulo operator properly.

## The rules

You count from 1 up to a number *n*, saying each number aloud, unless:

- If the number is a multiple of **3**, you say **Fizz** instead of the number.
- If it is a multiple of **5**, you say **Buzz**.
- If it is a multiple of **both 3 and 5**, you say **FizzBuzz**.

From 1 to 15:

```text
1  2  Fizz  4  Buzz  Fizz  7  8  Fizz  Buzz  11  Fizz  13  14  FizzBuzz
```

## The trap

The most common mistake is to check the conditions in the order they are stated:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            if (i % 3 == 0) {
                System.out.println("Fizz");
            } else if (i % 5 == 0) {
                System.out.println("Buzz");
            } else if (i % 3 == 0 && i % 5 == 0) {
                System.out.println("FizzBuzz");      // it never gets here
            } else {
                System.out.println(i);
            }
        }
    }
}
```

Can you see what happens with 15? Think about what order the comparisons should go in before you dive into the exercises.

## What you practise

- The modulo operator `%` to find out whether a number is a multiple of another (unit 1).
- `if` / `else if` and the **order** of the conditions (unit 2).
- `for` loops (unit 2).
- In the second exercise, generalising the problem with lists (unit 9) or arrays (unit 5).

> **Moka:** If you get it right first time, try solving it without writing `% 15` or `&&`. There are at least two ways.
