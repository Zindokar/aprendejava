The standard exceptions cover the general cases, but in a real application errors **of the domain itself** appear: a student who is already enrolled, a product out of stock, an ID number with the wrong letter. Creating your own exception classes lets you name those problems precisely and handle them separately.

## Creating an exception

Your own exception is simply a class that **inherits** from `Exception` (if you want it to be checked) or from `RuntimeException` (if you want it to be unchecked). The minimum is a constructor that receives the message and passes it to the superclass:

```java-run
public class Main {
    public static void main(String[] args) {
        Account a = new Account(100);
        try {
            a.withdraw(30);
            System.out.println(a.getBalance() + " left");
            a.withdraw(500);
            System.out.println(a.getBalance() + " left");
        } catch (InsufficientBalanceException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class InsufficientBalanceException extends Exception {
    public InsufficientBalanceException(String message) {
        super(message);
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

    public void withdraw(double amount) throws InsufficientBalanceException {
        if (amount > balance) {
            throw new InsufficientBalanceException((amount - balance) + " euros short");
        }
        balance -= amount;
    }
}
```

By convention, the name ends in **`Exception`**. `getMessage()` works without writing anything else because it is inherited: `super(message)` hands the text to `Exception`, which stores it.

## Checked or unchecked

The decision is the same one the hierarchy explains:

- **Inherit from `Exception`** (checked) if it is an **expected** situation that the caller must take into account: insufficient balance, user not found, place already taken. The compiler will force you to handle it.
- **Inherit from `RuntimeException`** (unchecked) if it indicates **incorrect use** of the code, a programming error: calling a method with an argument that should never arrive.

```java
class InsufficientBalanceException extends Exception { ... }           // checked
class InvalidProductCodeException extends RuntimeException { ... }     // unchecked
```

Nowadays many projects prefer unchecked exceptions for almost everything, because checked ones force you to write `throws` all the way through the program. Both options can be defended; the important thing is to be consistent.

## Adding information

An exception is a class like any other: it can have **attributes** with data about the problem, so that whoever catches it doesn't have to parse the message text:

```java-run
public class Main {
    public static void main(String[] args) {
        Warehouse w = new Warehouse();
        try {
            w.reserve("keyboard", 8);
        } catch (OutOfStockException e) {
            System.out.println(e.getMessage());
            System.out.println("Requested: " + e.getRequested() + ", available: " + e.getAvailable());
            System.out.println("Missing: " + e.getMissing());
        }
    }
}

class OutOfStockException extends Exception {
    private final int requested;
    private final int available;

    public OutOfStockException(String product, int requested, int available) {
        super("Not enough " + product);
        this.requested = requested;
        this.available = available;
    }

    public int getRequested() {
        return requested;
    }

    public int getAvailable() {
        return available;
    }

    public int getMissing() {
        return requested - available;
    }
}

class Warehouse {
    private int keyboards = 5;

    public void reserve(String product, int units) throws OutOfStockException {
        if (units > keyboards) {
            throw new OutOfStockException(product, units, keyboards);
        }
        keyboards -= units;
    }
}
```

With `getMissing()`, the program can, for example, offer to reserve only the ones available, without having to chop up the message.

## Hierarchies of your own exceptions

Just like Java's, your exceptions can be organised in a hierarchy. That way all your application's exceptions can be caught at once, or each one separately:

```java-run
public class Main {
    public static void main(String[] args) {
        Enrolment e = new Enrolment();
        String[][] requests = { { "Ada", "DAM" }, { "Ada", "DAM" }, { "Alan", "ASIR" } };

        for (String[] r : requests) {
            try {
                e.enrol(r[0], r[1]);
                System.out.println(r[0] + " enrolled in " + r[1]);
            } catch (AlreadyEnrolledException ex) {
                System.out.println("Repeated: " + ex.getMessage());
            } catch (EnrolmentException ex) {              // any other one in the family
                System.out.println("Rejected: " + ex.getMessage());
            }
        }
    }
}

class EnrolmentException extends Exception {
    public EnrolmentException(String message) {
        super(message);
    }
}

class AlreadyEnrolledException extends EnrolmentException {
    public AlreadyEnrolledException(String student) {
        super(student + " is already enrolled");
    }
}

class UnknownCourseException extends EnrolmentException {
    public UnknownCourseException(String course) {
        super("The course " + course + " doesn't exist");
    }
}

class Enrolment {
    private String last = "";

    public void enrol(String student, String course) throws EnrolmentException {
        if (!course.equals("DAM") && !course.equals("DAW")) {
            throw new UnknownCourseException(course);
        }
        if (student.equals(last)) {
            throw new AlreadyEnrolledException(student);
        }
        last = student;
    }
}
```

The method declares `throws EnrolmentException`, and that covers all the subclasses.

## Chaining exceptions

Sometimes you catch a technical exception and want to throw another one more meaningful for your application, without losing the original. Every exception has a constructor that receives the **cause**:

```java
try {
    int age = Integer.parseInt(text);
} catch (NumberFormatException e) {
    throw new InvalidDataException("The age must be a number", e);   // e is the cause
}
```

For that, your class needs a second constructor:

```java
public InvalidDataException(String message, Throwable cause) {
    super(message, cause);
}
```

The trace will show both, with `Caused by:`, and `getCause()` lets you get the original back.

> **Watch out:** Don't create a new exception for every `if`. If `IllegalArgumentException` describes the problem well, use it. Your own exception is justified when someone is going to want to catch it **separately**.

> **Moka:** A good exception name tells you the problem before you read the message. `InsufficientBalanceException` says more in one word than `Exception("error")` in a sentence.
