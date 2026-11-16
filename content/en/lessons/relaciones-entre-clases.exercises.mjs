import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'relaciones-1',
    type: 'code',
    title: 'Reading the multiplicities',
    prompt:
      'Write a program that reads UML relationships in the format `ClassA multA name multB ClassB` and expresses them in two sentences, one in each direction, as recommended for reviewing a diagram:\n\n- "A ClassA name multB ClassB."\n- "A ClassB is related to multA ClassA."\n\nTranslate the multiplicities: `1` → `one`, `0..1` → `at most one`, `*` and `0..*` → `zero or more`, `1..*` → `one or more`; any other (`2..5`) is written as it is, with `between` in front and `and` instead of `..` (`between 2 and 5`).\n\nFor the input `Teacher 1 teaches 0..* Module`:\n\n```text\nA Teacher teaches zero or more Module.\nA Module is related to one Teacher.\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        while (keyboard.hasNext()) {
            String a = keyboard.next();
            String multA = keyboard.next();
            String name = keyboard.next();
            String multB = keyboard.next();
            String b = keyboard.next();
            // Complete

        }
    }

    static String text(String multiplicity) {
        // Complete
        return multiplicity;
    }
}
`,
    hint: 'Use a `switch` on the multiplicity for the fixed cases and, in the `default`, `"between " + m.replace("..", " and ")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        while (keyboard.hasNext()) {
            String a = keyboard.next();
            String multA = keyboard.next();
            String name = keyboard.next();
            String multB = keyboard.next();
            String b = keyboard.next();
            System.out.println("A " + a + " " + name + " " + text(multB) + " " + b + ".");
            System.out.println("A " + b + " is related to " + text(multA) + " " + a + ".");
        }
    }

    static String text(String multiplicity) {
        return switch (multiplicity) {
            case "1" -> "one";
            case "0..1" -> "at most one";
            case "*", "0..*" -> "zero or more";
            case "1..*" -> "one or more";
            default -> "between " + multiplicity.replace("..", " and ");
        };
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'Teacher 1 teaches 0..* Module\n', expected: 'A Teacher teaches zero or more Module.\nA Module is related to one Teacher.\n' },
      {
        name: 'Several relationships',
        stdin: 'Team 0..1 has 2..25 Player\nBooking * concerns 1 Customer\n',
        expected: 'A Team has between 2 and 25 Player.\nA Player is related to at most one Team.\nA Booking concerns one Customer.\nA Customer is related to zero or more Booking.\n',
      },
    ],
  },
  {
    id: 'relaciones-2',
    type: 'code',
    title: 'Implementing a composition',
    prompt:
      'Implement this diagram, where an `Order` is **composed** of lines (`Order ◆── 1..* Line`) and **associated** with a `Customer` (`Order 0..* ──► 1 Customer`):\n\n- `Customer` has a name (constructor and getter).\n- `Order` receives the `Customer` in the constructor (multiplicity 1: mandatory) and **creates the lines itself** in `addLine(String product, int units, double price)`. It has `double total()` and `int numberOfLines()`.\n- `Line` has product, units and price, and `double amount()`.\n\n`main` is already written.\n\nFor the input `Ada 2 keyboard 2 30 cable 4 2.5`:\n\n```text\nOrder from Ada: 2 lines, 70.00 €\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Customer c = new Customer(keyboard.next());
        Order o = new Order(c);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            o.addLine(keyboard.next(), keyboard.nextInt(), keyboard.nextDouble());
        }
        System.out.printf("Order from %s: %d lines, %.2f €%n", o.getCustomer().getName(), o.numberOfLines(), o.total());
    }
}

// Implement Customer, Order and Line here
`,
    hint: 'In `Order`: `private final Customer customer;` and `private final List<Line> lines = new ArrayList<>();`. In `addLine`: `lines.add(new Line(product, units, price));`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Customer c = new Customer(keyboard.next());
        Order o = new Order(c);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            o.addLine(keyboard.next(), keyboard.nextInt(), keyboard.nextDouble());
        }
        System.out.printf("Order from %s: %d lines, %.2f €%n", o.getCustomer().getName(), o.numberOfLines(), o.total());
    }
}

class Customer {
    private final String name;

    Customer(String name) {
        this.name = name;
    }

    String getName() {
        return name;
    }
}

class Order {
    private final Customer customer;
    private final List<Line> lines = new ArrayList<>();

    Order(Customer customer) {
        this.customer = customer;
    }

    Customer getCustomer() {
        return customer;
    }

    void addLine(String product, int units, double price) {
        lines.add(new Line(product, units, price));
    }

    int numberOfLines() {
        return lines.size();
    }

    double total() {
        double sum = 0;
        for (Line l : lines) {
            sum += l.amount();
        }
        return sum;
    }
}

class Line {
    private final String product;
    private final int units;
    private final double price;

    Line(String product, int units, double price) {
        this.product = product;
        this.units = units;
        this.price = price;
    }

    double amount() {
        return units * price;
    }
}
`,
    require: [
      { pattern: 'new\\s+Line\\s*\\(', message: 'In a composition, `Order` creates its lines: `new Line(...)` inside `addLine`.' },
      { pattern: 'List\\s*<\\s*Line\\s*>', message: 'The `1..*` multiplicity is implemented with a list of `Line`.' },
    ],
    tests: [
      { name: 'Example', stdin: 'Ada 2 keyboard 2 30 cable 4 2.5\n', expected: 'Order from Ada: 2 lines, 70.00 €\n' },
      { name: 'One line', stdin: 'Alan 1 monitor 1 199.99\n', expected: 'Order from Alan: 1 lines, 199.99 €\n' },
    ],
  },
  {
    id: 'relaciones-3',
    type: 'quiz',
    title: 'The black diamond',
    prompt: 'Which relationship does a **black** diamond at the end of a line represent?',
    options: ['Aggregation', 'Composition', 'Inheritance', 'Dependency'],
    answer: 1,
    explanation: 'Black diamond: composition (the parts don\'t exist without the whole). White diamond: aggregation.',
  },
  {
    id: 'relaciones-4',
    type: 'quiz',
    title: 'Aggregation or composition',
    prompt: 'A `Library` contains `Book`s; a book can be donated to another library and still exists if the library closes. Which relationship is it?',
    options: ['Composition', 'Aggregation', 'Inheritance', 'Realisation'],
    answer: 1,
    explanation: 'It\'s a whole-part relationship, but the part lives on its own and can change whole.',
  },
  {
    id: 'relaciones-5',
    type: 'quiz',
    title: 'Navigability',
    prompt: 'In the diagram, `Order ──► Customer` (arrow towards `Customer`). What does it mean in the code?',
    options: [
      '`Customer` has an attribute of type `Order`',
      '`Order` has an attribute of type `Customer`',
      '`Order` inherits from `Customer`',
      'The two classes are in the same package',
    ],
    answer: 1,
    explanation: 'The arrow indicates that from an order you can reach its customer, not the other way round.',
  },
  {
    id: 'relaciones-6',
    type: 'quiz',
    title: 'Association class',
    prompt: 'Where is the **mark** a student gets in a particular module stored?',
    options: ['In the `Student` class', 'In the `Module` class', 'In an association class, such as `Enrolment`', 'In a static variable'],
    answer: 2,
    explanation: 'The mark belongs to the relationship between a student and a module, not to either of them separately.',
  },
];
