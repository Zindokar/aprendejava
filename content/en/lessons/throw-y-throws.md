Until now exceptions were thrown by Java: when dividing by zero, when going outside an array. But your own methods can also detect impossible situations and **warn** by throwing an exception. It is the right way of saying "with this data I can't do my job".

## The problem with special values

What should this method do if it is asked to withdraw more money than there is?

```java
public void withdraw(double amount) {
    if (amount > balance) {
        // what do I do here?
    }
    balance -= amount;
}
```

Options you have used so far: do nothing (and nobody finds out), print a message (but the method shouldn't decide how the user is informed), or return `false` (and trust that the caller checks it). None of them is good for a real error. An exception, on the other hand, **can't be ignored by accident**: if nobody handles it, the program stops and points at the spot.

## throw

The **`throw`** statement throws an exception. The object is created with `new`, usually with a message, and thrown:

```java-run
public class Main {
    public static void main(String[] args) {
        Account a = new Account(100);
        a.withdraw(30);
        System.out.println("Balance: " + a.getBalance());

        a.withdraw(500);
        System.out.println("This line doesn't run");
    }
}

class Account {
    private double balance;

    public Account(double balance) {
        this.balance = balance;
    }

    public double getBalance() {
        return balance;
    }

    public void withdraw(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("The amount must be positive");
        }
        if (amount > balance) {
            throw new IllegalStateException("Insufficient balance: there is " + balance);
        }
        balance -= amount;
    }
}
```

`throw` works like an emergency `return`: the method ends at that point and the exception goes up to the caller, which can catch it:

```java-run
public class Main {
    public static void main(String[] args) {
        Account a = new Account(100);
        double[] attempts = { 30, -5, 500, 70 };

        for (double amount : attempts) {
            try {
                a.withdraw(amount);
                System.out.println("Withdrew " + amount + ", " + a.getBalance() + " left");
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println("Couldn't: " + e.getMessage());
            }
        }
    }
}

class Account {
    private double balance;

    public Account(double balance) {
        this.balance = balance;
    }

    public double getBalance() {
        return balance;
    }

    public void withdraw(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("the amount must be positive");
        }
        if (amount > balance) {
            throw new IllegalStateException("insufficient balance");
        }
        balance -= amount;
    }
}
```

Notice how the roles are split: `Account` **detects** the problem and reports it; `main` **decides** what to do with it. Each one does its own job.

## Standard exceptions to throw

You don't need to invent new classes for the typical cases. Java comes with unchecked exceptions designed for you to throw:

| Exception | When to throw it |
| --- | --- |
| `IllegalArgumentException` | A parameter has an invalid value (negative age, month 13) |
| `IllegalStateException` | The object isn't in a state where that can be done (withdrawing from a closed account) |
| `NullPointerException` | A parameter is `null` and shouldn't be (`Objects.requireNonNull` does it for you) |
| `UnsupportedOperationException` | The operation isn't available in this class |

## Validating in the constructor

In unit 6 the constructor corrected impossible data (a negative price became 0). With exceptions there is a better alternative: **refusing to create the object**.

```java-run
public class Main {
    public static void main(String[] args) {
        Date good = new Date(15, 3);
        System.out.println("Created: " + good);

        Date bad = new Date(31, 13);
        System.out.println("Created: " + bad);
    }
}

class Date {
    private int day;
    private int month;

    public Date(int day, int month) {
        if (month < 1 || month > 12) {
            throw new IllegalArgumentException("Invalid month: " + month);
        }
        if (day < 1 || day > 31) {
            throw new IllegalArgumentException("Invalid day: " + day);
        }
        this.day = day;
        this.month = month;
    }

    @Override
    public String toString() {
        return day + "/" + month;
    }
}
```

If the constructor throws an exception, the object **never comes into existence**. That way it is impossible to have a date in month 13 going around the program.

## throws

When a method can throw a **checked** exception and doesn't catch it, it must **declare** it in its header with **`throws`**. It is the second option you had when facing a checked exception: instead of handling it, passing it to whoever calls you.

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            countdown(3);
        } catch (InterruptedException e) {
            System.out.println("Countdown interrupted");
        }
    }

    static void countdown(int from) throws InterruptedException {
        for (int i = from; i > 0; i--) {
            System.out.println(i);
            Thread.sleep(200);          // may throw InterruptedException
        }
        System.out.println("Liftoff!");
    }
}
```

`countdown` doesn't know what to do if it is interrupted, so it declares it with `throws InterruptedException` and leaves the decision to `main`. Now it is `main` that is obliged to catch it (or to declare it too).

Don't confuse the two words:

| | `throw` | `throws` |
| --- | --- | --- |
| What it is | A **statement** | Part of a method's **header** |
| What it does | Throws an exception, now | Warns that the method may throw it |
| Followed by | An object: `throw new X(...)` | One or more types: `throws X, Y` |

Unchecked exceptions can also be put in `throws` to document them, but it isn't required.

## Catching or propagating

When facing a checked exception, the question is: **do I know how to fix it here?**

- If so (ask for another value, use a default value, retry), **catch it**.
- If not, **propagate it** with `throws` up to a level that knows what to do, usually close to the user interface.

What you mustn't do is catch it just to make the compiler shut up.

> **Watch out:** `throw` needs an object: `throw new IllegalArgumentException(...)`. Writing `throw IllegalArgumentException;`, without `new`, doesn't compile.

> **Moka:** Throw early, catch late. Detect the problem as soon as it appears, and handle it where you really know what to do.
