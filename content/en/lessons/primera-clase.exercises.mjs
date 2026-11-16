import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'clase-1',
    type: 'code',
    title: 'The Book class',
    prompt:
      'Define, below `Main`, a class `Book` with two attributes: `String title` and `int pages`. `main` is already written and creates a book.\n\n```text\nDon Quixote (863 pages)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Book book = new Book();
        book.title = "Don Quixote";
        book.pages = 863;

        System.out.println(book.title + " (" + book.pages + " pages)");
    }
}

// Define the Book class here
`,
    hint: '`class Book { String title; int pages; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Book book = new Book();
        book.title = "Don Quixote";
        book.pages = 863;

        System.out.println(book.title + " (" + book.pages + " pages)");
    }
}

class Book {
    String title;
    int pages;
}
`,
    require: [{ pattern: 'class\\s+Book\\b', message: 'Define the `Book` class.' }],
    tests: [{ name: 'Creates and shows the book', expected: 'Don Quixote (863 pages)\n' }],
  },
  {
    id: 'clase-2',
    type: 'code',
    title: 'A circle that can calculate',
    prompt:
      'Define the class `Circle` with an attribute `double radius` and two methods:\n\n- `double area()`: returns π · radius².\n- `double perimeter()`: returns 2 · π · radius.\n\nUse `Math.PI`. `main` reads the radius and shows the results with two decimals.\n\nFor the input `2`:\n\n```text\nArea: 12.57\nPerimeter: 12.57\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Circle c = new Circle();
        c.radius = keyboard.nextDouble();

        System.out.printf("Area: %.2f%n", c.area());
        System.out.printf("Perimeter: %.2f%n", c.perimeter());
    }
}

// Define the Circle class here
`,
    hint: 'The methods don\'t have `static` and use the attribute directly: `return Math.PI * radius * radius;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Circle c = new Circle();
        c.radius = keyboard.nextDouble();

        System.out.printf("Area: %.2f%n", c.area());
        System.out.printf("Perimeter: %.2f%n", c.perimeter());
    }
}

class Circle {
    double radius;

    double area() {
        return Math.PI * radius * radius;
    }

    double perimeter() {
        return 2 * Math.PI * radius;
    }
}
`,
    require: [
      { pattern: 'class\\s+Circle\\b', message: 'Define the `Circle` class.' },
      { pattern: 'double\\s+area\\s*\\(\\s*\\)', message: 'Define the method `double area()`.' },
      { pattern: 'double\\s+perimeter\\s*\\(\\s*\\)', message: 'Define the method `double perimeter()`.' },
    ],
    tests: [
      { name: 'Radius 2', stdin: '2\n', expected: 'Area: 12.57\nPerimeter: 12.57\n' },
      { name: 'Radius 1', stdin: '1\n', expected: 'Area: 3.14\nPerimeter: 6.28\n' },
      { name: 'Radius 10', stdin: '10\n', expected: 'Area: 314.16\nPerimeter: 62.83\n' },
    ],
  },
  {
    id: 'clase-3',
    type: 'code',
    title: 'A scoreboard with memory',
    prompt:
      'Define the class `Scoreboard` with an attribute `int points` and three methods:\n\n- `void score(int amount)`: adds `amount` to the points.\n- `void reset()`: sets the points to 0.\n- `boolean hasWon()`: returns `true` if the points are 21 or more.\n\n`main` is already written.\n\n```text\n15\nfalse\n22\ntrue\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Scoreboard s = new Scoreboard();

        s.score(10);
        s.score(5);
        System.out.println(s.points);
        System.out.println(s.hasWon());

        s.score(7);
        System.out.println(s.points);
        System.out.println(s.hasWon());

        s.reset();
        System.out.println(s.points);
    }
}

// Define the Scoreboard class here
`,
    hint: '`score` does `points += amount;`, `reset` does `points = 0;` and `hasWon` returns `points >= 21`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Scoreboard s = new Scoreboard();

        s.score(10);
        s.score(5);
        System.out.println(s.points);
        System.out.println(s.hasWon());

        s.score(7);
        System.out.println(s.points);
        System.out.println(s.hasWon());

        s.reset();
        System.out.println(s.points);
    }
}

class Scoreboard {
    int points;

    void score(int amount) {
        points += amount;
    }

    void reset() {
        points = 0;
    }

    boolean hasWon() {
        return points >= 21;
    }
}
`,
    require: [{ pattern: 'class\\s+Scoreboard\\b', message: 'Define the `Scoreboard` class.' }],
    tests: [{ name: 'The scoreboard remembers the points', expected: '15\nfalse\n22\ntrue\n0\n' }],
  },
  {
    id: 'clase-4',
    type: 'code',
    title: 'Two objects, two states',
    prompt:
      'The class `PiggyBank` is already defined. Complete `main`: create **two** piggy banks, `mine` and `yours`; put 20 and then 5 euros into `mine`, and 50 into `yours`. Print the balance of each one.\n\n```text\nMine: 25\nYours: 50\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Create the two piggy banks and use them

    }
}

class PiggyBank {
    int balance;

    void put(int euros) {
        balance += euros;
    }
}
`,
    hint: '`PiggyBank mine = new PiggyBank();` and `mine.put(20);`. Each `new` creates a different piggy bank.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        PiggyBank mine = new PiggyBank();
        PiggyBank yours = new PiggyBank();
        mine.put(20);
        mine.put(5);
        yours.put(50);
        System.out.println("Mine: " + mine.balance);
        System.out.println("Yours: " + yours.balance);
    }
}

class PiggyBank {
    int balance;

    void put(int euros) {
        balance += euros;
    }
}
`,
    require: [
      { pattern: 'new\\s+PiggyBank[\\s\\S]*new\\s+PiggyBank', message: 'Create two `PiggyBank` objects.' },
      { pattern: '\\.\\s*put\\s*\\(', message: 'Use the `put` method.' },
    ],
    tests: [{ name: 'Each piggy bank has its own balance', expected: 'Mine: 25\nYours: 50\n' }],
  },
  {
    id: 'clase-5',
    type: 'quiz',
    title: 'Default values',
    prompt: 'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Point p = new Point();\n        System.out.println(p.x + " " + p.name);\n    }\n}\n\nclass Point {\n    int x;\n    String name;\n}\n```',
    options: ['It doesn\'t compile: the attributes have no value', '`0 null`', '`0` and an empty line', 'It throws a `NullPointerException`'],
    answer: 1,
    explanation: 'Attributes have default values: 0 for numbers and `null` for references. Concatenating a `null` with a text gives no error: it writes the word `null`.',
  },
  {
    id: 'clase-6',
    type: 'quiz',
    title: 'Attributes and objects',
    prompt: 'If a class `Car` has the attribute `String colour` and three `Car` objects are created, how many `colour` values are there in memory?',
    options: ['One, shared by all three', 'Three: each object has its own', 'None until a method is called', 'It depends on the constructor'],
    answer: 1,
    explanation: 'Attributes are instance variables: each object stores its own copy.',
  },
];
