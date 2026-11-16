import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'enums-1',
    type: 'code',
    title: 'The card suits',
    prompt:
      'Define, below `Main`, an enumeration `Suit` with the values `HEARTS`, `DIAMONDS`, `CLUBS` and `SPADES`, in that order. `main` goes through them.\n\n```text\nHEARTS\nDIAMONDS\nCLUBS\nSPADES\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (Suit s : Suit.values()) {
            System.out.println(s);
        }
    }
}

// Define the Suit enum here
`,
    hint: '`enum Suit { HEARTS, DIAMONDS, CLUBS, SPADES }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        for (Suit s : Suit.values()) {
            System.out.println(s);
        }
    }
}

enum Suit {
    HEARTS, DIAMONDS, CLUBS, SPADES
}
`,
    require: [{ pattern: 'enum\\s+Suit\\b', message: 'Define `enum Suit`.' }],
    tests: [{ name: 'The four suits in order', expected: 'HEARTS\nDIAMONDS\nCLUBS\nSPADES\n' }],
  },
  {
    id: 'enums-2',
    type: 'code',
    title: 'Is there school?',
    prompt:
      '`main` reads the name of a day (in uppercase) and turns it into a value of the enum `Day`. Complete the method `isWeekday(Day d)` with a `switch`: it returns `false` for `SATURDAY` and `SUNDAY` and `true` for the rest.\n\nFor the input `TUESDAY`:\n\n```text\nTUESDAY: weekday\n```\n\nFor the input `SUNDAY`:\n\n```text\nSUNDAY: weekend\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Day d = Day.valueOf(keyboard.next());

        if (isWeekday(d)) {
            System.out.println(d + ": weekday");
        } else {
            System.out.println(d + ": weekend");
        }
    }

    static boolean isWeekday(Day d) {
        // Complete with a switch
        return true;
    }
}

enum Day {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY
}
`,
    hint: '`return switch (d) { case SATURDAY, SUNDAY -> false; default -> true; };`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Day d = Day.valueOf(keyboard.next());

        if (isWeekday(d)) {
            System.out.println(d + ": weekday");
        } else {
            System.out.println(d + ": weekend");
        }
    }

    static boolean isWeekday(Day d) {
        return switch (d) {
            case SATURDAY, SUNDAY -> false;
            default -> true;
        };
    }
}

enum Day {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY
}
`,
    require: [{ pattern: 'switch\\s*\\(', message: 'Use a `switch` on the day.' }],
    tests: [
      { name: 'Tuesday', stdin: 'TUESDAY\n', expected: 'TUESDAY: weekday\n' },
      { name: 'Sunday', stdin: 'SUNDAY\n', expected: 'SUNDAY: weekend\n' },
      { name: 'Saturday', stdin: 'SATURDAY\n', expected: 'SATURDAY: weekend\n' },
      { name: 'Friday', stdin: 'FRIDAY\n', expected: 'FRIDAY: weekday\n' },
    ],
  },
  {
    id: 'enums-3',
    type: 'code',
    title: 'Coins with a value',
    prompt:
      'Complete the enum `Coin` so that each value has its **cents** attached: `FIVE` (5), `TEN` (10), `TWENTY` (20) and `FIFTY` (50). Add the attribute, the constructor and the method `getCents()`.\n\n`main` reads how many coins there are and the name of each one, and adds up their value.\n\nFor the input `3 TEN FIFTY FIVE`:\n\n```text\n65 cents\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int total = 0;

        for (int i = 0; i < n; i++) {
            Coin c = Coin.valueOf(keyboard.next());
            total += c.getCents();
        }
        System.out.println(total + " cents");
    }
}

enum Coin {
    FIVE, TEN, TWENTY, FIFTY
}
`,
    hint: '`FIVE(5), TEN(10), TWENTY(20), FIFTY(50);` and below it `private final int cents;`, the constructor `Coin(int cents)` and the getter.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int total = 0;

        for (int i = 0; i < n; i++) {
            Coin c = Coin.valueOf(keyboard.next());
            total += c.getCents();
        }
        System.out.println(total + " cents");
    }
}

enum Coin {
    FIVE(5), TEN(10), TWENTY(20), FIFTY(50);

    private final int cents;

    Coin(int cents) {
        this.cents = cents;
    }

    public int getCents() {
        return cents;
    }
}
`,
    require: [{ pattern: 'int\\s+getCents\\s*\\(\\s*\\)', message: 'Add the method `getCents()`.' }],
    tests: [
      { name: 'Three coins', stdin: '3 TEN FIFTY FIVE\n', expected: '65 cents\n' },
      { name: 'None', stdin: '0\n', expected: '0 cents\n' },
      { name: 'Repeated', stdin: '4 TWENTY TWENTY TWENTY TWENTY\n', expected: '80 cents\n' },
      { name: 'One of each', stdin: '4 FIVE TEN TWENTY FIFTY\n', expected: '85 cents\n' },
    ],
  },
  {
    id: 'enums-4',
    type: 'code',
    title: 'A record with a method',
    prompt:
      'Define a **record** `Rectangle` with two components `double width` and `double height`, and a method `double area()`.\n\n`main` reads the width and height of two rectangles.\n\nFor the input `4 2.5 4 2.5`:\n\n```text\nRectangle[width=4.0, height=2.5]\n10.00\ntrue\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Rectangle a = new Rectangle(keyboard.nextDouble(), keyboard.nextDouble());
        Rectangle b = new Rectangle(keyboard.nextDouble(), keyboard.nextDouble());

        System.out.println(a);
        System.out.printf("%.2f%n", a.area());
        System.out.println(a.equals(b));
    }
}

// Define the Rectangle record here
`,
    hint: '`record Rectangle(double width, double height) { double area() { return width * height; } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Rectangle a = new Rectangle(keyboard.nextDouble(), keyboard.nextDouble());
        Rectangle b = new Rectangle(keyboard.nextDouble(), keyboard.nextDouble());

        System.out.println(a);
        System.out.printf("%.2f%n", a.area());
        System.out.println(a.equals(b));
    }
}

record Rectangle(double width, double height) {
    double area() {
        return width * height;
    }
}
`,
    require: [{ pattern: 'record\\s+Rectangle\\s*\\(', message: 'Define `record Rectangle(...)`.' }],
    tests: [
      { name: 'Equal', stdin: '4 2.5 4 2.5\n', expected: 'Rectangle[width=4.0, height=2.5]\n10.00\ntrue\n' },
      { name: 'Different', stdin: '3 3 3 4\n', expected: 'Rectangle[width=3.0, height=3.0]\n9.00\nfalse\n' },
    ],
  },
  {
    id: 'enums-5',
    type: 'quiz',
    title: 'What a record generates',
    prompt: 'Given `record Student(String name, int age) { }` and `Student s = new Student("Ada", 19);`, how do you query the name?',
    options: ['`s.getName()`', '`s.name()`', '`s.name` (it is public)', '`Student.name(s)`'],
    answer: 1,
    explanation: 'Records generate a query method with the same name as the component, without the `get` prefix. The attribute is private.',
  },
  {
    id: 'enums-6',
    type: 'quiz',
    title: 'Why an enum',
    prompt: 'What is the advantage of representing the status of an order with an `enum Status` instead of a `String`?',
    options: [
      'It takes up less disk space',
      'It lets you add new statuses while the program is running',
      'The compiler rejects any value that isn\'t in the list',
      '`enum`s can be compared with `equals` and `String`s can\'t',
    ],
    answer: 2,
    explanation: 'A misspelt value stops being a silent failure at run time and becomes a compile error.',
  },
];
