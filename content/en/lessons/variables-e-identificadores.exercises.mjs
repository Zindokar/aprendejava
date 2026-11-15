import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'variables-1',
    type: 'code',
    title: 'Introduce your character',
    prompt:
      'Declare a `String name` variable with the value `"Link"` and an `int level` variable with the value `7`. Then, using the variables, print:\n\n```text\nLink is at level 7\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Declare the variables here

        // Print the sentence using the variables

    }
}
`,
    hint: 'Concatenate with `+`: `name + " is at level " + level`. Don\'t forget the spaces inside the quotes.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String name = "Link";
        int level = 7;
        System.out.println(name + " is at level " + level);
    }
}
`,
    require: [
      { pattern: 'String\\s+name\\b', message: 'Declare a `String name` variable.' },
      { pattern: 'int\\s+level\\b', message: 'Declare an `int level` variable.' },
      { pattern: 'name\\s*\\+|\\+\\s*name', message: 'Use the `name` variable when printing; don\'t type the text by hand.' },
    ],
    tests: [{ name: 'Prints the introduction', expected: 'Link is at level 7\n' }],
  },
  {
    id: 'variables-2',
    type: 'code',
    title: 'The scoreboard',
    prompt:
      'The scoreboard starts at `0`. Modify the `points` variable (without creating others) so that the program prints:\n\n```text\n0\n10\n25\n```\n\nFirst add 10 and then add 15 **to the value it already has**.',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int points = 0;
        System.out.println(points);

        // Add 10 points

        System.out.println(points);

        // Add 15 more points

        System.out.println(points);
    }
}
`,
    hint: 'To add to the current value: `points = points + 10;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int points = 0;
        System.out.println(points);

        points = points + 10;

        System.out.println(points);

        points = points + 15;

        System.out.println(points);
    }
}
`,
    require: [{ pattern: 'points\\s*(=\\s*points\\s*\\+|\\+=)', message: 'Add to the value `points` already has (for example `points = points + 10`).' }],
    tests: [{ name: 'The scoreboard goes 0 → 10 → 25', expected: '0\n10\n25\n' }],
  },
  {
    id: 'variables-3',
    type: 'code',
    title: 'Swap',
    prompt:
      'Swap the values of `a` and `b` **without typing the numbers again**. You will need a third, auxiliary variable. The output must be:\n\n```text\na = 9\nb = 5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 9;

        // Swap the values here

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
`,
    hint: 'If you do `a = b;` you lose the value of `a`. Save it first in another variable: `int aux = a;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 9;

        int aux = a;
        a = b;
        b = aux;

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
`,
    forbid: [
      { pattern: '\\ba\\s*=\\s*9\\b', message: 'Assigning the 9 by hand doesn\'t count: use the variables.' },
      { pattern: '\\bb\\s*=\\s*5\\b', message: 'Assigning the 5 by hand doesn\'t count: use the variables.' },
    ],
    require: [{ pattern: '\\ba\\s*=\\s*b\\b', message: 'At some point you will have to do `a = b;`.' }],
    tests: [{ name: 'The values end up swapped', expected: 'a = 9\nb = 5\n' }],
  },
  {
    id: 'variables-4',
    type: 'code',
    title: 'Illegal names',
    prompt:
      'The identifiers in this program break Java\'s rules. Rename them (following the *lowerCamelCase* convention) so that it compiles and prints:\n\n```text\n3 nights for 180 euros\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int 3nights = 3;
        int total-price = 180;
        String class = " nights for ";

        System.out.println(3nights + class + total-price + " euros");
    }
}
`,
    hint: 'An identifier cannot start with a digit, contain hyphens, or be a reserved word such as `class`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int nights = 3;
        int totalPrice = 180;
        String text = " nights for ";

        System.out.println(nights + text + totalPrice + " euros");
    }
}
`,
    tests: [{ name: 'Compiles and prints the sentence', expected: '3 nights for 180 euros\n' }],
  },
  {
    id: 'variables-5',
    type: 'quiz',
    title: 'The best name',
    prompt: 'Which of these identifiers is **valid** and also follows the Java **convention** for a variable?',
    options: ['`Number_Of_Students`', '`numberOfStudents`', '`2students`', '`number-students`'],
    answer: 1,
    explanation: 'Variables are written in lowerCamelCase. The other options either don\'t compile or don\'t follow the convention.',
  },
];
