import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'javadoc-1',
    type: 'code',
    title: 'Documenting a method',
    prompt:
      'Write the **Javadoc** comment for the method `calculateLetter`, just above it, with:\n\n- A summary sentence.\n- A `@param` for `number`.\n- A `@return` saying what it returns.\n- A `@throws IllegalArgumentException` indicating when it is thrown.\n\nThe program already works: don\'t change the code, just document it. (It calculates the check letter of the Spanish identity number, the DNI.)\n\nFor the input `12345678`:\n\n```text\n12345678Z\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int number = keyboard.nextInt();
        System.out.println(number + "" + calculateLetter(number));
    }

    static char calculateLetter(int number) {
        if (number < 0 || number > 99_999_999) {
            throw new IllegalArgumentException("DNI number out of range");
        }
        return "TRWAGMYFPDXBNJZSQVHLCKE".charAt(number % 23);
    }
}
`,
    hint: 'Start with `/**`, one line per tag starting with ` * `, and close with ` */`. For example: ` * @param number DNI number, between 0 and 99,999,999`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int number = keyboard.nextInt();
        System.out.println(number + "" + calculateLetter(number));
    }

    /**
     * Calculates the check letter of a Spanish DNI.
     *
     * @param number DNI number, between 0 and 99,999,999
     * @return the letter that corresponds to the number
     * @throws IllegalArgumentException if the number is out of range
     */
    static char calculateLetter(int number) {
        if (number < 0 || number > 99_999_999) {
            throw new IllegalArgumentException("DNI number out of range");
        }
        return "TRWAGMYFPDXBNJZSQVHLCKE".charAt(number % 23);
    }
}
`,
    require: [
      { pattern: '/\\*\\*[\\s\\S]*?\\*/\\s*static\\s+char\\s+calculateLetter', message: 'Write a `/** ... */` comment just above `calculateLetter`.', raw: true },
      { pattern: '@param\\s+number\\s+\\S', message: 'Document the parameter with `@param number ...`.', raw: true },
      { pattern: '@return\\s+\\S', message: 'Document the returned value with `@return ...`.', raw: true },
      { pattern: '@throws\\s+IllegalArgumentException\\s+\\S', message: 'Document the exception with `@throws IllegalArgumentException ...`.', raw: true },
    ],
    tests: [
      { name: 'Example', stdin: '12345678\n', expected: '12345678Z\n' },
      { name: 'Another', stdin: '7\n', expected: '7F\n' },
    ],
  },
  {
    id: 'javadoc-2',
    type: 'code',
    title: 'Checking the documentation',
    prompt:
      'Write a documentation checker, like those included in code analysers. Read from the input the code of **one** method with its Javadoc comment and check that there is a `@param` for each of the method\'s parameters. Show the undocumented parameters, in order, with `Missing @param name`, or `Documentation complete` if none is missing.\n\nTo simplify: the method header is the first line containing `(` that doesn\'t start with `*` or `/`, and the parameters are separated by commas, each with its type and its name (`int a`).\n\nFor the input:\n\n```text\n/**\n * Calculates the final price.\n * @param price price without VAT\n */\npublic double finalPrice(double price, int units, boolean vip) {\n```\n\nThe output is:\n\n```text\nMissing @param units\nMissing @param vip\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> documented = new ArrayList<>();
        String header = null;

        String line;
        while ((line = in.readLine()) != null) {
            String l = line.trim();
            // Complete: collect the @param tags and find the header

        }

        // Complete: extract the parameters from the header and compare

    }
}
`,
    hint: 'If the line contains `@param`, the name is the next word: `l.split("\\\\s+")` and look for the position of `@param`. The parameters are between `(` and `)`: split them by commas and keep the last word of each one.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> documented = new ArrayList<>();
        String header = null;

        String line;
        while ((line = in.readLine()) != null) {
            String l = line.trim();
            if (l.contains("@param")) {
                String[] words = l.split("\\s+");
                for (int i = 0; i < words.length - 1; i++) {
                    if (words[i].equals("@param")) {
                        documented.add(words[i + 1]);
                    }
                }
            } else if (header == null && l.contains("(") && !l.startsWith("*") && !l.startsWith("/")) {
                header = l;
            }
        }

        String inside = header.substring(header.indexOf('(') + 1, header.indexOf(')')).trim();
        boolean complete = true;
        if (!inside.isEmpty()) {
            for (String p : inside.split(",")) {
                String[] parts = p.trim().split("\\s+");
                String name = parts[parts.length - 1];
                if (!documented.contains(name)) {
                    System.out.println("Missing @param " + name);
                    complete = false;
                }
            }
        }
        if (complete) {
            System.out.println("Documentation complete");
        }
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: '/**\n * Calculates the final price.\n * @param price price without VAT\n */\npublic double finalPrice(double price, int units, boolean vip) {\n',
        expected: 'Missing @param units\nMissing @param vip\n',
      },
      {
        name: 'Complete',
        stdin: '/**\n * Adds.\n * @param a first\n * @param b second\n * @return the sum\n */\nint add(int a, int b) {\n',
        expected: 'Documentation complete\n',
      },
      { name: 'No parameters', stdin: '/** Says hello. */\nvoid greet() {\n', expected: 'Documentation complete\n' },
    ],
  },
  {
    id: 'javadoc-3',
    type: 'quiz',
    title: 'Documentation comment',
    prompt: 'Which comment does the `javadoc` tool process?',
    options: ['`// text`', '`/* text */`', '`/** text */`', '`# text`'],
    answer: 2,
    explanation: 'Only those starting with `/**`, placed just before what they document.',
  },
  {
    id: 'javadoc-4',
    type: 'quiz',
    title: 'Tags',
    prompt: 'Which Javadoc tag describes an exception a method can throw?',
    options: ['`@return`', '`@exception` or `@throws`', '`@error`', '`@see`'],
    answer: 1,
    explanation: '`@throws` (and its old synonym `@exception`) indicates the type of exception and when it is thrown.',
  },
  {
    id: 'javadoc-5',
    type: 'quiz',
    title: 'The first sentence',
    prompt: 'What role does the first sentence of a Javadoc comment play?',
    options: [
      'No special role',
      'It is the summary: it appears in the documentation\'s lists and in the IDE\'s suggestions',
      'It indicates the author',
      'It is ignored when generating the documentation',
    ],
    answer: 1,
    explanation: 'That\'s why it should be brief, complete and end with a full stop.',
  },
  {
    id: 'javadoc-6',
    type: 'quiz',
    title: 'What to document',
    prompt: 'Which elements of a class is it most important to document with Javadoc?',
    options: [
      'Local variables',
      'The `public` and `protected` elements, which other classes will use',
      'Only the `private` ones',
      'Only the `main` method',
    ],
    answer: 1,
    explanation: 'They are the class\'s interface: whoever uses it needs to know how they work without reading its code.',
  },
];
