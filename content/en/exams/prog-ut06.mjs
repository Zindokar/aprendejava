import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 6 exam · Developing classes',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'What is the difference between a class and an object?',
      options: [
        'None: they are two names for the same thing',
        'The class is the mould that defines attributes and methods; the object is a specific item created with `new`',
        'The object defines the attributes and the class stores their values',
        'A class can only have one object',
      ],
      answer: 1,
      explanation: 'Many objects can be created from the same class, each one with its own state.',
    },
    {
      id: 'q2',
      prompt: 'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Box b = new Box(8);\n        System.out.println(b.value);\n    }\n}\n\nclass Box {\n    int value;\n\n    Box(int value) {\n        value = value;\n    }\n}\n```',
      options: ['`8`', '`0`', 'It doesn\'t compile', 'It throws an exception'],
      answer: 1,
      explanation: 'Without `this`, `value = value` assigns the parameter to itself. The attribute keeps its default value, 0.',
    },
    {
      id: 'q3',
      prompt: 'A class declares only the constructor `Table(int legs)`. What happens with `new Table()`?',
      options: ['It creates a table with 0 legs', 'It doesn\'t compile: the constructor without parameters no longer exists', 'It calls `Table(int)` with the value 0', 'It throws an exception at run time'],
      answer: 1,
      explanation: 'The default constructor only exists as long as the class doesn\'t declare any.',
    },
    {
      id: 'q4',
      prompt: 'What does `this(side, side);` do as the first statement of a constructor?',
      options: ['It creates a second object', 'It calls another constructor of the same class', 'It assigns `side` to two attributes', 'It calls a method named `this`'],
      answer: 1,
      explanation: '`this(...)` reuses another constructor of the class and must be the first statement.',
    },
    {
      id: 'q5',
      prompt: 'Which of these designs correctly encapsulates a person\'s age?',
      options: [
        '`public int age;`',
        '`private int age;` with no method that uses it',
        '`private int age;` with `getAge()` and a `setAge(int)` that rejects negative values',
        '`static int age;`',
      ],
      answer: 2,
      explanation: 'The attribute is hidden and every change goes through a method that validates.',
    },
    {
      id: 'q6',
      prompt: 'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        new Token();\n        new Token();\n        Token t = new Token();\n        System.out.println(t.number + " " + Token.created);\n    }\n}\n\nclass Token {\n    static int created;\n    int number;\n\n    Token() {\n        created++;\n        number++;\n    }\n}\n```',
      options: ['`3 3`', '`1 3`', '`1 1`', '`3 1`'],
      answer: 1,
      explanation: '`number` belongs to each object: in each token it goes from 0 to 1. `created` is unique for the class and is incremented three times.',
    },
    {
      id: 'q7',
      prompt: 'Why doesn\'t this method compile?\n\n```java\nclass Student {\n    String name;\n\n    static void greet() {\n        System.out.println("Hello, " + name);\n    }\n}\n```',
      options: [
        'Because `name` isn\'t initialised',
        'Because a `static` method can\'t access an instance attribute without an object',
        'Because `static` methods can\'t print',
        'Because `this.` is missing in front of `name`',
      ],
      answer: 1,
      explanation: 'A class method doesn\'t run on any object: there is no `name` to refer to.',
    },
    {
      id: 'q8',
      prompt: 'If a class doesn\'t redefine `toString()`, what does `System.out.println(object)` show?',
      options: ['The values of all its attributes', 'The name of the class followed by `@` and a number', '`null`', 'It doesn\'t compile'],
      answer: 1,
      explanation: 'The inherited `toString` returns something like `Point@1b6d3586`.',
    },
    {
      id: 'q9',
      prompt: 'When redefining `equals`, what is the correct header in the `Point` class?',
      options: ['`public boolean equals(Point other)`', '`public boolean equals(Object other)`', '`public static boolean equals(Point a, Point b)`', '`public int equals(Object other)`'],
      answer: 1,
      explanation: 'The parameter must be `Object`. With `Point` a different method would be created instead of redefining the inherited one.',
    },
    {
      id: 'q10',
      prompt: 'Which of these statements about `enum` and `record` is correct?',
      options: [
        'The values of an `enum` are created with `new`',
        'The components of a `record` can be changed with setters',
        'A `record` automatically generates a constructor, query methods, `toString`, `equals` and `hashCode`',
        'An `enum` can\'t have attributes or methods',
      ],
      answer: 2,
      explanation: 'Records are immutable data classes with all that code generated. `enum`s can have attributes and methods, but they aren\'t created with `new`.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut06-p1',
      type: 'code',
      title: 'The Fraction class',
      prompt:
        'Write the `Fraction` class, with two **private** integer attributes (numerator and denominator):\n\n- A constructor `Fraction(int numerator, int denominator)`.\n- `Fraction multiply(Fraction other)`: returns a **new** fraction, the product of the two (numerator by numerator and denominator by denominator), without simplifying.\n- `double value()`: the result of dividing the numerator by the denominator.\n- `toString()`: with the format `numerator/denominator`.\n- `equals(Object)`: two fractions are equal if they have the same numerator and the same denominator.\n\n`main` reads the four numbers of two fractions.\n\nFor the input `1 2 3 4`:\n\n```text\n1/2 * 3/4 = 3/8\n0.375\nfalse\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Fraction a = new Fraction(keyboard.nextInt(), keyboard.nextInt());
        Fraction b = new Fraction(keyboard.nextInt(), keyboard.nextInt());
        Fraction product = a.multiply(b);

        System.out.println(a + " * " + b + " = " + product);
        System.out.printf("%.3f%n", product.value());
        System.out.println(a.equals(b));
    }
}

