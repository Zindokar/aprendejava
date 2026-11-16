A method that always does exactly the same thing has limited use. Real methods **receive data** to work with and **return a result**. Think of a machine: something goes in on one side (the **parameters**) and something comes out on the other (the **return value**).

## Parameters: input data

**Parameters** are declared between the parentheses of the header, each one with its type and its name. Inside the method they are used like normal variables:

```java-run
public class Main {
    public static void main(String[] args) {
        greet("Ada");
        greet("Alan");
    }

    static void greet(String name) {
        System.out.println("Hello, " + name + "!");
    }
}
```

When calling the method you have to give it a value for each parameter. Those values are called **arguments**. In `greet("Ada")`, the argument `"Ada"` is copied into the parameter `name`.

## Several parameters

They are separated by commas. When calling, the arguments are matched with the parameters **by position**, and they must match in number and in type:

```java-run
public class Main {
    public static void main(String[] args) {
        drawLine('*', 10);
        drawLine('-', 25);

        int width = 5;
        drawLine('#', width * 2);
    }

    static void drawLine(char symbol, int length) {
        for (int i = 0; i < length; i++) {
            System.out.print(symbol);
        }
        System.out.println();
    }
}
```

An argument can be a literal, a variable or any expression: its value is calculated first and then passed.

> **Watch out:** Each parameter has its own type, even if it repeats: `(int a, int b)`. Writing `(int a, b)` doesn't compile.

## Returning a result: return

A method can **return a value** to whoever called it. To do that:

1. In the header, instead of `void`, you put the **type** of the value it returns.
2. In the body, the **`return`** statement states the value that is returned.

```java-run
public class Main {
    public static void main(String[] args) {
        int result = add(4, 6);
        System.out.println(result);

        System.out.println(add(10, 20));
        System.out.println(add(1, 2) * 10);
    }

    static int add(int a, int b) {
        return a + b;
    }
}
```

The call `add(4, 6)` **is an expression** whose value is what the method returns (10). That's why it can be stored in a variable, printed or used inside a calculation.

## Printing is not returning

This is the most common confusion in this unit. A method that **prints** the result shows it on screen and loses it. A method that **returns** it hands it over to the caller, who decides what to do with it:

```java-run
public class Main {
    public static void main(String[] args) {
        double price = 100;
        double total = withVat(price);

        System.out.printf("Total: %.2f%n", total);
        System.out.printf("For two units: %.2f%n", withVat(price) * 2);
    }

    static double withVat(double price) {
        return price * 1.21;
    }
}
```

If `withVat` just printed, you couldn't calculate the price of two units or format it. As a general rule: **methods that calculate, return**; printing is left for the end.

## return ends the method

`return` does two things: it sets the returned value and **ends the method on the spot**. Whatever comes after it doesn't run. That's why there can be several `return`s, as long as every path reaches one:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(grade(8));
        System.out.println(grade(3));
    }

    static String grade(int mark) {
        if (mark >= 9) {
            return "Outstanding";
        }
        if (mark >= 5) {
            return "Pass";
        }
        return "Fail";
    }
}
```

If a method with a return type can end **without** going through a `return`, the compiler gives the error *missing return statement*.

In a `void` method you can use `return;` (without a value) to leave early, although it is rarely needed.

## Methods that return boolean

They are very useful for giving a condition a name. By convention they are called `is...`, `has...`, `can...`, and they are used directly in an `if`:

```java-run
public class Main {
    public static void main(String[] args) {
        int year = 2024;

        if (isLeap(year)) {
            System.out.println(year + " has 366 days");
        } else {
            System.out.println(year + " has 365 days");
        }
    }

    static boolean isLeap(int year) {
        return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
    }
}
```

The condition is already a `boolean`: it is returned as it is, without an `if` or a hand-written `true`/`false`.

## The signature of a method

The name of a method together with the list of its parameter types form its **signature**: `add(int, int)`. To use a method you only need to know its header: what you give it and what it gives you back. How it achieves that inside is its own business. That idea, using something without knowing its insides, is called **abstraction**, and it is the basis of all programming.

> **Moka:** An ideal method does **one single thing** and its name says which. If you need the word "and" to describe it ("calculates the average **and** prints it"), it is probably two methods.
