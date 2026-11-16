Once you split the program into methods a new question appears: can a variable declared in one method be used from another? The short answer is **no**, and understanding why will save you many compile errors.

## Local variables

A variable declared inside a method is a **local variable**: it only exists inside that method. From outside, it can't be seen or touched.

```java-run
public class Main {
    public static void main(String[] args) {
        int points = 100;
        show();
    }

    static void show() {
        System.out.println(points);
    }
}
```

The compiler complains: in `show` there is no variable called `points`. It belongs to `main`. The correct way for a method to use a value from another is to **pass it as an argument**:

```java-run
public class Main {
    public static void main(String[] args) {
        int points = 100;
        show(points);
    }

    static void show(int points) {
        System.out.println(points);
    }
}
```

**Parameters** are local variables of the method too: they are created when it is called, with the value of the argument.

## Scope: where a variable is visible

The **scope** of a variable is the region of code where it can be used. The rule is always the same: a variable is visible **from the line where it is declared up to the brace that closes the block** where it was declared.

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 1;                      // visible in all of main, from here on

        if (a > 0) {
            int b = 2;                  // visible only inside the if
            System.out.println(a + b);
        }

        for (int i = 0; i < 2; i++) {   // i: visible only inside the for
            int twice = i * 2;          // created again on every lap
            System.out.println(twice);
        }

        System.out.println(a);
        // System.out.println(b);       // error: b no longer exists
        // System.out.println(i);       // error: i no longer exists
    }
}
```

Remove the slashes from the last two lines to see the errors.

## The same name in different methods

Since each method has its own variables, two methods can use the **same name** without getting in each other's way. They are different variables that happen to have the same name:

```java-run
public class Main {
    public static void main(String[] args) {
        int total = 5;
        calculate();
        System.out.println("In main: " + total);
    }

    static void calculate() {
        int total = 999;
        System.out.println("In calculate: " + total);
    }
}
```

The `total` in `main` is still 5. This is a great advantage: you can write a method without worrying about which names the others have used.

What you can't do is declare two variables with the same name **in the same scope** (or in an inner block of that scope):

```java
int x = 1;
if (x > 0) {
    int x = 2;   // error: x is already declared in this method
}
```

## Lifetime of a variable

Scope is about *where* it is visible; the **lifetime** of a variable is about *how long* it exists in memory. A local variable is **born** when execution reaches its declaration and **dies** when its block ends. On every call to a method its variables are created again: they remember nothing from the previous call.

```java-run
public class Main {
    public static void main(String[] args) {
        count();
        count();
        count();
    }

    static void count() {
        int calls = 0;
        calls++;
        System.out.println("Calls: " + calls);
    }
}
```

It prints `1` all three times: `calls` is created at zero on every call and destroyed at the end.

## Constants and class variables

If a value has to be visible to **all** the methods, it can be declared **outside them**, directly inside the class, with the word `static`. For **constants** this is the usual and recommended thing:

```java-run
public class Main {
    static final double VAT = 0.21;
    static final int MAX_ATTEMPTS = 3;

    public static void main(String[] args) {
        System.out.println("Attempts allowed: " + MAX_ATTEMPTS);
        System.out.println(withVat(100));
    }

    static double withVat(double price) {
        return price * (1 + VAT);
    }
}
```

You can also declare class variables that are **not** constants (without `final`), sometimes called *global variables*. They work, but they are a bad habit:

> **Watch out:** A variable that any method can change is a variable you **don't know who changed** when something goes wrong. Keep variables as local as possible and connect methods through parameters and `return`. Class variables will have their place when you study objects.

## Good habits

- Declare each variable **as close as possible** to where it is used, and in the smallest block that works.
- Don't reuse a variable for two different things: create another one with a clear name.
- To connect methods: **parameters** for input, **`return`** for output.

> **Moka:** Think of each method as a room with the door closed: what is inside can't be seen from outside. What comes in, comes in through the parameters; what goes out, goes out through the `return`.
