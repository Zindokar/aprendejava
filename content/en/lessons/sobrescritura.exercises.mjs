import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sobrescritura-1',
    type: 'code',
    title: 'Each instrument sounds different',
    prompt:
      '`Guitar` and `Drum` inherit from `Instrument`. **Override** the method `play()` in each one so that they print `Strum strum` and `Boom boom`, respectively. Use `@Override`.\n\n```text\n(silence)\nStrum strum\nBoom boom\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        new Instrument().play();
        new Guitar().play();
        new Drum().play();
    }
}

class Instrument {
    void play() {
        System.out.println("(silence)");
    }
}

class Guitar extends Instrument {

}

class Drum extends Instrument {

}
`,
    hint: 'Inside `Guitar`: `@Override void play() { System.out.println("Strum strum"); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        new Instrument().play();
        new Guitar().play();
        new Drum().play();
    }
}

class Instrument {
    void play() {
        System.out.println("(silence)");
    }
}

class Guitar extends Instrument {
    @Override
    void play() {
        System.out.println("Strum strum");
    }
}

class Drum extends Instrument {
    @Override
    void play() {
        System.out.println("Boom boom");
    }
}
`,
    require: [{ pattern: '@Override[\\s\\S]*@Override', message: 'Mark both overridden methods with `@Override`.' }],
    tests: [{ name: 'Each one with its sound', expected: '(silence)\nStrum strum\nBoom boom\n' }],
  },
  {
    id: 'sobrescritura-2',
    type: 'code',
    title: 'The salesperson\'s salary',
    prompt:
      'A `Salesperson` is an `Employee` who, besides the base salary, earns a **commission**. Override `totalSalary()` in `Salesperson` so that it returns the employee\'s salary **plus** the commission. Reuse the inherited method with `super`.\n\n`main` reads the base salary and the commission.\n\nFor the input `1500 320.5`:\n\n```text\n1820.50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Salesperson s = new Salesperson(keyboard.nextDouble(), keyboard.nextDouble());

        System.out.printf("%.2f%n", s.totalSalary());
    }
}

class Employee {
    private double baseSalary;

    public Employee(double baseSalary) {
        this.baseSalary = baseSalary;
    }

    public double totalSalary() {
        return baseSalary;
    }
}

class Salesperson extends Employee {
    private double commission;

    public Salesperson(double baseSalary, double commission) {
        super(baseSalary);
        this.commission = commission;
    }

    // Override totalSalary here

}
`,
    hint: '`@Override public double totalSalary() { return super.totalSalary() + commission; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Salesperson s = new Salesperson(keyboard.nextDouble(), keyboard.nextDouble());

        System.out.printf("%.2f%n", s.totalSalary());
    }
}

class Employee {
    private double baseSalary;

    public Employee(double baseSalary) {
        this.baseSalary = baseSalary;
    }

    public double totalSalary() {
        return baseSalary;
    }
}

class Salesperson extends Employee {
    private double commission;

    public Salesperson(double baseSalary, double commission) {
        super(baseSalary);
        this.commission = commission;
    }

    @Override
    public double totalSalary() {
        return super.totalSalary() + commission;
    }
}
`,
    require: [{ pattern: 'super\\s*\\.\\s*totalSalary\\s*\\(', message: 'Reuse the inherited calculation with `super.totalSalary()`.' }],
    tests: [
      { name: 'With commission', stdin: '1500 320.5\n', expected: '1820.50\n' },
      { name: 'No commission', stdin: '1200 0\n', expected: '1200.00\n' },
      { name: 'Another', stdin: '999.99 0.01\n', expected: '1000.00\n' },
    ],
  },
  {
    id: 'sobrescritura-3',
    type: 'code',
    title: 'Chained toString',
    prompt:
      'Override `toString()` in `Student` so that it returns what `Person`\'s returns, followed by a comma, a space and the course. Don\'t repeat `Person`\'s code: use `super.toString()`.\n\n```text\nAda (19 years old)\nAlan (23 years old), 2nd DAM\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Person p = new Person("Ada", 19);
        Student s = new Student("Alan", 23, "2nd DAM");

        System.out.println(p);
        System.out.println(s);
    }
}

class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return name + " (" + age + " years old)";
    }
}

class Student extends Person {
    private String course;

    public Student(String name, int age, String course) {
        super(name, age);
        this.course = course;
    }

    // Override toString here

}
`,
    hint: '`return super.toString() + ", " + course;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Person p = new Person("Ada", 19);
        Student s = new Student("Alan", 23, "2nd DAM");

        System.out.println(p);
        System.out.println(s);
    }
}

class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return name + " (" + age + " years old)";
    }
}

class Student extends Person {
    private String course;

    public Student(String name, int age, String course) {
        super(name, age);
        this.course = course;
    }

    @Override
    public String toString() {
        return super.toString() + ", " + course;
    }
}
`,
    require: [{ pattern: 'super\\s*\\.\\s*toString\\s*\\(', message: 'Use `super.toString()`.' }],
    tests: [{ name: 'The student extends the person\'s text', expected: 'Ada (19 years old)\nAlan (23 years old), 2nd DAM\n' }],
  },
  {
    id: 'sobrescritura-4',
    type: 'code',
    title: 'The error that gives no warning',
    prompt:
      'This program should print the area of the square, but it prints `0.0`: `Square`\'s method isn\'t overriding `Shape`\'s. Find the fault and fix it; add `@Override` so that it doesn\'t happen again.\n\n```text\n16.0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Square s = new Square(4);
        System.out.println(s.area());
    }
}

class Shape {
    double area() {
        return 0;
    }
}

class Square extends Shape {
    private double side;

    Square(double side) {
        this.side = side;
    }

    double Area() {
        return side * side;
    }
}
`,
    hint: 'Java is case-sensitive: `Area()` and `area()` are two different methods.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Square s = new Square(4);
        System.out.println(s.area());
    }
}

class Shape {
    double area() {
        return 0;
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
    require: [{ pattern: '@Override', message: 'Add `@Override` to the overridden method.' }],
    tests: [{ name: 'The square\'s area is used', expected: '16.0\n' }],
  },
  {
    id: 'sobrescritura-5',
    type: 'quiz',
    title: 'Overloading or overriding',
    prompt: 'The class `Animal` has `void eat()`. The subclass `Dog` declares `void eat(String food)`. What is it?',
    options: [
      'Overriding: it replaces the inherited method',
      'Overloading: `Dog` now has two `eat` methods',
      'A compile error',
      'Neither: the inherited method disappears',
    ],
    answer: 1,
    explanation: 'The parameters are different, so it is a new method that lives alongside the inherited one. To override, the header must be identical.',
  },
  {
    id: 'sobrescritura-6',
    type: 'quiz',
    title: 'Which version runs',
    prompt: 'What does this code print?\n\n```java\nclass A {\n    String who() { return "A"; }\n    String greeting() { return "I am " + who(); }\n}\n\nclass B extends A {\n    @Override\n    String who() { return "B"; }\n}\n\n// in main:\nSystem.out.println(new B().greeting());\n```',
    options: ['`I am A`', '`I am B`', 'It doesn\'t compile', '`I am AB`'],
    answer: 1,
    explanation: '`greeting()` is inherited from `A`, but the call to `who()` is resolved according to the real object, which is a `B`.',
  },
];
