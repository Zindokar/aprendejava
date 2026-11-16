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
    id: 'math-1',
    type: 'code',
    title: 'The hypotenuse',
    prompt:
      'Read the two legs of a right triangle (integers) and calculate the hypotenuse with Pythagoras\' theorem, using `Math.sqrt` and `Math.pow`. Show it with **two decimals**.\n\nFor the input `3 4`:\n\n```text\nHypotenuse: 5.00\n```',
    starter,
    hint: '`Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2))` and a `printf` with `%.2f`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();
        double h = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
        System.out.printf("Hypotenuse: %.2f%n", h);
    }
}
`,
    require: [{ pattern: 'Math\\s*\\.\\s*sqrt', message: 'Use `Math.sqrt`.' }],
    tests: [
      { name: '3 and 4', stdin: '3 4\n', expected: 'Hypotenuse: 5.00\n' },
      { name: '1 and 1', stdin: '1 1\n', expected: 'Hypotenuse: 1.41\n' },
      { name: '5 and 12', stdin: '5 12\n', expected: 'Hypotenuse: 13.00\n' },
    ],
  },
  {
    id: 'math-2',
    type: 'code',
    title: 'Tins of paint',
    prompt:
      'A tin of paint covers 12 square metres. Read the surface to paint (an integer, in m²) and calculate how many **whole** tins you need to buy: half tins aren\'t sold, so you have to round **up**.\n\nFor the input `30`:\n\n```text\nTins: 3\n```',
    starter,
    hint: '`Math.ceil(surface / 12.0)` rounds up (careful: divide by `12.0` to avoid an integer division) and returns a `double`: convert it to `int`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int surface = keyboard.nextInt();
        int tins = (int) Math.ceil(surface / 12.0);
        System.out.println("Tins: " + tins);
    }
}
`,
    tests: [
      { name: '30 m²', stdin: '30\n', expected: 'Tins: 3\n' },
      { name: 'Exactly 24 m²', stdin: '24\n', expected: 'Tins: 2\n' },
      { name: '1 m²', stdin: '1\n', expected: 'Tins: 1\n' },
      { name: '25 m²', stdin: '25\n', expected: 'Tins: 3\n' },
    ],
  },
  {
    id: 'math-3',
    type: 'code',
    title: 'Chance within a range',
    prompt:
      'Read two integers, `min` and `max`. Generate **500 random numbers** between `min` and `max` (both included) with a `Random` object and check that none of them falls outside the range. Print the result of the check.\n\nFor the input `10 20`:\n\n```text\nGenerated: 500\nAll between 10 and 20: true\n```',
    starter: java`
import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int min = keyboard.nextInt();
        int max = keyboard.nextInt();

    }
}
`,
    hint: 'The formula is `random.nextInt(max - min + 1) + min`. Use a `boolean` flag that is set to `false` if any number is less than `min` or greater than `max`.',
    solution: java`
import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int min = keyboard.nextInt();
        int max = keyboard.nextInt();
        Random random = new Random();
        boolean inside = true;
        int generated = 0;
        for (int i = 0; i < 500; i++) {
            int n = random.nextInt(max - min + 1) + min;
            generated++;
            if (n < min || n > max) {
                inside = false;
            }
        }
        System.out.println("Generated: " + generated);
        System.out.println("All between " + min + " and " + max + ": " + inside);
    }
}
`,
    require: [
      { pattern: 'new\\s+Random\\s*\\(', message: 'Create a `Random` object.' },
      { pattern: '\\.\\s*nextInt\\s*\\(', message: 'Generate the numbers with `nextInt`.' },
    ],
    tests: [
      { name: 'Between 10 and 20', stdin: '10 20\n', expected: 'Generated: 500\nAll between 10 and 20: true\n' },
      { name: 'Between -5 and 5', stdin: '-5 5\n', expected: 'Generated: 500\nAll between -5 and 5: true\n' },
      { name: 'A single possible value', stdin: '7 7\n', expected: 'Generated: 500\nAll between 7 and 7: true\n' },
    ],
  },
  {
    id: 'math-4',
    type: 'code',
    title: 'Analysing a password',
    prompt:
      'Read a password (one word) and count how many **uppercase letters**, how many **lowercase letters** and how many **digits** it has, using the methods of `Character`.\n\nFor the input `Java21Rocks`:\n\n```text\nUppercase: 2\nLowercase: 7\nDigits: 2\n```',
    starter,
    hint: 'Go through the text with `charAt(i)` and use `Character.isUpperCase(c)`, `Character.isLowerCase(c)` and `Character.isDigit(c)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String password = keyboard.next();
        int uppercase = 0;
        int lowercase = 0;
        int digits = 0;
        for (int i = 0; i < password.length(); i++) {
            char c = password.charAt(i);
            if (Character.isUpperCase(c)) {
                uppercase++;
            } else if (Character.isLowerCase(c)) {
                lowercase++;
            } else if (Character.isDigit(c)) {
                digits++;
            }
        }
        System.out.println("Uppercase: " + uppercase);
        System.out.println("Lowercase: " + lowercase);
        System.out.println("Digits: " + digits);
    }
}
`,
    require: [{ pattern: 'Character\\s*\\.\\s*is', message: 'Use the methods of the `Character` class.' }],
    tests: [
      { name: 'Java21Rocks', stdin: 'Java21Rocks\n', expected: 'Uppercase: 2\nLowercase: 7\nDigits: 2\n' },
      { name: 'Only symbols', stdin: '#!?\n', expected: 'Uppercase: 0\nLowercase: 0\nDigits: 0\n' },
      { name: 'Only digits', stdin: '1234\n', expected: 'Uppercase: 0\nLowercase: 0\nDigits: 4\n' },
    ],
  },
  {
    id: 'math-5',
    type: 'quiz',
    title: 'A six-sided die',
    prompt: 'With `Random random = new Random();`, which expression correctly simulates a die (values from 1 to 6, all possible)?',
    options: ['`random.nextInt(6)`', '`random.nextInt(6) + 1`', '`random.nextInt(7)`', '`random.nextInt(5) + 1`'],
    answer: 1,
    explanation: '`nextInt(6)` gives values from 0 to 5; adding 1 leaves 1 to 6. The other options include 0 or leave out 6.',
  },
  {
    id: 'math-6',
    type: 'quiz',
    title: 'Rounding',
    prompt: 'What is the value of `(int) 4.9`, of `Math.round(4.5)` and of `Math.floor(-4.2)`, in that order?',
    options: ['`5`, `5` and `-4.0`', '`4`, `5` and `-5.0`', '`4`, `4` and `-4.0`', '`5`, `4` and `-5.0`'],
    answer: 1,
    explanation: 'The cast truncates (4), `round` rounds to the nearest (5) and `floor` goes down to the lower integer, which for negatives is -5.',
  },
];
