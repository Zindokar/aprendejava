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
    id: 'string-1',
    type: 'code',
    title: 'The password',
    prompt:
      'The program reads a word and should print `Access granted` if it is `java` (in lowercase) and `Access denied` otherwise. But it compares with `==` and always denies access. Fix it.\n\nFor the input `java`:\n\n```text\nAccess granted\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String password = keyboard.next();

        if (password == "java") {
            System.out.println("Access granted");
        } else {
            System.out.println("Access denied");
        }
    }
}
`,
    hint: 'Texts are compared with `equals`: `password.equals("java")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String password = keyboard.next();

        if (password.equals("java")) {
            System.out.println("Access granted");
        } else {
            System.out.println("Access denied");
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*equals\\s*\\(', message: 'Compare the texts with `equals`.' }],
    forbid: [{ pattern: '==\\s*"', message: 'Don\'t compare texts with `==`.' }],
    tests: [
      { name: 'Correct password', stdin: 'java\n', expected: 'Access granted\n' },
      { name: 'Wrong password', stdin: 'python\n', expected: 'Access denied\n' },
      { name: 'Case-sensitive', stdin: 'Java\n', expected: 'Access denied\n' },
    ],
  },
  {
    id: 'string-2',
    type: 'code',
    title: 'Counting vowels',
    prompt:
      'Read a line of text and count how many **vowels** (a, e, i, o, u, uppercase or lowercase) it contains.\n\nFor the input `Programming in Java`:\n\n```text\nVowels: 6\n```',
    starter,
    hint: 'Turn the text to lowercase, go through it with a `for` and `charAt(i)`, and check whether each character is one of the five vowels. `char`s can be compared with `==`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine().toLowerCase();
        int vowels = 0;
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                vowels++;
            }
        }
        System.out.println("Vowels: " + vowels);
    }
}
`,
    tests: [
      { name: 'Programming in Java', stdin: 'Programming in Java\n', expected: 'Vowels: 6\n' },
      { name: 'In uppercase', stdin: 'AEIOU\n', expected: 'Vowels: 5\n' },
      { name: 'No vowels', stdin: 'xyz 123\n', expected: 'Vowels: 0\n' },
    ],
  },
  {
    id: 'string-3',
    type: 'code',
    title: 'User and domain',
    prompt:
      'Read an email address. If it doesn\'t contain an at sign, print `Invalid email`. If it does, print the user and the domain separately.\n\nFor the input `ada@example.com`:\n\n```text\nUser: ada\nDomain: example.com\n```',
    starter,
    hint: '`indexOf("@")` returns the position of the at sign, or `-1` if it isn\'t there. Use `substring(0, pos)` and `substring(pos + 1)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String email = keyboard.nextLine();
        int pos = email.indexOf("@");
        if (pos == -1) {
            System.out.println("Invalid email");
        } else {
            System.out.println("User: " + email.substring(0, pos));
            System.out.println("Domain: " + email.substring(pos + 1));
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*substring\\s*\\(|\\.\\s*split\\s*\\(', message: 'Extract the parts with `substring` (or `split`).' }],
    tests: [
      { name: 'Valid email', stdin: 'ada@example.com\n', expected: 'User: ada\nDomain: example.com\n' },
      { name: 'No at sign', stdin: 'ada.example.com\n', expected: 'Invalid email\n' },
      { name: 'Another email', stdin: 'alan.turing@uni.edu\n', expected: 'User: alan.turing\nDomain: uni.edu\n' },
    ],
  },
  {
    id: 'string-4',
    type: 'code',
    title: 'Is it a palindrome?',
    prompt:
      'A **palindrome** reads the same forwards and backwards. Read a word and say whether it is one, without distinguishing uppercase from lowercase.\n\nFor the input `Racecar`:\n\n```text\nIt is a palindrome\n```\n\nOtherwise print `It is not a palindrome`.',
    starter,
    hint: 'Turn the word to lowercase, reverse it with `new StringBuilder(word).reverse().toString()` and compare with `equals`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String word = keyboard.next().toLowerCase();
        String reversed = new StringBuilder(word).reverse().toString();
        if (word.equals(reversed)) {
            System.out.println("It is a palindrome");
        } else {
            System.out.println("It is not a palindrome");
        }
    }
}
`,
    tests: [
      { name: 'Racecar', stdin: 'Racecar\n', expected: 'It is a palindrome\n' },
      { name: 'Java', stdin: 'Java\n', expected: 'It is not a palindrome\n' },
      { name: 'One letter', stdin: 'a\n', expected: 'It is a palindrome\n' },
      { name: 'Radar', stdin: 'radar\n', expected: 'It is a palindrome\n' },
    ],
  },
  {
    id: 'string-5',
    type: 'code',
    title: 'The text that doesn\'t change',
    prompt:
      'The program should clean up the name (remove the spaces at the ends and turn it to uppercase), but it prints it just as it arrives. Fix it.\n\nFor the input `  ada lovelace  `:\n\n```text\n[ADA LOVELACE]\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String name = keyboard.nextLine();

        name.trim();
        name.toUpperCase();

        System.out.println("[" + name + "]");
    }
}
`,
    hint: '`String`s are immutable: store the result, `name = name.trim();`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String name = keyboard.nextLine();

        name = name.trim();
        name = name.toUpperCase();

        System.out.println("[" + name + "]");
    }
}
`,
    tests: [
      { name: 'With spaces', stdin: '  ada lovelace  \n', expected: '[ADA LOVELACE]\n' },
      { name: 'Already clean', stdin: 'ALAN\n', expected: '[ALAN]\n' },
    ],
  },
  {
    id: 'string-6',
    type: 'quiz',
    title: 'substring',
    prompt: 'What does `"Programming".substring(3, 7)` return?',
    options: ['`"gram"`', '`"gramm"`', '`"ogra"`', '`"gra"`'],
    answer: 0,
    explanation: 'It starts at position 3 (the `g`) and ends **before** 7: four characters, `gram`.',
  },
];
