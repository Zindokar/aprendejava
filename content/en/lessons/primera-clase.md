Until now you have **used** classes written by others: `String`, `Scanner`, `LocalDate`. The time has come to **create your own**. Designing classes is the heart of object-oriented programming: it means inventing your own data types, tailored to the problem you want to solve.

## Why they are needed

Imagine a program that manages students. With what you know, each student's data would go in loose variables or in parallel arrays (one for names, another for ages, another for marks), and you would have to remember that position 3 of the three arrays is the same student. The natural thing would be to have **a single "student" value** that carries its name, its age and its mark inside. That is a class.

## Defining a class

A class is defined with the word `class`, a name in *UpperCamelCase* and, in braces, its **attributes** (the data of each object) and its **methods** (what it can do):

```java-run
public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Ada";
        s.age = 19;
        s.mark = 9.5;

        System.out.println(s.name + " is " + s.age + " years old");
        s.greet();
    }
}

class Student {
    // Attributes: the data each student has
    String name;
    int age;
    double mark;

    // Methods: what a student can do
    void greet() {
        System.out.println("Hi, I'm " + name);
    }
}
```

In this playground the whole program goes in a single file, so the new classes are written **below** `Main`. In a real project, each class goes in its own file, with the same name as the class (`Student.java`).

Notice that the methods of `Student` **don't have `static`**: they are instance methods, which act on a specific object.

## Attributes

**Attributes** (also *fields* or *instance variables*) are declared inside the class, but outside the methods. Each object has **its own copy** of them:

```java-run
public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Ada";
        a.mark = 9.5;

        Student b = new Student();
        b.name = "Alan";
        b.mark = 7.0;

        System.out.println(a.name + ": " + a.mark);
        System.out.println(b.name + ": " + b.mark);
    }
}

class Student {
    String name;
    double mark;
}
```

`a` and `b` are two objects of the same class, each one with its own state. Attributes are accessed with the dot: `object.attribute`.

Unlike local variables, attributes **have a default value**: `0` for numbers, `false` for `boolean` and `null` for objects. A newly created `Student` has `name` set to `null` and `mark` set to `0.0`.

## Methods that use the attributes

What makes an instance method special is that it **sees the attributes of the object** it is called on. When you write `a.greet()`, inside the method `name` is `a`'s name; with `b.greet()`, it's `b`'s.

```java-run
public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle();
        r.width = 4;
        r.height = 3;

        System.out.println(r.area());
        System.out.println(r.perimeter());
        System.out.println(r.isSquare());

        r.scale(2);
        System.out.println(r.area());
    }
}

class Rectangle {
    double width;
    double height;

    double area() {
        return width * height;
    }

    double perimeter() {
        return 2 * (width + height);
    }

    boolean isSquare() {
        return width == height;
    }

    void scale(double factor) {
        width = width * factor;
        height = height * factor;
    }
}
```

Some methods **query** the state (`area`, `isSquare`) and some **change** it (`scale`). The data and the operations that work on it are together: whoever uses a `Rectangle` doesn't need to know the area formula, just ask for it.

## State changes over time

An object remembers its state from one call to the next. That is the fundamental difference from the static methods you wrote before, whose local variables disappeared at the end:

```java-run
public class Main {
    public static void main(String[] args) {
        Counter clicks = new Counter();

        clicks.increment();
        clicks.increment();
        clicks.increment();

        System.out.println(clicks.value);
    }
}

class Counter {
    int value;

    void increment() {
        value++;
    }
}
```

## Class, object, attribute, method

| Concept | What it is | In the example |
| --- | --- | --- |
| **Class** | The mould: defines attributes and methods | `Rectangle` |
| **Object** (instance) | An item created with `new` | the rectangle `r` |
| **Attribute** | A piece of data each object has | `width`, `height` |
| **Method** | An operation the object can do | `area()`, `scale()` |
| **State** | The current values of its attributes | width 4, height 3 |

## How a class is designed

To decide what to put in a class, ask yourself two questions about the thing it represents:

- **What data describes it?** → attributes. (For a bank account: holder, balance.)
- **What can be done with it?** → methods. (Deposit, withdraw, check the balance.)

Class names are **singular nouns** (`Student`, `Account`, `Product`) and method names are **verbs** (`deposit`, `calculateAverage`).

> **Watch out:** `Student s;` only declares the variable. Until you do `s = new Student();` there is no object, and `s.name` would give a compile error (or a `NullPointerException` if `s` is `null`).

> **Moka:** A class is a new type that you invent. Just as you can declare an `int` or a `String`, you can now declare a `Student`. You have just extended the language.
