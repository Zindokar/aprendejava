import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'herencia-uml-1',
    type: 'code',
    title: 'Interpreting PlantUML',
    prompt:
      'Write a program that translates relationships written in **PlantUML** into sentences. Each line has the form `A symbol B` and the symbols are:\n\n| Symbol | Sentence |\n| --- | --- |\n| `<\\|--` | `B inherits from A` |\n| `<\\|..` | `B implements A` |\n| `*--` | `A is composed of B` |\n| `o--` | `A aggregates B` |\n| `..>` | `A depends on B` |\n| `-->` | `A is associated with B` |\n\nAny other symbol: `unknown relationship: symbol`.\n\nFor the input:\n\n```text\nEmployee <|-- Permanent\nPayable <|.. Employee\nInvoice *-- Line\nPayroll ..> Employee\n```\n\nThe output is:\n\n```text\nPermanent inherits from Employee\nEmployee implements Payable\nInvoice is composed of Line\nPayroll depends on Employee\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        while (keyboard.hasNext()) {
            String a = keyboard.next();
            String symbol = keyboard.next();
            String b = keyboard.next();
            // Complete

        }
    }
}
`,
    hint: 'A `switch` on `symbol` that returns the sentence.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        while (keyboard.hasNext()) {
            String a = keyboard.next();
            String symbol = keyboard.next();
            String b = keyboard.next();
            String sentence = switch (symbol) {
                case "<|--" -> b + " inherits from " + a;
                case "<|.." -> b + " implements " + a;
                case "*--" -> a + " is composed of " + b;
                case "o--" -> a + " aggregates " + b;
                case "..>" -> a + " depends on " + b;
                case "-->" -> a + " is associated with " + b;
                default -> "unknown relationship: " + symbol;
            };
            System.out.println(sentence);
        }
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'Employee <|-- Permanent\nPayable <|.. Employee\nInvoice *-- Line\nPayroll ..> Employee\n', expected: 'Permanent inherits from Employee\nEmployee implements Payable\nInvoice is composed of Line\nPayroll depends on Employee\n' },
      { name: 'The rest', stdin: 'Team o-- Player\nOrder --> Customer\nA ==> B\n', expected: 'Team aggregates Player\nOrder is associated with Customer\nunknown relationship: ==>\n' },
    ],
  },
  {
    id: 'herencia-uml-2',
    type: 'code',
    title: 'Implementing the diagram',
    prompt:
      'Implement this diagram in Java:\n\n```plantuml\n@startuml\ninterface Measurable {\n  + measure() : double\n}\nabstract class Shape {\n  # name : String\n  + Shape(name : String)\n  + describe() : String\n}\nMeasurable <|.. Shape\nShape <|-- Circle\nShape <|-- Square\nCircle : - radius : double\nSquare : - side : double\nclass Ruler\nRuler ..> Measurable : uses\n@enduml\n```\n\n- `measure()` is the area: π·r² for the circle and side² for the square.\n- `describe()` returns the name, a colon and the measure with two decimals (use `String.format`).\n- `Ruler` has a method `Measurable larger(Measurable a, Measurable b)` that returns the one with the larger measure (if they tie, the first).\n\n`main` is already written.\n\nFor the input `1 2`:\n\n```text\nCircle: 3.14\nSquare: 4.00\nLarger: Square: 4.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Shape c = new Circle(keyboard.nextDouble());
        Shape s = new Square(keyboard.nextDouble());
        System.out.println(c.describe());
        System.out.println(s.describe());
        Measurable m = new Ruler().larger(c, s);
        System.out.println("Larger: " + ((Shape) m).describe());
    }
}

// Implement Measurable, Shape, Circle, Square and Ruler here
`,
    hint: '`abstract class Shape implements Measurable` with a constructor `protected Shape(String name)`. The subclasses call `super("Circle")` or `super("Square")`. `describe()` can be in `Shape` and use `measure()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Shape c = new Circle(keyboard.nextDouble());
        Shape s = new Square(keyboard.nextDouble());
        System.out.println(c.describe());
        System.out.println(s.describe());
        Measurable m = new Ruler().larger(c, s);
        System.out.println("Larger: " + ((Shape) m).describe());
    }
}

