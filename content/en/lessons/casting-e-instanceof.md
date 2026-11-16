With polymorphism you store a `Dog` in an `Animal` variable and treat it as just another animal. But sometimes you need to get the dog back: call a method only dogs have. For that you have to **convert** the reference (make a *cast*) and, before that, **check** that it really is a dog.

## Upcasting: upwards, always safe

Storing an object in a variable of its superclass (or of an interface it implements) is called **upcasting**. It is automatic and never fails, because a dog is always an animal:

```java
Dog d = new Dog();
Animal a = d;            // implicit upcasting
Object o = d;            // this too
```

What you lose is **access**: through `a` you only see `Animal`'s methods.

## Downcasting: downwards, with risk

Getting back the more specific type is called **downcasting**, and you have to ask for it **explicitly** with the type in parentheses, as with primitive types:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();

        Dog d = (Dog) a;          // explicit downcasting
        d.fetchBall();            // now the method can be seen
    }
}

class Animal {
    void eat() {
        System.out.println("Yum");
    }
}

class Dog extends Animal {
    void fetchBall() {
        System.out.println("Here's the ball");
    }
}

class Cat extends Animal {
    void purr() {
        System.out.println("Purr");
    }
}
```

The cast doesn't transform the object: the object **already was** a dog. It only changes the type the compiler looks at it with.

## ClassCastException

And what if the animal wasn't a dog? The compiler can't know and lets the cast through, but at run time it fails:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        Dog d = (Dog) a;          // compiles... but the object is a Cat
        d.fetchBall();
    }
}

class Animal { }

class Dog extends Animal {
    void fetchBall() {
        System.out.println("Here's the ball");
    }
}

class Cat extends Animal { }
```

`ClassCastException: class Cat cannot be cast to class Dog`. A downcast is only safe if the real type has been checked first.

Impossible casts are detected by the compiler: `(String) new Dog()` doesn't compile, because a `Dog` could never be a `String`.

## instanceof

The **`instanceof`** operator asks whether an object is of a type (or of one of its subclasses). It returns a `boolean`:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal[] animals = { new Dog(), new Cat(), new Dog() };

        for (Animal a : animals) {
            if (a instanceof Dog) {
                Dog d = (Dog) a;
                d.fetchBall();
            } else if (a instanceof Cat) {
                Cat c = (Cat) a;
                c.purr();
            }
        }
    }
}

class Animal { }

class Dog extends Animal {
    void fetchBall() {
        System.out.println("Here's the ball");
    }
}

class Cat extends Animal {
    void purr() {
        System.out.println("Purr");
    }
}
```

Some rules:

- `x instanceof Type` is `true` if the object is of that type **or of a subclass**: a `Dog` is `instanceof Animal` and `instanceof Object`.
- It works with interfaces too: `a instanceof Flyer`.
- If `x` is `null`, the result is **`false`**, with no exception.

## Pattern matching: checking and converting at once

Checking and then converting is so common that since Java 16 it can be done in one step. You add a variable name after the type:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal[] animals = { new Dog(), new Cat() };

        for (Animal a : animals) {
            if (a instanceof Dog d) {        // if it is a Dog, d is already of type Dog
                d.fetchBall();
            } else if (a instanceof Cat c) {
                c.purr();
            }
        }
    }
}

class Animal { }

class Dog extends Animal {
    void fetchBall() {
        System.out.println("Here's the ball");
    }
}

class Cat extends Animal {
    void purr() {
        System.out.println("Purr");
    }
}
```

The variable `d` only exists where the compiler knows the check has been met. It is the recommended way today, and it is the one used in modern `equals` methods:

```java
@Override
public boolean equals(Object other) {
    return other instanceof Point p && x == p.x && y == p.y;
}
```

## When not to use instanceof

Compare these two designs:

```java
// With instanceof: it has to be touched every time a new shape appears
double area(Shape s) {
    if (s instanceof Circle c) return Math.PI * c.getRadius() * c.getRadius();
    if (s instanceof Square q) return q.getSide() * q.getSide();
    return 0;
}

// With polymorphism: each shape knows how to calculate its area
double area = s.area();
```

If `instanceof` is used to **choose what to do depending on the type**, an overridden method is almost always better. Use it when you really need something only one subclass has, in `equals`, or when the classes aren't yours and you can't add methods to them.

## Summary

| Conversion | Example | How | Can it fail? |
| --- | --- | --- | --- |
| Upcasting | `Animal a = dog;` | Automatic | No |
| Downcasting | `Dog d = (Dog) a;` | Explicit | Yes: `ClassCastException` |
| Check | `a instanceof Dog` | Returns `boolean` | No (with `null`, `false`) |
| Check and convert | `a instanceof Dog d` | Java 16+ | No |

> **Watch out:** The cast applies to what comes right after it. `(Dog) a.fetchBall()` tries to convert the method's result, not `a`. Write `((Dog) a).fetchBall()`.

> **Moka:** Every `instanceof` is a question: "who are you?". If you find yourself asking it a lot, maybe you should let the objects answer for themselves with an overridden method.
