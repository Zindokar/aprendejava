In the previous lesson you created an empty object and filled in its attributes one by one. That has two problems: it is awkward, and for a while there is a **half-built** object (a student with no name, a rectangle with width 0). The solution is for the object to be born already complete: that is what **constructors** are for.

## What a constructor is

A **constructor** is a special block of code that runs **when the object is created** with `new`. Its job is to leave it in a valid initial state. You can recognise it because:

- It has **exactly the same name as the class**.
- It **has no return type**, not even `void`.

```java-run
public class Main {
    public static void main(String[] args) {
        Student a = new Student("Ada", 19);
        Student b = new Student("Alan", 23);

        System.out.println(a.name + ", " + a.age);
        System.out.println(b.name + ", " + b.age);
    }
}

class Student {
    String name;
    int age;

    Student(String initialName, int initialAge) {
        name = initialName;
        age = initialAge;
    }
}
```

The arguments written in `new Student("Ada", 19)` are the ones the constructor receives. Now it is **impossible** to create a student without a name: the compiler doesn't allow it.

## The word this

Giving the parameters names different from the attributes (`initialName`) is awkward. The natural thing is to give them the same name, but then the parameter **hides** the attribute: inside the constructor, `name` would be the parameter, and `name = name;` would do nothing.

The word **`this`** resolves the ambiguity. `this` is a reference to the **object itself**, the one being created or the one the method was called on. `this.name` is always the attribute:

```java-run
public class Main {
    public static void main(String[] args) {
        Student a = new Student("Ada", 19);
        a.introduce();
    }
}

class Student {
    String name;
    int age;

    Student(String name, int age) {
        this.name = name;   // attribute = parameter
        this.age = age;
    }

    void introduce() {
        System.out.println("I'm " + this.name + " and I'm " + age + " years old");
    }
}
```

In `introduce` there is no parameter hiding the attribute, so `this.` is optional: `this.name` and `name` are the same. You'll see the pattern `this.attribute = parameter;` in almost every constructor written in Java.

## The default constructor

How did `new Student()` work in the previous lesson, if the class had no constructor? When a class **doesn't declare any**, Java automatically adds a **default constructor** to it, with no parameters and no code.

But as soon as you write **one** constructor, the default constructor **disappears**:

```java-run
public class Main {
    public static void main(String[] args) {
        Student a = new Student();
    }
}

class Student {
    String name;

    Student(String name) {
        this.name = name;
    }
}
```

It doesn't compile: there is no longer a constructor without arguments. If you need it, you have to write it yourself.

## Several constructors

Constructors can be **overloaded**, just like methods: several with different parameter lists, to create objects in different ways.

```java-run
public class Main {
    public static void main(String[] args) {
        Rectangle a = new Rectangle(4, 3);
        Rectangle b = new Rectangle(5);
        Rectangle c = new Rectangle();

        System.out.println(a.area());
        System.out.println(b.area());
        System.out.println(c.area());
    }
}

class Rectangle {
    double width;
    double height;

    Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    Rectangle(double side) {         // a square
        this(side, side);
    }

    Rectangle() {                    // by default, 1 x 1
        this(1, 1);
    }

    double area() {
        return width * height;
    }
}
```

`this(...)` (with parentheses) is a different thing from `this.`: it **calls another constructor** of the same class. That way the code that really initialises is in one place only. It must be the **first statement** of the constructor.

## Validating in the constructor

The constructor is the ideal place to prevent impossible objects from being born: it corrects the value or rejects the creation.

```java-run
public class Main {
    public static void main(String[] args) {
        Product p = new Product("Keyboard", -30);
        System.out.println(p.name + ": " + p.price);
    }
}

class Product {
    String name;
    double price;

    Product(String name, double price) {
        this.name = name;
        if (price < 0) {
            this.price = 0;     // a price can't be negative
        } else {
            this.price = price;
        }
    }
}
```

(Later on you'll see that the right thing to do with an invalid value is usually to throw an exception.)

## Initial values of attributes

An attribute can also get its initial value in its own declaration. It is useful for values that don't depend on the arguments:

```java
class Game {
    int lives = 3;        // every game starts with 3 lives
    int points;           // 0 by default
    String player;

    Game(String player) {
        this.player = player;
    }
}
```

Those values are applied first, and then the constructor runs.

## Summary

| | Constructor | Method |
| --- | --- | --- |
| Name | The class's name | Whatever you want, in lowercase |
| Return type | None | Required (`void` or a type) |
| When it runs | Once, with `new` | Every time it is called |
| What for | Getting the object ready | Doing something with the object |

> **Watch out:** If you write `void Student(String name)`, with `void`, it isn't a constructor: it is a normal method that happens to have the same name as the class, and it doesn't run with `new`. The compiler doesn't warn you.

> **Moka:** A good constructor guarantees that, from the first moment of its life, the object makes sense. If your class can create a `Student` without a name, sooner or later someone will.
