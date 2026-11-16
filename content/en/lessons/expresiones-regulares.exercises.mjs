import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();

    }
}
`;

export default [
  {
    id: 'regex-1',
    type: 'code',
    title: 'Postcode',
    prompt:
      'The program reads a line into `text`. Using `matches` and a regular expression, say whether it is a postcode: **exactly five digits**.\n\nFor the input `41001`:\n\n```text\nValid\n```\n\nOtherwise print `Not valid`.',
    starter,
    hint: 'The pattern is `\\\\d{5}` (in code, with the double backslash: `"\\\\d{5}"`).',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        System.out.println(text.matches("\\d{5}") ? "Valid" : "Not valid");
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Use the `matches` method with a regular expression.' }],
    tests: [
      { name: 'Five digits', stdin: '41001\n', expected: 'Valid\n' },
      { name: 'Four digits', stdin: '4100\n', expected: 'Not valid\n' },
      { name: 'With a letter', stdin: '4100A\n', expected: 'Not valid\n' },
      { name: 'Six digits', stdin: '410011\n', expected: 'Not valid\n' },
    ],
  },
  {
    id: 'regex-2',
    type: 'code',
    title: 'Number plates',
    prompt:
      'A current Spanish number plate has **four digits, a space and three uppercase letters**. Read a line and say whether it is one.\n\nFor the input `1234 BCD`:\n\n```text\nCorrect plate\n```\n\nOtherwise print `Wrong plate`.',
    starter,
    hint: 'Four digits `\\\\d{4}`, a space and three uppercase letters `[A-Z]{3}`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        if (text.matches("\\d{4} [A-Z]{3}")) {
            System.out.println("Correct plate");
        } else {
            System.out.println("Wrong plate");
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Use the `matches` method with a regular expression.' }],
    tests: [
      { name: 'Correct', stdin: '1234 BCD\n', expected: 'Correct plate\n' },
      { name: 'Lowercase letters', stdin: '1234 bcd\n', expected: 'Wrong plate\n' },
      { name: 'Missing digits', stdin: '123 BCD\n', expected: 'Wrong plate\n' },
      { name: 'No space', stdin: '1234BCD\n', expected: 'Wrong plate\n' },
      { name: 'Too many letters', stdin: '1234 BCDF\n', expected: 'Wrong plate\n' },
    ],
  },
  {
    id: 'regex-3',
    type: 'code',
    title: 'Only the numbers',
    prompt:
      'The program reads a phone number written in any way (with spaces, dashes, parentheses...). With `replaceAll`, keep **only the digits** and print them along with how many there are.\n\nFor the input `(+34) 612-34 56 78`:\n\n```text\n34612345678\n11 digits\n```',
    starter,
    hint: '`text.replaceAll("[^0-9]", "")` removes everything that isn\'t a digit.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        String digits = text.replaceAll("[^0-9]", "");
        System.out.println(digits);
        System.out.println(digits.length() + " digits");
    }
}
`,
    require: [{ pattern: '\\.\\s*replaceAll\\s*\\(', message: 'Use `replaceAll` with a regular expression.' }],
    tests: [
      { name: 'With prefix and symbols', stdin: '(+34) 612-34 56 78\n', expected: '34612345678\n11 digits\n' },
      { name: 'Already clean', stdin: '955123456\n', expected: '955123456\n9 digits\n' },
    ],
  },
  {
    id: 'regex-4',
    type: 'code',
    title: 'Counting words properly',
    prompt:
      'The program reads a sentence that may have **several spaces in a row** and spaces at the beginning and at the end. Print how many words it has, splitting them with `split` and a regular expression.\n\nFor the input `   the   swift hummingbird    flies  `:\n\n```text\nWords: 4\n```',
    starter,
    hint: '`text.trim().split("\\\\s+")`: removes the spaces at the ends and splits on one or more spaces.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        String[] words = text.trim().split("\\s+");
        System.out.println("Words: " + words.length);
    }
}
`,
    require: [{ pattern: '\\.\\s*split\\s*\\(', message: 'Use `split` with a regular expression.' }],
    tests: [
      { name: 'Repeated spaces', stdin: '   the   swift hummingbird    flies  \n', expected: 'Words: 4\n' },
      { name: 'One word', stdin: 'Java\n', expected: 'Words: 1\n' },
      { name: 'Normal sentence', stdin: 'one two three\n', expected: 'Words: 3\n' },
    ],
  },
  {
    id: 'regex-5',
    type: 'quiz',
    title: 'Reading a pattern',
    prompt: 'Which of these texts matches the pattern `[A-Z]{2}\\d{3}`?',
    options: ['`ab123`', '`AB12`', '`XY987`', '`XYZ98`'],
    answer: 2,
    explanation: 'The pattern asks for exactly two uppercase letters followed by exactly three digits.',
  },
  {
    id: 'regex-6',
    type: 'quiz',
    title: 'Quantifiers',
    prompt: 'What does the pattern `\\d+` mean?',
    options: ['Exactly one digit', 'Zero or more digits', 'One or more digits', 'A digit followed by a plus sign'],
    answer: 2,
    explanation: '`+` means "one or more times" whatever comes before it. "Zero or more" would be `*`, and a literal plus sign would be written `\\+`.',
  },
];
