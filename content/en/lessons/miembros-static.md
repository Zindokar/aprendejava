Until now each attribute belonged to an object: each student has a name, each account its balance. But some data doesn't belong to any specific object, but **to the whole class**: how many students have been created, what VAT rate applies to every product. That's what `static` is for.

## static attributes

A **`static`** (or *class*) attribute exists **only once**, shared by all the objects. It doesn't matter how many objects are created, even if none is created.

```java-run
public class Main {
    public static void main(String[] args) {
        Student a = new Student("Ada");
        Student b = new Student("Alan");
        Student c = new Student("Grace");

        System.out.println(Student.total);
    }
}

class Student {
    static int total;        // one for the whole class
    String name;             // one for each student

    Student(String name) {
        this.name = name;
        total++;             // each new student increments the shared counter
    }
}
```

There are three different names in memory, but a single `total`. It is accessed with the **class name**: `Student.total`.

| | Instance attribute | `static` attribute |
| --- | --- | --- |
| How many there are | One per object | One per class |
| Belongs to | Each object | The class |
| Accessed with | `object.attribute` | `Class.attribute` |
| Exists | When the object is created | From when the class is loaded |

## A classic use: automatic identifiers

A static counter is used to give each object a unique number:

```java-run
public class Main {
    public static void main(String[] args) {
        Order a = new Order("Keyboard");
        Order b = new Order("Mouse");
        Order c = new Order("Monitor");

        System.out.println(b.getId() + ": " + b.getItem());
        System.out.println(c.getId() + ": " + c.getItem());
    }
}

class Order {
    private static int nextId = 1;   // shared

    private int id;                   // each order's own
    private String item;

    public Order(String item) {
        this.item = item;
        this.id = nextId;
        nextId++;
    }

    public int getId() {
        return id;
    }

    public String getItem() {
        return item;
    }
}
```

## static methods

A **`static`** method belongs to the class and is called **without creating any object**: `Math.sqrt(9)`, `Integer.parseInt("42")`, `LocalDate.now()`. They are the methods you wrote in the first units.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Converter.toFahrenheit(100));
        System.out.println(Converter.toCelsius(32));
    }
}

class Converter {
    static double toFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }

    static double toCelsius(double fahrenheit) {
        return (fahrenheit - 32) * 5 / 9;
    }
}
```

It makes sense for a method to be `static` when its result **depends only on its parameters**, not on the state of any object.

## What a static method can't do

A static method doesn't run on any object, so it **has no `this`** and **can't use instance attributes or methods** directly:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Student.describe());
    }
}

class Student {
    String name;

    static String describe() {
        return "Student " + name;     // whose name?
    }
}
```

The error, `non-static variable name cannot be referenced from a static context`, is one of the most common ones at the beginning. It means just that: you are in a class method and you are asking for a value that only exists inside an object. The other way round is fine: an instance method can use the static members.

That's why `main`, which is `static`, couldn't call your methods unless they were also `static`… or unless you created an object first.

## Class constants

The combination **`static final`** defines a shared constant: it exists once and never changes. It is written in uppercase with underscores and is usually `public`, because since it can't be changed there is no danger in showing it.

```java-run
public class Main {
    public static void main(String[] args) {
        Product p = new Product("Keyboard", 100);

        System.out.println(p.priceWithVat());
        System.out.println(Product.VAT);
        System.out.println(Math.PI);
    }
}

class Product {
    public static final double VAT = 0.21;

    private String name;
    private double price;

    public Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    public double priceWithVat() {
        return price * (1 + VAT);
    }
}
```

`Math.PI`, `Integer.MAX_VALUE` or `Double.MAX_VALUE` are constants of this kind.

## final instance attributes

`final` without `static` is useful too: a `final` attribute belongs to each object, but **can only be assigned once**, in the declaration or in the constructor. It is perfect for data that identifies the object and must not change:

```java
class Person {
    private final String idNumber;   // set at birth and never changes
    private String address;          // this one can change

    Person(String idNumber) {
        this.idNumber = idNumber;
    }
}
```

## Utility classes

A class with only static methods and constants, like `Math` or `Arrays`, is called a **utility class**. It makes no sense to create objects of it, and that is usually prevented with a private constructor:

```java
class Geometry {
    public static final double PI = 3.14159265;

    private Geometry() { }            // nobody can do new Geometry()

    public static double circleArea(double radius) {
        return PI * radius * radius;
    }
}
```

## Static or not?

Ask yourself this question: **does the data or the operation change from one object to another?**

- A student's name → it changes → **instance**.
- The total number of students → it belongs to no student → **`static`**.
- `greet()`, which uses the name → **instance**.
- `Student.getTotal()` → **`static`**.

> **Watch out:** Java lets you write `a.total` with an object in front, but it is misleading: it looks like `a`'s data and it belongs to the whole class. Always write `Student.total`.

> **Moka:** If you catch yourself adding `static` to everything to make the compiler stop complaining, stop. What the compiler is telling you is that you are missing an object.
