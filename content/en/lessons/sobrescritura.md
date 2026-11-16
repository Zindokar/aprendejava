Inheriting a method is fine when it suits the subclass as it is. But very often the subclass needs to do **the same thing in a different way**: all animals make a sound, but each one its own. Replacing an inherited method with your own version is called **overriding**.

## Overriding a method

To override, the subclass declares a method with **the same header** as the inherited one: same name, same parameters and same return type.

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal();
        Dog d = new Dog();
        Cat c = new Cat();

        a.makeSound();
        d.makeSound();
        c.makeSound();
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

When `makeSound()` is called on a `Dog`, `Dog`'s version runs; `Animal`'s is hidden.

You had already done it without naming it: when you wrote `toString()` or `equals()` you were overriding the methods inherited from `Object`.

## @Override, again

The **`@Override`** annotation asks the compiler to check that a method with that header really exists in the superclass. Without it, a typo silently creates a new method:

```java-run
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.makeSound();
    }
}

class Animal {
    void makeSound() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    void makesound() {               // with a lowercase s: it is ANOTHER method
        System.out.println("Woof!");
    }
}
```

It prints `...` and nobody warns you. Add `@Override` above `makesound` and the compiler detects it: `method does not override or implement a method from a supertype`.

## super: reusing the inherited version

Often you don't want to replace the method completely, but to **extend** it. With **`super.method()`** you call the superclass's version from the subclass:

```java-run
public class Main {
    public static void main(String[] args) {
        Employee e = new Employee("Ada", 2000);
        Manager m = new Manager("Grace", 3000, 500);

        System.out.println(e);
        System.out.println(e.totalSalary());
        System.out.println(m);
        System.out.println(m.totalSalary());
    }
}

class Employee {
    private String name;
    private double salary;

    public Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }

    public double totalSalary() {
        return salary;
    }

    @Override
    public String toString() {
        return name + " (" + salary + ")";
    }
}

class Manager extends Employee {
    private double bonus;

    public Manager(String name, double salary, double bonus) {
        super(name, salary);
        this.bonus = bonus;
    }

    @Override
    public double totalSalary() {
        return super.totalSalary() + bonus;       // the employee's part, plus the bonus
    }

    @Override
    public String toString() {
        return super.toString() + " + bonus of " + bonus;
    }
}
```

`Manager` doesn't repeat the salary calculation or the way of showing the name: it reuses what `Employee` already does and adds its own part. If tomorrow the calculation changes in `Employee`, `Manager` updates by itself.

Don't confuse the two uses of `super`:

| Form | What it does | Where |
| --- | --- | --- |
| `super(...)` | Calls a **constructor** of the superclass | Only as the first statement of a constructor |
| `super.method(...)` | Calls the inherited version of a **method** | In any method of the subclass |

## Rules of overriding

- **Same header**: identical name and parameter list.
- The **return type** must be the same (or a subtype).
- **Visibility can't be reduced**: a `public` method can't be overridden as `private`. It can be widened.
- You can't override **`private`** methods (the subclass doesn't see them), **`static`** ones (they belong to the class) or **`final`** ones.

A `final` method is one the class forbids its subclasses to change:

```java
class Account {
    public final boolean checkPin(int pin) {     // no subclass can change it
        // ...
        return true;
    }
}
```

## Overriding and overloading

Their names are similar and they have nothing to do with each other:

| | Overloading | Overriding |
| --- | --- | --- |
| Where | In the same class (or inheriting) | Between superclass and subclass |
| Parameters | **Different** | **Identical** |
| Effect | There are several methods with the same name | One method replaces another |
| Decided | At compile time, according to the arguments | At run time, according to the object |

```java
class Printer {
    void print(String text) { }
    void print(String text, int copies) { }     // overloading: other parameters
}

class ColourPrinter extends Printer {
    @Override
    void print(String text) { }                 // overriding: the same ones
}
```

## Which version runs

When a method is called on an object, Java searches **from the bottom up**: first in the object's class; if it isn't there, in its superclass; and so on up to `Object`. The first one found is run.

```java-run
public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.makeSound();     // defined by Puppy
        p.sleep();         // not in Puppy or in Dog: Animal's
    }
}

class Animal {
    void makeSound() {
        System.out.println("...");
    }

    void sleep() {
        System.out.println("Zzz");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Woof!");
    }
}

class Puppy extends Dog {
    @Override
    void makeSound() {
        System.out.println("Woof, woof, woof!");
    }
}
```

> **Watch out:** If you change the parameters, you aren't overriding: you are overloading. `boolean equals(Point p)` doesn't replace `boolean equals(Object o)`; both live together, and the one you didn't want is almost always the one called.

> **Moka:** Before copying and tweaking the code of the inherited method, ask yourself whether you can call `super.method()` and add only the difference.
