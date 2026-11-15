import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'conversiones-1',
    type: 'code',
    title: 'The average that loses its decimals',
    prompt:
      'The program should print the average of four whole-number grades **with decimals**, but it prints `6.0`. Fix it with a cast (without changing the type of the variables) so that it prints:\n\n```text\nAverage: 6.5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int sum = 5 + 6 + 8 + 7;
        int count = 4;

        double average = sum / count;

        System.out.println("Average: " + average);
    }
}
`,
    hint: 'Convert one of the operands **before** dividing: `(double) sum / count`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int sum = 5 + 6 + 8 + 7;
        int count = 4;

        double average = (double) sum / count;

        System.out.println("Average: " + average);
    }
}
`,
    require: [
      { pattern: '\\(\\s*double\\s*\\)', message: 'Use a `(double)` cast.' },
      { pattern: 'int\\s+sum\\b', message: 'Don\'t change the type of `sum`.' },
      { pattern: 'int\\s+count\\b', message: 'Don\'t change the type of `count`.' },
    ],
    tests: [{ name: 'The average keeps its decimals', expected: 'Average: 6.5\n' }],
  },
  {
    id: 'conversiones-2',
    type: 'code',
    title: 'Euros and cents',
    prompt:
      'A price is stored in cents: `cents = 1999`. Calculate and print:\n\n- the **whole euros** (an `int`), \n- the price in euros **with decimals** (a `double`).\n\n```text\nWhole euros: 19\nPrice: 19.99\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int cents = 1999;

    }
}
`,
    hint: '`cents / 100` is integer division (19). For the decimals, divide by `100.0` or cast to `double`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int cents = 1999;
        int euros = cents / 100;
        double price = cents / 100.0;
        System.out.println("Whole euros: " + euros);
        System.out.println("Price: " + price);
    }
}
`,
    require: [{ pattern: 'cents\\s*/|/\\s*cents|\\)\\s*cents', message: 'Calculate the values from the `cents` variable.' }],
    tests: [{ name: 'Calculates euros and price', expected: 'Whole euros: 19\nPrice: 19.99\n' }],
  },
  {
    id: 'conversiones-3',
    type: 'code',
    title: 'The next letter',
    prompt:
      'Starting from `char letter = \'M\'`, print its numeric code and the next two letters of the alphabet, calculating them with arithmetic and casting:\n\n```text\n77\nN\nO\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        char letter = 'M';

    }
}
`,
    hint: 'A `char` converts to `int` by itself. To go back to `char`: `(char) (letter + 1)`. Mind the parentheses.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        char letter = 'M';
        int code = letter;
        System.out.println(code);
        System.out.println((char) (letter + 1));
        System.out.println((char) (letter + 2));
    }
}
`,
    require: [{ pattern: '\\(\\s*char\\s*\\)', message: 'Use a `(char)` cast to get the following letters.' }],
    forbid: [{ pattern: "'N'|'O'|\"N\"|\"O\"", message: 'Don\'t type the letters by hand: calculate them from `letter`.' }],
    tests: [{ name: 'Code and following letters', expected: '77\nN\nO\n' }],
  },
  {
    id: 'conversiones-4',
    type: 'code',
    title: 'Next year',
    prompt:
      'The current year has arrived as text: `String text = "2025"`. Convert it to a number and show the following year:\n\n```text\nNext year will be 2026\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        String text = "2025";

    }
}
`,
    hint: 'Convert with `Integer.parseInt(text)`. When printing, put the addition in parentheses so that it isn\'t concatenated.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String text = "2025";
        int year = Integer.parseInt(text);
        System.out.println("Next year will be " + (year + 1));
    }
}
`,
    require: [{ pattern: 'Integer\\s*\\.\\s*(parseInt|valueOf)', message: 'Convert the text to a number with `Integer.parseInt`.' }],
    forbid: [{ pattern: '2026', message: 'Don\'t type 2026 by hand: calculate it.' }],
    tests: [{ name: 'Calculates the following year', expected: 'Next year will be 2026\n' }],
  },
  {
    id: 'conversiones-5',
    type: 'quiz',
    title: 'Concatenate or add',
    prompt: 'What does `System.out.println(1 + 2 + "3" + 4 + 5);` print?',
    options: ['`15`', '`12345`', '`3345`', '`339`'],
    answer: 2,
    explanation: 'From left to right: `1 + 2` is an addition (3); `3 + "3"` already concatenates ("33"); from then on everything is joined: "334" and "3345".',
  },
  {
    id: 'conversiones-6',
    type: 'quiz',
    title: 'Does it compile?',
    prompt: 'Which of these statements **does not compile**?',
    options: ['`double d = 5;`', '`int i = 5.0;`', '`long l = 5;`', '`int i = (int) 5.9;`'],
    answer: 1,
    explanation: 'Going from `double` to `int` can lose information, so Java requires an explicit cast.',
  },
];
