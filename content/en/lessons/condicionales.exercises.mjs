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
    id: 'condicionales-1',
    type: 'code',
    title: 'Positive, negative or zero',
    prompt:
      'Read an integer and say whether it is positive, negative or zero. For the input `-4`:\n\n```text\nNegative\n```\n\nThe other two possible outputs are `Positive` and `Zero`.',
    starter,
    hint: 'Three cases: `if (n > 0)`, `else if (n < 0)` and `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        if (n > 0) {
            System.out.println("Positive");
        } else if (n < 0) {
            System.out.println("Negative");
        } else {
            System.out.println("Zero");
        }
    }
}
`,
    require: [{ pattern: '\\bif\\b', message: 'Use the `if` statement.' }],
    tests: [
      { name: 'A negative', stdin: '-4\n', expected: 'Negative\n' },
      { name: 'A positive', stdin: '12\n', expected: 'Positive\n' },
      { name: 'Zero', stdin: '0\n', expected: 'Zero\n' },
    ],
  },
  {
    id: 'condicionales-2',
    type: 'code',
    title: 'The larger of two',
    prompt:
      'Read two integers and print the larger one. If they are equal, print `They are equal`.\n\nFor the input `8 15`:\n\n```text\n15\n```',
    starter,
    hint: 'Compare with `>`; you can leave the equal case for the final `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();
        if (a > b) {
            System.out.println(a);
        } else if (b > a) {
            System.out.println(b);
        } else {
            System.out.println("They are equal");
        }
    }
}
`,
    forbid: [{ pattern: 'Math\\s*\\.\\s*max', message: 'Solve it with `if`, without `Math.max`.' }],
    tests: [
      { name: 'The second is larger', stdin: '8 15\n', expected: '15\n' },
      { name: 'The first is larger', stdin: '20 3\n', expected: '20\n' },
      { name: 'Equal', stdin: '7 7\n', expected: 'They are equal\n' },
    ],
  },
  {
    id: 'condicionales-3',
    type: 'code',
    title: 'Ticket price',
    prompt:
      'A cinema charges by age: children under 5 go free, from 5 to 12 years old they pay 4 euros, from 13 to 64 they pay 8 euros and from 65 on they pay 5 euros. Read the age and print the price.\n\nFor the input `10`:\n\n```text\nPrice: 4 euros\n```',
    starter,
    hint: 'Chain `else if` from smallest to largest: `age < 5`, `age <= 12`, `age <= 64` and a final `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int age = keyboard.nextInt();
        int price;
        if (age < 5) {
            price = 0;
        } else if (age <= 12) {
            price = 4;
        } else if (age <= 64) {
            price = 8;
        } else {
            price = 5;
        }
        System.out.println("Price: " + price + " euros");
    }
}
`,
    require: [{ pattern: 'else\\s+if', message: 'Use an `else if` chain.' }],
    tests: [
      { name: 'Child (10 years old)', stdin: '10\n', expected: 'Price: 4 euros\n' },
      { name: 'Baby (3 years old)', stdin: '3\n', expected: 'Price: 0 euros\n' },
      { name: 'Boundary (12 years old)', stdin: '12\n', expected: 'Price: 4 euros\n' },
      { name: 'Adult (13 years old)', stdin: '13\n', expected: 'Price: 8 euros\n' },
      { name: 'Senior (65 years old)', stdin: '65\n', expected: 'Price: 5 euros\n' },
    ],
  },
  {
    id: 'condicionales-4',
    type: 'code',
    title: 'The lost scope',
    prompt:
      'This program does not compile because the variable `result` is declared inside the blocks. Fix it (without removing the `if`) so that, with the input `6`, it prints:\n\n```text\nResult: Pass\n```\n\nWith a mark lower than 5 it must print `Result: Fail`.',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();

        if (mark >= 5) {
            String result = "Pass";
        } else {
            String result = "Fail";
        }

        System.out.println("Result: " + result);
    }
}
`,
    hint: 'Declare `String result;` before the `if` and, inside each block, just assign it a value.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int mark = keyboard.nextInt();

        String result;
        if (mark >= 5) {
            result = "Pass";
        } else {
            result = "Fail";
        }

        System.out.println("Result: " + result);
    }
}
`,
    require: [{ pattern: '\\bif\\b', message: 'Don\'t remove the `if`.' }],
    tests: [
      { name: 'Pass', stdin: '6\n', expected: 'Result: Pass\n' },
      { name: 'Fail', stdin: '4\n', expected: 'Result: Fail\n' },
    ],
  },
  {
    id: 'condicionales-5',
    type: 'quiz',
    title: 'Order matters',
    prompt:
      'What does this code print?\n\n```java\nint mark = 9;\nif (mark >= 5) {\n    System.out.println("Pass");\n} else if (mark >= 9) {\n    System.out.println("Outstanding");\n}\n```',
    options: ['`Outstanding`', '`Pass`', 'Both lines', 'Nothing'],
    answer: 1,
    explanation: 'Only the block of the first true condition runs. Since `9 >= 5` is true, the `else if` is not even evaluated.',
  },
];
