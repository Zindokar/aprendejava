import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'interfaces-1',
    type: 'code',
    title: 'Things that switch on',
    prompt:
      'Write the interface `Switchable` with the methods `void switchOn()` and `void switchOff()`. Then make `Lamp` implement it: switching on prints `Lamp on` and switching off `Lamp off`.\n\n```text\nLamp on\nLamp off\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Switchable s = new Lamp();
        s.switchOn();
        s.switchOff();
    }
}

// Write the Switchable interface here

class Lamp {

}
`,
    hint: '`interface Switchable { void switchOn(); void switchOff(); }` and `class Lamp implements Switchable`, with the methods `public`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Switchable s = new Lamp();
        s.switchOn();
        s.switchOff();
    }
}

interface Switchable {
    void switchOn();
    void switchOff();
}

class Lamp implements Switchable {
    @Override
    public void switchOn() {
        System.out.println("Lamp on");
    }

    @Override
    public void switchOff() {
        System.out.println("Lamp off");
    }
}
`,
    require: [
      { pattern: 'interface\\s+Switchable\\b', message: 'Define the `Switchable` interface.' },
      { pattern: 'class\\s+Lamp\\s+implements\\s+Switchable\\b', message: '`Lamp` must implement `Switchable`.' },
    ],
    tests: [{ name: 'It switches on and off', expected: 'Lamp on\nLamp off\n' }],
  },
  {
    id: 'interfaces-2',
    type: 'code',
    title: 'Everything that has a price',
    prompt:
      'The interface `Priced` declares `double price()`. `Book` and `Ticket` have nothing in common, but both implement it. Write the static method `double total(Priced[] things)` that adds up the prices.\n\n`main` reads the price of a book, the price of a ticket and how many tickets are bought.\n\nFor the input `19.95 12 3`:\n\n```text\n55.95\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Book book = new Book(keyboard.nextDouble());
        double ticketPrice = keyboard.nextDouble();
        int count = keyboard.nextInt();

        Priced[] purchase = new Priced[count + 1];
        purchase[0] = book;
        for (int i = 1; i <= count; i++) {
            purchase[i] = new Ticket(ticketPrice);
        }
        System.out.printf("%.2f%n", total(purchase));
    }

    // Write total here

}

interface Priced {
    double price();
}

class Book implements Priced {
    private double retailPrice;

    Book(double retailPrice) {
        this.retailPrice = retailPrice;
    }

    @Override
    public double price() {
        return retailPrice;
    }
}

class Ticket implements Priced {
    private double amount;

    Ticket(double amount) {
        this.amount = amount;
    }

    @Override
    public double price() {
        return amount;
    }
}
`,
    hint: '`for (Priced p : things) { sum += p.price(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Book book = new Book(keyboard.nextDouble());
        double ticketPrice = keyboard.nextDouble();
        int count = keyboard.nextInt();

        Priced[] purchase = new Priced[count + 1];
        purchase[0] = book;
        for (int i = 1; i <= count; i++) {
            purchase[i] = new Ticket(ticketPrice);
        }
        System.out.printf("%.2f%n", total(purchase));
    }

    static double total(Priced[] things) {
        double sum = 0;
        for (Priced p : things) {
            sum += p.price();
        }
        return sum;
    }
}

interface Priced {
    double price();
}

class Book implements Priced {
    private double retailPrice;

    Book(double retailPrice) {
        this.retailPrice = retailPrice;
    }

    @Override
    public double price() {
        return retailPrice;
    }
}

class Ticket implements Priced {
    private double amount;

    Ticket(double amount) {
        this.amount = amount;
    }

    @Override
    public double price() {
        return amount;
    }
}
`,
    require: [{ pattern: 'double\\s+total\\s*\\(\\s*Priced\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static double total(Priced[] things)`.' }],
    tests: [
      { name: 'Book and three tickets', stdin: '19.95 12 3\n', expected: '55.95\n' },
      { name: 'Just the book', stdin: '9.5 20 0\n', expected: '9.50\n' },
      { name: 'Lots of tickets', stdin: '0 2.5 10\n', expected: '25.00\n' },
    ],
  },
  {
    id: 'interfaces-3',
    type: 'code',
    title: 'A default method',
    prompt:
      'Add to the interface `Measurable` a **`default`** method called `boolean isBiggerThan(Measurable other)`, which returns `true` if this object\'s measure is bigger than the other\'s. That way, every class implementing `Measurable` will have it without writing it.\n\n`main` reads the length of a rope and the side of a square table (whose measure is its perimeter).\n\nFor the input `10 2`:\n\n```text\ntrue\nfalse\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Measurable rope = new Rope(keyboard.nextDouble());
        Measurable table = new Table(keyboard.nextDouble());

        System.out.println(rope.isBiggerThan(table));
        System.out.println(table.isBiggerThan(rope));
    }
}

