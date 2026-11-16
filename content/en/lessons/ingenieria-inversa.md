In practice, very often the code exists and the diagram doesn't: you inherit a project without documentation, you join a team, or the original diagram became obsolete years ago. **Reverse engineering** goes the opposite way from the previous lesson: **obtaining the diagram from the code**, to understand how a system is organised.

## What reverse engineering is

**Reverse engineering** consists of analysing an existing system to identify its components and their relationships, and representing it at a higher level of abstraction. In the case of the class diagram, it means reading the code and drawing its classes, attributes, methods and relationships.

It is useful for:

- **Understanding** an unknown system before modifying it.
- **Documenting** a system that has no documentation.
- **Checking** that the code follows the intended design.
- **Detecting design problems**: circular dependencies, classes with too many relationships, hierarchies that are too deep.

## Translation rules from code to diagram

They are those of the previous lesson, the other way round:

| In the code | In the diagram |
| --- | --- |
| `private int x;` | `- x : int` |
| `public static int count()` | `+ count() : int` underlined |
| `abstract class` / `abstract` method | Name in italics |
| `class B extends A` | Generalisation: `A <\|-- B` |
| `class C implements I` | Realisation: `I <\|.. C` |
| Attribute whose type is another class of the system | Navigable association towards that class, multiplicity `1` or `0..1` |
| Attribute `List<Other>`, `Set<Other>`, `Other[]` | Association with multiplicity `*` |
| The class does `new` of its parts and doesn't share them | Composition |
| Parameter or local variable of another class | Dependency |

There are decisions the code **doesn't** state explicitly and that have to be deduced: whether a relationship is aggregation or composition, the minimum multiplicity (can the attribute be `null`?), or the name of the association.

## Tools

Doing it by hand is useful with a few classes, but in a real project tools are used:

- **IntelliJ IDEA Ultimate**: *Diagrams → Show Diagram* on a package generates the class diagram.
- **Eclipse** with plugins such as ObjectAid.
- **StarUML, Visual Paradigm, Modelio**: they import the source code and create the model.
- **PlantUML generators** from the code, which can be run in continuous integration to keep the documentation always up to date.

An automatic tool draws **everything**, and the result is usually unreadable. The analyst's job is to **filter**: choose the important classes, hide getters and setters, group by package and keep what answers the question you want answered.

## Introspection: code that describes itself

Java lets a program examine its own classes while it runs, through **reflection** (`java.lang.reflect`). It's exactly what reverse engineering tools that work with `.class` files use, and also what JUnit uses to find the `@Test` methods:

```java-run
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;

public class Main {
    public static void main(String[] args) {
        describe(Account.class);
    }

    static void describe(Class<?> c) {
        System.out.println(c.getSimpleName() + (c.getSuperclass() != Object.class ? " extends " + c.getSuperclass().getSimpleName() : ""));
        for (Field f : c.getDeclaredFields()) {
            System.out.println("  " + symbol(f.getModifiers()) + " " + f.getName() + " : " + f.getType().getSimpleName());
        }
        for (Method m : c.getDeclaredMethods()) {
            System.out.println("  " + symbol(m.getModifiers()) + " " + m.getName() + "() : " + m.getReturnType().getSimpleName());
        }
    }

    static String symbol(int modifiers) {
        if (Modifier.isPublic(modifiers)) return "+";
        if (Modifier.isPrivate(modifiers)) return "-";
        if (Modifier.isProtected(modifiers)) return "#";
        return "~";
    }
}

class Product {
    protected String name;
}

class Account extends Product {
    private double balance;
    private final String iban = "ES00";

    public double getBalance() {
        return balance;
    }

    void block() { }
}
```

(The order in which reflection returns the attributes and methods isn't guaranteed.)

## An example of reverse engineering

Given this code:

```java
public abstract class Vehicle {
    private String plate;
    public abstract double tax();
}

public class Car extends Vehicle implements Comparable<Car> {
    private int seats;
    private Engine engine = new Engine();
    private List<Inspection> inspections = new ArrayList<>();
    public double tax() { ... }
    public int compareTo(Car other) { ... }
}

public class Garage {
    public void repair(Car car) { ... }
}
```

The diagram is:

```plantuml codigo
@startuml
abstract class Vehicle {
  - plate : String
  + {abstract} tax() : double
}
class Car {
  - seats : int
  + tax() : double
  + compareTo(other : Car) : int
}
interface "Comparable<Car>" as Comparable
Vehicle <|-- Car
Comparable <|.. Car
Car *-- "1" Engine
Car --> "0..*" Inspection
Garage ..> Car : uses
@enduml
```

- `Engine` is created inside `Car`: composition.
- `inspections` is a list: association with multiplicity `0..*`. (Aggregation? The code doesn't make it clear: it depends on whether the inspections exist without the car.)
- `Garage` receives a `Car` as a parameter: dependency.

> **Watch out:** A diagram obtained through reverse engineering reflects the code **as it is**, not as it should be. If the design is bad, the diagram will show it very clearly, and that is precisely one of its uses.

> **Moka:** When you join a new project, first draw the five or six most important classes and how they relate. You'll understand the system much sooner than by reading file by file.
