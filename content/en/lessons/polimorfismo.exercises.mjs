import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'polimorfismo-1',
    type: 'code',
    title: 'A zoo in an array',
    prompt:
      'Complete `main`: create an array of type `Animal[]` with, in this order, a `Dog`, a `Cat` and a `Cow`, and go through it calling `makeSound()` on each one.\n\n```text\nWoof!\nMeow!\nMoo!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Create the array and go through it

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

class Cow extends Animal {
    @Override
    void makeSound() {
        System.out.println("Moo!");
    }
}
`,
    hint: '`Animal[] zoo = { new Dog(), new Cat(), new Cow() };` and `for (Animal a : zoo) { a.makeSound(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Dog(), new Cat(), new Cow() };
        for (Animal a : zoo) {
            a.makeSound();
        }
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

class Cow extends Animal {
    @Override
    void makeSound() {
        System.out.println("Moo!");
    }
}
`,
    require: [{ pattern: 'Animal\\s*\\[\\s*\\]', message: 'Use an array of type `Animal[]`.' }],
    tests: [{ name: 'Each animal with its sound', expected: 'Woof!\nMeow!\nMoo!\n' }],
  },
  {
    id: 'polimorfismo-2',
    type: 'code',
    title: 'Adding a shape without touching the rest',
    prompt:
      'The program adds up the area of a list of shapes. Write the class `Triangle` (width and height; area = width · height / 2) inheriting from `Shape`. **Don\'t change** the method `totalArea`.\n\n`main` reads how many shapes there are and, for each one, a letter (`C` circle, `R` rectangle, `T` triangle) and its measurements.\n\nFor the input `2 T 4 3 R 2 5`:\n\n```text\n16.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Shape[] shapes = new Shape[n];

        for (int i = 0; i < n; i++) {
            String type = keyboard.next();
            if (type.equals("C")) {
                shapes[i] = new Circle(keyboard.nextDouble());
            } else if (type.equals("R")) {
                shapes[i] = new Rectangle(keyboard.nextDouble(), keyboard.nextDouble());
            } else {
                shapes[i] = new Triangle(keyboard.nextDouble(), keyboard.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalArea(shapes));
    }

    static double totalArea(Shape[] shapes) {
        double total = 0;
        for (Shape s : shapes) {
            total += s.area();
        }
        return total;
    }
}

class Shape {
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
    double area() {
        return width * height;
    }
}

// Write the Triangle class here
`,
    hint: 'Copy the structure of `Rectangle` and change the formula: `return width * height / 2;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Shape[] shapes = new Shape[n];

        for (int i = 0; i < n; i++) {
            String type = keyboard.next();
            if (type.equals("C")) {
                shapes[i] = new Circle(keyboard.nextDouble());
            } else if (type.equals("R")) {
                shapes[i] = new Rectangle(keyboard.nextDouble(), keyboard.nextDouble());
            } else {
                shapes[i] = new Triangle(keyboard.nextDouble(), keyboard.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalArea(shapes));
    }

    static double totalArea(Shape[] shapes) {
        double total = 0;
        for (Shape s : shapes) {
            total += s.area();
        }
        return total;
    }
}

class Shape {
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
    double area() {
        return width * height;
    }
}

class Triangle extends Shape {
    private double width;
    private double height;

    Triangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    double area() {
        return width * height / 2;
    }
}
`,
    require: [{ pattern: 'class\\s+Triangle\\s+extends\\s+Shape\\b', message: '`Triangle` must inherit from `Shape`.' }],
    forbid: [{ pattern: 'instanceof', message: 'Don\'t ask for the type: let each shape calculate its area.' }],
    tests: [
      { name: 'Triangle and rectangle', stdin: '2 T 4 3 R 2 5\n', expected: '16.00\n' },
      { name: 'Only triangles', stdin: '3 T 1 1 T 2 2 T 3 3\n', expected: '7.00\n' },
      { name: 'The three shapes', stdin: '3 C 1 R 1 1 T 10 1\n', expected: '9.14\n' },
    ],
  },
  {
    id: 'polimorfismo-3',
    type: 'code',
    title: 'Payrolls of every kind',
    prompt:
      'Write the static method `double totalPayroll(Employee[] staff)`, which returns the sum of `salary()` of all the employees. Each subclass calculates the salary in its own way: don\'t ask for the type.\n\n`main` reads the employees: `F` full-time (monthly salary), `H` hourly (hours and price per hour) and `C` commercial (base and sales; earns the base plus 10 % of the sales).\n\nFor the input `3 F 1500 H 20 12.5 C 1000 3000`:\n\n```text\n3050.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Employee[] staff = new Employee[n];

        for (int i = 0; i < n; i++) {
            String type = keyboard.next();
            if (type.equals("F")) {
                staff[i] = new FullTime(keyboard.nextDouble());
            } else if (type.equals("H")) {
                staff[i] = new Hourly(keyboard.nextInt(), keyboard.nextDouble());
            } else {
                staff[i] = new Commercial(keyboard.nextDouble(), keyboard.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalPayroll(staff));
    }

    // Write totalPayroll here

}

class Employee {
    double salary() {
        return 0;
    }
}

class FullTime extends Employee {
    private double monthly;

    FullTime(double monthly) {
        this.monthly = monthly;
    }

    @Override
    double salary() {
        return monthly;
    }
}

class Hourly extends Employee {
    private int hours;
    private double hourlyRate;

    Hourly(int hours, double hourlyRate) {
        this.hours = hours;
        this.hourlyRate = hourlyRate;
    }

    @Override
    double salary() {
        return hours * hourlyRate;
    }
}

class Commercial extends Employee {
    private double base;
    private double sales;

    Commercial(double base, double sales) {
        this.base = base;
        this.sales = sales;
    }

    @Override
    double salary() {
        return base + sales * 0.10;
    }
}
`,
    hint: 'Go through the array with `for (Employee e : staff)` and accumulate `e.salary()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Employee[] staff = new Employee[n];

        for (int i = 0; i < n; i++) {
            String type = keyboard.next();
            if (type.equals("F")) {
                staff[i] = new FullTime(keyboard.nextDouble());
            } else if (type.equals("H")) {
                staff[i] = new Hourly(keyboard.nextInt(), keyboard.nextDouble());
            } else {
                staff[i] = new Commercial(keyboard.nextDouble(), keyboard.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalPayroll(staff));
    }

    static double totalPayroll(Employee[] staff) {
        double total = 0;
        for (Employee e : staff) {
            total += e.salary();
        }
        return total;
    }
}

class Employee {
    double salary() {
        return 0;
    }
}

class FullTime extends Employee {
    private double monthly;

    FullTime(double monthly) {
        this.monthly = monthly;
    }

    @Override
    double salary() {
        return monthly;
    }
}

class Hourly extends Employee {
    private int hours;
    private double hourlyRate;

    Hourly(int hours, double hourlyRate) {
        this.hours = hours;
        this.hourlyRate = hourlyRate;
    }

    @Override
    double salary() {
        return hours * hourlyRate;
    }
}

class Commercial extends Employee {
    private double base;
    private double sales;

    Commercial(double base, double sales) {
        this.base = base;
        this.sales = sales;
    }

    @Override
    double salary() {
        return base + sales * 0.10;
    }
}
`,
    require: [{ pattern: 'double\\s+totalPayroll\\s*\\(\\s*Employee\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static double totalPayroll(Employee[] staff)`.' }],
    forbid: [{ pattern: 'instanceof', message: 'Don\'t ask for the type: call `salary()`.' }],
    tests: [
      { name: 'One of each', stdin: '3 F 1500 H 20 12.5 C 1000 3000\n', expected: '3050.00\n' },
      { name: 'Empty staff', stdin: '0\n', expected: '0.00\n' },
      { name: 'Only commercials', stdin: '2 C 800 0 C 800 10000\n', expected: '2600.00\n' },
    ],
  },
  {
    id: 'polimorfismo-4',
    type: 'quiz',
    title: 'Does it compile?',
    prompt: '`Dog` inherits from `Animal`. Which of these lines does **not** compile?',
    options: ['`Animal a = new Dog();`', '`Animal a = new Animal();`', '`Dog d = new Animal();`', '`Object o = new Dog();`'],
    answer: 2,
    explanation: 'A dog is an animal (and an object), but any animal doesn\'t have to be a dog.',
  },
  {
    id: 'polimorfismo-5',
    type: 'quiz',
    title: 'What each type decides',
    prompt: 'In `Animal a = new Dog(); a.makeSound();`, with `makeSound` overridden in `Dog`, what happens?',
    options: [
      '`Animal`\'s runs, because the variable is of type `Animal`',
      '`Dog`\'s runs, because the real object is a `Dog`',
      'Both run, `Animal`\'s first',
      'It doesn\'t compile: `a` has to be converted to `Dog`',
    ],
    answer: 1,
    explanation: 'The type of the variable says what can be called; the type of the object, which version runs (dynamic binding).',
  },
  {
    id: 'polimorfismo-6',
    type: 'quiz',
    title: 'Subclass methods',
    prompt: '`Dog` has a method `fetchBall()` that doesn\'t exist in `Animal`. With `Animal a = new Dog();`, what happens with `a.fetchBall();`?',
    options: ['It works, because the object is a dog', 'It doesn\'t compile: the type `Animal` doesn\'t have that method', 'It throws an exception at run time', 'It calls an empty method of `Animal`'],
    answer: 1,
    explanation: 'The compiler only looks at the type of the variable. To use `Dog`\'s own methods you need a cast, which you\'ll see later in this unit.',
  },
];