interface Measurable {
    double measure();

    // Add the default method here

}

class Rope implements Measurable {
    private double length;

    Rope(double length) {
        this.length = length;
    }

    @Override
    public double measure() {
        return length;
    }
}

class Table implements Measurable {
    private double side;

    Table(double side) {
        this.side = side;
    }

    @Override
    public double measure() {
        return 4 * side;
    }
}
`,
    hint: '`default boolean isBiggerThan(Measurable other) { return measure() > other.measure(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Measurable rope = new Rope(keyboard.nextDouble());
        Measurable table = new Table(keyboard.nextDouble());

        System.out.println(rope.isBiggerThan(table));
        System.out.println(table.isBiggerThan(rope));
    }
}

interface Measurable {
    double measure();

    default boolean isBiggerThan(Measurable other) {
        return measure() > other.measure();
    }
}

class Rope implements Measurable {
    private double length;

    Rope(double length) {
        this.length = length;
    }

    @Override
    public double measure() {
        return length;
    }
}

class Table implements Measurable {
    private double side;

    Table(double side) {
        this.side = side;
    }

    @Override
    public double measure() {
        return 4 * side;
    }
}
`,
    require: [{ pattern: 'default\\s+boolean\\s+isBiggerThan\\s*\\(', message: 'Declare `isBiggerThan` as a `default` method of the interface.' }],
    tests: [
      { name: 'The rope is bigger', stdin: '10 2\n', expected: 'true\nfalse\n' },
      { name: 'The table is bigger', stdin: '3 1\n', expected: 'false\ntrue\n' },
      { name: 'Equal', stdin: '8 2\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'interfaces-4',
    type: 'code',
    title: 'Inheritance plus interface',
    prompt:
      'Write the class `Smartphone`, which **inherits** from `Device` and **implements** the interfaces `Caller` and `Photographer`:\n\n- `call(String number)` prints `Calling ` followed by the number.\n- `takePhoto()` prints `Click`.\n\n```text\nPixel on\nCalling 600123456\nClick\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Pixel");
        s.switchOn();

        Caller c = s;
        c.call("600123456");

        Photographer p = s;
        p.takePhoto();
    }
}

class Device {
    private String model;

    Device(String model) {
        this.model = model;
    }

    void switchOn() {
        System.out.println(model + " on");
    }
}

interface Caller {
    void call(String number);
}

interface Photographer {
    void takePhoto();
}

// Write the Smartphone class here
`,
    hint: '`class Smartphone extends Device implements Caller, Photographer`, with a constructor that calls `super(model)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Pixel");
        s.switchOn();

        Caller c = s;
        c.call("600123456");

        Photographer p = s;
        p.takePhoto();
    }
}

class Device {
    private String model;

    Device(String model) {
        this.model = model;
    }

    void switchOn() {
        System.out.println(model + " on");
    }
}

interface Caller {
    void call(String number);
}

interface Photographer {
    void takePhoto();
}

class Smartphone extends Device implements Caller, Photographer {
    Smartphone(String model) {
        super(model);
    }

    @Override
    public void call(String number) {
        System.out.println("Calling " + number);
    }

    @Override
    public void takePhoto() {
        System.out.println("Click");
    }
}
`,
    require: [{ pattern: 'class\\s+Smartphone\\s+extends\\s+Device\\s+implements\\s+(Caller\\s*,\\s*Photographer|Photographer\\s*,\\s*Caller)\\b', message: '`Smartphone` must inherit from `Device` and implement `Caller` and `Photographer`.' }],
    tests: [{ name: 'It does everything', expected: 'Pixel on\nCalling 600123456\nClick\n' }],
  },
  {
    id: 'interfaces-5',
    type: 'quiz',
    title: 'Multiple inheritance',
    prompt: 'Which of these declarations is valid in Java? (`A` and `B` are classes; `I` and `J`, interfaces.)',
    options: ['`class C extends A, B { }`', '`class C implements A { }`', '`class C extends A implements I, J { }`', '`class C implements I extends A { }`'],
    answer: 2,
    explanation: 'A class inherits from a single class and can implement several interfaces; `extends` always goes before `implements`.',
  },
  {
    id: 'interfaces-6',
    type: 'quiz',
    title: 'Attributes of an interface',
    prompt: 'In `interface Config { int MAX = 10; }`, what is `MAX`?',
    options: [
      'An attribute that each object implementing the interface can change',
      'A constant: `public static final`, even if it isn\'t written',
      'An error: interfaces can\'t have attributes',
      'A private attribute of the interface',
    ],
    answer: 1,
    explanation: 'The attributes of an interface are always public static constants.',
  },
];
