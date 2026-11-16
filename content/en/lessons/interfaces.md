Inheritance groups classes that **are** the same thing. But sometimes unrelated classes **can do** the same thing: a duck, a plane and a drone can fly, and it makes no sense for them to inherit from a common superclass. To express "can do this", Java has **interfaces**.

## What an interface is

An **interface** is a list of methods a class commits to offering. It is declared with `interface` and its methods are, by default, **public and abstract**:

```java
interface Flyer {
    void takeOff();
    void land();
    int maxAltitude();
}
```

An interface is a **contract**: it doesn't say how things are done, only what you need to be able to do.

## Implementing an interface

A class signs the contract with **`implements`** and is obliged to implement all its methods, as `public`:

```java-run
public class Main {
    public static void main(String[] args) {
        Flyer[] flyers = { new Duck(), new Plane() };

        for (Flyer f : flyers) {
            f.takeOff();
            System.out.println("Maximum altitude: " + f.maxAltitude() + " m");
        }
    }
}

interface Flyer {
    void takeOff();
    int maxAltitude();
}

class Duck implements Flyer {
    @Override
    public void takeOff() {
        System.out.println("The duck flaps its wings");
    }

    @Override
    public int maxAltitude() {
        return 1000;
    }
}

class Plane implements Flyer {
    @Override
    public void takeOff() {
        System.out.println("The plane speeds down the runway");
    }

    @Override
    public int maxAltitude() {
        return 12000;
    }
}
```

`Duck` and `Plane` have no inheritance relationship at all, but both are `Flyer`s, so they fit in the same array and are treated the same way. Polymorphism works with interfaces exactly as with superclasses.

As with abstract classes, **you can't do `new Flyer()`**, but you can declare variables, arrays and parameters of type `Flyer`.

## Several interfaces at once

A class can only inherit from **one** class, but it can implement **as many interfaces as it likes**. And it can do both at the same time:

```java-run
public class Main {
    public static void main(String[] args) {
        Duck d = new Duck("Lucas");

        d.eat();
        d.takeOff();
        d.swim();
    }
}

interface Flyer {
    void takeOff();
}

interface Swimmer {
    void swim();
}

class Animal {
    protected String name;

    Animal(String name) {
        this.name = name;
    }

    void eat() {
        System.out.println(name + " eats");
    }
}

class Duck extends Animal implements Flyer, Swimmer {
    Duck(String name) {
        super(name);
    }

    @Override
    public void takeOff() {
        System.out.println(name + " flies");
    }

    @Override
    public void swim() {
        System.out.println(name + " swims");
    }
}
```

A `Duck` **is an** `Animal`, and it also **can** fly and swim. It can be stored in a variable of any of the four types: `Duck`, `Animal`, `Flyer` or `Swimmer`.

## Constants in an interface

The attributes of an interface are always **constants**: `public static final`, even if it isn't written:

```java
interface Limits {
    int MAX_SPEED = 120;      // equivalent to public static final int
}
```

## default methods

Since Java 8 an interface can include methods **with a body**, marked with **`default`**. The classes that implement it receive them ready-made and can override them if they want:

```java-run
public class Main {
    public static void main(String[] args) {
        Greeter[] all = { new Spanish(), new English() };
        for (Greeter g : all) {
            g.greetSeveralTimes(2);
        }
    }
}

interface Greeter {
    String greeting();                       // abstract

    default void greetSeveralTimes(int n) {  // with a body
        for (int i = 0; i < n; i++) {
            System.out.println(greeting());
        }
    }
}

class Spanish implements Greeter {
    @Override
    public String greeting() {
        return "Hola";
    }
}

class English implements Greeter {
    @Override
    public String greeting() {
        return "Hello";
    }
}
```

`default` methods were created to be able to **add methods to an interface that has already been published** without breaking all the classes that implemented it. Interfaces can also have `static` methods, which are called with the interface's name.

## Library interfaces

Java is full of interfaces that your classes can implement to fit into the library:

| Interface | Method | What it allows |
| --- | --- | --- |
| `Comparable<T>` | `int compareTo(T other)` | Your objects can be sorted (you'll see it in collections) |
| `Runnable` | `void run()` | Your object can run as a task |
| `AutoCloseable` | `void close()` | Using it in a `try-with-resources` |
| `Iterable<T>` | `iterator()` | Going through it with a for-each |

## Abstract class or interface?

| | Abstract class | Interface |
| --- | --- | --- |
| Relationship it expresses | **Is a** | **Can do** |
| How many per class | One (`extends`) | Several (`implements`) |
| Attributes | Any | Only constants |
| Constructors | Yes | No |
| Methods with a body | Yes | Only `default` and `static` |

A rule of thumb: if the classes share **state** (attributes) and code, an abstract class. If they only share a **capability**, an interface. And they can be combined: an abstract class can implement an interface and leave the missing methods to its subclasses.

## Programming against the interface

A piece of advice you'll hear a lot: declare variables and parameters with the **most general type that works for you**, usually an interface. That way the code works with any implementation:

```java
void takeOffAll(Flyer[] fleet) {    // works for ducks, planes, drones...
    for (Flyer f : fleet) {
        f.takeOff();
    }
}
```

> **Watch out:** The methods of an interface are `public` even if you don't write it. When implementing them you must write `public`, because visibility can't be reduced: if you forget, the error is `attempting to assign weaker access privileges`.

> **Moka:** An interface doesn't tell you what an object is, but what you can ask it for. And often that's all you need to know.
