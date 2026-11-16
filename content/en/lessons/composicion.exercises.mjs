import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'composicion-1',
    type: 'code',
    title: 'A book has an author',
    prompt:
      'The `Author` class is already written. Complete the `Book` class: it must have a private attribute of type `Author`, store it in the constructor and offer the getter `getAuthor()`.\n\n```text\nMomo\nMichael Ende\nGermany\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Author ende = new Author("Michael Ende", "Germany");
        Book book = new Book("Momo", ende);

        System.out.println(book.getTitle());
        System.out.println(book.getAuthor().getName());
        System.out.println(book.getAuthor().getCountry());
    }
}

class Author {
    private String name;
    private String country;

    public Author(String name, String country) {
        this.name = name;
        this.country = country;
    }

    public String getName() {
        return name;
    }

    public String getCountry() {
        return country;
    }
}

class Book {
    private String title;

    public Book(String title) {
        this.title = title;
    }

    public String getTitle() {
        return title;
    }
}
`,
    hint: 'Add `private Author author;`, a second parameter `Author author` in the constructor and `public Author getAuthor() { return author; }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Author ende = new Author("Michael Ende", "Germany");
        Book book = new Book("Momo", ende);

        System.out.println(book.getTitle());
        System.out.println(book.getAuthor().getName());
        System.out.println(book.getAuthor().getCountry());
    }
}

class Author {
    private String name;
    private String country;

    public Author(String name, String country) {
        this.name = name;
        this.country = country;
    }

    public String getName() {
        return name;
    }

    public String getCountry() {
        return country;
    }
}

class Book {
    private String title;
    private Author author;

    public Book(String title, Author author) {
        this.title = title;
        this.author = author;
    }

    public String getTitle() {
        return title;
    }

    public Author getAuthor() {
        return author;
    }
}
`,
    require: [{ pattern: 'private\\s+Author\\s+\\w+', message: 'Add to `Book` a private attribute of type `Author`.' }],
    tests: [{ name: 'The book knows its author', expected: 'Momo\nMichael Ende\nGermany\n' }],
  },
  {
    id: 'composicion-2',
    type: 'code',
    title: 'A segment between two points',
    prompt:
      'Write the class `Segment`, made of two `Point` objects (`start` and `end`), with:\n\n- A constructor `Segment(Point start, Point end)`.\n- A method `double length()`: the distance between the two points, √((x₂−x₁)² + (y₂−y₁)²).\n- A `toString()` that returns the two points separated by ` -> `.\n\n`main` reads the four coordinates.\n\nFor the input `0 0 3 4`:\n\n```text\n(0, 0) -> (3, 4)\n5.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Point a = new Point(keyboard.nextInt(), keyboard.nextInt());
        Point b = new Point(keyboard.nextInt(), keyboard.nextInt());
        Segment s = new Segment(a, b);

        System.out.println(s);
        System.out.printf("%.2f%n", s.length());
    }
}

class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

// Write the Segment class here
`,
    hint: 'In `length`: `int dx = end.getX() - start.getX();` (the same with `dy`) and `return Math.sqrt(dx * dx + dy * dy);`. In `toString`: `return start + " -> " + end;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Point a = new Point(keyboard.nextInt(), keyboard.nextInt());
        Point b = new Point(keyboard.nextInt(), keyboard.nextInt());
        Segment s = new Segment(a, b);

        System.out.println(s);
        System.out.printf("%.2f%n", s.length());
    }
}

class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

class Segment {
    private Point start;
    private Point end;

    public Segment(Point start, Point end) {
        this.start = start;
        this.end = end;
    }

    public double length() {
        int dx = end.getX() - start.getX();
        int dy = end.getY() - start.getY();
        return Math.sqrt(dx * dx + dy * dy);
    }

    @Override
    public String toString() {
        return start + " -> " + end;
    }
}
`,
    require: [{ pattern: 'class\\s+Segment\\b', message: 'Define the `Segment` class.' }],
    tests: [
      { name: '3-4-5 triangle', stdin: '0 0 3 4\n', expected: '(0, 0) -> (3, 4)\n5.00\n' },
      { name: 'Horizontal', stdin: '2 1 9 1\n', expected: '(2, 1) -> (9, 1)\n7.00\n' },
      { name: 'With negatives', stdin: '-1 -1 1 1\n', expected: '(-1, -1) -> (1, 1)\n2.83\n' },
      { name: 'Same point', stdin: '5 5 5 5\n', expected: '(5, 5) -> (5, 5)\n0.00\n' },
    ],
  },
  {
    id: 'composicion-3',
    type: 'code',
    title: 'The shopping cart',
    prompt:
      'Complete the `Cart` class, which stores products in an array:\n\n- `boolean add(Product p)`: stores it in the first free position and returns `true`; if the cart is full, it returns `false`.\n- `double total()`: the sum of the prices of the products added.\n\n`main` reads how many products there are and, for each one, its name and its price. The cart has room for **3**.\n\nFor the input `2 Bread 1.5 Cheese 4`:\n\n```text\ntrue\ntrue\nTotal: 5.50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Cart cart = new Cart(3);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            Product p = new Product(keyboard.next(), keyboard.nextDouble());
            System.out.println(cart.add(p));
        }
        System.out.printf("Total: %.2f%n", cart.total());
    }
}

class Product {
    private String name;
    private double price;

    public Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    public double getPrice() {
        return price;
    }
}

class Cart {
    private Product[] products;
    private int count;

    public Cart(int capacity) {
        products = new Product[capacity];
    }

    public boolean add(Product p) {
        // Complete
        return false;
    }

