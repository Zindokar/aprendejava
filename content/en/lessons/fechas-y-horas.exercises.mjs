import { java } from '../../_helpers.mjs';

const starter = java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int year = keyboard.nextInt();
        int month = keyboard.nextInt();
        int day = keyboard.nextInt();

    }
}
`;

export default [
  {
    id: 'fechas-1',
    type: 'code',
    title: 'In a hundred days',
    prompt:
      'The program reads a year, a month and a day. Create a `LocalDate` with them and print the date and the one **100 days later**.\n\nFor the input `2025 1 1`:\n\n```text\n2025-01-01\n2025-04-11\n```',
    starter,
    hint: '`LocalDate date = LocalDate.of(year, month, day);` and then `date.plusDays(100)`.',
    solution: java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int year = keyboard.nextInt();
        int month = keyboard.nextInt();
        int day = keyboard.nextInt();
        LocalDate date = LocalDate.of(year, month, day);
        System.out.println(date);
        System.out.println(date.plusDays(100));
    }
}
`,
    require: [
      { pattern: 'LocalDate\\s*\\.\\s*of\\s*\\(', message: 'Create the date with `LocalDate.of`.' },
      { pattern: '\\.\\s*plusDays\\s*\\(', message: 'Add the days with `plusDays`.' },
    ],
    tests: [
      { name: 'From 1 January', stdin: '2025 1 1\n', expected: '2025-01-01\n2025-04-11\n' },
      { name: 'Change of year', stdin: '2024 12 1\n', expected: '2024-12-01\n2025-03-11\n' },
      { name: 'Leap year', stdin: '2024 1 1\n', expected: '2024-01-01\n2024-04-10\n' },
    ],
  },
  {
    id: 'fechas-2',
    type: 'code',
    title: 'Facts about a date',
    prompt:
      'Read a year, a month and a day and print the **day of the week** (just as `getDayOfWeek()` returns it), the **number of the day within the year** and whether the year is a **leap year**.\n\nFor the input `2024 2 29`:\n\n```text\nTHURSDAY\n60\ntrue\n```',
    starter,
    hint: 'The methods are `getDayOfWeek()`, `getDayOfYear()` and `isLeapYear()`.',
    solution: java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int year = keyboard.nextInt();
        int month = keyboard.nextInt();
        int day = keyboard.nextInt();
        LocalDate date = LocalDate.of(year, month, day);
        System.out.println(date.getDayOfWeek());
        System.out.println(date.getDayOfYear());
        System.out.println(date.isLeapYear());
    }
}
`,
    require: [{ pattern: 'LocalDate\\s*\\.\\s*of\\s*\\(', message: 'Create the date with `LocalDate.of`.' }],
    tests: [
      { name: '29 February 2024', stdin: '2024 2 29\n', expected: 'THURSDAY\n60\ntrue\n' },
      { name: '1 January 2025', stdin: '2025 1 1\n', expected: 'WEDNESDAY\n1\nfalse\n' },
      { name: '31 December 2023', stdin: '2023 12 31\n', expected: 'SUNDAY\n365\nfalse\n' },
    ],
  },
  {
    id: 'fechas-3',
    type: 'code',
    title: 'Days to go',
    prompt:
      'Read two dates (year, month and day for each): today\'s and an exam\'s. If the exam is later, print how many days are left; if it is the same day, `The exam is today`; and if it has already passed, `The exam is over`.\n\nFor the input `2025 5 1 2025 6 15`:\n\n```text\n45 days to go\n```',
    starter: java`
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate today = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        LocalDate exam = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());

    }
}
`,
    hint: '`long days = ChronoUnit.DAYS.between(today, exam);` gives a positive, zero or negative number.',
    solution: java`
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate today = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        LocalDate exam = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        long days = ChronoUnit.DAYS.between(today, exam);
        if (days > 0) {
            System.out.println(days + " days to go");
        } else if (days == 0) {
            System.out.println("The exam is today");
        } else {
            System.out.println("The exam is over");
        }
    }
}
`,
    tests: [
      { name: '45 days to go', stdin: '2025 5 1 2025 6 15\n', expected: '45 days to go\n' },
      { name: 'It is today', stdin: '2025 6 15 2025 6 15\n', expected: 'The exam is today\n' },
      { name: 'Already passed', stdin: '2025 6 16 2025 6 15\n', expected: 'The exam is over\n' },
      { name: 'From one year to the next', stdin: '2024 12 25 2025 1 1\n', expected: '7 days to go\n' },
    ],
  },
  {
    id: 'fechas-4',
    type: 'code',
    title: 'Day/month/year dates',
    prompt:
      'Read a date written as `day/month/year` (for example `05/03/2025`), turn it into a `LocalDate` with a `DateTimeFormatter` and show, in that same format, the date **one week later**.\n\nFor the input `28/02/2025`:\n\n```text\n07/03/2025\n```',
    starter: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.next();

    }
}
`,
    hint: 'The pattern is `"dd/MM/yyyy"`. Read with `LocalDate.parse(text, format)` and write with `date.plusWeeks(1).format(format)`.',
    solution: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.next();
        DateTimeFormatter format = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        LocalDate date = LocalDate.parse(text, format);
        System.out.println(date.plusWeeks(1).format(format));
    }
}
`,
    require: [{ pattern: 'DateTimeFormatter\\s*\\.\\s*ofPattern', message: 'Use `DateTimeFormatter.ofPattern`.' }],
    tests: [
      { name: 'Change of month', stdin: '28/02/2025\n', expected: '07/03/2025\n' },
      { name: 'Change of year', stdin: '29/12/2025\n', expected: '05/01/2026\n' },
      { name: 'Within the month', stdin: '01/06/2025\n', expected: '08/06/2025\n' },
    ],
  },
  {
    id: 'fechas-5',
    type: 'quiz',
    title: 'Immutable dates',
    prompt:
      'What does this code print?\n\n```java\nLocalDate date = LocalDate.of(2025, 1, 10);\ndate.plusDays(5);\nSystem.out.println(date);\n```',
    options: ['`2025-01-15`', '`2025-01-10`', '`2025-01-05`', 'It doesn\'t compile'],
    answer: 1,
    explanation: '`java.time` objects are immutable: `plusDays` returns a new date, which isn\'t stored here. `date` stays the same.',
  },
  {
    id: 'fechas-6',
    type: 'quiz',
    title: 'End of the month',
    prompt: 'What date does `LocalDate.of(2025, 1, 31).plusMonths(1)` return?',
    options: ['`2025-02-31`', '`2025-03-03`', '`2025-02-28`', 'It throws an exception'],
    answer: 2,
    explanation: 'February 2025 has 28 days. `plusMonths` adjusts to the last valid day of the month instead of failing or jumping to March.',
  },
];
