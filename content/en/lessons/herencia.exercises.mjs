import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'herencia-1',
    type: 'code',
    title: 'A dog is an animal',
    prompt:
      'Define the class `Dog` so that it **inherits** from `Animal` and adds the method `void bark()`, which prints `Woof!`. `main` is already written.\n\n```text\nToby is eating\nWoof!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.name = "Toby";

        d.eat();
        d.bark();
    }
}

class Animal {
    String name;

    void eat() {
        System.out.println(name + " is eating");
    }
}

// Define the Dog class here
`,
    hint: '`class Dog extends Animal { void bark() { System.out.println("Woof!"); } }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.name = "Toby";

        d.eat();
        d.bark();
    }
}

class Animal {
    String name;

    void eat() {
        System.out.println(name + " is eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Woof!");
    }
}
`,
    require: [{ pattern: 'class\\s+Dog\\s+extends\\s+Animal\\b', message: '`Dog` must inherit from `Animal` with `extends`.' }],
    tests: [{ name: 'Inherits eat and adds bark', expected: 'Toby is eating\nWoof!\n' }],
  },
  {
    id: 'herencia-2',
    type: 'code',
    title: 'The subclass constructor',
    prompt:
      'The `Employee` class inherits from `Person`, but its **constructor** is missing: it must receive the name and the salary, pass the name to the superclass with `super(...)` and store the salary.\n\n`main` reads the name and the salary.\n\nFor the input `Ada 2100.5`:\n\n```text\nAda earns 2100.50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Employee e = new Employee(keyboard.next(), keyboard.nextDouble());

        System.out.printf("%s earns %.2f%n", e.getName(), e.getSalary());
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

class Employee extends Person {
    private double salary;

    // Add the constructor here

    public double getSalary() {
        return salary;
    }
}
`,
    hint: '`public Employee(String name, double salary) { super(name); this.salary = salary; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Employee e = new Employee(keyboard.next(), keyboard.nextDouble());

        System.out.printf("%s earns %.2f%n", e.getName(), e.getSalary());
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

class Employee extends Person {
    private double salary;

    public Employee(String name, double salary) {
        super(name);
        this.salary = salary;
    }

    public double getSalary() {
        return salary;
    }
}
`,
    require: [{ pattern: 'super\\s*\\(', message: 'Call `Person`\'s constructor with `super(...)`.' }],
    tests: [
      { name: 'Ada', stdin: 'Ada 2100.5\n', expected: 'Ada earns 2100.50\n' },
      { name: 'Alan', stdin: 'Alan 1800\n', expected: 'Alan earns 1800.00\n' },
    ],
  },
  {
    id: 'herencia-3',
    type: 'code',
    title: 'An account with interest',
    prompt:
      'Write the class `SavingsAccount`, which inherits from `Account` and adds:\n\n- A private attribute `double interest` (for example `0.05` for 5 %).\n- A constructor `SavingsAccount(double balance, double interest)`.\n- A method `void applyInterest()`, which deposits into the account the balance multiplied by the interest.\n\nThe balance is `private` in `Account`: use its public methods.\n\n`main` reads the balance and the interest.\n\nFor the input `1000 0.05`:\n\n```text\n1050.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        SavingsAccount a = new SavingsAccount(keyboard.nextDouble(), keyboard.nextDouble());

        a.applyInterest();
        System.out.printf("%.2f%n", a.getBalance());
    }
}

class Account {
    private double balance;

    public Account(double balance) {
        this.balance = balance;
    }

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }
}

// Write the SavingsAccount class here
`,
    hint: 'In `applyInterest`: `deposit(getBalance() * interest);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        SavingsAccount a = new SavingsAccount(keyboard.nextDouble(), keyboard.nextDouble());

        a.applyInterest();
        System.out.printf("%.2f%n", a.getBalance());
    }
}

class Account {
    private double balance;

    public Account(double balance) {
        this.balance = balance;
    }

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }
}

class SavingsAccount extends Account {
    private double interest;