// Write the Fraction class here
`,
      hint: 'In `value`, convert to `double` before dividing: `(double) numerator / denominator`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Fraction a = new Fraction(keyboard.nextInt(), keyboard.nextInt());
        Fraction b = new Fraction(keyboard.nextInt(), keyboard.nextInt());
        Fraction product = a.multiply(b);

        System.out.println(a + " * " + b + " = " + product);
        System.out.printf("%.3f%n", product.value());
        System.out.println(a.equals(b));
    }
}

class Fraction {
    private int numerator;
    private int denominator;

    public Fraction(int numerator, int denominator) {
        this.numerator = numerator;
        this.denominator = denominator;
    }

    public Fraction multiply(Fraction other) {
        return new Fraction(numerator * other.numerator, denominator * other.denominator);
    }

    public double value() {
        return (double) numerator / denominator;
    }

    @Override
    public String toString() {
        return numerator + "/" + denominator;
    }

    @Override
    public boolean equals(Object other) {
        if (this == other) {
            return true;
        }
        if (other == null || getClass() != other.getClass()) {
            return false;
        }
        Fraction f = (Fraction) other;
        return numerator == f.numerator && denominator == f.denominator;
    }
}
`,
      require: [
        { pattern: 'class\\s+Fraction\\b', message: 'Define the `Fraction` class.' },
        { pattern: 'private\\s+int\\s+\\w+', message: 'The attributes must be `private`.' },
        { pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Define `public boolean equals(Object other)`.' },
      ],
      tests: [
        { name: 'Example', stdin: '1 2 3 4\n', expected: '1/2 * 3/4 = 3/8\n0.375\nfalse\n' },
        { name: 'Equal fractions', stdin: '2 5 2 5\n', expected: '2/5 * 2/5 = 4/25\n0.160\ntrue\n' },
        { name: 'Same value, different fraction', stdin: '1 2 2 4\n', expected: '1/2 * 2/4 = 2/8\n0.250\nfalse\n' },
        { name: 'With negatives', stdin: '-3 4 1 2\n', expected: '-3/4 * 1/2 = -3/8\n-0.375\nfalse\n' },
      ],
    },
    {
      id: 'exam-prog-ut06-p2',
      type: 'code',
      title: 'The inventory',
      prompt:
        'The `Item` class is already written. Write the `Inventory` class, which stores items in a **private** array:\n\n- A constructor `Inventory(int capacity)`.\n- `boolean add(Item i)`: stores it and returns `true`; if it doesn\'t fit, it returns `false`.\n- `int totalUnits()`: the sum of the units of all the items.\n- `double totalValue()`: the sum of price × units of all the items.\n- `Item mostExpensive()`: the item with the highest **price** (if there is a tie, the first one added), or `null` if the inventory is empty.\n\n`main` reads how many items there are and, for each one, name, price and units. The inventory\'s capacity is **4**.\n\nFor the input `2 Keyboard 30 5 Monitor 150.5 2`:\n\n```text\nUnits: 7\nValue: 451.00\nMost expensive: Monitor\n```\n\nIf the inventory is empty, the last line is `Most expensive: none`.',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Inventory inventory = new Inventory(4);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            inventory.add(new Item(keyboard.next(), keyboard.nextDouble(), keyboard.nextInt()));
        }

        System.out.println("Units: " + inventory.totalUnits());
        System.out.printf("Value: %.2f%n", inventory.totalValue());

        Item expensive = inventory.mostExpensive();
        if (expensive == null) {
            System.out.println("Most expensive: none");
        } else {
            System.out.println("Most expensive: " + expensive.getName());
        }
    }
}

