import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 4 exam · Using objects and library classes',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'What is the relationship between a class and an object?',
      options: [
        'They are two names for the same thing',
        'The class is the mould that defines attributes and methods; the object is a specific item created from it',
        'The object is the mould and the class is each item',
        'A class can only have one object',
      ],
      answer: 1,
      explanation: 'Many objects (instances) can be created from the same class, each one with its own state.',
    },
    {
      id: 'q2',
      prompt: 'What does the `new` operator do?',
      options: ['It declares a variable', 'It creates an object by calling a constructor of the class', 'It imports a class', 'It copies an object that already exists'],
      answer: 1,
      explanation: '`new` reserves memory for a new object and runs the constructor that initialises it.',
    },
    {
      id: 'q3',
      prompt: 'What does this code print?\n\n```java\nStringBuilder a = new StringBuilder("1");\nStringBuilder b = a;\nb.append("2");\nSystem.out.println(a);\n```',
      options: ['`1`', '`12`', '`2`', '`21`'],
      answer: 1,
      explanation: '`b = a` copies the reference: both variables point to the same object.',
    },
    {
      id: 'q4',
      prompt: 'What is the correct way to check whether two `String` variables, `a` and `b`, contain the same text?',
      options: ['`a == b`', '`a.equals(b)`', '`a = b`', '`a.compare(b)`'],
      answer: 1,
      explanation: '`equals` compares the contents. `==` compares whether they are the same object.',
    },
    {
      id: 'q5',
      prompt: 'What does this code print?\n\n```java\nString s = "java";\ns.toUpperCase();\nSystem.out.println(s);\n```',
      options: ['`JAVA`', '`java`', '`Java`', 'It doesn\'t compile'],
      answer: 1,
      explanation: '`String`s are immutable: `toUpperCase()` returns another text, which isn\'t stored here.',
    },
    {
      id: 'q6',
      prompt: 'What happens when this code runs?\n\n```java\nString name = null;\nSystem.out.println(name.length());\n```',
      options: ['It prints `0`', 'It prints `null`', 'A `NullPointerException` occurs', 'It doesn\'t compile'],
      answer: 2,
      explanation: 'You can\'t call a method through a reference that is `null`.',
    },
    {
      id: 'q7',
      prompt: 'What does `"Programming".indexOf("gra")` return?',
      options: ['`2`', '`3`', '`4`', '`-1`'],
      answer: 1,
      explanation: 'Positions start at 0: P(0) r(1) o(2) g(3). The fragment starts at 3.',
    },
    {
      id: 'q8',
      prompt: 'Which of these calls uses the `Math` class correctly?',
      options: ['`Math m = new Math(); m.sqrt(9);`', '`Math.sqrt(9)`', '`9.sqrt()`', '`sqrt.Math(9)`'],
      answer: 1,
      explanation: '`Math` methods are static: they are called on the class, without creating any object.',
    },
    {
      id: 'q9',
      prompt: 'Which wrapper class corresponds to the primitive type `int`?',
      options: ['`Int`', '`Integer`', '`Number`', '`Whole`'],
      answer: 1,
      explanation: 'Almost all of them have the same name as the primitive with a capital letter; the exceptions are `Integer` and `Character`.',
    },
    {
      id: 'q10',
      prompt: 'Where are `import` statements written?',
      options: ['Inside `main`', 'At the top of the file, before the class', 'At the end of the file', 'Inside the class, before the first method'],
      answer: 1,
      explanation: '`import`s go at the top of the file, before the class declaration.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut04-p1',
      title: 'Problem 1 · Initials',
      prompt:
        'Read a full name made up of several words separated by a space and show its **initials in uppercase**, each one followed by a full stop. Then, on another line, the number of words.\n\nFor the input `ada augusta lovelace`:\n\n```text\nA.A.L.\n3 words\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String name = keyboard.nextLine();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String name = keyboard.nextLine();
        String[] words = name.trim().split(" ");
        StringBuilder initials = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            initials.append(Character.toUpperCase(words[i].charAt(0))).append(".");
        }
        System.out.println(initials);
        System.out.println(words.length + " words");
    }
}
`,
      tests: [
        { name: 'Example from the task', stdin: 'ada augusta lovelace\n', expected: 'A.A.L.\n3 words\n' },
        { name: 'Already in uppercase', stdin: 'Alan Turing\n', expected: 'A.T.\n2 words\n' },
        { name: 'Four words', stdin: 'grace brewster murray hopper\n', expected: 'G.B.M.H.\n4 words\n' },
      ],
    },
    {
      id: 'exam-prog-ut04-p2',
      title: 'Problem 2 · Age',
      prompt:
        'Read two dates, each one as three integers (year, month and day): a person\'s date of birth and the current date. Print how many **full years** old they are and whether they are an **adult** (18 or over).\n\nFor the input `2007 6 20 2025 6 19`:\n\n```text\nAge: 17\nAdult: false\n```',
      starter: java`
import java.time.LocalDate;
import java.time.Period;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate birth = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        LocalDate today = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());

    }
}
`,
      hint: null,
      solution: java`
import java.time.LocalDate;
import java.time.Period;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate birth = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        LocalDate today = LocalDate.of(keyboard.nextInt(), keyboard.nextInt(), keyboard.nextInt());
        int age = Period.between(birth, today).getYears();
        System.out.println("Age: " + age);
        System.out.println("Adult: " + (age >= 18));
    }
}
`,
      tests: [
        { name: 'The day before the birthday', stdin: '2007 6 20 2025 6 19\n', expected: 'Age: 17\nAdult: false\n' },
        { name: 'On the birthday', stdin: '2007 6 20 2025 6 20\n', expected: 'Age: 18\nAdult: true\n' },
        { name: 'Born on 29 February', stdin: '2004 2 29 2025 2 28\n', expected: 'Age: 20\nAdult: true\n' },
        { name: 'A baby', stdin: '2025 1 1 2025 6 1\n', expected: 'Age: 0\nAdult: false\n' },
      ],
    },
  ],
};
