import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'patrones-1',
    type: 'code',
    title: 'Guard clauses',
    prompt:
      'Refactor the method `shipping` by replacing the nested `if`s with **guard clauses** (an `if` with `return` for each special case), without changing the result. No `else` must be left.\n\nCurrent rules: orders of 0 € or less → error (`-1`); premium customers → free; orders of 50 € or more → free; the rest → 4.95 €.\n\nFor the input `3 30 false 60 false 10 true`:\n\n```text\n4.95\n0.00\n0.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.printf("%.2f%n", shipping(keyboard.nextDouble(), keyboard.nextBoolean()));
        }
    }

    static double shipping(double amount, boolean premium) {
        double cost;
        if (amount > 0) {
            if (premium) {
                cost = 0;
            } else {
                if (amount >= 50) {
                    cost = 0;
                } else {
                    cost = 4.95;
                }
            }
        } else {
            cost = -1;
        }
        return cost;
    }
}
`,
    hint: '`if (amount <= 0) return -1; if (premium) return 0; if (amount >= 50) return 0; return 4.95;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.printf("%.2f%n", shipping(keyboard.nextDouble(), keyboard.nextBoolean()));
        }
    }

    static double shipping(double amount, boolean premium) {
        if (amount <= 0) return -1;
        if (premium) return 0;
        if (amount >= 50) return 0;
        return 4.95;
    }
}
`,
    forbid: [{ pattern: '\\belse\\b', message: 'With guard clauses no `else` is needed.' }],
    tests: [
      { name: 'Example', stdin: '3 30 false 60 false 10 true\n', expected: '4.95\n0.00\n0.00\n' },
      { name: 'Boundaries and error', stdin: '3 50 false 0 true -5 false\n', expected: '0.00\n-1.00\n-1.00\n' },
    ],
  },
  {
    id: 'patrones-2',
    type: 'code',
    title: 'Replacing the switch with polymorphism',
    prompt:
      'The method `salary` decides with a `switch` according to the type of employee, and it will have to be touched every time a new type appears. Refactor with **polymorphism**: make `Employee` abstract with an abstract method `double salary()` and create the subclasses `Permanent` (salary = base), `SalesRep` (base + 10 % of the sales) and `Intern` (base / 2). `main` already creates the objects with a factory you must **not** change, except to build the subclasses. No `switch` or `instanceof` must be left.\n\nFor the input `3 P 1500 S 1000 3000 I 1200`:\n\n```text\n1500.00\n1300.00\n600.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            Employee e = create(keyboard);
            System.out.printf("%.2f%n", salary(e));
        }
    }

    static Employee create(Scanner keyboard) {
        String type = keyboard.next();
        double base = keyboard.nextDouble();
        double sales = type.equals("S") ? keyboard.nextDouble() : 0;
        return new Employee(type, base, sales);
    }

    static double salary(Employee e) {
        switch (e.type) {
            case "P": return e.base;
            case "S": return e.base + e.sales * 0.10;
            case "I": return e.base / 2;
            default: throw new IllegalArgumentException("Unknown type");
        }
    }
}

class Employee {
    String type;
    double base;
    double sales;

    Employee(String type, double base, double sales) {
        this.type = type;
        this.base = base;
        this.sales = sales;
    }
}
`,
    hint: 'In `create`, return `new Permanent(base)`, `new SalesRep(base, sales)` or `new Intern(base)` according to the type (an `if` in the factory is fine: it\'s the only place that knows the types). In `main`, `e.salary()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            Employee e = create(keyboard);
            System.out.printf("%.2f%n", e.salary());
        }
    }

    static Employee create(Scanner keyboard) {
        String type = keyboard.next();
        double base = keyboard.nextDouble();
        if (type.equals("S")) {
            return new SalesRep(base, keyboard.nextDouble());
        }
        if (type.equals("I")) {
            return new Intern(base);
        }
        return new Permanent(base);
    }
}

abstract class Employee {
    protected final double base;

    Employee(double base) {
        this.base = base;
    }

    abstract double salary();
}

class Permanent extends Employee {
    Permanent(double base) {
        super(base);
    }

    @Override
    double salary() {
        return base;
    }
}

class SalesRep extends Employee {
    private final double sales;

    SalesRep(double base, double sales) {
        super(base);
        this.sales = sales;
    }

    @Override
    double salary() {
        return base + sales * 0.10;
    }
}

class Intern extends Employee {
    Intern(double base) {
        super(base);
    }

    @Override
    double salary() {
        return base / 2;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Employee\\b', message: 'Make `Employee` abstract.' },
      { pattern: 'abstract\\s+double\\s+salary\\s*\\(\\s*\\)', message: 'Declare the abstract method `double salary()`.' },
      { pattern: 'class\\s+SalesRep\\s+extends\\s+Employee', message: 'Create the subclass `SalesRep`.' },
    ],
    forbid: [
      { pattern: '\\bswitch\\b', message: 'No `switch` must be left.' },
      { pattern: '\\binstanceof\\b', message: 'Don\'t use `instanceof`: let each subclass calculate its salary.' },
    ],
    tests: [
      { name: 'Example', stdin: '3 P 1500 S 1000 3000 I 1200\n', expected: '1500.00\n1300.00\n600.00\n' },
      { name: 'Sales rep without sales', stdin: '1 S 900 0\n', expected: '900.00\n' },
    ],
  },
  {
    id: 'patrones-3',
    type: 'quiz',
    title: 'The name of the refactoring',
    prompt: 'A method receives `(String street, int number, String city, String postcode)` and three other methods receive the same four pieces of data. Which refactoring would you apply?',
    options: ['Rename', 'Introduce parameter object (an `Address` class)', 'Inline method', 'Replace conditional with polymorphism'],
    answer: 1,
    explanation: 'Data that always travels together forms a concept that deserves its own class.',
  },
  {
    id: 'patrones-4',
    type: 'quiz',
    title: 'Feature envy',
    prompt: 'A method of `Order` calls five getters of `Customer` and none of `Order`. Which refactoring does it suggest?',
    options: ['Move the method to `Customer`', 'Extract variable', 'Rename the method', 'Encapsulate field'],
    answer: 0,
    explanation: 'Behaviour should be next to the data it uses.',
  },
  {
    id: 'patrones-5',
    type: 'quiz',
    title: 'Comments and methods',
    prompt: 'Inside a long method there is a ten-line block preceded by the comment `// validate the ID number`. Which refactoring is the most suitable?',
    options: ['Delete the comment', 'Extract method, calling it `validateIdNumber`', 'Move field', 'Introduce parameter object'],
    answer: 1,
    explanation: 'The comment already gives the method\'s name; after extracting it, the comment is unnecessary.',
  },
  {
    id: 'patrones-6',
    type: 'quiz',
    title: 'Step by step',
    prompt: 'How should refactorings be applied?',
    options: [
      'All at once, to finish sooner',
      'One at a time, running the tests after each one',
      'Only at the end of the project',
      'Without tests, because they don\'t change the behaviour',
    ],
    answer: 1,
    explanation: 'Small steps let you know which change broke something and undo it.',
  },
];
