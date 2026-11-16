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
    id: 'objetos-1',
    type: 'code',
    title: 'Ask the text',
    prompt:
      'The program reads a line into the variable `text`. Using `String` methods, print its **length**, the text in **uppercase** and its **first character**.\n\nFor the input `java rocks`:\n\n```text\n10\nJAVA ROCKS\nj\n```',
    starter,
    hint: 'The three methods are `length()`, `toUpperCase()` and `charAt(0)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        System.out.println(text.length());
        System.out.println(text.toUpperCase());
        System.out.println(text.charAt(0));
    }
}
`,
    require: [
      { pattern: '\\.\\s*length\\s*\\(\\s*\\)', message: 'Use the `length()` method.' },
      { pattern: '\\.\\s*toUpperCase\\s*\\(\\s*\\)', message: 'Use the `toUpperCase()` method.' },
      { pattern: '\\.\\s*charAt\\s*\\(', message: 'Use the `charAt()` method.' },
    ],
    tests: [
      { name: 'java rocks', stdin: 'java rocks\n', expected: '10\nJAVA ROCKS\nj\n' },
      { name: 'One word', stdin: 'Object\n', expected: '6\nOBJECT\nO\n' },
    ],
  },
  {
    id: 'objetos-2',
    type: 'code',
    title: 'An object with memory',
    prompt:
      'Create an empty `StringBuilder` and, with `append`, add to it **in three calls** the texts `one`, `-two` and `-three`. Then print the contents and its length.\n\n```text\none-two-three\n13\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

    }
}
`,
    hint: 'Three lines `sb.append("...");` and then `System.out.println(sb);` and `System.out.println(sb.length());`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        sb.append("one");
        sb.append("-two");
        sb.append("-three");
        System.out.println(sb);
        System.out.println(sb.length());
    }
}
`,
    require: [{ pattern: 'append[\\s\\S]*append[\\s\\S]*append', message: 'Use `append` three times.' }],
    forbid: [{ pattern: '"one-two-three"', message: 'Don\'t write the whole text by hand: build it with `append`.' }],
    tests: [{ name: 'Builds the text', expected: 'one-two-three\n13\n' }],
  },
  {
    id: 'objetos-3',
    type: 'code',
    title: 'In a chain',
    prompt:
      'The program reads a line with extra spaces at the beginning and at the end. **In a single statement**, chaining methods, remove those spaces (`trim()`), turn it to lowercase (`toLowerCase()`) and print it between square brackets.\n\nFor the input `   HELLO World   `:\n\n```text\n[hello world]\n```',
    starter,
    hint: '`"[" + text.trim().toLowerCase() + "]"`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.nextLine();
        System.out.println("[" + text.trim().toLowerCase() + "]");
    }
}
`,
    require: [
      { pattern: '\\.\\s*trim\\s*\\(\\s*\\)', message: 'Use `trim()`.' },
      { pattern: '\\.\\s*toLowerCase\\s*\\(\\s*\\)', message: 'Use `toLowerCase()`.' },
    ],
    tests: [
      { name: 'With spaces', stdin: '   HELLO World   \n', expected: '[hello world]\n' },
      { name: 'Without spaces', stdin: 'Java\n', expected: '[java]\n' },
    ],
  },
  {
    id: 'objetos-4',
    type: 'quiz',
    title: 'Class or object',
    prompt: 'In `String city = "Seville";`, what is `String` and what is `"Seville"`?',
    options: [
      '`String` is an object and `"Seville"` is its class',
      '`String` is the class and `"Seville"` is an object (an instance) of that class',
      'Both are primitive types',
      '`String` is a method and `"Seville"` its argument',
    ],
    answer: 1,
    explanation: 'The class is the mould and the type of the variable; the object is a specific item created from it.',
  },
  {
    id: 'objetos-5',
    type: 'quiz',
    title: 'Static or instance',
    prompt: 'Which of these calls is to a **static** method?',
    options: ['`name.length()`', '`keyboard.nextInt()`', '`Math.max(4, 9)`', '`text.toUpperCase()`'],
    answer: 2,
    explanation: 'A static method is called on the class (`Math`), not on an object. The other three are called on variables that store objects.',
  },
];
