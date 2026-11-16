In the previous lesson, the `Shape` class had an `area()` method that returned `0`. It was a hack: what is the area of any shape? It makes no sense. And it doesn't make sense to do `new Shape()` either: in the real world nobody draws "a shape", but a circle or a rectangle. **Abstract classes** express exactly this.

## Abstract methods

An **abstract method** is a method that is declared but **not implemented**: it has a header and ends with `;`, without a body. It is marked with `abstract`:

```java
abstract double area();
```

It means: "every shape has an area, but how it is calculated will be said by each subclass".

## Abstract classes

A class that has any abstract method must also be declared **`abstract`**:

```java-run
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(1), new Rectangle(4, 3) };

        for (Shape s : shapes) {
            s.describe();
        }
    }
}

abstract class Shape {
    abstract double area();          // no body
    abstract String name();

    void describe() {                // a normal method, which uses the abstract ones
        System.out.printf("%s with area %.2f%n", name(), area());
    }
}

class Circle extends Shape {
    private double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    double area() {
        return Math.PI * radius * radius;
    }

    @Override
    String name() {
        return "Circle";
    }
}

class Rectangle extends Shape {
    private double width;
    private double height;

    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    double area() {
        return width * height;
    }

    @Override
    String name() {
        return "Rectangle";
    }
}
```

An abstract class can mix abstract methods with normal methods, attributes and constructors. Look at `describe()`: it is implemented in `Shape` and calls `area()` and `name()`, whose workings it doesn't know. At run time, the subclass's versions are used.

## Objects can't be created

You **can't create objects** of an abstract class:

```java-run
public class Main {
    public static void main(String[] args) {
        Shape s = new Shape();
    }
}

abstract class Shape {
    abstract double area();
}
```

`Shape is abstract; cannot be instantiated`. But you can declare **variables** of that type (`Shape s = new Circle(1);`), arrays and parameters. That's exactly what makes polymorphism possible.

## Subclasses are obliged

A subclass of an abstract class **must implement all the abstract methods**, or be declared abstract itself. If one is forgotten, it doesn't compile:

```java-run
public class Main {
    public static void main(String[] args) {
        new Square(3);
    }
}

abstract class Shape {
    abstract double area();
    abstract double perimeter();
}

class Square extends Shape {
    private double side;

    Square(double side) {
        this.side = side;
    }

    @Override
    double area() {
        return side * side;
    }
    // perimeter() is missing
}
```

`Square is not abstract and does not override abstract method perimeter() in Shape`. That obligation is the big advantage: with the `area()` that returned `0`, a subclass could forget to override it and the program gave wrong results without warning. Now forgetting is a compile error.

## Constructors in an abstract class

Even though no objects can be created from it, an abstract class can have **constructors**: subclasses call them with `super(...)` to initialise the common part.

```java-run
public class Main {
    public static void main(String[] args) {
        Employee[] staff = {
            new FullTime("Ada", 2000),
            new Hourly("Alan", 80, 15)
        };

        for (Employee e : staff) {
            System.out.println(e.getName() + ": " + e.salary());
        }
    }
}

abstract class Employee {
    private String name;

    protected Employee(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public abstract double salary();
}

class FullTime extends Employee {
    private double monthly;

    public FullTime(String name, double monthly) {
        super(name);
        this.monthly = monthly;
    }

    @Override
    public double salary() {
        return monthly;
    }
}

class Hourly extends Employee {
    private int hours;
    private double rate;

    public Hourly(String name, int hours, double rate) {
        super(name);
        this.hours = hours;
        this.rate = rate;
    }

    @Override
    public double salary() {
        return hours * rate;
    }
}
```

## The template method

The pattern of `describe()` is very common and has a name: the **template method**. The abstract class fixes the steps of a process and lets the subclasses fill in the gaps:

```java
abstract class Report {
    public final void generate() {       // final: the order of the steps can't be changed
        header();
        body();                          // each report, its own
        footer();
    }

    private void header() { System.out.println("=== REPORT ==="); }
    private void footer() { System.out.println("=== END ==="); }

    protected abstract void body();
}
```

## Summary

| | Normal class | Abstract class |
| --- | --- | --- |
| `new` | Yes | **No** |
| Abstract methods | Can't have them | Can have them (zero or more) |
| Methods with a body, attributes, constructors | Yes | Yes |
| Variables of its type | Yes | Yes |

Make a class abstract when it represents a **general concept** of which only its concrete versions make sense: `Shape`, `Employee`, `Animal`, `Vehicle`.

> **Watch out:** `abstract` and `final` are opposites: an abstract class exists to be inherited from, and a `final` one forbids it. An abstract method can't be `private` or `static` either, because nobody could override it.

> **Moka:** An abstract method is a promise the class makes on behalf of all its children: "we'll all know how to do this". The compiler makes sure they keep it.
