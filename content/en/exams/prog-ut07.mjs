import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 7 exam · Inheritance, interfaces and polymorphism',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'What relationship between two classes justifies using inheritance?',
      options: ['"Has a"', '"Is a"', '"Uses a"', '"Creates a"'],
      answer: 1,
      explanation: 'Inheritance models the "is a" relationship; "has a" is composition or aggregation.',
    },
    {
      id: 'q2',
      prompt: 'What happens if a subclass\'s constructor doesn\'t call `super(...)` and the superclass **only** has the constructor `Person(String name)`?',
      options: [
        '`Person(String)` is called with `null`',
        'It doesn\'t compile: Java tries to call `super()` and it doesn\'t exist',
        'It compiles, but the `Person` part is left uninitialised',
        'It throws an exception when the object is created',
      ],
      answer: 1,
      explanation: 'If `super(...)` isn\'t written, `super()` is called implicitly, and here it doesn\'t exist.',
    },
    {
      id: 'q3',
      prompt: 'A `protected` attribute of the class `Account` is accessible from…',
      options: ['Only the `Account` class', 'Only the subclasses of `Account`', 'The class itself, its package and its subclasses', 'Any class'],
      answer: 2,
      explanation: '`protected` extends package access to subclasses, wherever they are.',
    },
    {
      id: 'q4',
      prompt: 'What does this code print?\n\n```java\nclass A {\n    String hello() { return "A"; }\n}\nclass B extends A {\n    @Override\n    String hello() { return "B" + super.hello(); }\n}\n\n// in main:\nA x = new B();\nSystem.out.println(x.hello());\n```',
      options: ['`A`', '`B`', '`BA`', '`AB`'],
      answer: 2,
      explanation: 'The method of the real object (`B`) runs, and it adds the result of the inherited version.',
    },
    {
      id: 'q5',
      prompt: 'Which of these methods **overrides** `void move(int steps)` from the superclass?',
      options: ['`void move(double steps)`', '`void move(int steps, int speed)`', '`void move(int metres)`', '`int move(int steps)`'],
      answer: 2,
      explanation: 'For overriding, the name, the parameter types and the return type matter; the parameter name doesn\'t. Changing the return to `int` doesn\'t compile.',
    },
    {
      id: 'q6',
      prompt: 'With `Animal a = new Dog();`, what does the type of the variable (`Animal`) decide?',
      options: [
        'Which version of an overridden method runs',
        'Which methods can be called through `a`',
        'What class the created object is',
        'Nothing: only the object matters',
      ],
      answer: 1,
      explanation: 'The compiler only allows calling what exists in `Animal`; which version runs is decided by the object, at run time.',
    },
    {
      id: 'q7',
      prompt: 'Which of these statements about abstract classes is **false**?',
      options: [
        'They can have constructors',
        'They can have methods with a body',
        'They can be instantiated with `new` if they have no abstract methods',
        'They can be used as the type of variables and parameters',
      ],
      answer: 2,
      explanation: 'A class declared `abstract` can never be instantiated, whether or not it has abstract methods.',
    },
    {
      id: 'q8',
      prompt: 'What is the main difference between an abstract class and an interface?',
      options: [
        'Interfaces can have constructors and abstract classes can\'t',
        'A class inherits from a single class, but can implement several interfaces',
        'Interfaces don\'t support polymorphism',
        'Abstract classes can\'t have attributes',
      ],
      answer: 1,
      explanation: 'Java doesn\'t allow multiple inheritance of classes, but you can implement as many interfaces as you like.',
    },
    {
      id: 'q9',
      prompt: 'What happens when this code runs?\n\n```java\nObject o = "Hello";\nInteger n = (Integer) o;\n```',
      options: ['`n` is `null`', 'It doesn\'t compile', 'It throws `ClassCastException`', '`n` is 5, the length of the text'],
      answer: 2,
      explanation: 'The compiler accepts it because an `Object` could be an `Integer`, but the real object is a `String`.',
    },
    {
      id: 'q10',
      prompt: 'Which of these lambdas is valid for `interface Op { int apply(int a, int b); }`?',
      options: ['`a -> a * 2`', '`(a, b) -> a * b`', '`() -> 0`', '`(a, b) -> { a * b }`'],
      answer: 1,
      explanation: 'It must receive two parameters and return an `int`. With braces, `return` would be needed.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut07-p1',
      type: 'code',
      title: 'The vehicle fleet',
      prompt:
        'Write the **abstract** class `Vehicle`, with a private attribute `String plate` (with constructor and getter) and the abstract method `double tax()`. Then, three subclasses:\n\n- `Car`: receives the power in HP. Tax: **€2** per HP.\n- `Motorbike`: receives the engine size. Tax: **€20** if it is 125 cc or less; **€60** if it is bigger.\n- `Truck`: receives the axles. Tax: **€150** per axle.\n\n`main` reads how many vehicles there are and, for each one, a letter (`C`, `M`, `K`), the plate and the numeric value. It shows the tax of each one and the total.\n\nFor the input `3 C 1234ABC 90 M 5678DEF 125 K 9999XYZ 3`:\n\n```text\n1234ABC: 180.00\n5678DEF: 20.00\n9999XYZ: 450.00\nTotal: 650.00\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Vehicle[] fleet = new Vehicle[n];

        for (int i = 0; i < n; i++) {
            String type = keyboard.next();
            String plate = keyboard.next();
            int value = keyboard.nextInt();
            if (type.equals("C")) {
                fleet[i] = new Car(plate, value);
            } else if (type.equals("M")) {
                fleet[i] = new Motorbike(plate, value);
            } else {
                fleet[i] = new Truck(plate, value);
            }
        }

        double total = 0;
        for (Vehicle v : fleet) {
            System.out.printf("%s: %.2f%n", v.getPlate(), v.tax());
            total += v.tax();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

// Write Vehicle, Car, Motorbike and Truck here
`,
      hint: 'Each subclass calls `super(plate)` in its constructor and overrides `tax()`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Vehicle[] fleet = new Vehicle[n];

        for (int i = 0; i < n; i++) {
            String type = keyboard.next();
            String plate = keyboard.next();
            int value = keyboard.nextInt();
            if (type.equals("C")) {
                fleet[i] = new Car(plate, value);
            } else if (type.equals("M")) {
                fleet[i] = new Motorbike(plate, value);
            } else {
                fleet[i] = new Truck(plate, value);
            }
        }

        double total = 0;
        for (Vehicle v : fleet) {
            System.out.printf("%s: %.2f%n", v.getPlate(), v.tax());
            total += v.tax();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

abstract class Vehicle {
    private String plate;

    protected Vehicle(String plate) {
        this.plate = plate;
    }

    public String getPlate() {
        return plate;
    }

    public abstract double tax();
}

class Car extends Vehicle {
    private int power;

    public Car(String plate, int power) {
        super(plate);
        this.power = power;
    }

    @Override
    public double tax() {
        return power * 2;
    }
}

class Motorbike extends Vehicle {
    private int engineSize;

    public Motorbike(String plate, int engineSize) {
        super(plate);
        this.engineSize = engineSize;
    }

    @Override
    public double tax() {
        return engineSize <= 125 ? 20 : 60;
    }
}

class Truck extends Vehicle {
    private int axles;

    public Truck(String plate, int axles) {
        super(plate);
        this.axles = axles;
    }

    @Override
    public double tax() {
        return axles * 150;
    }
}
`,
      require: [
        { pattern: 'abstract\\s+class\\s+Vehicle\\b', message: 'Declare `Vehicle` as an abstract class.' },
        { pattern: 'abstract\\s+double\\s+tax\\s*\\(\\s*\\)\\s*;', message: 'Declare the abstract method `double tax()`.' },
      ],
      forbid: [{ pattern: 'instanceof', message: 'Solve it with polymorphism, without `instanceof`.' }],
      tests: [
        { name: 'Example', stdin: '3 C 1234ABC 90 M 5678DEF 125 K 9999XYZ 3\n', expected: '1234ABC: 180.00\n5678DEF: 20.00\n9999XYZ: 450.00\nTotal: 650.00\n' },
        { name: 'Big motorbike', stdin: '1 M 1111AAA 600\n', expected: '1111AAA: 60.00\nTotal: 60.00\n' },
        { name: '126 cc motorbike', stdin: '2 M 1A 126 M 2B 49\n', expected: '1A: 60.00\n2B: 20.00\nTotal: 80.00\n' },
        { name: 'No vehicles', stdin: '0\n', expected: 'Total: 0.00\n' },
      ],
    },
    {
      id: 'exam-prog-ut07-p2',
      type: 'code',
      title: 'Text transformations',
      prompt:
        'The functional interface `Transformation` has the method `String apply(String s)`. Complete the array `steps` with **three lambdas**, in this order:\n\n1. Remove the spaces at the beginning and at the end.\n2. Turn it to uppercase.\n3. Replace each space with an underscore `_`.\n\nAnd write the static method `String applyAll(String text, Transformation[] steps)`, which applies the transformations one after another, each one on the result of the previous one.\n\nFor the input `  hello world java `:\n\n```text\n[HELLO_WORLD_JAVA]\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();

        Transformation[] steps = {
            // Write the three lambdas here
        };

        System.out.println("[" + applyAll(text, steps) + "]");
    }

    // Write applyAll here

}

