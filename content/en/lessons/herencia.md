In a school management program there are students and teachers. Both have a name and an ID number, both introduce themselves… and each one also has things of its own. Writing two classes that repeat the common part is a bad idea: every change would have to be made twice. **Inheritance** lets you write the common part only once.

## The "is a" relationship

Composition expressed "has a" (a car *has an* engine). Inheritance expresses **"is a"**: a student *is a* person, a teacher *is a* person.

With **`extends`**, a class receives all the attributes and methods of another and adds its own:

```java-run
public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Ada";            // inherited from Person
        s.course = "1st DAM";      // Student's own

        s.greet();                 // inherited
        s.study();                 // its own
    }
}

class Person {
    String name;

    void greet() {
        System.out.println("Hi, I'm " + name);
    }
}

class Student extends Person {
    String course;

    void study() {
        System.out.println(name + " studies " + course);
    }
}
```

`Student` doesn't declare `name` or `greet`, but it has them: it has **inherited** them.

| Term | Meaning | In the example |
| --- | --- | --- |
| **Superclass** (parent class, base class) | The class inherited from | `Person` |
| **Subclass** (child class, derived class) | The class that inherits and extends | `Student` |

The subclass is a **more specialised** version of the superclass: it has everything the superclass has and something more.

## Constructors and super

Constructors **are not inherited**. Each class has its own, but the subclass's constructor must start by calling one of the superclass's, so that the superclass initialises its part. This is done with **`super(...)`**:

```java-run
public class Main {
    public static void main(String[] args) {
        Student s = new Student("Ada", "1st DAM");
        System.out.println(s.getName() + ", " + s.getCourse());
    }
}

class Person {
    private String name;

    public Person(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}

class Student extends Person {
    private String course;

    public Student(String name, String course) {
        super(name);              // first, the Person part
        this.course = course;     // then, its own
    }

    public String getCourse() {
        return course;
    }
}
```

`super(...)` must be the **first statement** of the constructor. If you don't write it, Java tries to call `super()` without arguments; and if the superclass has no such constructor, the program doesn't compile.

The construction order is always **top down**: first the superclass, then the subclass.

```java-run
public class Main {
    public static void main(String[] args) {
        new Cat();
    }
}

class Animal {
    Animal() {
        System.out.println("1. The Animal is built");
    }
}

class Cat extends Animal {
    Cat() {
        System.out.println("2. The Cat is built");
    }
}
```

## Private members are inherited, but not visible

In the `Student` example, `name` is `private` in `Person`. The student **has** a name (it is inside the object), but `Student`'s code **can't touch it** directly: it has to use `getName()`.

```java
class Student extends Person {
    void study() {
        System.out.println(name + " studies");        // doesn't compile: name is private
        System.out.println(getName() + " studies");   // correct
    }
}
```

## protected

Between `private` and `public` there is a level designed for inheritance: **`protected`**. A `protected` member is accessible from its class, from the classes in its package **and from subclasses**.

```java-run
public class Main {
    public static void main(String[] args) {
        SavingsAccount a = new SavingsAccount(1000, 0.05);
        a.applyInterest();
        System.out.println(a.getBalance());
    }
}

class Account {
    protected double balance;          // subclasses can use it

    public Account(double balance) {
        this.balance = balance;
    }

    public double getBalance() {
        return balance;
    }
}

class SavingsAccount extends Account {
    private double interest;

    public SavingsAccount(double balance, double interest) {
        super(balance);
        this.interest = interest;
    }

    public void applyInterest() {
        balance = balance + balance * interest;     // direct access thanks to protected
    }
}
```

Use it with care: each `protected` attribute is a door open to every present and future subclass. Often it is better to keep it `private` and offer methods.

## Hierarchies

A subclass can in turn be the superclass of others. A tree is formed:

```text
                Person
               /      \
          Student    Employee
                      /     \
                Teacher    Caretaker
```

A `Teacher` inherits from `Employee` and, through it, from `Person`. In Java each class has **only one direct superclass**: there is no multiple inheritance of classes.

## Object: the root of everything

If a class doesn't say what it inherits from, it inherits from **`Object`**. That's why every class has `toString`, `equals` and `hashCode` even if you don't write them: they inherit them from `Object`. And that's why the parameter of `equals` was of type `Object`.

## When to use inheritance

Apply the **"is a" test**. If the sentence "a B is an A" sounds true in every situation, inheritance makes sense:

- A `Dog` is an `Animal` → inheritance.
- A `Car` is an `Engine` → no. A car *has* an engine → composition.

Inheriting just to reuse a few methods, without an "is a" relationship, ends up causing problems. When in doubt, composition.

To prevent a class from being inherited from, it is declared **`final`**: `final class NumberPlate { ... }`. `String` is like that, for example.

> **Watch out:** `this(...)` calls another constructor of the same class and `super(...)` one of the superclass. Both must be the first statement, so they can't appear together in the same constructor.

> **Moka:** Inheritance isn't for writing less, but for telling the truth about your problem: that a student, whatever else they are, is a person.
