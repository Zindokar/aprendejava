import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tostring-1',
    type: 'code',
    title: 'A book that can introduce itself',
    prompt:
      'Add to `Book` the method `toString()` so that it returns the title, a space and the number of pages in parentheses followed by `p.`\n\n```text\nDune (612 p.)\nI have: Momo (304 p.)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Book a = new Book("Dune", 612);
        Book b = new Book("Momo", 304);

        System.out.println(a);
        System.out.println("I have: " + b);
    }
}

class Book {
    private String title;
    private int pages;

    public Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    // Add toString here

}
`,
    hint: '`@Override public String toString() { return title + " (" + pages + " p.)"; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Book a = new Book("Dune", 612);
        Book b = new Book("Momo", 304);

        System.out.println(a);
        System.out.println("I have: " + b);
    }
}

class Book {
    private String title;
    private int pages;

    public Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    @Override
    public String toString() {
        return title + " (" + pages + " p.)";
    }
}
`,
    require: [{ pattern: 'public\\s+String\\s+toString\\s*\\(\\s*\\)', message: 'Define `public String toString()`.' }],
    tests: [{ name: 'It is printed with toString', expected: 'Dune (612 p.)\nI have: Momo (304 p.)\n' }],
  },
  {
    id: 'tostring-2',
    type: 'code',
    title: 'The time in its format',
    prompt:
      'Write in the `Time` class a `toString()` that returns the time in the format `HH:MM`, always with **two digits** in each part. Use `String.format`.\n\n`main` reads the hours and the minutes.\n\nFor the input `9 5`:\n\n```text\nIt is 09:05\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Time t = new Time(keyboard.nextInt(), keyboard.nextInt());

        System.out.println("It is " + t);
    }
}

class Time {
    private int hours;
    private int minutes;

    public Time(int hours, int minutes) {
        this.hours = hours;
        this.minutes = minutes;
    }

    // Add toString here

}
`,
    hint: '`return String.format("%02d:%02d", hours, minutes);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Time t = new Time(keyboard.nextInt(), keyboard.nextInt());

        System.out.println("It is " + t);
    }
}

class Time {
    private int hours;
    private int minutes;

    public Time(int hours, int minutes) {
        this.hours = hours;
        this.minutes = minutes;
    }

    @Override
    public String toString() {
        return String.format("%02d:%02d", hours, minutes);
    }
}
`,
    require: [{ pattern: 'public\\s+String\\s+toString\\s*\\(\\s*\\)', message: 'Define `public String toString()`.' }],
    tests: [
      { name: 'With leading zeros', stdin: '9 5\n', expected: 'It is 09:05\n' },
      { name: 'Two digits', stdin: '23 59\n', expected: 'It is 23:59\n' },
      { name: 'Midnight', stdin: '0 0\n', expected: 'It is 00:00\n' },
    ],
  },
  {
    id: 'tostring-3',
    type: 'code',
    title: 'Two equal dates',
    prompt:
      'Redefine `equals` in the `Date` class: two dates are equal if their day, month and year match.\n\n`main` reads two dates (day, month and year of each one).\n\nFor the input `1 5 2025 1 5 2025`:\n\n```text\ntrue\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Date a = new Date(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        Date b = new Date(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());

        System.out.println(a.equals(b));
    }
}

class Date {
    private int day;
    private int month;
    private int year;

    public Date(int day, int month, int year) {
        this.day = day;
        this.month = month;
        this.year = year;
    }

    // Add equals here

}
`,
    hint: 'Follow the four steps: same object, `null` or another class, cast `(Date) other` and compare `day`, `month` and `year`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Date a = new Date(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        Date b = new Date(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());

        System.out.println(a.equals(b));
    }
}

class Date {
    private int day;
    private int month;
    private int year;

    public Date(int day, int month, int year) {
        this.day = day;
        this.month = month;
        this.year = year;
    }

    @Override
    public boolean equals(Object other) {
        if (this == other) {
            return true;
        }
        if (other == null || getClass() != other.getClass()) {
            return false;
        }
        Date d = (Date) other;
        return day == d.day && month == d.month && year == d.year;
    }
}
`,
    require: [{ pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Define `public boolean equals(Object other)`: the parameter must be `Object`.' }],
    tests: [
      { name: 'Equal', stdin: '1 5 2025 1 5 2025\n', expected: 'true\n' },
      { name: 'Different day', stdin: '1 5 2025 2 5 2025\n', expected: 'false\n' },
      { name: 'Different month', stdin: '1 5 2025 1 6 2025\n', expected: 'false\n' },
      { name: 'Different year', stdin: '1 5 2025 1 5 2024\n', expected: 'false\n' },
    ],
  },
  {
    id: 'tostring-4',
    type: 'code',
    title: 'The same person',
    prompt:
      'In the `Person` class, redefine `equals` and `hashCode` so that two people are equal when they have **the same ID number**, even if the name is different. Use `Objects.hash` for the `hashCode`.\n\n`main` reads the ID number and the name of two people.\n\nFor the input `111A Ada 111A Augusta`:\n\n```text\ntrue\ntrue\n```',
    starter: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Person a = new Person(keyboard.next(), keyboard.next());
        Person b = new Person(keyboard.next(), keyboard.next());

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Person {
    private String id;
    private String name;

    public Person(String id, String name) {
        this.id = id;
        this.name = name;
    }

    // Add equals and hashCode here

}
`,
    hint: 'In `equals`, after the cast: `return id.equals(p.id);`. In `hashCode`: `return Objects.hash(id);`',
    solution: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Person a = new Person(keyboard.next(), keyboard.next());
        Person b = new Person(keyboard.next(), keyboard.next());

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Person {
    private String id;
    private String name;

    public Person(String id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object other) {
        if (this == other) {
            return true;
        }
        if (other == null || getClass() != other.getClass()) {
            return false;
        }
        Person p = (Person) other;
        return id.equals(p.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
`,
    require: [
      { pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Define `public boolean equals(Object other)`.' },
      { pattern: 'int\\s+hashCode\\s*\\(\\s*\\)', message: 'Define `public int hashCode()`.' },
    ],
    tests: [
      { name: 'Same ID, different name', stdin: '111A Ada 111A Augusta\n', expected: 'true\ntrue\n' },
      { name: 'Different ID, same name', stdin: '111A Ada 222B Ada\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'tostring-5',
    type: 'quiz',
    title: '== and equals',
    prompt: 'The `Coin` class does **not** redefine `equals`. What does this code print?\n\n```java\nCoin a = new Coin(2);\nCoin b = new Coin(2);\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));\n```',
    options: ['`true` and `true`', '`false` and `true`', '`false` and `false`', 'It doesn\'t compile: `Coin` has no `equals`'],
    answer: 2,
    explanation: 'Without redefining it, `equals` does the same as `==`: it compares references, and they are two different objects.',
  },
  {
    id: 'tostring-6',
    type: 'quiz',
    title: 'What @Override is for',
    prompt: 'What does writing `@Override` above `toString()` add?',
    options: [
      'It makes the method run faster',
      'It is required: without it, the method doesn\'t replace the inherited one',
      'The compiler checks that an inherited method really is being redefined, and warns you if not',
      'It turns the method into a `static` one',
    ],
    answer: 2,
    explanation: 'It is a safety net: if you write `tostring()` or `equals(Point p)`, with `@Override` the error shows up at compile time.',
  },
];
