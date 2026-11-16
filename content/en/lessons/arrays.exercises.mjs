import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();

    }
}
`;

export default [
  {
    id: 'arrays-1',
    type: 'code',
    title: 'First and last',
    prompt:
      'Given the array `temperatures`, print its **first** element, its **last** one and its **size**, without writing the index of the last one by hand (use `length`).\n\n```text\nFirst: 18\nLast: 25\nSize: 6\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int[] temperatures = {18, 21, 19, 23, 22, 25};

    }
}
`,
    hint: 'The last one is at `temperatures[temperatures.length - 1]`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int[] temperatures = {18, 21, 19, 23, 22, 25};
        System.out.println("First: " + temperatures[0]);
        System.out.println("Last: " + temperatures[temperatures.length - 1]);
        System.out.println("Size: " + temperatures.length);
    }
}
`,
    require: [{ pattern: 'temperatures\\s*\\.\\s*length\\s*-\\s*1', message: 'Calculate the index of the last one with `temperatures.length - 1`.' }],
    forbid: [{ pattern: 'temperatures\\s*\\[\\s*5\\s*\\]', message: 'Don\'t write index 5 by hand: use `length`.' }],
    tests: [{ name: 'First, last and size', expected: 'First: 18\nLast: 25\nSize: 6\n' }],
  },
  {
    id: 'arrays-2',
    type: 'code',
    title: 'Read and show backwards',
    prompt:
      'The input starts with the amount of numbers and continues with the numbers. Store them in an array and print them **in reverse order**, one per line.\n\nFor the input:\n\n```text\n4\n10 20 30 40\n```\n\nthe output is:\n\n```text\n40\n30\n20\n10\n```',
    starter,
    hint: 'Create `new int[amount]`, fill it with a `for` and go through it with another one going from `length - 1` to `0`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();
        int[] numbers = new int[amount];
        for (int i = 0; i < numbers.length; i++) {
            numbers[i] = keyboard.nextInt();
        }
        for (int i = numbers.length - 1; i >= 0; i--) {
            System.out.println(numbers[i]);
        }
    }
}
`,
    require: [{ pattern: 'new\\s+int\\s*\\[', message: 'Store the numbers in an array created with `new int[...]`.' }],
    tests: [
      { name: 'Four numbers', stdin: '4\n10 20 30 40\n', expected: '40\n30\n20\n10\n' },
      { name: 'One number', stdin: '1\n7\n', expected: '7\n' },
      { name: 'With negatives', stdin: '3\n-1 0 5\n', expected: '5\n0\n-1\n' },
    ],
  },
  {
    id: 'arrays-3',
    type: 'code',
    title: 'Raise everyone\'s mark',
    prompt:
      'The program tries to add one point to every mark with a for-each loop, but the array doesn\'t change. Fix it using a `for` with an index.\n\n```text\n6 8 5 9\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int[] marks = {5, 7, 4, 8};

        for (int mark : marks) {
            mark = mark + 1;
        }

        for (int mark : marks) {
            System.out.print(mark + " ");
        }
        System.out.println();
    }
}
`,
    hint: 'In a for-each the variable is a copy. To change the array: `for (int i = 0; i < marks.length; i++) { marks[i]++; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int[] marks = {5, 7, 4, 8};

        for (int i = 0; i < marks.length; i++) {
            marks[i] = marks[i] + 1;
        }

        for (int mark : marks) {
            System.out.print(mark + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: '\\{\\s*6\\s*,\\s*8\\s*,\\s*5\\s*,\\s*9\\s*\\}', message: 'Don\'t change the initial values: add one to them with the loop.' }],
    tests: [{ name: 'Every mark goes up one point', expected: '6 8 5 9\n' }],
  },
  {
    id: 'arrays-4',
    type: 'code',
    title: 'How many pass',
    prompt:
      'The input starts with the number of marks and continues with the marks (integers). Store them in an array and count how many are greater than or equal to 5, going through it with a **for-each** loop.\n\nFor the input:\n\n```text\n5\n7 3 5 9 2\n```\n\nthe output is:\n\n```text\nPassed: 3 of 5\n```',
    starter,
    hint: 'Fill the array with a normal `for` and then `for (int mark : marks) { if (mark >= 5) passed++; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();
        int[] marks = new int[amount];
        for (int i = 0; i < marks.length; i++) {
            marks[i] = keyboard.nextInt();
        }
        int passed = 0;
        for (int mark : marks) {
            if (mark >= 5) {
                passed++;
            }
        }
        System.out.println("Passed: " + passed + " of " + marks.length);
    }
}
`,
    require: [{ pattern: 'for\\s*\\(\\s*int\\s+\\w+\\s*:', message: 'Go through the array with a for-each loop.' }],
    tests: [
      { name: 'Three of five', stdin: '5\n7 3 5 9 2\n', expected: 'Passed: 3 of 5\n' },
      { name: 'None', stdin: '3\n1 2 4\n', expected: 'Passed: 0 of 3\n' },
      { name: 'All', stdin: '2\n5 10\n', expected: 'Passed: 2 of 2\n' },
    ],
  },
  {
    id: 'arrays-5',
    type: 'quiz',
    title: 'Valid indexes',
    prompt: 'Given `int[] data = new int[10];`, what is the index of the last element?',
    options: ['`10`', '`9`', '`11`', '`data.length`'],
    answer: 1,
    explanation: 'Indexes go from 0 to `length - 1`. With 10 elements, the last one is 9; `data[10]` throws an exception.',
  },
  {
    id: 'arrays-6',
    type: 'quiz',
    title: 'Default values',
    prompt: 'What does this code print?\n\n```java\nString[] names = new String[3];\nSystem.out.println(names[1]);\n```',
    options: ['An empty line', '`null`', '`0`', 'It throws an exception'],
    answer: 1,
    explanation: 'The elements of an array of objects are initialised to `null`: the array exists, but there is no `String` inside yet.',
  },
];