@FunctionalInterface
interface Transformation {
    String apply(String s);
}
`,
      hint: '`s -> s.trim()`, `s -> s.toUpperCase()`, `s -> s.replace(" ", "_")`. In `applyAll`, go through the steps doing `text = t.apply(text);`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();

        Transformation[] steps = {
            s -> s.trim(),
            s -> s.toUpperCase(),
            s -> s.replace(" ", "_")
        };

        System.out.println("[" + applyAll(text, steps) + "]");
    }

    static String applyAll(String text, Transformation[] steps) {
        String result = text;
        for (Transformation t : steps) {
            result = t.apply(result);
        }
        return result;
    }
}

@FunctionalInterface
interface Transformation {
    String apply(String s);
}
`,
      require: [
        { pattern: '->[\\s\\S]*->[\\s\\S]*->', message: 'Write the three transformations as lambdas.' },
        { pattern: 'String\\s+applyAll\\s*\\(\\s*String\\s+\\w+\\s*,\\s*Transformation\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static String applyAll(String text, Transformation[] steps)`.' },
      ],
      tests: [
        { name: 'Example', stdin: '  hello world java \n', expected: '[HELLO_WORLD_JAVA]\n' },
        { name: 'No spaces', stdin: 'dam\n', expected: '[DAM]\n' },
        { name: 'Double spaces', stdin: 'a  b\n', expected: '[A__B]\n' },
        { name: 'Already uppercase', stdin: ' ALL DONE \n', expected: '[ALL_DONE]\n' },
      ],
    },
  ],
};
