A class's name says what it is; its attributes and operations say what it knows and what it can do. UML has a precise syntax for writing them, with **visibility**, **type**, **multiplicity** and other details, which corresponds almost one to one with Java code.

## Attributes

The full syntax of an attribute is:

```text
visibility name : type [multiplicity] = initialValue {properties}
```

| UML | Java |
| --- | --- |
| `- name : String` | `private String name;` |
| `- marks : double[0..*]` | `private double[] marks;` (or a list) |
| `+ MAX_STUDENTS : int = 30 {readOnly}` (underlined) | `public static final int MAX_STUDENTS = 30;` |
| `# balance : double = 0` | `protected double balance = 0;` |
| `- / age : int` | **Derived** attribute: it is calculated from others (the date of birth) |

Only the name is mandatory; the rest is added depending on the level of detail.

## Visibility

| UML symbol | Visibility | Java |
| --- | --- | --- |
| `+` | Public | `public` |
| `-` | Private | `private` |
| `#` | Protected | `protected` |
| `~` | Package | no modifier |

The design rule is the same as in unit 6 of Programming: private attributes (`-`) and public operations (`+`) unless there is a reason.

## Operations

```text
visibility name(parameter : type, ...) : returnType {properties}
```

| UML | Java |
| --- | --- |
| `+ getBalance() : double` | `public double getBalance()` |
| `+ deposit(amount : double)` | `public void deposit(double amount)` (no type = `void`) |
| `+ transfer(target : Account, amount : double) : boolean` | `public boolean transfer(Account target, double amount)` |
| `+ Account(holder : String)` | Constructor |
| `+ getTotal() : int` (underlined) | `public static int getTotal()` |
| *`+ area() : double`* (italics) | `public abstract double area()` |

Parameters can have a direction (`in`, `out`, `inout`), although in Java they are all input parameters.

## Multiplicity

**Multiplicity** indicates how many values an attribute can have (or, as you'll see in the next lesson, how many objects take part in a relationship):

| Multiplicity | Meaning |
| --- | --- |
| `1` | Exactly one (the default) |
| `0..1` | Zero or one (optional) |
| `*` or `0..*` | Any number, including none |
| `1..*` | At least one |
| `2..5` | Between two and five |

In Java, a multiplicity greater than one is implemented with an **array** or, better, with a **collection** (`List`, `Set`).

## A complete example

```plantuml
class Student {
  - idNumber : String {readOnly}
  - name : String
  - marks : double [0..*]
  - {static} totalStudents : int = 0
  + Student(idNumber : String, name : String)
  + getName() : String
  + addMark(mark : double)
  + average() : double
  + {static} getTotalStudents() : int
}
```

Which in Java is:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Student s = new Student("111A", "Ada");
        s.addMark(8);
        s.addMark(9.5);
        new Student("222B", "Alan");

        System.out.println(s.getName() + ": " + s.average());
        System.out.println("Students: " + Student.getTotalStudents());
    }
}

class Student {
    private final String idNumber;                      // {readOnly} → final
    private String name;
    private List<Double> marks = new ArrayList<>();     // [0..*] → collection
    private static int totalStudents = 0;               // underlined → static

    public Student(String idNumber, String name) {
        this.idNumber = idNumber;
        this.name = name;
        totalStudents++;
    }

    public String getName() {
        return name;
    }

    public void addMark(double mark) {                  // no return type → void
        marks.add(mark);
    }

    public double average() {
        return marks.stream().mapToDouble(Double::doubleValue).average().orElse(0);
    }

    public static int getTotalStudents() {
        return totalStudents;
    }
}
```

## Level of detail

You don't need to put everything in every diagram:

- In an **analysis** diagram (to understand the problem with the client): classes, main attributes without types, and relationships.
- In a **design** diagram (for programming): visibilities, types, parameters, multiplicities.
- Trivial getters and setters are usually **left out** so as not to clutter the diagram: they are taken for granted.

> **Watch out:** In UML the type goes **after** the name (`balance : double`) and in Java **before** it (`double balance`). It's the most common mistake when going from one to the other.

> **Moka:** Visibility in the diagram isn't an aesthetic detail: it's a design decision. Every `+` is a promise the class will have to keep.
