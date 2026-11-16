import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ambito-1',
    type: 'code',
    title: 'The invisible variable',
    prompt:
      'This program doesn\'t compile because `showMark` tries to use a local variable of `main`. Fix it **by passing the mark as a parameter** (without moving the `println` to `main`).\n\nFor the input `8`:\n\n```text\nYour mark is 8\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();
        showMark();
    }

    static void showMark() {
        System.out.println("Your mark is " + mark);
    }
}
`,
    hint: 'Add a parameter to the method, `showMark(int mark)`, and pass the argument in the call: `showMark(mark);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();
        showMark(mark);
    }

    static void showMark(int mark) {
        System.out.println("Your mark is " + mark);
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+showMark\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'The `showMark` method must receive the mark as an `int` parameter.' }],
    tests: [
      { name: 'Mark 8', stdin: '8\n', expected: 'Your mark is 8\n' },
      { name: 'Mark 3', stdin: '3\n', expected: 'Your mark is 3\n' },
    ],
  },
  {
    id: 'ambito-2',
    type: 'code',
    title: 'Outside the loop',
    prompt:
      'The program adds the numbers from 1 to `n`, but it doesn\'t compile: the variable `sum` is declared inside the loop and doesn\'t exist when printing. Fix it.\n\nFor the input `4`:\n\n```text\nSum: 10\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 1; i <= n; i++) {
            int sum = 0;
            sum += i;
        }

        System.out.println("Sum: " + sum);
    }
}
`,
    hint: 'Declare `int sum = 0;` before the `for`: that way it exists during the whole loop and afterwards too.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        int sum = 0;
        for (int i = 1; i <= n; i++) {
            sum += i;
        }

        System.out.println("Sum: " + sum);
    }
}
`,
    tests: [
      { name: 'Up to 4', stdin: '4\n', expected: 'Sum: 10\n' },
      { name: 'Up to 100', stdin: '100\n', expected: 'Sum: 5050\n' },
    ],
  },
  {
    id: 'ambito-3',
    type: 'code',
    title: 'A constant for everyone',
    prompt:
      'Both methods in this program use the number `1.21` written by hand. Declare a **class constant** `static final double VAT_FACTOR = 1.21;` and use it in both methods instead of the number. The output must not change:\n\n```text\n121.00\n242.00\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.printf("%.2f%n", finalPrice(100));
        System.out.printf("%.2f%n", finalPriceOfSeveral(100, 2));
    }

    static double finalPrice(double price) {
        return price * 1.21;
    }

    static double finalPriceOfSeveral(double price, int units) {
        return price * units * 1.21;
    }
}
`,
    hint: 'The constant is declared inside the class but outside the methods, for example just before `main`.',
    solution: java`
public class Main {
    static final double VAT_FACTOR = 1.21;

    public static void main(String[] args) {
        System.out.printf("%.2f%n", finalPrice(100));
        System.out.printf("%.2f%n", finalPriceOfSeveral(100, 2));
    }

    static double finalPrice(double price) {
        return price * VAT_FACTOR;
    }

    static double finalPriceOfSeveral(double price, int units) {
        return price * units * VAT_FACTOR;
    }
}
`,
    require: [
      { pattern: 'static\\s+final\\s+double\\s+VAT_FACTOR\\s*=', message: 'Declare the class constant `static final double VAT_FACTOR`.' },
      { pattern: '\\*\\s*VAT_FACTOR[\\s\\S]*\\*\\s*VAT_FACTOR', message: 'Use `VAT_FACTOR` in both methods.' },
    ],
    forbid: [{ pattern: '\\*\\s*1\\.21', message: 'Don\'t leave the number `1.21` written by hand in the calculations.' }],
    tests: [{ name: 'The prices don\'t change', expected: '121.00\n242.00\n' }],
  },
  {
    id: 'ambito-4',
    type: 'quiz',
    title: 'Two variables, one name',
    prompt:
      'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int x = 10;\n        change();\n        System.out.println(x);\n    }\n\n    static void change() {\n        int x = 50;\n        x++;\n    }\n}\n```',
    options: ['`10`', '`50`', '`51`', 'It doesn\'t compile'],
    answer: 0,
    explanation: 'The `x` in `change` is a local variable different from the `x` in `main`: it is born and dies inside that method.',
  },
  {
    id: 'ambito-5',
    type: 'quiz',
    title: 'Memory between calls',
    prompt:
      'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        add();\n        add();\n        add();\n    }\n\n    static void add() {\n        int total = 10;\n        total += 5;\n        System.out.print(total + " ");\n    }\n}\n```',
    options: ['`15 20 25`', '`15 15 15`', '`10 15 20`', '`5 5 5`'],
    answer: 1,
    explanation: 'Local variables are created again on every call and destroyed at the end: they don\'t remember the value from the previous call.',
  },
];
