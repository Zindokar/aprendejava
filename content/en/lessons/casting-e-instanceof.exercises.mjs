import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'casting-1',
    type: 'code',
    title: 'Getting the dog back',
    prompt:
      '`main` doesn\'t compile: `a` is of type `Animal` and animals don\'t have `fetchBall()`. Make a **downcast** to `Dog` so that the method can be called.\n\n```text\nHere\'s the ball\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.fetchBall();
    }
}

class Animal { }

class Dog extends Animal {
    void fetchBall() {
        System.out.println("Here's the ball");
    }
}
`,
    hint: '`Dog d = (Dog) a;` and then `d.fetchBall();`, or in one line: `((Dog) a).fetchBall();`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        Dog d = (Dog) a;
        d.fetchBall();
    }
}

class Animal { }

class Dog extends Animal {
    void fetchBall() {
        System.out.println("Here's the ball");
    }
}
`,
    require: [{ pattern: '\\(\\s*Dog\\s*\\)', message: 'Convert `a` to `Dog` with a cast: `(Dog) a`.' }],
    tests: [{ name: 'The dog fetches the ball', expected: 'Here\'s the ball\n' }],
  },
  {
    id: 'casting-2',
    type: 'code',
    title: 'Counting by type',
    prompt:
      '`main` creates an array of vehicles. Use `instanceof` to count how many are `Car` and how many `Motorbike`.\n\n`main` reads a word made of the letters `c` (car) and `m` (motorbike).\n\nFor the input `cmcc`:\n\n```text\nCars: 3\nMotorbikes: 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String letters = keyboard.next();
        Vehicle[] garage = new Vehicle[letters.length()];
        for (int i = 0; i < letters.length(); i++) {
            garage[i] = letters.charAt(i) == 'c' ? new Car() : new Motorbike();
        }

        int cars = 0;
        int motorbikes = 0;
        // Count with instanceof

        System.out.println("Cars: " + cars);
        System.out.println("Motorbikes: " + motorbikes);
    }
}

class Vehicle { }

class Car extends Vehicle { }

class Motorbike extends Vehicle { }
`,
    hint: '`for (Vehicle v : garage) { if (v instanceof Car) { cars++; } else if (v instanceof Motorbike) { motorbikes++; } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String letters = keyboard.next();
        Vehicle[] garage = new Vehicle[letters.length()];
        for (int i = 0; i < letters.length(); i++) {
            garage[i] = letters.charAt(i) == 'c' ? new Car() : new Motorbike();
        }

        int cars = 0;
        int motorbikes = 0;
        for (Vehicle v : garage) {
            if (v instanceof Car) {
                cars++;
            } else if (v instanceof Motorbike) {
                motorbikes++;
            }
        }

        System.out.println("Cars: " + cars);
        System.out.println("Motorbikes: " + motorbikes);
    }
}

class Vehicle { }

class Car extends Vehicle { }

class Motorbike extends Vehicle { }
`,
    require: [{ pattern: 'instanceof', message: 'Use `instanceof` to tell the types apart.' }],
    tests: [
      { name: 'Mixed', stdin: 'cmcc\n', expected: 'Cars: 3\nMotorbikes: 1\n' },
      { name: 'Only motorbikes', stdin: 'mmmmm\n', expected: 'Cars: 0\nMotorbikes: 5\n' },
      { name: 'One of each', stdin: 'mc\n', expected: 'Cars: 1\nMotorbikes: 1\n' },
    ],
  },
  {
    id: 'casting-3',
    type: 'code',
    title: 'Only the ones that can',
    prompt:
      'Some employees are `Manager`s, and only managers have the method `int getTeam()` (how many people they manage). Write the static method `int totalManaged(Employee[] staff)`, which adds up the team of every manager. Use `instanceof` with *pattern matching*.\n\n`main` reads the employees: `E` (normal employee) or `M` followed by the size of their team.\n\nFor the input `4 E M 5 E M 3`:\n\n```text\n8\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Employee[] staff = new Employee[n];
        for (int i = 0; i < n; i++) {
            if (keyboard.next().equals("M")) {
                staff[i] = new Manager(keyboard.nextInt());
            } else {
                staff[i] = new Employee();
            }
        }
        System.out.println(totalManaged(staff));
    }

    // Write totalManaged here

}

class Employee { }

class Manager extends Employee {
    private int team;

    Manager(int team) {
        this.team = team;
    }

    int getTeam() {
        return team;
    }
}
`,
    hint: '`if (e instanceof Manager m) { total += m.getTeam(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Employee[] staff = new Employee[n];
        for (int i = 0; i < n; i++) {
            if (keyboard.next().equals("M")) {
                staff[i] = new Manager(keyboard.nextInt());
            } else {
                staff[i] = new Employee();
            }
        }
        System.out.println(totalManaged(staff));
    }

    static int totalManaged(Employee[] staff) {
        int total = 0;
        for (Employee e : staff) {
            if (e instanceof Manager m) {
                total += m.getTeam();
            }
        }
        return total;
    }
}

class Employee { }

class Manager extends Employee {
    private int team;

    Manager(int team) {
        this.team = team;
    }

    int getTeam() {
        return team;
    }
}
`,
    require: [
      { pattern: 'int\\s+totalManaged\\s*\\(\\s*Employee\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static int totalManaged(Employee[] staff)`.' },
      { pattern: 'instanceof\\s+Manager\\s+\\w+', message: 'Use `instanceof Manager m` (pattern matching).' },
    ],
    tests: [
      { name: 'Two managers', stdin: '4 E M 5 E M 3\n', expected: '8\n' },
      { name: 'No managers', stdin: '3 E E E\n', expected: '0\n' },
      { name: 'Just one manager', stdin: '1 M 12\n', expected: '12\n' },
    ],
  },
  {
    id: 'casting-4',
    type: 'quiz',
    title: 'A cast that fails',
    prompt: '`Dog` and `Cat` inherit from `Animal`. What happens with this code?\n\n```java\nAnimal a = new Cat();\nDog d = (Dog) a;\n```',
    options: ['It doesn\'t compile', 'It compiles, but throws `ClassCastException` at run time', 'It turns the cat into a dog', '`d` is `null`'],
    answer: 1,
    explanation: 'The compiler doesn\'t know what is inside `a` and accepts the cast; at run time, the object turns out to be a `Cat`.',
  },
  {
    id: 'casting-5',
    type: 'quiz',
    title: 'instanceof and inheritance',
    prompt: 'With `Animal a = new Dog();` (and `Dog extends Animal`), what is `a instanceof Animal`?',
    options: ['`true`', '`false`', 'It doesn\'t compile', 'It depends on whether `Animal` is abstract'],
    answer: 0,
    explanation: '`instanceof` is `true` for the exact type and for all its superclasses and interfaces: a dog is an animal.',
  },
  {
    id: 'casting-6',
    type: 'quiz',
    title: 'instanceof with null',
    prompt: 'If `Animal a = null;`, what happens when `a instanceof Dog` is evaluated?',
    options: ['It throws `NullPointerException`', 'It returns `true`', 'It returns `false`', 'It doesn\'t compile'],
    answer: 2,
    explanation: '`null` isn\'t an instance of anything: `instanceof` returns `false` without throwing any exception.',
  },
];
