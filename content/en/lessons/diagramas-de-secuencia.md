A use case says what the system does; the **sequence diagram** shows **how** it does it: which objects take part and which messages are sent, in order, from start to finish. It is the most used behaviour diagram in design, because it translates almost directly into the calls between methods.

## Elements

```plantuml
participant ":ATM" as ATM
participant ":Bank" as Bank
participant ":Account" as Account
ATM -> Bank : validatePin(pin)
Bank --> ATM : true
ATM -> Bank : withdraw(a, 50)
Bank -> Account : getBalance()
Account --> Bank : 120
Bank -> Account : subtract(50)
Bank --> ATM : ok
```

| Element | Representation | Meaning |
| --- | --- | --- |
| **Participant** | Rectangle at the top with `name:Class` (or `:Class` if the name doesn't matter) | An object (or an actor) that takes part |
| **Lifeline** | Vertical dashed line under the participant | The object's lifetime during the interaction |
| **Message** | Solid arrow with the name of the method and its arguments | A call to a method of the target object |
| **Reply** | Dashed arrow back | The returned value (it can be left out if it adds nothing) |
| **Activation** | Narrow rectangle on the lifeline | The period in which the object is running a method |

**Time moves downwards**: the messages are read from top to bottom in the order in which they happen.

## Types of message

| Type | Arrow | Meaning |
| --- | --- | --- |
| **Synchronous** | Solid, filled head | The sender **waits** for the reply: a normal method call |
| **Asynchronous** | Solid, open head | The sender **doesn't wait**: it keeps working (a message to a queue, a thread) |
| **Reply** | Dashed | The return of a synchronous message |
| **Creation** | Dashed towards the new object's rectangle, with «create» | `new`: the participant appears further down, when it is created |
| **Destruction** | An X at the end of the lifeline | The object ceases to exist |
| **Self message** | An arrow that leaves and returns to the same lifeline | The object calls one of its own methods |

## Combined fragments

To represent decisions and loops, an area of the diagram is enclosed in a **frame** with an operator:

| Operator | Meaning | In Java |
| --- | --- | --- |
| `alt` | Alternatives, each with its condition in square brackets | `if / else` |
| `opt` | Optional: only if the condition is met | `if` without `else` |
| `loop` | Repeated while the condition is met | `for`, `while` |
| `par` | Fragments that happen in parallel | Threads |
| `ref` | Reference to another sequence diagram | Call to a process described separately |

```plantuml
participant ":ATM" as ATM
participant ":Bank" as Bank
alt enough balance
  ATM -> Bank : dispenseNotes(50)
else else
  ATM -> ATM : showError("no balance")
end
```

## In PlantUML

```plantuml codigo
@startuml
actor Customer
participant ":ATM" as ATM
participant ":Bank" as Bank
Customer -> ATM : insertCard()
ATM -> Bank : validatePin(pin)
Bank --> ATM : true
loop for each note
    ATM -> ATM : dispense()
end
@enduml
```

## From the diagram to the code

Each synchronous message that **leaves** an object's lifeline, inside an activation, is a call made by the method being run. The diagram at the beginning corresponds to this code:

```java-run
public class Main {
    public static void main(String[] args) {
        Account account = new Account(120);
        Bank bank = new Bank();
        ATM atm = new ATM(bank);
        atm.operate(1234, account, 50);
    }
}

class ATM {
    private final Bank bank;

    ATM(Bank bank) {
        this.bank = bank;
    }

    void operate(int pin, Account account, double amount) {
        System.out.println("ATM -> Bank: validatePin");
        if (bank.validatePin(pin)) {
            System.out.println("ATM -> Bank: withdraw");
            String r = bank.withdraw(account, amount);
            System.out.println("ATM receives: " + r);
        }
    }
}

class Bank {
    boolean validatePin(int pin) {
        return pin == 1234;
    }

    String withdraw(Account account, double amount) {
        System.out.println("  Bank -> Account: getBalance");
        if (account.getBalance() >= amount) {
            System.out.println("  Bank -> Account: subtract");
            account.subtract(amount);
            return "ok";
        }
        return "no balance";
    }
}

class Account {
    private double balance;

    Account(double balance) {
        this.balance = balance;
    }

    double getBalance() {
        return balance;
    }

    void subtract(double amount) {
        balance -= amount;
    }
}
```

The diagram's messages become method calls, the replies become returned values, and the `alt` fragment becomes an `if`.

> **Watch out:** A sequence diagram describes **one specific scenario** (usually, the main flow of a use case), not every possible path. If you try to fit in all the alternatives, it becomes unreadable: draw another diagram for each important scenario.

> **Moka:** If to follow a sequence diagram you have to keep jumping from one side of the page to the other, the design distributes responsibilities badly: probably one object is doing the work of others.
