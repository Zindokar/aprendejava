The constructor guarantees that an object is **born** right. But if anyone can write `account.balance = -5000;` from outside, that guarantee doesn't last long. **Encapsulation** means hiding the attributes and allowing the state to change only through the class's methods, which are the ones that know which changes make sense.

## The problem with open attributes

```java-run
public class Main {
    public static void main(String[] args) {
        Account a = new Account("Ada", 100);

        a.balance = -5000;          // nobody stops it
        System.out.println(a.balance);
    }
}

class Account {
    String holder;
    double balance;

    Account(String holder, double balance) {
        this.holder = holder;
        this.balance = balance;
    }
}
```

The class can't defend itself: its state is changed from any part of the program, without going through any check.

## private

The **`private`** modifier makes a member accessible only **from inside its own class**. Attributes are almost always declared like this:

```java-run
public class Main {
    public static void main(String[] args) {
        Account a = new Account("Ada", 100);
        a.balance = -5000;
    }
}

class Account {
    private String holder;
    private double balance;

    Account(String holder, double balance) {
        this.holder = holder;
        this.balance = balance;
    }
}
```

Now it doesn't compile: `balance has private access in Account`. The error no longer happens at run time, but before: the compiler protects the object.

The opposite of `private` is **`public`**: accessible from anywhere. The usual rule is **`private` attributes, `public` methods**.

## Getters: querying

If the attributes are private, you need some way of querying them. A **getter** is a public method that returns the value of an attribute. By convention it is called `get` + the attribute's name (`is` + name if it is a `boolean`):

```java-run
public class Main {
    public static void main(String[] args) {
        Account a = new Account("Ada", 100);
        System.out.println(a.getHolder() + ": " + a.getBalance());
    }
}

class Account {
    private String holder;
    private double balance;

    public Account(String holder, double balance) {
        this.holder = holder;
        this.balance = balance;
    }

    public String getHolder() {
        return holder;
    }

    public double getBalance() {
        return balance;
    }
}
```

From outside you can **read** the balance, but not change it: there is no method that allows it.

## Setters: changing with control

A **setter** is a public method that changes an attribute. It is called `set` + name, receives the new value and returns nothing. Its advantage over an open attribute is that it **can validate**:

```java-run
public class Main {
    public static void main(String[] args) {
        Product p = new Product("Keyboard", 30);

        p.setPrice(45);
        System.out.println(p.getPrice());

        p.setPrice(-10);                 // ignored
        System.out.println(p.getPrice());
    }
}

class Product {
    private String name;
    private double price;

    public Product(String name, double price) {
        this.name = name;
        setPrice(price);                 // the constructor reuses the validation
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        if (price >= 0) {
            this.price = price;
        }
    }
}
```

The check is in **one place only**. Whoever changes the price goes through it.

## Not everything needs a getter and a setter

Generating a getter and a setter for every attribute, without thinking, is almost the same as leaving them public. Decide attribute by attribute:

- **Getter only**: the value can be queried but not changed (a person's ID number, the holder of an account).
- **Neither getter nor setter**: it is an internal detail nobody cares about.
- **Meaningful methods** instead of a setter: an account doesn't have `setBalance`; it has `deposit` and `withdraw`.

```java-run
public class Main {
    public static void main(String[] args) {
        Account a = new Account("Ada");

        a.deposit(200);
        System.out.println(a.withdraw(50));     // true
        System.out.println(a.withdraw(500));    // false: not enough balance
        System.out.println(a.getBalance());
    }
}

class Account {
    private String holder;
    private double balance;

    public Account(String holder) {
        this.holder = holder;
    }

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) {
            return false;
        }
        balance -= amount;
        return true;
    }
}
```

With this design it is **impossible** for the balance to go negative. It doesn't depend on whoever uses the class remembering to check: the class keeps itself consistent on its own. That condition which always holds is called an **invariant**.

## Private methods

`private` works for methods too. A private method is an internal helper: other methods of the class use it, but it isn't part of what is offered to the outside.

```java
class Date {
    private int day, month, year;

    public boolean isValid() {
        return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth();
    }

    private int daysInMonth() {        // internal detail
        // ...
        return 31;
    }
}
```

## Interface and implementation

The public part of a class is its **interface**: what it promises to whoever uses it. The private part is its **implementation**: how it achieves it. The great advantage of separating them is that the implementation **can be changed** without breaking the rest of the program. If tomorrow `Account` stores the balance in cents (a `long`) instead of euros, you only have to adapt `getBalance`, `deposit` and `withdraw`; the code that uses the class doesn't notice.

| Modifier | Who can access |
| --- | --- |
| `private` | Only the class itself |
| *(none)* | The classes in the same package |
| `public` | Any class |

(There is a fourth one, `protected`, which you'll see with inheritance.)

> **Watch out:** `private` protects at the **class** level, not the object level: a method of `Account` can read the private attributes of **another** `Account` it receives as a parameter. That's what makes it possible to write `transfer(Account destination, double amount)`.

> **Moka:** Always ask yourself what would happen if an attribute were public and someone gave it the worst possible value. If the answer is "the object would stop making sense", that attribute is `private`.
