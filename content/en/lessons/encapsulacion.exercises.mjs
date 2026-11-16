import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'encapsulacion-1',
    type: 'code',
    title: 'Attributes kept safe',
    prompt:
      'The `Person` class has its attributes open. Make them **`private`** and add the getters `getName()` and `getAge()`. Then fix `main` so that it uses the getters.\n\n```text\nAda is 36 years old\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Person p = new Person("Ada", 36);
        System.out.println(p.name + " is " + p.age + " years old");
    }
}

class Person {
    String name;
    int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
}
`,
    hint: '`private String name;` and `public String getName() { return name; }`. In `main`, `p.getName()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Person p = new Person("Ada", 36);
        System.out.println(p.getName() + " is " + p.getAge() + " years old");
    }
}

class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() {
        return name;
    }

    public int getAge() {
        return age;
    }
}
`,
    require: [
      { pattern: 'private\\s+String\\s+name', message: 'The `name` attribute must be `private`.' },
      { pattern: 'private\\s+int\\s+age', message: 'The `age` attribute must be `private`.' },
      { pattern: 'String\\s+getName\\s*\\(\\s*\\)', message: 'Add the getter `getName()`.' },
      { pattern: 'int\\s+getAge\\s*\\(\\s*\\)', message: 'Add the getter `getAge()`.' },
    ],
    tests: [{ name: 'Uses the getters', expected: 'Ada is 36 years old\n' }],
  },
  {
    id: 'encapsulacion-2',
    type: 'code',
    title: 'A setter that validates',
    prompt:
      'Add to `Student` the method `setMark(double mark)`. It must only change the mark if the value is **between 0 and 10** (both included); otherwise, the mark stays as it was.\n\n`main` reads three marks and tries to set them one after another.\n\nFor the input `7.5 12 -3`:\n\n```text\n7.5\n7.5\n7.5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Student s = new Student("Ada");

        for (int i = 0; i < 3; i++) {
            s.setMark(keyboard.nextDouble());
            System.out.printf("%.1f%n", s.getMark());
        }
    }
}

class Student {
    private String name;
    private double mark;

    public Student(String name) {
        this.name = name;
    }

    public double getMark() {
        return mark;
    }

    // Add setMark here

}
`,
    hint: '`if (mark >= 0 && mark <= 10) { this.mark = mark; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Student s = new Student("Ada");

        for (int i = 0; i < 3; i++) {
            s.setMark(keyboard.nextDouble());
            System.out.printf("%.1f%n", s.getMark());
        }
    }
}

class Student {
    private String name;
    private double mark;

    public Student(String name) {
        this.name = name;
    }

    public double getMark() {
        return mark;
    }

    public void setMark(double mark) {
        if (mark >= 0 && mark <= 10) {
            this.mark = mark;
        }
    }
}
`,
    require: [{ pattern: 'void\\s+setMark\\s*\\(\\s*double\\s+\\w+\\s*\\)', message: 'Add the method `void setMark(double mark)`.' }],
    tests: [
      { name: 'One valid and two invalid', stdin: '7.5 12 -3\n', expected: '7.5\n7.5\n7.5\n' },
      { name: 'All valid', stdin: '0 10 5.5\n', expected: '0.0\n10.0\n5.5\n' },
      { name: 'None valid', stdin: '11 -1 10.1\n', expected: '0.0\n0.0\n0.0\n' },
    ],
  },
  {
    id: 'encapsulacion-3',
    type: 'code',
    title: 'The account that can\'t be fooled',
    prompt:
      'Write the complete `Account` class, with the `balance` attribute **private**:\n\n- `double getBalance()`.\n- `void deposit(double amount)`: only deposits if the amount is positive.\n- `boolean withdraw(double amount)`: if the amount is positive and there is enough balance, it subtracts it and returns `true`; otherwise, it does nothing and returns `false`.\n\n`main` reads an amount to deposit and another to withdraw.\n\nFor the input `100 30`:\n\n```text\ntrue\n70.00\n```\n\nFor the input `100 250`:\n\n```text\nfalse\n100.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Account a = new Account();

        a.deposit(keyboard.nextDouble());
        System.out.println(a.withdraw(keyboard.nextDouble()));
        System.out.printf("%.2f%n", a.getBalance());
    }
}

