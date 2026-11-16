import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'metodos-1',
    type: 'code',
    title: 'Your first method',
    prompt:
      'Define a method `static void showHeader()` that prints the three lines of the header, and call it from `main` (`main` is already written). The output must be:\n\n```text\n*****************\n  LEARN JAVA\n*****************\nLesson 1\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        showHeader();
        System.out.println("Lesson 1");
    }

    // Define the showHeader method here

}
`,
    hint: 'The header is `static void showHeader() {` and inside go three `println`s. The line has 17 asterisks.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        showHeader();
        System.out.println("Lesson 1");
    }

    static void showHeader() {
        System.out.println("*****************");
        System.out.println("  LEARN JAVA");
        System.out.println("*****************");
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+showHeader\\s*\\(\\s*\\)', message: 'Define the method `static void showHeader()`.' }],
    tests: [{ name: 'Shows the header and the lesson', expected: '*****************\n  LEARN JAVA\n*****************\nLesson 1\n' }],
  },
  {
    id: 'metodos-2',
    type: 'code',
    title: 'Don\'t repeat yourself',
    prompt:
      'This program repeats the same block of code three times. Create a method `static void drawSeparator()` with that block and replace the three copies with calls. The output must not change:\n\n```text\n-=-=-=-=-=\nStarters\n-=-=-=-=-=\nDesserts\n-=-=-=-=-=\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();

        System.out.println("Starters");

        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();

        System.out.println("Desserts");

        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();
    }
}
`,
    hint: 'Move the `for` and the `println()` to the new method and leave three `drawSeparator();` calls in `main`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        drawSeparator();
        System.out.println("Starters");
        drawSeparator();
        System.out.println("Desserts");
        drawSeparator();
    }

    static void drawSeparator() {
        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+drawSeparator\\s*\\(\\s*\\)', message: 'Define the method `static void drawSeparator()`.' }],
    forbid: [{ pattern: '\\bfor\\b[\\s\\S]*\\bfor\\b', message: 'The loop must appear only once: inside the method.' }],
    tests: [{ name: 'The menu doesn\'t change', expected: '-=-=-=-=-=\nStarters\n-=-=-=-=-=\nDesserts\n-=-=-=-=-=\n' }],
  },
  {
    id: 'metodos-3',
    type: 'code',
    title: 'Methods that call methods',
    prompt:
      'Complete the program by defining **two** methods:\n\n- `static void lineOfStars()`: prints `**********` (ten asterisks) and starts a new line.\n- `static void frame()`: calls `lineOfStars()`, prints `*  JAVA  *` and calls `lineOfStars()` again.\n\n`main` is already written. The output must be:\n\n```text\n**********\n*  JAVA  *\n**********\n**********\n*  JAVA  *\n**********\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        frame();
        frame();
    }

}
`,
    hint: 'Define `lineOfStars()` first and then `frame()`, which calls it twice. Both go outside `main` and inside the class.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        frame();
        frame();
    }

    static void lineOfStars() {
        System.out.println("**********");
    }

    static void frame() {
        lineOfStars();
        System.out.println("*  JAVA  *");
        lineOfStars();
    }
}
`,
    require: [
      { pattern: 'static\\s+void\\s+lineOfStars\\s*\\(\\s*\\)', message: 'Define the method `static void lineOfStars()`.' },
      { pattern: 'static\\s+void\\s+frame\\s*\\(\\s*\\)', message: 'Define the method `static void frame()`.' },
    ],
    tests: [{ name: 'Two frames', expected: '**********\n*  JAVA  *\n**********\n**********\n*  JAVA  *\n**********\n' }],
  },
  {
    id: 'metodos-4',
    type: 'quiz',
    title: 'Follow the flow',
    prompt:
      'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.print("A");\n        one();\n        System.out.print("B");\n    }\n\n    static void one() {\n        System.out.print("C");\n        two();\n        System.out.print("D");\n    }\n\n    static void two() {\n        System.out.print("E");\n    }\n}\n```',
    options: ['`ABCDE`', '`ACEDB`', '`ACDEB`', '`ACEBD`'],
    answer: 1,
    explanation: 'Each call jumps to the method, runs all of it and returns: A, enters `one` (C), enters `two` (E), returns to `one` (D) and returns to `main` (B).',
  },
  {
    id: 'metodos-5',
    type: 'quiz',
    title: 'Where it is defined',
    prompt: 'Where do you write the definition of a new method?',
    options: [
      'Inside `main`, before using it',
      'Outside the class, at the end of the file',
      'Inside the class, but outside the other methods',
      'In a different file, necessarily',
    ],
    answer: 2,
    explanation: 'Methods are defined inside the braces of the class and cannot be nested inside one another. The order between them doesn\'t matter.',
  },
];
