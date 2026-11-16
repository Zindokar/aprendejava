import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'abstractas-1',
    type: 'code',
    title: 'A shape that can\'t be created',
    prompt:
      'Turn `Shape` into an **abstract** class and its method `area()` into an **abstract** method (without a body). The subclasses already implement it.\n\n```text\n12.0\n9.0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Rectangle(4, 3), new Square(3) };
        for (Shape s : shapes) {
            System.out.println(s.area());
        }
    }
}

class Shape {
    double area() {
        return 0;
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
}
`,
    hint: '`abstract class Shape { abstract double area(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Rectangle(4, 3), new Square(3) };
        for (Shape s : shapes) {
            System.out.println(s.area());
        }
    }
}

abstract class Shape {
    abstract double area();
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
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Shape\\b', message: 'Declare `Shape` as an `abstract class`.' },
      { pattern: 'abstract\\s+double\\s+area\\s*\\(\\s*\\)\\s*;', message: 'Declare `area()` as an abstract method, ending in `;` and without a body.' },
    ],
    tests: [{ name: 'The subclasses calculate the area', expected: '12.0\n9.0\n' }],
  },
  {
    id: 'abstractas-2',
    type: 'code',
    title: 'Keeping the contract',
    prompt:
      'The abstract class `Vehicle` declares `abstract int wheels()` and `abstract String type()`. Write the classes `Bike` (2 wheels, type `bicycle`) and `Truck` (6 wheels, type `truck`). The method `describe()` is already done.\n\n```text\nA bicycle with 2 wheels\nA truck with 6 wheels\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Vehicle[] garage = { new Bike(), new Truck() };
        for (Vehicle v : garage) {
            System.out.println(v.describe());
        }
    }
}

abstract class Vehicle {
    abstract int wheels();
    abstract String type();

    String describe() {
        String article = "aeiou".indexOf(type().charAt(0)) >= 0 ? "An" : "A";
        return article + " " + type() + " with " + wheels() + " wheels";
    }
}

// Write Bike and Truck here
`,
    hint: '`class Bike extends Vehicle { @Override int wheels() { return 2; } @Override String type() { return "bicycle"; } }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Vehicle[] garage = { new Bike(), new Truck() };
        for (Vehicle v : garage) {
            System.out.println(v.describe());
        }
    }
}

abstract class Vehicle {
    abstract int wheels();
    abstract String type();

    String describe() {
        String article = "aeiou".indexOf(type().charAt(0)) >= 0 ? "An" : "A";
        return article + " " + type() + " with " + wheels() + " wheels";
    }
}

class Bike extends Vehicle {
    @Override
    int wheels() {
        return 2;
    }

    @Override
    String type() {
        return "bicycle";
    }
}

class Truck extends Vehicle {
    @Override
    int wheels() {
        return 6;
    }

    @Override
    String type() {
        return "truck";
    }
}
`,
    require: [
      { pattern: 'class\\s+Bike\\s+extends\\s+Vehicle\\b', message: '`Bike` must inherit from `Vehicle`.' },
      { pattern: 'class\\s+Truck\\s+extends\\s+Vehicle\\b', message: '`Truck` must inherit from `Vehicle`.' },
    ],
    tests: [{ name: 'Each vehicle describes itself', expected: 'A bicycle with 2 wheels\nA truck with 6 wheels\n' }],
  },
  {
    id: 'abstractas-3',
    type: 'code',
    title: 'Parking rates',
    prompt:
      'Write the abstract class `Rate` with:\n\n- A private attribute `int minutes`, a constructor that receives it and its getter.\n- An abstract method `double price()`.\n\nAnd two subclasses:\n\n- `NormalRate`: **€0.05** per minute.\n- `ResidentRate`: the first **60 minutes free**; the rest, at **€0.02** per minute.\n\n`main` reads a letter (`N` or `R`) and the minutes.\n\nFor the input `R 90`:\n\n```text\n0.60 €\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String type = keyboard.next();
        int minutes = keyboard.nextInt();

        Rate r;
        if (type.equals("N")) {
            r = new NormalRate(minutes);
        } else {
            r = new ResidentRate(minutes);
        }
        System.out.printf("%.2f €%n", r.price());
    }
}

// Write Rate, NormalRate and ResidentRate here
`,
    hint: 'In `ResidentRate`: `int paid = Math.max(0, getMinutes() - 60); return paid * 0.02;`. The subclasses\' constructors call `super(minutes)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String type = keyboard.next();
        int minutes = keyboard.nextInt();

        Rate r;
        if (type.equals("N")) {
            r = new NormalRate(minutes);
        } else {
            r = new ResidentRate(minutes);
        }
        System.out.printf("%.2f €%n", r.price());
    }
}

abstract class Rate {
    private int minutes;

    protected Rate(int minutes) {
        this.minutes = minutes;
    }

    public int getMinutes() {
        return minutes;
    }

    public abstract double price();
}

class NormalRate extends Rate {
    public NormalRate(int minutes) {
        super(minutes);
    }

    @Override
    public double price() {
        return getMinutes() * 0.05;
    }
}

class ResidentRate extends Rate {
    public ResidentRate(int minutes) {
        super(minutes);
    }

    @Override
    public double price() {
        int paid = Math.max(0, getMinutes() - 60);
        return paid * 0.02;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Rate\\b', message: 'Declare `Rate` as an abstract class.' },
      { pattern: 'abstract\\s+double\\s+price\\s*\\(\\s*\\)\\s*;', message: 'Declare the abstract method `double price()`.' },
    ],
    tests: [
      { name: 'Resident 90 min', stdin: 'R 90\n', expected: '0.60 €\n' },
      { name: 'Resident 45 min', stdin: 'R 45\n', expected: '0.00 €\n' },
      { name: 'Normal 90 min', stdin: 'N 90\n', expected: '4.50 €\n' },
      { name: 'Resident exactly 60', stdin: 'R 60\n', expected: '0.00 €\n' },
      { name: 'Normal 0 min', stdin: 'N 0\n', expected: '0.00 €\n' },
    ],
  },
  {
    id: 'abstractas-4',
    type: 'quiz',
    title: 'Instantiating an abstract class',
    prompt: '`Animal` is an abstract class and `Dog` a concrete subclass. Which line does **not** compile?',
    options: ['`Animal a = new Dog();`', '`Animal[] zoo = new Animal[10];`', '`Animal a = new Animal();`', '`void lookAfter(Animal a) { }`'],
    answer: 2,
    explanation: 'Objects of an abstract class can\'t be created. Variables, arrays and parameters of its type can be used. Careful: `new Animal[10]` creates an empty array, not animals.',
  },
  {
    id: 'abstractas-5',
    type: 'quiz',
    title: 'An incomplete subclass',
    prompt: 'A concrete class inherits from an abstract class with two abstract methods, but only implements one. What happens?',
    options: [
      'It compiles; the missing method returns a default value',
      'It compiles, but it throws an exception when the missing method is called',
      'It doesn\'t compile, unless the subclass is also declared `abstract`',
      'It compiles if the missing method is `void`',
    ],
    answer: 2,
    explanation: 'A concrete class must implement all the abstract methods it inherits. That is the guarantee `abstract` provides.',
  },
  {
    id: 'abstractas-6',
    type: 'quiz',
    title: 'What it can have',
    prompt: 'Which of these things can an abstract class **not** have?',
    options: ['Private attributes', 'Constructors', 'Methods with a body', 'Objects created directly with `new`'],
    answer: 3,
    explanation: 'An abstract class can have everything, like any other; the only thing you can\'t do is instantiate it.',
  },
];
