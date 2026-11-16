import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'constructores-1',
    type: 'code',
    title: 'A book born complete',
    prompt:
      'Add to the `Book` class a **constructor** that receives the title and the number of pages and stores them in the attributes. `main` already uses it.\n\n```text\nDune (612 pages)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Book book = new Book("Dune", 612);
        System.out.println(book.title + " (" + book.pages + " pages)");
    }
}

class Book {
    String title;
    int pages;

    // Add the constructor here

}
`,
    hint: '`Book(String title, int pages) { this.title = title; this.pages = pages; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Book book = new Book("Dune", 612);
        System.out.println(book.title + " (" + book.pages + " pages)");
    }
}

class Book {
    String title;
    int pages;

    Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }
}
`,
    require: [{ pattern: '\\bBook\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)\\s*\\{', message: 'Add the constructor `Book(String title, int pages)`.' }],
    tests: [{ name: 'The book is created with its data', expected: 'Dune (612 pages)\n' }],
  },
  {
    id: 'constructores-2',
    type: 'code',
    title: 'The missing this',
    prompt:
      'The constructor of `Point` doesn\'t work: the parameters hide the attributes and the assignments do nothing, so the point stays at `(0, 0)`. Fix it with `this`.\n\n```text\n(3, 7)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 7);
        System.out.println("(" + p.x + ", " + p.y + ")");
    }
}

class Point {
    int x;
    int y;

    Point(int x, int y) {
        x = x;
        y = y;
    }
}
`,
    hint: '`this.x = x;` and `this.y = y;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 7);
        System.out.println("(" + p.x + ", " + p.y + ")");
    }
}

class Point {
    int x;
    int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
`,
    tests: [{ name: 'The point stores its coordinates', expected: '(3, 7)\n' }],
  },
  {
    id: 'constructores-3',
    type: 'code',
    title: 'Two ways of creating a box',
    prompt:
      'The `Box` class has a constructor with width and height. Add a **second constructor** with a single parameter (the side), which creates a square box **by calling the other constructor** with `this(...)`.\n\n```text\n4 x 2\n5 x 5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Box a = new Box(4, 2);
        Box b = new Box(5);

        System.out.println(a.width + " x " + a.height);
        System.out.println(b.width + " x " + b.height);
    }
}

class Box {
    int width;
    int height;

    Box(int width, int height) {
        this.width = width;
        this.height = height;
    }

    // Add the constructor with a single parameter here

}
`,
    hint: '`Box(int side) { this(side, side); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Box a = new Box(4, 2);
        Box b = new Box(5);

        System.out.println(a.width + " x " + a.height);
        System.out.println(b.width + " x " + b.height);
    }
}

class Box {
    int width;
    int height;

    Box(int width, int height) {
        this.width = width;
        this.height = height;
    }

    Box(int side) {
        this(side, side);
    }
}
`,
    require: [{ pattern: 'this\\s*\\(', message: 'Call the other constructor with `this(...)`.' }],
    tests: [{ name: 'Rectangular and square', expected: '4 x 2\n5 x 5\n' }],
  },
  {
    id: 'constructores-4',
    type: 'code',
    title: 'An account that isn\'t born overdrawn',
    prompt:
      'Write the complete `Account` class:\n\n- Attributes `String holder` and `double balance`.\n- A constructor `Account(String holder, double initialBalance)`. If the initial balance is **negative**, the account must be created with balance `0`.\n- A method `void deposit(double amount)` that adds to the balance.\n\n`main` reads the holder and the initial balance.\n\nFor the input `Ada -50`:\n\n```text\nAda: 0.00\nAda: 100.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Account a = new Account(keyboard.next(), keyboard.nextDouble());

        System.out.printf("%s: %.2f%n", a.holder, a.balance);
        a.deposit(100);
        System.out.printf("%s: %.2f%n", a.holder, a.balance);
    }
}

// Write the Account class here
`,
    hint: 'In the constructor: `if (initialBalance < 0) { this.balance = 0; } else { this.balance = initialBalance; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Account a = new Account(keyboard.next(), keyboard.nextDouble());

        System.out.printf("%s: %.2f%n", a.holder, a.balance);
        a.deposit(100);
        System.out.printf("%s: %.2f%n", a.holder, a.balance);
    }
}

class Account {
    String holder;
    double balance;

    Account(String holder, double initialBalance) {
        this.holder = holder;
        if (initialBalance < 0) {
            this.balance = 0;
        } else {
            this.balance = initialBalance;
        }
    }

    void deposit(double amount) {
        balance += amount;
    }
}
`,
    require: [{ pattern: 'class\\s+Account\\b', message: 'Define the `Account` class.' }],
    tests: [
      { name: 'Negative initial balance', stdin: 'Ada -50\n', expected: 'Ada: 0.00\nAda: 100.00\n' },
      { name: 'Positive initial balance', stdin: 'Alan 250.5\n', expected: 'Alan: 250.50\nAlan: 350.50\n' },
      { name: 'Zero initial balance', stdin: 'Grace 0\n', expected: 'Grace: 0.00\nGrace: 100.00\n' },
    ],
  },
  {
    id: 'constructores-5',
    type: 'quiz',
    title: 'The default constructor',
    prompt: 'A class `Car` declares a single constructor: `Car(String plate)`. What happens with `new Car()`?',
    options: [
      'It works: Java always adds a constructor without parameters',
      'It doesn\'t compile: when a constructor is declared, the default constructor no longer exists',
      'It creates a car with the plate set to `null`',
      'It throws an exception at run time',
    ],
    answer: 1,
    explanation: 'Java only provides the default constructor when the class doesn\'t declare any.',
  },
  {
    id: 'constructores-6',
    type: 'quiz',
    title: 'How to recognise it',
    prompt: 'Which of these is the header of a **constructor** of the class `Table`?',
    options: ['`void Table(int legs)`', '`Table(int legs)`', '`static Table create(int legs)`', '`new Table(int legs)`'],
    answer: 1,
    explanation: 'A constructor has the class\'s name and no return type. With `void` in front it would be a normal method.',
  },
];
