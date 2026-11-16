A design class diagram contains almost all the information needed to write the skeleton of the code: classes, attributes with their type and visibility, method headers, inheritance and relationships. Going from the diagram to the code is called **forward engineering**, and it can be done by hand or with tools that **generate** it automatically.

## Translation rules

| In the diagram | In Java |
| --- | --- |
| Class | `class Name { }` in its own file `Name.java` |
| Abstract class (italics) | `abstract class` |
| «interface» | `interface` |
| «enumeration» | `enum` |
| Attribute `- x : int` | `private int x;` |
| Attribute `{readOnly}` | `final` |
| Underlined member | `static` |
| Operation `+ f(a : int) : double` | `public double f(int a) { ... }` |
| Operation in italics | `abstract` (no body) |
| Generalization `A <\|-- B` | `class B extends A` |
| Realization `I <\|.. C` | `class C implements I` |
| Navigable association with multiplicity `1` or `0..1` | Attribute of the other class's type |
| Navigable association with multiplicity `*` | Attribute `List<Other>` (or `Set`) |
| Composition | The class creates its parts (`new` inside) |
| Aggregation | The class receives its parts (through the constructor or a method) |
| Dependency | Parameter or local variable, no attribute |
| Package | `package` and folder |

## A complete example

```plantuml codigo
@startuml
enum State {
  PENDING
  SHIPPED
  DELIVERED
}

class Customer {
  - name : String
  + Customer(name : String)
  + getName() : String
}

class Order {
  - {static} next : int = 1
  - number : int {readOnly}
  - state : State
  + Order(customer : Customer)
  + add(product : String, price : double)
  + ship()
  + total() : double
}

class Line {
  - product : String
  - price : double
}

Order "0..*" --> "1" Customer
Order "1" *-- "1..*" Line
Order --> "1" State
@enduml
```

Applying the rules, the skeleton is:

```java
enum State { PENDING, SHIPPED, DELIVERED }

public class Order {
    private static int next = 1;
    private final int number;
    private State state;
    private Customer customer;                      // association 1 → attribute
    private List<Line> lines = new ArrayList<>();   // composition 1..* → list, created inside

    public Order(Customer customer) { }
    public void add(String product, double price) { }
    public void ship() { }
    public double total() { return 0; }
}
```

The diagram gives the **structure**; the **body** of the methods is written by the programmer from the requirements (or from the behaviour diagrams of the next unit).

## Automatic generation

Modelling tools (StarUML, Visual Paradigm, Modelio, Enterprise Architect) can **generate the code** from the diagram: they create a file per class with the attributes, the method headers (empty or with a `TODO`), the inheritance and the association attributes.

Advantages:

- It saves repetitive work and avoids transcription errors.
- It guarantees that the code starts out faithful to the design.

Limitations:

- It only generates the skeleton: the logic has to be written.
- If the code is then changed by hand, the diagram becomes **out of date**. Some tools allow **round-trip engineering**: regenerating the code without losing what was written and updating the diagram with the changes in the code.

## Model-driven development

Taking the idea to the extreme, **model-driven development** (MDD) proposes that the model be the main product and that the code be generated almost entirely from it. It is used in some domains (embedded systems, highly standardized business applications), but in most projects the diagram is a design and communication tool, and the code is written by hand.

> **Watch out:** A design diagram says **which** classes there are and **which** methods they have, but not **how** they work. Generating the code isn't programming: it's preparing the ground for programming.

> **Moka:** Practise the translation in both directions until it becomes automatic: when reading a diagram, see the code; when reading code, see the diagram.
