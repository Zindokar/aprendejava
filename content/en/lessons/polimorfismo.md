Inheritance and overriding pave the way for the most powerful idea in object-oriented programming: **polymorphism**. It means "many forms": the same variable can refer to objects of different classes, and the same call does different things depending on the object behind it.

## A variable of the superclass

If a `Dog` **is an** `Animal`, then a dog can be stored in a variable of type `Animal`:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();        // a Dog stored as an Animal
        a.makeSound();

        a = new Cat();               // the same variable, now a Cat
        a.makeSound();
    }
}

class Animal {
    void makeSound() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    @Override
    void makeSound() {
        System.out.println("Meow!");
    }
}
```

The variable is of type `Animal`, but each time the method of the object it holds at that moment is run. The other way round isn't possible: `Dog d = new Animal();` doesn't compile, because not every animal is a dog.

## Type of the variable and type of the object

In `Animal a = new Dog();` there are two types at play:

| | Which it is | What it decides |
| --- | --- | --- |
| **Type of the variable** (static) | `Animal` | Which methods **can be called**. The compiler checks it. |
| **Type of the object** (dynamic) | `Dog` | Which version of the method **runs**. Decided at run time. |

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();

        a.makeSound();       // exists in Animal: can be called; Dog's version runs
        a.fetchBall();       // doesn't exist in Animal: doesn't compile
    }
}

class Animal {
    void makeSound() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Woof!");
    }

    void fetchBall() {
        System.out.println("Here's the ball");
    }
}
```

The compiler only knows that `a` is an `Animal`, and animals don't fetch balls. Even though there really is a dog inside, it doesn't let you call the method.

## Dynamic binding

The decision of which method to run is made **when the program runs**, by looking at the real object. This is called **dynamic binding**. It is what lets you write code that works with the superclass without knowing the subclasses:

```java-run
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {
            new Circle(1),
            new Rectangle(4, 3),
            new Circle(2),
            new Rectangle(1, 1)
        };

        double total = 0;
        for (Shape s : shapes) {
            System.out.printf("%s: %.2f%n", s.name(), s.area());
            total += s.area();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

class Shape {
    String name() {
        return "Shape";
    }

    double area() {
        return 0;
    }
}

class Circle extends Shape {
    private double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    @Override
    String name() {
        return "Circle";
    }

    @Override
    double area() {
        return Math.PI * radius * radius;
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
    String name() {
        return "Rectangle";
    }

    @Override
    double area() {
        return width * height;
    }
}
```

A single array stores circles and rectangles, and the loop treats them all the same: `s.area()`. Each shape knows how to calculate its own. There isn't a single `if` asking what kind of shape it is.

## The advantage: code open to what's new

Imagine that tomorrow a `Triangle` is needed. Writing the new class is enough:

```java
class Triangle extends Shape {
    // ... its own name() and area()
}
```

The loop that adds up areas **doesn't change**: it works with triangles without ever having seen them. Without polymorphism you would have to find every place in the program that asks "is it a circle? is it a rectangle?" and add one more case.

## Polymorphic parameters

The same goes for parameters. A method that receives an `Animal` accepts any subclass:

```java-run
public class Main {
    public static void main(String[] args) {
        Vet v = new Vet();
        v.examine(new Dog());
        v.examine(new Cat());
    }
}

class Vet {
    void examine(Animal a) {
        System.out.print("Examining... ");
        a.makeSound();
    }
}

class Animal {
    void makeSound() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    @Override
    void makeSound() {
        System.out.println("Meow!");
    }
}
```

It is what `System.out.println(Object x)` already did: it accepts any object because they are all `Object`s, and calls its `toString()`, which each class overrides in its own way.

## What isn't polymorphic

Only **instance methods** are bound dynamically. Attributes and `static` methods are chosen according to the type of the **variable**:

```java-run
public class Main {
    public static void main(String[] args) {
        A x = new B();
        System.out.println(x.name);       // attribute: A's
        System.out.println(x.who());      // method: B's
    }
}

class A {
    String name = "attribute of A";

    String who() {
        return "method of A";
    }
}

class B extends A {
    String name = "attribute of B";       // doesn't override: it hides

    @Override
    String who() {
        return "method of B";
    }
}
```

That's one more reason to keep attributes `private` and access them through methods.

> **Watch out:** If you see in a program a chain of `if`s asking for the type of an object to decide what to do, it is almost always a method that should be overridden in each subclass.

> **Moka:** Polymorphism lets you say "do your thing" without knowing who you are talking to. The caller doesn't change; what changes is who answers.