interface Measurable {
    double measure();
}

abstract class Shape implements Measurable {
    protected String name;

    public Shape(String name) {
        this.name = name;
    }

    public String describe() {
        return String.format("%s: %.2f", name, measure());
    }
}

class Circle extends Shape {
    private double radius;

    Circle(double radius) {
        super("Circle");
        this.radius = radius;
    }

    @Override
    public double measure() {
        return Math.PI * radius * radius;
    }
}

class Square extends Shape {
    private double side;

    Square(double side) {
        super("Square");
        this.side = side;
    }

    @Override
    public double measure() {
        return side * side;
    }
}

class Ruler {
    Measurable larger(Measurable a, Measurable b) {
        return b.measure() > a.measure() ? b : a;
    }
}
`,
    require: [
      { pattern: 'interface\\s+Measurable\\b', message: 'Declare the `Measurable` interface.' },
      { pattern: 'abstract\\s+class\\s+Shape\\s+implements\\s+Measurable', message: '`Shape` is abstract and realises `Measurable`.' },
      { pattern: 'class\\s+Circle\\s+extends\\s+Shape', message: '`Circle` inherits from `Shape`.' },
      { pattern: 'class\\s+Square\\s+extends\\s+Shape', message: '`Square` inherits from `Shape`.' },
      { pattern: 'Measurable\\s+larger\\s*\\(\\s*Measurable\\s+\\w+\\s*,\\s*Measurable\\s+\\w+\\s*\\)', message: '`Ruler` depends on `Measurable`: `Measurable larger(Measurable a, Measurable b)`.' },
    ],
    tests: [
      { name: 'Example', stdin: '1 2\n', expected: 'Circle: 3.14\nSquare: 4.00\nLarger: Square: 4.00\n' },
      { name: 'The circle wins', stdin: '3 2\n', expected: 'Circle: 28.27\nSquare: 4.00\nLarger: Circle: 28.27\n' },
    ],
  },
  {
    id: 'herencia-uml-3',
    type: 'quiz',
    title: 'Hollow triangle',
    prompt: 'A **dashed** line ending in a **hollow triangle** pointing to `Comparable`. Which relationship is it?',
    options: ['Inheritance', 'Realisation: the class implements the interface', 'Dependency', 'Composition'],
    answer: 1,
    explanation: 'With a solid line it would be inheritance; with a dashed line, realisation of an interface.',
  },
  {
    id: 'herencia-uml-4',
    type: 'quiz',
    title: 'Dependency or association',
    prompt: 'The `Report` class receives a `Printer` as a parameter of its `print` method, but doesn\'t store it. Which relationship is there?',
    options: ['Association', 'Composition', 'Dependency', 'Generalisation'],
    answer: 2,
    explanation: 'It only uses it during the method; if it stored it in an attribute, it would be an association.',
  },
  {
    id: 'herencia-uml-5',
    type: 'quiz',
    title: 'Where it points',
    prompt: 'In an inheritance relationship between `Animal` (superclass) and `Dog`, where does the triangle point?',
    options: ['Towards `Dog`', 'Towards `Animal`', 'Towards both', 'It has no direction'],
    answer: 1,
    explanation: 'Always towards the more general class.',
  },
  {
    id: 'herencia-uml-6',
    type: 'quiz',
    title: 'What is drawn in the subclass',
    prompt: 'Which attributes and methods are drawn in a subclass?',
    options: [
      'All of them, including the inherited ones',
      'Only its own and the ones it overrides',
      'None: they can be seen in the superclass',
      'Only the public ones',
    ],
    answer: 1,
    explanation: 'The inherited ones are taken for granted; repeating them would make the diagram confusing.',
  },
];
