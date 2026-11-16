import { java } from '../../_helpers.mjs';

const readArray = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }

    }
}
`;

export default [
  {
    id: 'algoritmos-1',
    type: 'code',
    title: 'Sum and average',
    prompt:
      'The program already reads the array `data` (first the amount and then the values). Calculate and print its **sum** and its **average** with two decimals.\n\nFor the input:\n\n```text\n4\n5 6 8 7\n```\n\nthe output is:\n\n```text\nSum: 26\nAverage: 6.50\n```',
    starter: readArray,
    hint: 'An accumulator in a for-each and then `(double) sum / data.length`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
        int sum = 0;
        for (int d : data) {
            sum += d;
        }
        System.out.println("Sum: " + sum);
        System.out.printf("Average: %.2f%n", (double) sum / data.length);
    }
}
`,
    tests: [
      { name: 'Four values', stdin: '4\n5 6 8 7\n', expected: 'Sum: 26\nAverage: 6.50\n' },
      { name: 'One value', stdin: '1\n9\n', expected: 'Sum: 9\nAverage: 9.00\n' },
      { name: 'With negatives', stdin: '3\n-3 4 0\n', expected: 'Sum: 1\nAverage: 0.33\n' },
    ],
  },
  {
    id: 'algoritmos-2',
    type: 'code',
    title: 'The maximum and its position',
    prompt:
      'The program already reads the array `data`. Print the **maximum value** and the **position** (index) where it first appears.\n\nFor the input:\n\n```text\n5\n4 9 2 9 7\n```\n\nthe output is:\n\n```text\nMaximum: 9\nPosition: 1\n```',
    starter: readArray,
    hint: 'Store the index of the candidate, starting at 0, and change it only when you find a value **strictly greater**.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
        int pos = 0;
        for (int i = 1; i < data.length; i++) {
            if (data[i] > data[pos]) {
                pos = i;
            }
        }
        System.out.println("Maximum: " + data[pos]);
        System.out.println("Position: " + pos);
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.|\\.\\s*stream\\s*\\(', message: 'Solve it with a loop, without the `Arrays` class or streams.' }],
    tests: [
      { name: 'Repeated maximum', stdin: '5\n4 9 2 9 7\n', expected: 'Maximum: 9\nPosition: 1\n' },
      { name: 'All negative', stdin: '3\n-5 -2 -9\n', expected: 'Maximum: -2\nPosition: 1\n' },
      { name: 'At the end', stdin: '4\n1 2 3 10\n', expected: 'Maximum: 10\nPosition: 3\n' },
    ],
  },
  {
    id: 'algoritmos-3',
    type: 'code',
    title: 'Linear search',
    prompt:
      'Define the method `static int search(int[] data, int target)`, which returns the **index** of the first occurrence of `target` in the array, or `-1` if it isn\'t there. `main` reads the array and then the value to search for.\n\nFor the input:\n\n```text\n5\n104 250 87 311 42\n311\n```\n\nthe output is:\n\n```text\nPosition: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
        int target = keyboard.nextInt();

        System.out.println("Position: " + search(data, target));
    }

    // Define the search method here

}
`,
    hint: 'Inside the loop, `return i;` as soon as you find it. The `return -1;` goes **after** the loop, not in an `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
        int target = keyboard.nextInt();

        System.out.println("Position: " + search(data, target));
    }

    static int search(int[] data, int target) {
        for (int i = 0; i < data.length; i++) {
            if (data[i] == target) {
                return i;
            }
        }
        return -1;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+search\\s*\\(\\s*int\\s*\\[\\s*\\]\\s*\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int search(int[] data, int target)`.' }],
    tests: [
      { name: 'It is in the array', stdin: '5\n104 250 87 311 42\n311\n', expected: 'Position: 3\n' },
      { name: 'It isn\'t there', stdin: '5\n104 250 87 311 42\n999\n', expected: 'Position: -1\n' },
      { name: 'It is the first', stdin: '3\n7 8 9\n7\n', expected: 'Position: 0\n' },
      { name: 'Repeated: the first occurrence', stdin: '4\n5 3 5 3\n3\n', expected: 'Position: 1\n' },
    ],
  },
  {
    id: 'algoritmos-4',
    type: 'code',
    title: 'Is it sorted?',
    prompt:
      'The program already reads the array `data`. Say whether its elements are in **increasing** order (each one greater than or equal to the previous one).\n\nFor the input:\n\n```text\n5\n1 3 3 8 12\n```\n\nthe output is:\n\n```text\nSorted\n```\n\nOtherwise print `Unsorted`.',
    starter: readArray,
    hint: 'It is a "do all meet it?": start with `boolean sorted = true;` and compare each element with the previous one, from `i = 1`. If one is smaller, set it to `false`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
        boolean sorted = true;
        for (int i = 1; i < data.length; i++) {
            if (data[i] < data[i - 1]) {
                sorted = false;
                break;
            }
        }
        System.out.println(sorted ? "Sorted" : "Unsorted");
    }
}
`,
    tests: [
      { name: 'Increasing with repeats', stdin: '5\n1 3 3 8 12\n', expected: 'Sorted\n' },
      { name: 'Unsorted at the end', stdin: '4\n1 2 3 0\n', expected: 'Unsorted\n' },
      { name: 'A single element', stdin: '1\n5\n', expected: 'Sorted\n' },
      { name: 'Decreasing', stdin: '3\n9 5 1\n', expected: 'Unsorted\n' },
    ],
  },
  {
    id: 'algoritmos-5',
    type: 'quiz',
    title: 'When binary search works',
    prompt: 'What condition does binary search need in order to work?',
    options: ['That the array has no repeated elements', 'That the array is sorted', 'That the array has an even number of elements', 'That the array is of integers'],
    answer: 1,
    explanation: 'Binary search discards half the array at each step because it knows which side the value must be on. That is only true if it is sorted.',
  },
  {
    id: 'algoritmos-6',
    type: 'quiz',
    title: 'The misplaced return',
    prompt:
      'What does `search(new int[] {4, 7, 9}, 9)` return with this method?\n\n```java\nstatic int search(int[] data, int target) {\n    for (int i = 0; i < data.length; i++) {\n        if (data[i] == target) {\n            return i;\n        } else {\n            return -1;\n        }\n    }\n    return -1;\n}\n```',
    options: ['`2`', '`-1`', '`0`', 'It throws an exception'],
    answer: 1,
    explanation: 'The `else` makes the method return -1 on the first lap if the first element doesn\'t match: it never gets to look at the others.',
  },
];
