import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'throw-1',
    type: 'code',
    title: 'An impossible age',
    prompt:
      'Make `Person`\'s constructor throw an `IllegalArgumentException` with the message `Invalid age: ` followed by the age when it is **negative or greater than 150**. `main` already catches the exception.\n\nFor the input `Ada 200`:\n\n```text\nError: Invalid age: 200\n```\n\nFor the input `Ada 36`:\n\n```text\nAda, 36 years old\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        try {
            Person p = new Person(keyboard.next(), keyboard.nextInt());
            System.out.println(p);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return name + ", " + age + " years old";
    }
}
`,
    hint: '`if (age < 0 || age > 150) { throw new IllegalArgumentException("Invalid age: " + age); }` at the start of the constructor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        try {
            Person p = new Person(keyboard.next(), keyboard.nextInt());
            System.out.println(p);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        if (age < 0 || age > 150) {
            throw new IllegalArgumentException("Invalid age: " + age);
        }
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return name + ", " + age + " years old";
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException\\s*\\(', message: 'Throw an `IllegalArgumentException` with `throw new`.' }],
    tests: [
      { name: 'Too old', stdin: 'Ada 200\n', expected: 'Error: Invalid age: 200\n' },
      { name: 'Correct', stdin: 'Ada 36\n', expected: 'Ada, 36 years old\n' },
      { name: 'Negative', stdin: 'Bob -1\n', expected: 'Error: Invalid age: -1\n' },
      { name: 'Valid limits', stdin: 'Eva 150\n', expected: 'Eva, 150 years old\n' },
    ],
  },
  {
    id: 'throw-2',
    type: 'code',
    title: 'The warehouse that doesn\'t go negative',
    prompt:
      'Complete the method `take(int units)` of `Warehouse`:\n\n- If `units` is 0 or negative, throw `IllegalArgumentException` with the message `Invalid quantity`.\n- If there isn\'t enough stock, throw `IllegalStateException` with the message `Insufficient stock`.\n- Otherwise, subtract the units.\n\n`main` starts with 10 units, reads several quantities to take and reports on each attempt.\n\nFor the input `3 4 0 20`:\n\n```text\n6 left\nInvalid quantity\nInsufficient stock\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Warehouse w = new Warehouse(10);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                w.take(keyboard.nextInt());
                System.out.println(w.getStock() + " left");
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class Warehouse {
    private int stock;

    public Warehouse(int stock) {
        this.stock = stock;
    }

    public int getStock() {
        return stock;
    }

    public void take(int units) {
        // Complete
    }
}
`,
    hint: 'First the two checks with `throw new ...`, and at the end `stock -= units;`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Warehouse w = new Warehouse(10);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                w.take(keyboard.nextInt());
                System.out.println(w.getStock() + " left");
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class Warehouse {
    private int stock;

    public Warehouse(int stock) {
        this.stock = stock;
    }

    public int getStock() {
        return stock;
    }

    public void take(int units) {
        if (units <= 0) {
            throw new IllegalArgumentException("Invalid quantity");
        }
        if (units > stock) {
            throw new IllegalStateException("Insufficient stock");
        }
        stock -= units;
    }
}
`,
    require: [
      { pattern: 'throw\\s+new\\s+IllegalArgumentException', message: 'Throw `IllegalArgumentException` for invalid quantities.' },
      { pattern: 'throw\\s+new\\s+IllegalStateException', message: 'Throw `IllegalStateException` when there is no stock.' },
    ],
    tests: [
      { name: 'Example', stdin: '3 4 0 20\n', expected: '6 left\nInvalid quantity\nInsufficient stock\n' },
      { name: 'Emptying it exactly', stdin: '2 10 1\n', expected: '0 left\nInsufficient stock\n' },
      { name: 'Negative', stdin: '2 -3 2\n', expected: 'Invalid quantity\n8 left\n' },
    ],
  },
  {
    id: 'throw-3',
    type: 'code',
    title: 'Declaring with throws',
    prompt:
      'The method `pause` calls `Thread.sleep`, which throws the checked exception `InterruptedException`. **Don\'t catch it inside `pause`**: declare it with `throws` and catch it in `main`, where, if it occurred, `Interrupted` would be printed.\n\n```text\nOne\nTwo\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("One");
        pause();
        System.out.println("Two");
    }

    static void pause() {
        Thread.sleep(100);
    }
}
`,
    hint: 'Header: `static void pause() throws InterruptedException`. In `main`, surround the calls with `try { ... } catch (InterruptedException e) { ... }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("One");
            pause();
            System.out.println("Two");
        } catch (InterruptedException e) {
            System.out.println("Interrupted");
        }
    }

    static void pause() throws InterruptedException {
        Thread.sleep(100);
    }
}
`,
    require: [{ pattern: 'pause\\s*\\(\\s*\\)\\s*throws\\s+InterruptedException', message: 'Declare `throws InterruptedException` in the header of `pause`.' }],
    tests: [{ name: 'It compiles and works', expected: 'One\nTwo\n' }],
  },
  {
    id: 'throw-4',
    type: 'code',
    title: 'Converting marks',
    prompt:
      'Write the static method `String grade(double mark)`, which returns `Fail` (less than 5), `Pass` (from 5 to less than 7), `Very good` (from 7 to less than 9) or `Outstanding` (9 or more). If the mark isn\'t between 0 and 10, it must throw `IllegalArgumentException` with the message `Mark out of range`.\n\n`main` reads several marks.\n\nFor the input `3 4.5 11 9`:\n\n```text\nFail\nMark out of range\nOutstanding\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            try {
                System.out.println(grade(keyboard.nextDouble()));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    // Write grade here

}
`,
    hint: 'Start with `if (mark < 0 || mark > 10) { throw new IllegalArgumentException("Mark out of range"); }` and then the chain of `if`s.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            try {
                System.out.println(grade(keyboard.nextDouble()));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    static String grade(double mark) {
        if (mark < 0 || mark > 10) {
            throw new IllegalArgumentException("Mark out of range");
        }
        if (mark < 5) {
            return "Fail";
        } else if (mark < 7) {
            return "Pass";
        } else if (mark < 9) {
            return "Very good";
        }
        return "Outstanding";
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException', message: 'Throw `IllegalArgumentException` if the mark is out of range.' }],
    tests: [
      { name: 'Example', stdin: '3 4.5 11 9\n', expected: 'Fail\nMark out of range\nOutstanding\n' },
      { name: 'Limits', stdin: '4 5 7 10 0\n', expected: 'Pass\nVery good\nOutstanding\nFail\n' },
      { name: 'Negative', stdin: '2 -0.5 6.99\n', expected: 'Mark out of range\nPass\n' },
    ],
  },
  {
    id: 'throw-5',
    type: 'quiz',
    title: 'throw and throws',
    prompt: 'Which of these lines is correct?',
    options: [
      '`throws new IllegalArgumentException("x");`',
      '`void read() throw IOException { }`',
      '`throw new IllegalArgumentException("x");`',
      '`throw IllegalArgumentException;`',
    ],
    answer: 2,
    explanation: '`throw` (without s) is the statement that throws an object created with `new`. `throws` goes in the method\'s header.',
  },
  {
    id: 'throw-6',
    type: 'quiz',
    title: 'A constructor that throws',
    prompt: 'If `Date`\'s constructor throws an exception in `Date d = new Date(31, 13);`, what happens to `d`?',
    options: [
      '`d` points to a date with its attributes set to 0',
      'The object is never created and the assignment to `d` doesn\'t happen',
      '`d` points to a date with day 31 and month 13',
      'The date is created and the exception is just a warning',
    ],
    answer: 1,
    explanation: 'If the constructor doesn\'t finish, there is no object: it is the way to guarantee that invalid objects never exist.',
  },
];
