Classes don't live in isolation: a student enrols in a course, an order has lines, a car has an engine. **Relationships** are the most important part of a class diagram, because they show how objects collaborate. In this lesson you'll see **association** relationships, and their stronger forms, **aggregation** and **composition**.

## Association

An **association** indicates that the objects of one class are **connected** with those of another and can communicate. It is drawn as a line between the two classes:

```plantuml
class Teacher
class Module
Teacher "1" - "0..*" Module : teaches >
```

An association can have:

- A **name** (a verb: *teaches*), sometimes with an arrow indicating the reading direction.
- **Multiplicities** at each end: how many objects of that class are related to **one** of the other. Here: a teacher teaches from zero to many modules, and each module is taught by one teacher.
- **Roles**: the part each class plays in the relationship (`tutor`, `students`).

It is read like this: "a `Teacher` teaches `0..*` modules; a `Module` is taught by `1` teacher".

### Navigability

An arrow at one end indicates that the relationship can be **traversed in that direction**: from one object you can reach the other.

```plantuml
class Order
class Customer
Order "0..*" -> "1" Customer
note bottom of Order
  The order knows its customer;
  the customer doesn't know their orders.
end note
```

In Java, navigability is an **attribute**: `Order` has a `Customer customer` attribute. If the association is bidirectional, each class has an attribute of the other.

### From the association to the code

The multiplicity of the navigable end decides the type of the attribute:

| Multiplicity | Attribute in Java |
| --- | --- |
| `1` | `private Customer customer;` (mandatory: it is usually requested in the constructor) |
| `0..1` | `private Customer customer;` (it can be `null`) |
| `0..*` or `1..*` | `private List<Module> modules = new ArrayList<>();` |

### Reflexive association

A class can be associated **with itself**: an `Employee` has a `boss` who is also an `Employee`; a forum `Topic` has `replies` that are topics.

## Aggregation

**Aggregation** is a weak **whole-part** association: the whole **contains** parts, but the parts **can exist on their own** and can belong to several wholes. It is drawn with a **white diamond** on the side of the whole:

```plantuml
class Team
class Player
Team "1" o- "0..*" Player
```

A player exists even if the team disappears, and can change teams.

## Composition

**Composition** is a **strong** whole-part relationship: the parts **make no sense without the whole**, belong to a single whole and **are created and destroyed with it**. It is drawn with a **black diamond**:

```plantuml
class Invoice
class InvoiceLine
Invoice "1" *- "1..*" InvoiceLine
```

If the invoice is deleted, its lines disappear with it; a line can't move to another invoice.

## Comparison

| | Association | Aggregation ◇ | Composition ◆ |
| --- | --- | --- | --- |
| Relationship | "uses", "knows" | "has" (weak) | "is made up of" (strong) |
| Does the part live without the whole? | Yes | Yes | **No** |
| Can it be shared? | Yes | Yes | **No**: a single whole |
| Multiplicity of the whole | Any | Any | `1` (or `0..1`) |
| In Java | An attribute that is received | An attribute received from outside | The part is **created inside** the whole |
| Example | Teacher — Module | Team ◇ Player | Invoice ◆ InvoiceLine |

In code, the difference lies in **who creates the part** (you saw it in the composition lesson of unit 6 of Programming):

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Aggregation: the players exist outside the team and are passed to it
        Player ada = new Player("Ada");
        Team team = new Team("The Compilers");
        team.sign(ada);

        // Composition: the invoice itself creates the lines
        Invoice inv = new Invoice("I-001");
        inv.addLine("Keyboard", 2, 30);
        inv.addLine("Mouse", 1, 15);

        System.out.println(team.getName() + ": " + team.getPlayers());
        System.out.println(inv.getNumber() + ": " + inv.total() + " €");
    }
}

class Player {
    private final String name;
    Player(String name) { this.name = name; }
    @Override public String toString() { return name; }
}

class Team {                                         // Team ◇── Player
    private final String name;
    private final List<Player> players = new ArrayList<>();
    Team(String name) { this.name = name; }
    void sign(Player p) { players.add(p); }          // the part comes from outside
    String getName() { return name; }
    List<Player> getPlayers() { return players; }
}

class Invoice {                                      // Invoice ◆── InvoiceLine
    private final String number;
    private final List<InvoiceLine> lines = new ArrayList<>();
    Invoice(String number) { this.number = number; }
    void addLine(String product, int units, double price) {
        lines.add(new InvoiceLine(product, units, price));        // the part is created inside
    }
    double total() {
        return lines.stream().mapToDouble(InvoiceLine::amount).sum();
    }
    String getNumber() { return number; }
}

class InvoiceLine {
    private final String product;
    private final int units;
    private final double price;
    InvoiceLine(String product, int units, double price) {
        this.product = product;
        this.units = units;
        this.price = price;
    }
    double amount() { return units * price; }
}
```

## Association class

Sometimes the relationship itself has data. The **mark** doesn't belong to the student or to the module: it belongs to the student **in** that module. It is modelled with an **association class**, joined to the association's line with a dashed line:

```plantuml
class Student
class Module
class Enrolment {
  - mark : double
  - sitting : int
}
Student "0..*" - "0..*" Module
(Student, Module) .. Enrolment
```

In Java it is implemented as a normal class, `Enrolment`, with references to the student and the module, and its own attributes.

> **Watch out:** Don't overuse composition. If you're not sure whether the part can live without the whole, it's probably an aggregation or a simple association.

> **Moka:** Read each relationship aloud in both directions, with its multiplicities. If any sentence sounds odd ("a module is taught by zero teachers"), the diagram has an error.