    public SavingsAccount(double balance, double interest) {
        super(balance);
        this.interest = interest;
    }

    public void applyInterest() {
        deposit(getBalance() * interest);
    }
}
`,
    require: [
      { pattern: 'class\\s+SavingsAccount\\s+extends\\s+Account\\b', message: '`SavingsAccount` must inherit from `Account`.' },
      { pattern: 'private\\s+double\\s+balance', message: 'Don\'t change `Account`: `balance` must stay `private`.' },
    ],
    tests: [
      { name: '5 %', stdin: '1000 0.05\n', expected: '1050.00\n' },
      { name: '10 %', stdin: '250 0.1\n', expected: '275.00\n' },
      { name: 'No interest', stdin: '300 0\n', expected: '300.00\n' },
    ],
  },
  {
    id: 'herencia-4',
    type: 'code',
    title: 'Three levels',
    prompt:
      'Complete the hierarchy `Vehicle` → `Car` → `Taxi`:\n\n- `Car` inherits from `Vehicle` and adds `int doors`, with the constructor `Car(String plate, int doors)` and its getter.\n- `Taxi` inherits from `Car` and adds `int licence`, with the constructor `Taxi(String plate, int doors, int licence)` and its getter.\n\n```text\n1234ABC\n5\n77\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Taxi t = new Taxi("1234ABC", 5, 77);

        System.out.println(t.getPlate());
        System.out.println(t.getDoors());
        System.out.println(t.getLicence());
    }
}

class Vehicle {
    private String plate;

    public Vehicle(String plate) {
        this.plate = plate;
    }

    public String getPlate() {
        return plate;
    }
}

// Write the Car and Taxi classes here
`,
    hint: '`Taxi`\'s constructor calls `super(plate, doors)`, which is `Car`\'s; and that one calls `super(plate)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Taxi t = new Taxi("1234ABC", 5, 77);

        System.out.println(t.getPlate());
        System.out.println(t.getDoors());
        System.out.println(t.getLicence());
    }
}

class Vehicle {
    private String plate;

    public Vehicle(String plate) {
        this.plate = plate;
    }

    public String getPlate() {
        return plate;
    }
}

class Car extends Vehicle {
    private int doors;

    public Car(String plate, int doors) {
        super(plate);
        this.doors = doors;
    }

    public int getDoors() {
        return doors;
    }
}

class Taxi extends Car {
    private int licence;

    public Taxi(String plate, int doors, int licence) {
        super(plate, doors);
        this.licence = licence;
    }

    public int getLicence() {
        return licence;
    }
}
`,
    require: [
      { pattern: 'class\\s+Car\\s+extends\\s+Vehicle\\b', message: '`Car` must inherit from `Vehicle`.' },
      { pattern: 'class\\s+Taxi\\s+extends\\s+Car\\b', message: '`Taxi` must inherit from `Car`.' },
    ],
    tests: [{ name: 'The taxi inherits everything', expected: '1234ABC\n5\n77\n' }],
  },
  {
    id: 'herencia-5',
    type: 'quiz',
    title: 'Construction order',
    prompt: 'What does `new C();` print?\n\n```java\nclass A { A() { System.out.print("A"); } }\nclass B extends A { B() { System.out.print("B"); } }\nclass C extends B { C() { System.out.print("C"); } }\n```',
    options: ['`C`', '`CBA`', '`ABC`', 'It doesn\'t compile: `super()` is missing'],
    answer: 2,
    explanation: 'Each constructor starts by calling (even if it isn\'t written) its superclass\'s: objects are built top down.',
  },
  {
    id: 'herencia-6',
    type: 'quiz',
    title: 'Inheritance or composition?',
    prompt: 'In which of these cases is inheritance appropriate?',
    options: [
      '`Car` and `Wheel`',
      '`Library` and `Book`',
      '`Cat` and `Animal`',
      '`Order` and `Customer`',
    ],
    answer: 2,
    explanation: 'A cat **is an** animal. In the other cases the relationship is "has": composition or aggregation.',
  },
];