// Write the Account class here
`,
    hint: 'In `withdraw`: `if (amount <= 0 || amount > balance) { return false; }` and then `balance -= amount; return true;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Account a = new Account();

        a.deposit(keyboard.nextDouble());
        System.out.println(a.withdraw(keyboard.nextDouble()));
        System.out.printf("%.2f%n", a.getBalance());
    }
}

class Account {
    private double balance;

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) {
            return false;
        }
        balance -= amount;
        return true;
    }
}
`,
    require: [
      { pattern: 'class\\s+Account\\b', message: 'Define the `Account` class.' },
      { pattern: 'private\\s+double\\s+balance', message: 'The `balance` attribute must be `private`.' },
    ],
    tests: [
      { name: 'Withdrawal possible', stdin: '100 30\n', expected: 'true\n70.00\n' },
      { name: 'Not enough balance', stdin: '100 250\n', expected: 'false\n100.00\n' },
      { name: 'Withdraw everything', stdin: '80 80\n', expected: 'true\n0.00\n' },
      { name: 'Negative deposit ignored', stdin: '-50 10\n', expected: 'false\n0.00\n' },
      { name: 'Negative withdrawal', stdin: '50 -10\n', expected: 'false\n50.00\n' },
    ],
  },
  {
    id: 'encapsulacion-4',
    type: 'code',
    title: 'A thermostat with limits',
    prompt:
      'Write the `Thermostat` class, with a private attribute `int temperature` that starts at **20**:\n\n- `int getTemperature()`.\n- `void up()`: adds 1 degree, but never goes above **30**.\n- `void down()`: subtracts 1 degree, but never goes below **10**.\n\n`main` reads a word made of the letters `u` (up) and `d` (down) and shows the final temperature.\n\nFor the input `uuud`:\n\n```text\n22\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String orders = keyboard.next();
        Thermostat t = new Thermostat();

        for (int i = 0; i < orders.length(); i++) {
            if (orders.charAt(i) == 'u') {
                t.up();
            } else {
                t.down();
            }
        }
        System.out.println(t.getTemperature());
    }
}

// Write the Thermostat class here
`,
    hint: 'Declare `private int temperature = 20;`. In `up`: `if (temperature < 30) { temperature++; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String orders = keyboard.next();
        Thermostat t = new Thermostat();

        for (int i = 0; i < orders.length(); i++) {
            if (orders.charAt(i) == 'u') {
                t.up();
            } else {
                t.down();
            }
        }
        System.out.println(t.getTemperature());
    }
}

class Thermostat {
    private int temperature = 20;

    public int getTemperature() {
        return temperature;
    }

    public void up() {
        if (temperature < 30) {
            temperature++;
        }
    }

    public void down() {
        if (temperature > 10) {
            temperature--;
        }
    }
}
`,
    require: [
      { pattern: 'class\\s+Thermostat\\b', message: 'Define the `Thermostat` class.' },
      { pattern: 'private\\s+int\\s+temperature', message: 'The `temperature` attribute must be `private`.' },
    ],
    tests: [
      { name: 'Up and down', stdin: 'uuud\n', expected: '22\n' },
      { name: 'Upper limit', stdin: 'uuuuuuuuuuuuuu\n', expected: '30\n' },
      { name: 'Lower limit', stdin: 'ddddddddddddddd\n', expected: '10\n' },
      { name: 'Limit and back', stdin: 'uuuuuuuuuuuud\n', expected: '29\n' },
    ],
  },
  {
    id: 'encapsulacion-5',
    type: 'quiz',
    title: 'How far private reaches',
    prompt: 'An attribute declared `private` in the class `Account` is accessible…',
    options: [
      'Only from the specific object it belongs to',
      'From any method of the `Account` class, also on other `Account` objects',
      'From all the classes in the same file',
      'From any class, but only to read it',
    ],
    answer: 1,
    explanation: '`private` limits access to the class, not to the object: a method of `Account` can touch the private attributes of another `Account`.',
  },
  {
    id: 'encapsulacion-6',
    type: 'quiz',
    title: 'What it is for',
    prompt: 'What is the main advantage of `balance` being private and only changing with `deposit` and `withdraw`?',
    options: [
      'The program runs faster',
      'The object takes up less memory',
      'The class itself guarantees that the balance is always valid',
      'Less code is written',
    ],
    answer: 2,
    explanation: 'All changes go through methods that check the data, so the object never ends up in an inconsistent state.',
  },
];
