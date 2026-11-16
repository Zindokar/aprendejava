import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'valor-1',
    type: 'code',
    title: 'The discount that isn\'t applied',
    prompt:
      'The `applyDiscount` method tries to take 10 euros off the price, but since it receives a copy, `main` still sees the original price. Fix it by making the method **return** the new price and having `main` store it.\n\nFor the input `50`:\n\n```text\nFinal price: 40\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int price = keyboard.nextInt();

        applyDiscount(price);

        System.out.println("Final price: " + price);
    }

    static void applyDiscount(int price) {
        price = price - 10;
    }
}
`,
    hint: 'Change `void` to `int`, return `price - 10` and in `main` write `price = applyDiscount(price);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int price = keyboard.nextInt();

        price = applyDiscount(price);

        System.out.println("Final price: " + price);
    }

    static int applyDiscount(int price) {
        return price - 10;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+applyDiscount\\s*\\(', message: 'The `applyDiscount` method must return an `int`.' },
      { pattern: '=\\s*applyDiscount\\s*\\(', message: 'Store in `main` the value the method returns.' },
    ],
    tests: [
      { name: 'From 50 to 40', stdin: '50\n', expected: 'Final price: 40\n' },
      { name: 'From 10 to 0', stdin: '10\n', expected: 'Final price: 0\n' },
    ],
  },
  {
    id: 'valor-2',
    type: 'code',
    title: 'Level up',
    prompt:
      'Define the method `static int levelUp(int level)`, which returns the next level, **with a maximum of 10** (if it is already 10, it stays at 10). `main` calls it three times in a row.\n\nFor the input `8`:\n\n```text\n9\n10\n10\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int level = keyboard.nextInt();

        for (int i = 0; i < 3; i++) {
            level = levelUp(level);
            System.out.println(level);
        }
    }

    // Define the levelUp method here

}
`,
    hint: 'If `level` is less than 10, return `level + 1`; otherwise, return 10.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int level = keyboard.nextInt();

        for (int i = 0; i < 3; i++) {
            level = levelUp(level);
            System.out.println(level);
        }
    }

    static int levelUp(int level) {
        if (level < 10) {
            return level + 1;
        }
        return 10;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+levelUp\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int levelUp(int level)`.' }],
    tests: [
      { name: 'From 8', stdin: '8\n', expected: '9\n10\n10\n' },
      { name: 'From 1', stdin: '1\n', expected: '2\n3\n4\n' },
      { name: 'From 10', stdin: '10\n', expected: '10\n10\n10\n' },
    ],
  },
  {
    id: 'valor-3',
    type: 'quiz',
    title: 'A primitive by value',
    prompt:
      'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        triple(n);\n        System.out.println(n);\n    }\n\n    static void triple(int n) {\n        n = n * 3;\n    }\n}\n```',
    options: ['`15`', '`5`', '`8`', 'It doesn\'t compile'],
    answer: 1,
    explanation: 'The parameter `n` is a copy: the copy is tripled and disappears when the method ends. The variable in `main` doesn\'t change.',
  },
  {
    id: 'valor-4',
    type: 'quiz',
    title: 'Inside the object',
    prompt:
      'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int[] data = {1, 2, 3};\n        change(data);\n        System.out.println(data[0]);\n    }\n\n    static void change(int[] list) {\n        list[0] = 10;\n    }\n}\n```',
    options: ['`1`', '`10`', '`3`', 'It doesn\'t compile'],
    answer: 1,
    explanation: 'The reference is copied, but both point to the same array. The method changes the contents, and that the caller does see.',
  },
  {
    id: 'valor-5',
    type: 'quiz',
    title: 'Reassigning the reference',
    prompt:
      'What does this program print?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int[] data = {1, 2, 3};\n        change(data);\n        System.out.println(data[0]);\n    }\n\n    static void change(int[] list) {\n        list = new int[] {7, 8, 9};\n    }\n}\n```',
    options: ['`1`', '`7`', '`9`', 'It doesn\'t compile'],
    answer: 0,
    explanation: 'The method makes **its copy** of the reference point to a new array. The variable `data` in `main` still points to the original array.',
  },
  {
    id: 'valor-6',
    type: 'quiz',
    title: 'The correct statement',
    prompt: 'Which of these statements about Java is true?',
    options: [
      'Primitives are passed by value and objects by reference',
      'Everything is passed by value; with objects, the value that is copied is the reference',
      'Everything is passed by reference',
      'It depends on whether the method is `static` or not',
    ],
    answer: 1,
    explanation: 'Java only has pass by value. With reference types the reference is copied, and that\'s why the method can change the contents of the object, but not what the original variable points to.',
  },
];
