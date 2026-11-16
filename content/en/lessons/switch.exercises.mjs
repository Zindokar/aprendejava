import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'switch-1',
    type: 'code',
    title: 'The café menu',
    prompt:
      'Read an option number and show the product with a `switch`:\n\n- `1` → `Coffee`\n- `2` → `Tea`\n- `3` → `Juice`\n- anything else → `Invalid option`\n\nFor the input `2`:\n\n```text\nTea\n```',
    starter,
    hint: 'One `case` per option and a `default` for the rest: `case 1 -> System.out.println("Coffee");`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int option = keyboard.nextInt();
        switch (option) {
            case 1 -> System.out.println("Coffee");
            case 2 -> System.out.println("Tea");
            case 3 -> System.out.println("Juice");
            default -> System.out.println("Invalid option");
        }
    }
}
`,
    require: [{ pattern: '\\bswitch\\b', message: 'Solve it with `switch`.' }],
    tests: [
      { name: 'Option 2', stdin: '2\n', expected: 'Tea\n' },
      { name: 'Option 1', stdin: '1\n', expected: 'Coffee\n' },
      { name: 'Option 3', stdin: '3\n', expected: 'Juice\n' },
      { name: 'Non-existent option', stdin: '9\n', expected: 'Invalid option\n' },
    ],
  },
  {
    id: 'switch-2',
    type: 'code',
    title: 'Days in the month',
    prompt:
      'Read a month number (1 to 12) and print how many days it has, using a **`switch` expression** that returns the value. February has 28. If the month does not exist, print `Invalid month`.\n\nFor the input `9`:\n\n```text\n30 days\n```',
    starter,
    hint: 'Group values: `case 4, 6, 9, 11 -> 30;`. For an invalid month you can return 0 in `default` and check it afterwards with an `if`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int month = keyboard.nextInt();
        int days = switch (month) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> 28;
            default -> 0;
        };
        if (days == 0) {
            System.out.println("Invalid month");
        } else {
            System.out.println(days + " days");
        }
    }
}
`,
    require: [{ pattern: '\\bswitch\\b', message: 'Solve it with `switch`.' }],
    tests: [
      { name: 'September', stdin: '9\n', expected: '30 days\n' },
      { name: 'February', stdin: '2\n', expected: '28 days\n' },
      { name: 'December', stdin: '12\n', expected: '31 days\n' },
      { name: 'Month 13', stdin: '13\n', expected: 'Invalid month\n' },
    ],
  },
  {
    id: 'switch-3',
    type: 'code',
    title: 'The missing break',
    prompt:
      'This classic `switch` has a *fall-through* bug: for the input `1` it prints several lines. Fix it **without changing it to the arrow form** so that it prints only the matching medal:\n\n```text\nGold\n```\n\n(`2` → `Silver`, `3` → `Bronze`, anything else → `No medal`).',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int place = keyboard.nextInt();

        switch (place) {
            case 1:
                System.out.println("Gold");
            case 2:
                System.out.println("Silver");
            case 3:
                System.out.println("Bronze");
            default:
                System.out.println("No medal");
        }
    }
}
`,
    hint: 'Each case must end with `break;` so that execution doesn\'t continue into the following ones.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int place = keyboard.nextInt();

        switch (place) {
            case 1:
                System.out.println("Gold");
                break;
            case 2:
                System.out.println("Silver");
                break;
            case 3:
                System.out.println("Bronze");
                break;
            default:
                System.out.println("No medal");
        }
    }
}
`,
    require: [{ pattern: '\\bbreak\\b', message: 'Use `break` to stop the fall-through between cases.' }],
    forbid: [{ pattern: '->', message: 'In this exercise keep the classic `switch`, with colons.' }],
    tests: [
      { name: 'First place', stdin: '1\n', expected: 'Gold\n' },
      { name: 'Second place', stdin: '2\n', expected: 'Silver\n' },
      { name: 'Third place', stdin: '3\n', expected: 'Bronze\n' },
      { name: 'Fourth place', stdin: '4\n', expected: 'No medal\n' },
    ],
  },
  {
    id: 'switch-4',
    type: 'quiz',
    title: 'Free fall',
    prompt:
      'What does this code print?\n\n```java\nint n = 2;\nswitch (n) {\n    case 1: System.out.print("A");\n    case 2: System.out.print("B");\n    case 3: System.out.print("C");\n        break;\n    default: System.out.print("D");\n}\n```',
    options: ['`B`', '`BC`', '`BCD`', '`ABC`'],
    answer: 1,
    explanation: 'It enters at `case 2`, prints B and, since there is no `break`, falls into `case 3` and prints C. There, there is a `break`.',
  },
  {
    id: 'switch-5',
    type: 'quiz',
    title: 'When can\'t you use it?',
    prompt: 'In which of these cases can you **not** use a `switch` on the variable?',
    options: [
      'Choosing a message based on an `int option` that is 1, 2 or 3',
      'Choosing a rate based on a `double price` compared against ranges',
      'Choosing an action based on a `String command`',
      'Choosing a text based on a `char letter`',
    ],
    answer: 1,
    explanation: '`switch` compares against specific values and doesn\'t accept `double`. For ranges and decimals you use `if` / `else if`.',
  },
];
