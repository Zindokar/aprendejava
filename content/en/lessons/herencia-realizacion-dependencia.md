Besides associations, the class diagram has three more relationships, which correspond directly to Java concepts you already know: **inheritance** (`extends`), **realization** (`implements`) and **dependency** (a class that uses another one occasionally).

## Generalization (inheritance)

**Generalization** is the "**is a**" relationship between a general class (superclass) and a more specific one (subclass). It is drawn with a solid line ending in a **hollow triangle** pointing to the superclass:

```plantuml
abstract class Employee {
  # name : String
  + {abstract} salary() : double
}
class Permanent {
  - monthly : double
  + salary() : double
}
class SalesRep {
  - sales : double
  + salary() : double
}
Employee <|-- Permanent
Employee <|-- SalesRep
note right of Employee
  Abstract: the name and the
  abstract methods in italics
end note
```

- The subclass **doesn't repeat** the inherited attributes and operations; it only shows its own and the ones it **overrides** (`salary()`).
- Several subclasses of the same superclass can share a single arrow that branches out, as in the drawing.
- An **abstract** class is indicated with the name in italics or with `{abstract}`.

In PlantUML: `Employee <|-- Permanent`.

## Realization (implementing interfaces)

**Realization** indicates that a class **implements** an interface: it commits to fulfilling the contract. It is drawn with a **dashed** line and a **hollow triangle** towards the interface:

```plantuml
interface Flyer {
  + takeOff()
}
class Duck
class Plane
Flyer <|.. Duck
Flyer <|.. Plane
```

A shorthand notation is also used, the **lollipop**: a circle joined to the class with the name of the interface.

In PlantUML: `Flyer <|.. Duck`.

## Dependency

A **dependency** indicates that a class **uses** another temporarily: it receives it as a method parameter, creates it inside a method or calls its static methods, but **doesn't store it** as an attribute. If the used class changes, the one that depends on it may be affected. It is drawn with a **dashed** line and an **open arrow**:

```plantuml
class Report {
  + print(p : Printer)
}
class Printer
Report .> Printer : <<uses>>
```

```java
class Report {
    void print(Printer printer) {          // dependency: it uses it, but doesn't store it
        printer.send(this.toString());
    }
}
```

It's the weakest relationship. The difference from association lies in the duration: in an association, the object is stored in an attribute; in a dependency, it is only used during a method.

## Summary of the notation

| Relationship | Line | End | Meaning | Java |
| --- | --- | --- | --- | --- |
| Association | Solid | Nothing or open arrow | Knows | Attribute |
| Aggregation | Solid | White diamond (at the whole) | Has (weak) | Attribute that comes from outside |
| Composition | Solid | Black diamond (at the whole) | Is made up of | Attribute created inside |
| Generalization | Solid | Hollow triangle (at the superclass) | Is a | `extends` |
| Realization | Dashed | Hollow triangle (at the interface) | Implements | `implements` |
| Dependency | Dashed | Open arrow | Uses | Parameter, local variable |

In PlantUML:

```plantuml codigo
@startuml
abstract class Employee
interface Payable
Employee <|-- Permanent
Employee <|-- SalesRep
Payable <|.. Employee
Company "1" *-- "1..*" Department : has
Department "1" o-- "0..*" Employee
Payroll ..> Employee : uses
@enduml
```

(`*--` composition, `o--` aggregation, `<|--` inheritance, `<|..` realization, `..>` dependency.)

## From the diagram to the code and back

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Payable> payments = List.of(new Permanent("Ada", 2000), new SalesRep("Alan", 1000, 5000));
        Payroll payroll = new Payroll();
        for (Payable p : payments) {
            payroll.process(p);
        }
    }
}

interface Payable {                                   // «interface»
    double amount();
}

abstract class Employee implements Payable {          // realization: Payable <|.. Employee
    protected final String name;
    Employee(String name) { this.name = name; }
}

class Permanent extends Employee {                    // generalization: Employee <|-- Permanent
    private final double monthly;
    Permanent(String name, double monthly) { super(name); this.monthly = monthly; }
    public double amount() { return monthly; }
    public String toString() { return name; }
}

class SalesRep extends Employee {                     // generalization: Employee <|-- SalesRep
    private final double base, sales;
    SalesRep(String name, double base, double sales) { super(name); this.base = base; this.sales = sales; }
    public double amount() { return base + sales * 0.1; }
    public String toString() { return name; }
}

class Payroll {                                       // dependency: Payroll ..> Payable
    void process(Payable p) {
        System.out.printf("Pay %.2f € to %s%n", p.amount(), p);
    }
}
```

> **Watch out:** The inheritance arrow and the realization arrow point **upwards**, to the general class. It's a very common mistake to draw them the other way round, "from parent to child".

> **Moka:** Look at the type of line before the end: solid means structure (attributes, inheritance); dashed, commitment or use (interfaces, dependencies).
