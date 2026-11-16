There are objects whose behaviour depends on **what situation they're in**. A pending order can be paid; a shipped one can't. A paused game doesn't respond to shots. A document under review can't be published. The **state diagram** (or **state machine**) describes those objects: the states they go through, the **events** that make them change and the conditions for each change.

## Elements

| Element | Representation | Meaning |
| --- | --- | --- |
| **State** | Rectangle with rounded corners and its name | A situation in which the object stays for a while and responds in a particular way |
| **Initial state** | Black circle | Where the object's life begins |
| **Final state** | Black circle inside another | The object ends its life cycle |
| **Transition** | Arrow from one state to another with the label `event [guard] / action` | The change of state |

A transition's label has three parts, all optional:

- **Event**: what happens and causes the change: `pay`, `ship`, `deadline passed`.
- **Guard**: a condition in square brackets that must be met: `[amount > 0]`.
- **Action**: what is done when changing state, after a slash: `/ sendEmail()`.

## An example: the life cycle of an order

```plantuml
[*] --> Pending
Pending --> Paid : pay [correct amount] / issueInvoice()
Pending --> Cancelled : cancel
Paid --> Shipped : ship / notifyCustomer()
Paid --> Cancelled : cancel / refund()
Shipped --> Delivered : deliver
Delivered --> [*]
Cancelled --> [*]
```

What the diagram **doesn't** show is as important as what it shows: there is no arrow from *Delivered* to *Cancelled*, so a delivered order **can't be cancelled**. Any event that has no transition from the current state isn't allowed.

## Actions inside states

A state can have its own activities:

```plantuml
state Shipped
Shipped : entry / generateTracking
Shipped : do / updatePosition
Shipped : exit / closeTracking
note right of Shipped
  **entry**: on entering the state
  **do**: while in it
  **exit**: on leaving
end note
```

## Composite states

A state can contain other **substates**. For example, *Shipped* can be divided into *In warehouse*, *Out for delivery* and *At pickup point*, and the *cancel* transition leaving the composite state applies from any of its substates. That simplifies diagrams that would otherwise have many repeated arrows.

## In PlantUML

The order diagram above is drawn from this text. `[*]` is the initial state (and the final one, if it is to the right of the arrow), and the label goes after the colon:

```text
@startuml
[*] --> Pending
Pending --> Paid : pay [correct amount] / issueInvoice()
Pending --> Cancelled : cancel
Paid --> Shipped : ship / notifyCustomer()
Paid --> Cancelled : cancel / refund()
Shipped --> Delivered : deliver
Delivered --> [*]
Cancelled --> [*]
@enduml
```

## From the diagram to the code

The most direct way of implementing a state machine is:

1. An **`enum`** with the states.
2. An **attribute** with the current state, initialized to the initial state.
3. **One method per event** that checks whether the transition is valid from the current state, carries out the action and changes state. If it isn't valid, it rejects it (with an exception or by returning `false`).

```java-run
public class Main {
    public static void main(String[] args) {
        Order o = new Order();
        System.out.println(o.getState());
        o.pay();
        o.ship();
        o.deliver();
        System.out.println(o.getState());

        try {
            o.cancel();                       // there is no transition from DELIVERED
        } catch (IllegalStateException e) {
            System.out.println("Rejected: " + e.getMessage());
        }
    }
}

enum OrderState { PENDING, PAID, SHIPPED, DELIVERED, CANCELLED }

class Order {
    private OrderState state = OrderState.PENDING;   // initial state

    OrderState getState() {
        return state;
    }

    void pay() {
        require(OrderState.PENDING, "pay");
        System.out.println("  issueInvoice()");
        state = OrderState.PAID;
    }

    void ship() {
        require(OrderState.PAID, "ship");
        System.out.println("  notifyCustomer()");
        state = OrderState.SHIPPED;
    }

    void deliver() {
        require(OrderState.SHIPPED, "deliver");
        state = OrderState.DELIVERED;
    }

    void cancel() {
        switch (state) {
            case PENDING -> state = OrderState.CANCELLED;
            case PAID -> {
                System.out.println("  refund()");
                state = OrderState.CANCELLED;
            }
            default -> throw new IllegalStateException("can't cancel an order that is " + state);
        }
    }

    private void require(OrderState needed, String event) {
        if (state != needed) {
            throw new IllegalStateException("can't " + event + " an order that is " + state);
        }
    }
}
```

When there are many states with very different behaviours, the **State pattern** is used: one class per state, all implementing the same interface, instead of a `switch` in each method (it's the "replace conditional with polymorphism" refactoring from unit 4).

> **Watch out:** Don't confuse state diagrams with activity diagrams. In the activity diagram, each box is something that **is done** (an action); in the state diagram, each box is a situation the object **is in**, waiting for an event.

> **Moka:** Many errors in real programs are transitions nobody drew: cancelling something already delivered, paying twice. A state diagram makes them visible before programming.
