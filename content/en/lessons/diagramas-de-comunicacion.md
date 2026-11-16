The **communication diagram** (in UML 1 it was called the **collaboration** diagram) shows the same information as a sequence diagram, the messages the objects exchange, but organized in a different way: instead of ordering the messages in time, from top to bottom, it highlights **which objects are connected** to which. The order of the messages is indicated with **numbers**.

## Elements

```plantuml
left to right direction
rectangle ":ATM" as ATM
rectangle ":Bank" as Bank
rectangle ":Account" as Account
ATM -- Bank : "1: validatePin(pin) →\n2: withdraw(a, 50) →"
Bank -- Account : "2.1: getBalance() →\n2.2: subtract(50) →"
```

| Element | Representation | Meaning |
| --- | --- | --- |
| **Object** | Rectangle with `name:Class` | A participant, as in the sequence diagram |
| **Link** | Line between two objects | The objects know each other and can send each other messages (it corresponds to an association in the class diagram, or to a parameter) |
| **Message** | Short arrow next to the link, with a **sequence number** and the method's name | A call, in the order set by the number |

## The numbering

The numbers indicate the order and the **nesting** of the messages:

- `1`, `2`, `3`… are the first-level messages, in order.
- `2.1`, `2.2` are the messages sent **while message `2` is being run**: the calls made by the method called in `2`.
- `2.1.1` would be a call made inside `2.1`, and so on.

This **decimal numbering** system lets you rebuild the exact order: `1`, `2`, `2.1`, `2.2`, `3`. Watch out: it isn't a normal numerical order, but by levels: `2.10` goes **after** `2.9`, not between `2.1` and `2.2`.

You can also indicate:

- **Conditions**: `[balance >= 50] 2.2: subtract(50)`, the message is only sent if it is met.
- **Iteration**: `*[i = 1..n] 3: printLine(i)`, the message is repeated.

## Sequence versus communication

The two diagrams are **equivalent**: they contain the same information and tools can convert one into the other. Each one highlights something different:

| | Sequence | Communication |
| --- | --- | --- |
| Highlights | The **time order** | The **structure**: who is connected to whom |
| Order of the messages | Vertical position | Sequence numbers |
| Easy to see | The whole sequence, loops and alternatives | Which objects collaborate and how many each one relates to |
| With many messages | Still readable (it grows downwards) | It fills up with arrows and numbers |
| `alt`, `loop` fragments | Yes | No (only conditions and iteration on the messages) |

That's why the sequence diagram is used much more. The communication diagram is useful for checking the design: if an object appears connected to all the others, it probably has too many responsibilities. And each link must correspond to a relationship in the class diagram: if two objects send each other messages, one of them has to be able to reach the other.

## From the diagram to the code

The previous diagram corresponds to this code, with the sequence numbers as comments:

```java-run
public class Main {
    public static void main(String[] args) {
        ATM atm = new ATM(new Bank(new Account(120)));
        atm.serve(1234, 50);
    }
}

class ATM {
    private final Bank bank;            // link ATM ── Bank

    ATM(Bank bank) { this.bank = bank; }

    void serve(int pin, double amount) {
        System.out.println("1: validatePin");
        if (bank.validatePin(pin)) {                  // 1
            System.out.println("2: withdraw");
            bank.withdraw(amount);                    // 2
        }
    }
}

class Bank {
    private final Account account;      // link Bank ── Account

    Bank(Account account) { this.account = account; }

    boolean validatePin(int pin) { return pin == 1234; }

    void withdraw(double amount) {
        System.out.println("  2.1: getBalance");
        if (account.getBalance() >= amount) {         // 2.1
            System.out.println("  2.2: subtract");
            account.subtract(amount);                 // 2.2
        }
    }
}

class Account {
    private double balance;

    Account(double balance) { this.balance = balance; }

    double getBalance() { return balance; }

    void subtract(double amount) { balance -= amount; }
}
```

Notice that messages `2.1` and `2.2` are sent by the `withdraw` method, which is the one run as a consequence of message `2`.

> **Watch out:** When ordering the sequence numbers they aren't compared as decimals: `1.10` goes after `1.9`. They are compared level by level, like the sections of a document (1.9, 1.10, 1.11).

> **Moka:** Draw a communication diagram when the question is "who talks to whom?"; a sequence diagram when it is "what happens first?".
