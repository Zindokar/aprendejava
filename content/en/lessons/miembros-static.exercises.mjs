import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'static-1',
    type: 'code',
    title: 'Counting objects',
    prompt:
      'Add to the `Ticket` class a **static** attribute `sold` that counts how many tickets have been created. The constructor must increment it.\n\n`main` reads a number *n* and creates *n* tickets.\n\nFor the input `4`:\n\n```text\nSold: 4\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            Ticket t = new Ticket("Concert");
        }
        System.out.println("Sold: " + Ticket.sold);
    }
}

class Ticket {
    String event;

    Ticket(String event) {
        this.event = event;
    }
}
`,
    hint: 'Declare `static int sold;` and put `sold++;` inside the constructor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            Ticket t = new Ticket("Concert");
        }
        System.out.println("Sold: " + Ticket.sold);
    }
}

class Ticket {
    static int sold;
    String event;

    Ticket(String event) {
        this.event = event;
        sold++;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+sold', message: 'Declare the attribute `static int sold`.' }],
    tests: [
      { name: 'Four tickets', stdin: '4\n', expected: 'Sold: 4\n' },
      { name: 'None', stdin: '0\n', expected: 'Sold: 0\n' },
      { name: 'Lots', stdin: '250\n', expected: 'Sold: 250\n' },
    ],
  },
  {
    id: 'static-2',
    type: 'code',
    title: 'Membership numbers',
    prompt:
      'Each `Member` must automatically receive a **unique, consecutive number**, starting at **100**. Complete the class with a private static counter and the getter `getNumber()`.\n\n```text\n100: Ada\n101: Alan\n102: Grace\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Member a = new Member("Ada");
        Member b = new Member("Alan");
        Member c = new Member("Grace");

        System.out.println(a.getNumber() + ": " + a.getName());
        System.out.println(b.getNumber() + ": " + b.getName());
        System.out.println(c.getNumber() + ": " + c.getName());
    }
}

class Member {
    private String name;

    public Member(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
`,
    hint: '`private static int next = 100;` and `private int number;`. In the constructor: `number = next; next++;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Member a = new Member("Ada");
        Member b = new Member("Alan");
        Member c = new Member("Grace");

        System.out.println(a.getNumber() + ": " + a.getName());
        System.out.println(b.getNumber() + ": " + b.getName());
        System.out.println(c.getNumber() + ": " + c.getName());
    }
}

class Member {
    private static int next = 100;

    private int number;
    private String name;

    public Member(String name) {
        this.name = name;
        this.number = next;
        next++;
    }

    public int getNumber() {
        return number;
    }

    public String getName() {
        return name;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+\\w+', message: 'Use a `static` counter to generate the numbers.' }],
    tests: [{ name: 'Consecutive numbers', expected: '100: Ada\n101: Alan\n102: Grace\n' }],
  },
  {
    id: 'static-3',
    type: 'code',
    title: 'A utility class',
    prompt:
      'Write the `Geometry` class with:\n\n- A constant `public static final double PI` with the value `3.1416`.\n- A static method `double circleArea(double radius)`: PI · radius².\n- A static method `double rectangleArea(double width, double height)`.\n\n`main` reads a radius, a width and a height.\n\nFor the input `1 4 2.5`:\n\n```text\n3.14\n10.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double radius = keyboard.nextDouble();
        double width = keyboard.nextDouble();
        double height = keyboard.nextDouble();

        System.out.printf("%.2f%n", Geometry.circleArea(radius));
        System.out.printf("%.2f%n", Geometry.rectangleArea(width, height));
    }
}

// Write the Geometry class here
`,
    hint: '`public static final double PI = 3.1416;` and `static double circleArea(double radius) { return PI * radius * radius; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double radius = keyboard.nextDouble();
        double width = keyboard.nextDouble();
        double height = keyboard.nextDouble();

        System.out.printf("%.2f%n", Geometry.circleArea(radius));
        System.out.printf("%.2f%n", Geometry.rectangleArea(width, height));
    }
}

class Geometry {
    public static final double PI = 3.1416;

    static double circleArea(double radius) {
        return PI * radius * radius;
    }

    static double rectangleArea(double width, double height) {
        return width * height;
    }
}
`,
    require: [
      { pattern: 'class\\s+Geometry\\b', message: 'Define the `Geometry` class.' },
      { pattern: 'static\\s+final\\s+double\\s+PI|final\\s+static\\s+double\\s+PI', message: 'Declare the constant `static final double PI`.' },
    ],
    tests: [
      { name: 'Example', stdin: '1 4 2.5\n', expected: '3.14\n10.00\n' },
      { name: 'Radius 10', stdin: '10 3 3\n', expected: '314.16\n9.00\n' },
      { name: 'Zeros', stdin: '0 0 7\n', expected: '0.00\n0.00\n' },
    ],
  },
  {
    id: 'static-4',
    type: 'code',
    title: 'The static context error',
    prompt:
      'This program doesn\'t compile: `non-static method greet() cannot be referenced from a static context`. Fix it **without adding `static`** to anything: create an object and call the method on it.\n\n```text\nHi, I\'m Moka\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Pet.greet();
    }
}

class Pet {
    String name = "Moka";

    void greet() {
        System.out.println("Hi, I'm " + name);
    }
}
`,
    hint: '`Pet p = new Pet();` and then `p.greet();`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Pet p = new Pet();
        p.greet();
    }
}

class Pet {
    String name = "Moka";

    void greet() {
        System.out.println("Hi, I'm " + name);
    }
}
`,
    require: [{ pattern: 'new\\s+Pet\\s*\\(', message: 'Create a `Pet` object with `new`.' }],
    forbid: [{ pattern: 'static\\s+(void\\s+greet|String\\s+name)', message: 'Don\'t add `static`: create an object.' }],
    tests: [{ name: 'Greets', expected: 'Hi, I\'m Moka\n' }],
  },
  {
    id: 'static-5',
    type: 'quiz',
    title: 'One for all',
    prompt: 'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Box a = new Box();\n        Box b = new Box();\n        a.own = 5;\n        a.shared = 5;\n        b.own = 9;\n        b.shared = 9;\n        System.out.println(a.own + " " + a.shared);\n    }\n}\n\nclass Box {\n    int own;\n    static int shared;\n}\n```',
    options: ['`5 5`', '`5 9`', '`9 9`', '`9 5`'],
    answer: 1,
    explanation: '`own` belongs to each object: `a`\'s is still 5. `shared` is unique for the whole class: `b.shared = 9` changes the same value that `a` sees.',
  },
  {
    id: 'static-6',
    type: 'quiz',
    title: 'What a static method can use',
    prompt: 'Inside a `static` method of a class, what can be used directly?',
    options: [
      'Any attribute of the class',
      '`this` and the instance attributes',
      'Only its parameters, its local variables and the `static` members',
      'Nothing: `static` methods can\'t use attributes',
    ],
    answer: 2,
    explanation: 'A static method doesn\'t run on any object: there is no `this` and there are no instance attributes, unless it receives or creates an object.',
  },
];
