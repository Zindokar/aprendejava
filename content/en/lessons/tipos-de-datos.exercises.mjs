import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tipos-1',
    type: 'code',
    title: 'Each piece of data in its box',
    prompt:
      'Declare four variables with the **most suitable type** and these values, and print them in this order (one per line):\n\n- `sunDistanceKm`: 149600000000 (it doesn\'t fit in an `int`)\n- `pi`: 3.1416\n- `initial`: the letter J\n- `enrolled`: true\n\n```text\n149600000000\n3.1416\nJ\ntrue\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Declare the four variables


        System.out.println(sunDistanceKm);
        System.out.println(pi);
        System.out.println(initial);
        System.out.println(enrolled);
    }
}
`,
    hint: 'An integer that doesn\'t fit in an `int` is a `long`, and its literal ends with `L`. A character goes between single quotes.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        long sunDistanceKm = 149_600_000_000L;
        double pi = 3.1416;
        char initial = 'J';
        boolean enrolled = true;

        System.out.println(sunDistanceKm);
        System.out.println(pi);
        System.out.println(initial);
        System.out.println(enrolled);
    }
}
`,
    require: [
      { pattern: 'long\\s+sunDistanceKm\\b', message: '`sunDistanceKm` must be of type `long`.' },
      { pattern: 'double\\s+pi\\b', message: '`pi` must be of type `double`.' },
      { pattern: 'char\\s+initial\\b', message: '`initial` must be of type `char`.' },
      { pattern: 'boolean\\s+enrolled\\b', message: '`enrolled` must be of type `boolean`.' },
    ],
    tests: [{ name: 'Prints the four values', expected: '149600000000\n3.1416\nJ\ntrue\n' }],
  },
  {
    id: 'tipos-2',
    type: 'code',
    title: 'Milliseconds in a year',
    prompt:
      'This program calculates how many milliseconds there are in a 365-day year, but it **prints an absurd result** because of an overflow. Fix it so that it prints:\n\n```text\n31536000000\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int milliseconds = 365 * 24 * 60 * 60 * 1000;
        System.out.println(milliseconds);
    }
}
`,
    hint: 'Changing the type of the variable is not enough: the multiplication is still done with `int`. Make the first number a `long`: `365L`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        long milliseconds = 365L * 24 * 60 * 60 * 1000;
        System.out.println(milliseconds);
    }
}
`,
    forbid: [{ pattern: '31_?536_?000_?000', message: 'Don\'t type the result by hand: let the program calculate it.' }],
    tests: [{ name: 'Calculates without overflowing', expected: '31536000000\n' }],
  },
  {
    id: 'tipos-3',
    type: 'code',
    title: 'A formatted receipt',
    prompt:
      'Using **a single** `println` statement and escape sequences, print this receipt (there is a **tab** between the name and the price):\n\n```text\nCoffee\t1.20\nToast\t2.50\nTotal: "3.70"\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("");
    }
}
`,
    hint: '`\\n` starts a new line, `\\t` is a tab and `\\"` writes double quotes inside the text.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Coffee\t1.20\nToast\t2.50\nTotal: \"3.70\"");
    }
}
`,
    require: [{ pattern: '\\\\t', message: 'Use the `\\t` escape sequence for the tab.' }],
    forbid: [{ pattern: 'println[\\s\\S]*println', message: 'Use a single `println` statement.' }],
    tests: [{ name: 'Prints the receipt', expected: 'Coffee\t1.20\nToast\t2.50\nTotal: "3.70"\n' }],
  },
  {
    id: 'tipos-4',
    type: 'quiz',
    title: 'Treacherous decimals',
    prompt: 'What does `System.out.println(0.1 + 0.2 == 0.3);` print?',
    options: ['`true`', '`false`', '`0.3`', 'A compilation error'],
    answer: 1,
    explanation: '0.1 + 0.2 gives 0.30000000000000004 because of the binary representation of decimals. Never compare `double` values with `==`.',
  },
  {
    id: 'tipos-5',
    type: 'quiz',
    title: 'The right type',
    prompt: 'Which declaration is correct?',
    options: ["`char letter = \"A\";`", '`float price = 9.99;`', '`long big = 5000000000L;`', '`boolean active = "true";`'],
    answer: 2,
    explanation: 'A `char` uses single quotes, a `float` literal needs the `f` and a `boolean` takes no quotes.',
  },
];
