Imagine you have to store the marks of thirty students. Thirty variables, `mark1`, `mark2`... `mark30`? And what if tomorrow there are three hundred? When there is a lot of data of the same type you need a structure that stores it **all together** under a single name. The most basic one is the **array**.

## What an array is

An **array** is a set of values **of the same type**, stored one after another and numbered. Each value is an **element** and its position number is its **index**. Indexes start at **0**.

```text
 index      0     1     2     3     4
          ┌─────┬─────┬─────┬─────┬─────┐
 marks    │  7  │  4  │  9  │  6  │  8  │      marks.length = 5
          └─────┴─────┴─────┴─────┴─────┘
```

## Declaring and creating

An array is an object: you declare a variable and create the array with `new`, stating **how many elements** it will have.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = new int[5];      // an array of 5 integers

        marks[0] = 7;                  // accessed with the index in square brackets
        marks[1] = 4;
        marks[4] = 8;

        System.out.println(marks[0]);
        System.out.println(marks[2]);
        System.out.println(marks.length);
    }
}
```

Notice three things:

- The type is written with square brackets: `int[]` is "array of `int`".
- When it is created, every element gets a **default value**: `0` for numbers, `false` for `boolean` and `null` for objects (like `String`). That's why `marks[2]` is 0.
- `marks.length` is the number of elements. It is an attribute, **without parentheses** (not to be confused with `length()` on `String`).

If you already know the values, you can create the array and fill it in one go:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {7, 4, 9, 6, 8};
        String[] days = {"Monday", "Tuesday", "Wednesday"};

        System.out.println(marks[2]);
        System.out.println(days[0]);
        System.out.println(days.length);
    }
}
```

## The size is fixed

The size of an array is decided when it is created and **can't be changed**. If you need more room, you have to create another, bigger array and copy the data. (Lists that grow by themselves, like `ArrayList`, will come in the unit on collections.)

## Out of bounds

Valid indexes go from `0` to `length - 1`. Using any other one stops the program with one of the most common exceptions:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {7, 4, 9, 6, 8};
        System.out.println(marks[5]);
    }
}
```

`ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5`. The array has 5 elements, but the last one is `marks[4]`.

> **Watch out:** The last element of an array is at `array[array.length - 1]`, not at `array[array.length]`. It is the most repeated off-by-one error in the history of programming.

## Going through an array

The beauty of the index is that it can be a **variable**. With a `for` going from `0` to `length - 1` you visit every element:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {7, 4, 9, 6, 8};

        for (int i = 0; i < marks.length; i++) {
            System.out.println("Student " + i + ": " + marks[i]);
        }
    }
}
```

The condition is `i < marks.length`, with `<` and not `<=`. Always using `length` instead of writing the number by hand keeps the loop working if the size of the array changes.

## The for-each loop

When you only want to **read** all the elements, one after another, there is a handier way: the **for-each** loop. It reads "for each `mark` in `marks`":

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {7, 4, 9, 6, 8};

        for (int mark : marks) {
            System.out.println(mark);
        }
    }
}
```

There is no index or condition to get wrong. In exchange, it has limits:

| You need to... | Use |
| --- | --- |
| Just read all the elements | `for-each` |
| Know the position of each element | `for` with an index |
| **Change** the elements | `for` with an index |
| Go through only part of it, or backwards | `for` with an index |

In a for-each, the variable is a **copy** of each element: assigning it a value doesn't change the array.

## Filling an array from the keyboard

The usual thing is to read first how many values there are, create the array of that size and fill it with a loop:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();

        int[] numbers = new int[amount];
        for (int i = 0; i < numbers.length; i++) {
            numbers[i] = keyboard.nextInt();
        }

        System.out.print("Backwards:");
        for (int i = numbers.length - 1; i >= 0; i--) {
            System.out.print(" " + numbers[i]);
        }
        System.out.println();
    }
}
```
```stdin
4
10 20 30 40
```

This was impossible without arrays: to print the data backwards you have to **remember all of it**.

## An array is a reference

The variable doesn't contain the data, but the reference to the array. That's why assigning an array to another variable **doesn't copy it**, and that's why a method that receives an array can change its contents, as you saw in the unit on methods:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;          // the same array, with two names

        b[0] = 99;
        System.out.println(a[0]);
    }
}
```

> **Moka:** Why do we start counting at 0? Because the index says how many elements you have to **skip** from the start to reach the one you want. To reach the first one you don't skip any.
