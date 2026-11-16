A program that works can, at the same time, be badly written: hundred-line methods, names that say nothing, the same code copied in five places. It works today, but each change costs more than the previous one and each fix breaks something else. **Refactoring** is the discipline of improving code without changing what it does.

## What refactoring is

**Refactoring** is modifying the **internal structure** of the code to make it easier to understand and change, **without altering its observable behaviour**. When you finish, the program does exactly the same as before, with the same inputs and outputs.

Refactoring isn't:

- **Fixing errors**: that changes the behaviour.
- **Adding features**: that changes it too.
- **Rewriting from scratch**: refactoring moves forward in small, safe steps.

Kent Beck sums it up in the metaphor of the **two hats**: either you're adding functionality, or you're refactoring, but never both at once.

## Why refactor

- Code is read many more times than it is written. If it is understood better, people work faster.
- It makes errors easier to find: clear code hides fewer defects.
- It reduces **technical debt**: the shortcuts taken to go fast which, like a debt, generate interest (each change costs more) until they are paid off.
- It prepares the code for the next change: very often, refactoring first makes adding the new thing trivial.

## When to refactor

- **Rule of three**: the first time you do something; the second, you duplicate it with some discomfort; the third, you refactor.
- **Before adding a feature**, if the current code makes it difficult.
- **When fixing an error**, if the code is hard to understand.
- **In code reviews** of your colleagues.
- As a step in the **TDD** cycle: red, green, refactor.

## The safety net: tests

How do you know you haven't changed the behaviour? With **automated tests** (unit 3). The process is:

1. Make sure there are tests and that they **pass**.
2. Make a **small** change.
3. Run the tests.
4. If they pass, carry on; if they fail, undo the last change.

Without tests, refactoring is risky. That's why IDEs offer **automatic** refactorings (rename, extract method, move…), which are safe because the IDE understands the code.

## Code smells

Martin Fowler called **code smells** the symptoms that code needs refactoring. They aren't errors (the code works), but signs of a design problem:

| Code smell | Symptom |
| --- | --- |
| **Duplicated code** | The same fragment, or nearly, in several places. A change forces you to modify all of them |
| **Long method** | A method that does many things and doesn't fit on the screen |
| **Large class** | A class with too many attributes and methods: it does too much |
| **Long parameter list** | Methods with five, six or more parameters |
| **Unclear names** | `x`, `aux`, `data2`, `doThing()` |
| **Magic numbers** | Unexplained literals: `if (state == 3)`, `price * 1.21` |
| **Comments explaining confusing code** | If what it does needs explaining, it's better to rewrite it so that it can be understood |
| **Repeated `switch` statements** | The same `switch` on a type in several places (polymorphism is missing) |
| **Feature envy** | A method that uses another class's data more than its own |
| **Data clumps** | The same three variables always travelling together (they should be a class) |
| **Dead code** | Code that never runs: unused methods, impossible branches |
| **Speculative generality** | Code prepared "just in case" for something that never came |

## An example

This method works, but it smells: it's long, it has a magic number, it repeats the calculation of the total and it mixes calculating with printing.

```java-run
public class Main {
    public static void main(String[] args) {
        String[] products = { "keyboard", "mouse", "monitor" };
        double[] prices = { 30, 15, 180 };
        int[] units = { 2, 3, 1 };
        printInvoice(products, prices, units, true);
    }

    static void printInvoice(String[] p, double[] pr, int[] u, boolean vip) {
        double t = 0;
        for (int i = 0; i < p.length; i++) {
            System.out.printf("%-10s %3d x %7.2f = %8.2f%n", p[i], u[i], pr[i], pr[i] * u[i]);
            t = t + pr[i] * u[i];
        }
        if (vip) {
            t = t - t * 0.1;
        }
        System.out.printf("Total: %.2f%n", t);
        System.out.printf("With VAT: %.2f%n", t * 1.21);
    }
}
```

And refactored, with **exactly the same output**:

```java-run
public class Main {
    static final double VIP_DISCOUNT = 0.10;
    static final double VAT = 0.21;

    public static void main(String[] args) {
        String[] products = { "keyboard", "mouse", "monitor" };
        double[] prices = { 30, 15, 180 };
        int[] units = { 2, 3, 1 };
        printInvoice(products, prices, units, true);
    }

    static void printInvoice(String[] products, double[] prices, int[] units, boolean isVip) {
        for (int i = 0; i < products.length; i++) {
            printLine(products[i], units[i], prices[i]);
        }
        double total = applyDiscount(subtotal(prices, units), isVip);
        System.out.printf("Total: %.2f%n", total);
        System.out.printf("With VAT: %.2f%n", total * (1 + VAT));
    }

    static void printLine(String product, int units, double price) {
        System.out.printf("%-10s %3d x %7.2f = %8.2f%n", product, units, price, price * units);
    }

    static double subtotal(double[] prices, int[] units) {
        double sum = 0;
        for (int i = 0; i < prices.length; i++) {
            sum += prices[i] * units[i];
        }
        return sum;
    }

    static double applyDiscount(double amount, boolean isVip) {
        return isVip ? amount * (1 - VIP_DISCOUNT) : amount;
    }
}
```

It's longer, but each method does one thing and reads like a description of what happens. Also, now `subtotal` and `applyDiscount` can be tested separately.

> **Watch out:** Refactoring isn't "making it pretty" for no reason or changing code that works and nobody is going to touch. You refactor the code you're working on, to make the current job and the next one easier.

> **Moka:** Anyone can write code a computer understands. Good programmers write code people understand.