class Item {
    private String name;
    private double price;
    private int units;

    public Item(String name, double price, int units) {
        this.name = name;
        this.price = price;
        this.units = units;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public int getUnits() {
        return units;
    }
}

// Write the Inventory class here
`,
      hint: 'You need an `Item[]` array and a counter of occupied positions. Always go up to the counter, not up to `length`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Inventory inventory = new Inventory(4);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            inventory.add(new Item(keyboard.next(), keyboard.nextDouble(), keyboard.nextInt()));
        }

        System.out.println("Units: " + inventory.totalUnits());
        System.out.printf("Value: %.2f%n", inventory.totalValue());

        Item expensive = inventory.mostExpensive();
        if (expensive == null) {
            System.out.println("Most expensive: none");
        } else {
            System.out.println("Most expensive: " + expensive.getName());
        }
    }
}

class Item {
    private String name;
    private double price;
    private int units;

    public Item(String name, double price, int units) {
        this.name = name;
        this.price = price;
        this.units = units;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public int getUnits() {
        return units;
    }
}

class Inventory {
    private Item[] items;
    private int count;

    public Inventory(int capacity) {
        items = new Item[capacity];
    }

    public boolean add(Item i) {
        if (count == items.length) {
            return false;
        }
        items[count] = i;
        count++;
        return true;
    }

    public int totalUnits() {
        int total = 0;
        for (int i = 0; i < count; i++) {
            total += items[i].getUnits();
        }
        return total;
    }

    public double totalValue() {
        double total = 0;
        for (int i = 0; i < count; i++) {
            total += items[i].getPrice() * items[i].getUnits();
        }
        return total;
    }

    public Item mostExpensive() {
        if (count == 0) {
            return null;
        }
        Item expensive = items[0];
        for (int i = 1; i < count; i++) {
            if (items[i].getPrice() > expensive.getPrice()) {
                expensive = items[i];
            }
        }
        return expensive;
    }
}
`,
      require: [
        { pattern: 'class\\s+Inventory\\b', message: 'Define the `Inventory` class.' },
        { pattern: 'private\\s+Item\\s*\\[\\s*\\]', message: 'Store the items in a `private` array.' },
      ],
      tests: [
        { name: 'Example', stdin: '2 Keyboard 30 5 Monitor 150.5 2\n', expected: 'Units: 7\nValue: 451.00\nMost expensive: Monitor\n' },
        { name: 'Empty inventory', stdin: '0\n', expected: 'Units: 0\nValue: 0.00\nMost expensive: none\n' },
        { name: 'The fifth doesn\'t fit', stdin: '5 A 1 1 B 2 1 C 3 1 D 4 1 E 100 10\n', expected: 'Units: 4\nValue: 10.00\nMost expensive: D\n' },
        { name: 'Price tie', stdin: '3 One 9.5 1 Two 9.5 2 Three 1 3\n', expected: 'Units: 6\nValue: 31.50\nMost expensive: One\n' },
      ],
    },
  ],
};