    public double total() {
        // Complete
        return 0;
    }
}
`,
    hint: 'In `add`: if `count == products.length`, return `false`; otherwise, `products[count] = p; count++;`. In `total`, go only up to `count`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Cart cart = new Cart(3);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            Product p = new Product(keyboard.next(), keyboard.nextDouble());
            System.out.println(cart.add(p));
        }
        System.out.printf("Total: %.2f%n", cart.total());
    }
}

class Product {
    private String name;
    private double price;

    public Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    public double getPrice() {
        return price;
    }
}

class Cart {
    private Product[] products;
    private int count;

    public Cart(int capacity) {
        products = new Product[capacity];
    }

    public boolean add(Product p) {
        if (count == products.length) {
            return false;
        }
        products[count] = p;
        count++;
        return true;
    }

    public double total() {
        double sum = 0;
        for (int i = 0; i < count; i++) {
            sum += products[i].getPrice();
        }
        return sum;
    }
}
`,
    tests: [
      { name: 'Two products', stdin: '2 Bread 1.5 Cheese 4\n', expected: 'true\ntrue\nTotal: 5.50\n' },
      { name: 'Full cart', stdin: '4 A 1 B 2 C 3 D 10\n', expected: 'true\ntrue\ntrue\nfalse\nTotal: 6.00\n' },
      { name: 'Empty cart', stdin: '0\n', expected: 'Total: 0.00\n' },
      { name: 'Exactly the capacity', stdin: '3 A 0.25 B 0.25 C 0.5\n', expected: 'true\ntrue\ntrue\nTotal: 1.00\n' },
    ],
  },
  {
    id: 'composicion-4',
    type: 'code',
    title: 'The best mark in the group',
    prompt:
      'Add to the `Group` class the method `Student best()`, which returns the student with the **highest mark** (if there is a tie, the first one added). The group has at least one student.\n\n`main` reads how many students there are and, for each one, their name and their mark.\n\nFor the input `3 Ada 8.5 Alan 9.25 Grace 7`:\n\n```text\nAlan: 9.25\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Group group = new Group(n);

        for (int i = 0; i < n; i++) {
            group.add(new Student(keyboard.next(), keyboard.nextDouble()));
        }

        Student b = group.best();
        System.out.printf("%s: %.2f%n", b.getName(), b.getMark());
    }
}

class Student {
    private String name;
    private double mark;

    public Student(String name, double mark) {
        this.name = name;
        this.mark = mark;
    }

    public String getName() {
        return name;
    }

    public double getMark() {
        return mark;
    }
}

class Group {
    private Student[] students;
    private int count;

    public Group(int capacity) {
        students = new Student[capacity];
    }

    public void add(Student s) {
        students[count] = s;
        count++;
    }

    // Add the best method here

}
`,
    hint: 'Start with `Student best = students[0];` and go through the rest: if `students[i].getMark() > best.getMark()`, that one becomes the best.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Group group = new Group(n);

        for (int i = 0; i < n; i++) {
            group.add(new Student(keyboard.next(), keyboard.nextDouble()));
        }

        Student b = group.best();
        System.out.printf("%s: %.2f%n", b.getName(), b.getMark());
    }
}

class Student {
    private String name;
    private double mark;

    public Student(String name, double mark) {
        this.name = name;
        this.mark = mark;
    }

    public String getName() {
        return name;
    }

    public double getMark() {
        return mark;
    }
}

class Group {
    private Student[] students;
    private int count;

    public Group(int capacity) {
        students = new Student[capacity];
    }

    public void add(Student s) {
        students[count] = s;
        count++;
    }

    public Student best() {
        Student best = students[0];
        for (int i = 1; i < count; i++) {
            if (students[i].getMark() > best.getMark()) {
                best = students[i];
            }
        }
        return best;
    }
}
`,
    require: [{ pattern: 'Student\\s+best\\s*\\(\\s*\\)', message: 'Define the method `Student best()`.' }],
    tests: [
      { name: 'The best is in the middle', stdin: '3 Ada 8.5 Alan 9.25 Grace 7\n', expected: 'Alan: 9.25\n' },
      { name: 'A single student', stdin: '1 Linus 6\n', expected: 'Linus: 6.00\n' },
      { name: 'Tie: the first one wins', stdin: '3 Ada 9 Alan 9 Grace 5\n', expected: 'Ada: 9.00\n' },
      { name: 'The best is the last', stdin: '4 A 1 B 2 C 3 D 10\n', expected: 'D: 10.00\n' },
    ],
  },
  {
    id: 'composicion-5',
    type: 'quiz',
    title: 'Composition or aggregation',
    prompt: 'A class `Invoice` does `this.lines = new InvoiceLine[20];` and creates each `InvoiceLine` itself inside its methods. The lines make no sense outside their invoice. What relationship is it?',
    options: ['Aggregation', 'Composition', 'Inheritance', 'None: they are independent classes'],
    answer: 1,
    explanation: 'The whole creates its parts and they don\'t exist on their own: it is composition.',
  },
  {
    id: 'composicion-6',
    type: 'quiz',
    title: 'Shared references',
    prompt: 'What does this code print? (`Point` has `getX()` and `setX(int)`, and `Circle` stores the point it receives without copying it.)\n\n```java\nPoint centre = new Point(0, 0);\nCircle a = new Circle(centre, 5);\nCircle b = new Circle(centre, 9);\na.getCentre().setX(7);\nSystem.out.println(b.getCentre().getX());\n```',
    options: ['`0`', '`7`', '`9`', 'It throws an exception'],
    answer: 1,
    explanation: 'Both circles store a reference to the same `Point`: when it is moved through `a`, it also changes for `b`.',
  },
];
