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
    id: 'texto-1',
    type: 'code',
    title: 'Backwards',
    prompt:
      'The program reads a line into `text`. Print it **reversed**, using a `StringBuilder`.\n\nFor the input `Hello Java`:\n\n```text\navaJ olleH\n```',
    starter,
    hint: '`new StringBuilder(text).reverse()` does all the work.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        System.out.println(new StringBuilder(text).reverse());
    }
}
`,
    require: [{ pattern: 'StringBuilder', message: 'Use a `StringBuilder`.' }],
    tests: [
      { name: 'Hello Java', stdin: 'Hello Java\n', expected: 'avaJ olleH\n' },
      { name: 'One letter', stdin: 'x\n', expected: 'x\n' },
      { name: 'Numbers', stdin: '12345\n', expected: '54321\n' },
    ],
  },
  {
    id: 'texto-2',
    type: 'code',
    title: 'No spaces',
    prompt:
      'The program reads a line into `text`. Build with a `StringBuilder` a version **without spaces** and print it, along with the number of spaces removed.\n\nFor the input `one two  three`:\n\n```text\nonetwothree\nSpaces: 3\n```',
    starter,
    hint: 'Go through the text: if the character is `\' \'`, count it; otherwise, `append`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        StringBuilder sb = new StringBuilder();
        int spaces = 0;
        for (char c : text.toCharArray()) {
            if (c == ' ') {
                spaces++;
            } else {
                sb.append(c);
            }
        }
        System.out.println(sb);
        System.out.println("Spaces: " + spaces);
    }
}
`,
    tests: [
      { name: 'Three spaces', stdin: 'one two  three\n', expected: 'onetwothree\nSpaces: 3\n' },
      { name: 'No spaces', stdin: 'Java\n', expected: 'Java\nSpaces: 0\n' },
    ],
  },
  {
    id: 'texto-3',
    type: 'code',
    title: 'Caesar cipher',
    prompt:
      'The first line of the input is a shift (between 0 and 25) and the second, a message in **lowercase**. Encrypt the message by shifting each letter from `a` to `z` that number of positions (after `z` you go back to `a`). The other characters don\'t change.\n\nFor the input:\n\n```text\n3\nhello zebra\n```\n\nthe output is:\n\n```text\nkhoor cheud\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int shift = keyboard.nextInt();
        keyboard.nextLine();
        String message = keyboard.nextLine();

    }
}
`,
    hint: 'For each letter: `(char) (\'a\' + (c - \'a\' + shift) % 26)`. Add the result to a `StringBuilder`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int shift = keyboard.nextInt();
        keyboard.nextLine();
        String message = keyboard.nextLine();
        StringBuilder encrypted = new StringBuilder();
        for (char c : message.toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                encrypted.append((char) ('a' + (c - 'a' + shift) % 26));
            } else {
                encrypted.append(c);
            }
        }
        System.out.println(encrypted);
    }
}
`,
    tests: [
      { name: 'Shift 3', stdin: '3\nhello zebra\n', expected: 'khoor cheud\n' },
      { name: 'No shift', stdin: '0\nabc xyz\n', expected: 'abc xyz\n' },
      { name: 'Wraps around', stdin: '1\nzz top, 99\n', expected: 'aa upq, 99\n' },
      { name: 'Shift 25', stdin: '25\nb\n', expected: 'a\n' },
    ],
  },
  {
    id: 'texto-4',
    type: 'code',
    title: 'The longest word',
    prompt:
      'The program reads a sentence whose words are separated by one space. Print how many words it has and which one is the **longest** (if there is a tie, the first one).\n\nFor the input `the swift hummingbird flies`:\n\n```text\nWords: 4\nLongest: hummingbird\n```',
    starter,
    hint: '`String[] words = text.split(" ");` and then the maximum algorithm, comparing `length()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        String[] words = text.split(" ");
        String longest = words[0];
        for (String w : words) {
            if (w.length() > longest.length()) {
                longest = w;
            }
        }
        System.out.println("Words: " + words.length);
        System.out.println("Longest: " + longest);
    }
}
`,
    tests: [
      { name: 'Four words', stdin: 'the swift hummingbird flies\n', expected: 'Words: 4\nLongest: hummingbird\n' },
      { name: 'Tie: the first one', stdin: 'sun sea sky\n', expected: 'Words: 3\nLongest: sun\n' },
      { name: 'One word', stdin: 'Java\n', expected: 'Words: 1\nLongest: Java\n' },
    ],
  },
  {
    id: 'texto-5',
    type: 'quiz',
    title: 'Character arithmetic',
    prompt: 'What does `System.out.println((char) (\'a\' + 4));` print?',
    options: ['`a4`', '`e`', '`101`', '`d`'],
    answer: 1,
    explanation: 'Letter codes are consecutive: a, b, c, d, e. Four positions after `a` is `e`; the cast turns the number into a character.',
  },
  {
    id: 'texto-6',
    type: 'quiz',
    title: 'Why StringBuilder',
    prompt: 'Why is it better to use `StringBuilder` than `+=` to build a text inside a long loop?',
    options: [
      'Because `+=` doesn\'t work with `String`',
      'Because `String`s are immutable and each `+=` creates a new text by copying everything before it',
      'Because `StringBuilder` takes up fewer characters',
      'Because `StringBuilder` checks the spelling',
    ],
    answer: 1,
    explanation: 'A `StringBuilder` changes the same object; with `String`, thousands of intermediate texts are created and discarded.',
  },
];
