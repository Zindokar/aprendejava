import { java } from '../../_helpers.mjs';

const readArray = java`
import java.util.Arrays;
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

const header = `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }
`;

export default [
  {
    id: 'clasearrays-1',
    type: 'code',
    title: 'Printing it properly',
    prompt:
      'The program already reads the array `data`. Print it with `Arrays.toString`, sort it with `Arrays.sort` and print it again.\n\nFor the input:\n\n```text\n4\n8 3 5 1\n```\n\nthe output is:\n\n```text\n[8, 3, 5, 1]\n[1, 3, 5, 8]\n```',
    starter: readArray,
    hint: 'Three lines: `System.out.println(Arrays.toString(data));`, `Arrays.sort(data);` and the `println` again.',
    solution: `${header}        System.out.println(Arrays.toString(data));
        Arrays.sort(data);
        System.out.println(Arrays.toString(data));
    }
}
`,
    require: [
      { pattern: 'Arrays\\s*\\.\\s*toString', message: 'Use `Arrays.toString`.' },
      { pattern: 'Arrays\\s*\\.\\s*sort', message: 'Use `Arrays.sort`.' },
    ],
    tests: [
      { name: 'Four numbers', stdin: '4\n8 3 5 1\n', expected: '[8, 3, 5, 1]\n[1, 3, 5, 8]\n' },
      { name: 'One number', stdin: '1\n4\n', expected: '[4]\n[4]\n' },
    ],
  },
  {
    id: 'clasearrays-2',
    type: 'code',
    title: 'Sorting without losing the original',
    prompt:
      'The program wants to show the data **sorted** and then **as it arrived**, but `sorted = data` doesn\'t create a copy and sorting spoils the original. Fix it with `Arrays.copyOf`.\n\nFor the input:\n\n```text\n4\n8 3 5 1\n```\n\nthe output is:\n\n```text\nSorted: [1, 3, 5, 8]\nOriginal: [8, 3, 5, 1]\n```',
    starter: `${header}
        int[] sorted = data;
        Arrays.sort(sorted);

        System.out.println("Sorted: " + Arrays.toString(sorted));
        System.out.println("Original: " + Arrays.toString(data));
    }
}
`,
    hint: '`int[] sorted = Arrays.copyOf(data, data.length);`',
    solution: `${header}
        int[] sorted = Arrays.copyOf(data, data.length);
        Arrays.sort(sorted);

        System.out.println("Sorted: " + Arrays.toString(sorted));
        System.out.println("Original: " + Arrays.toString(data));
    }
}
`,
    require: [{ pattern: 'Arrays\\s*\\.\\s*copyOf|\\.\\s*clone\\s*\\(', message: 'Create a copy with `Arrays.copyOf` (or `clone`).' }],
    tests: [
      { name: 'The original is kept', stdin: '4\n8 3 5 1\n', expected: 'Sorted: [1, 3, 5, 8]\nOriginal: [8, 3, 5, 1]\n' },
      { name: 'Another case', stdin: '3\n2 9 4\n', expected: 'Sorted: [2, 4, 9]\nOriginal: [2, 9, 4]\n' },
    ],
  },
  {
    id: 'clasearrays-3',
    type: 'code',
    title: 'Making room',
    prompt:
      'The program reads the array `data` and, after it, one more number. Create an array with **one more position** containing the previous data and, at the end, the new number. Print it.\n\nFor the input:\n\n```text\n3\n10 20 30\n40\n```\n\nthe output is:\n\n```text\n[10, 20, 30, 40]\n```',
    starter: `${header}        int extra = keyboard.nextInt();

    }
}
`,
    hint: '`data = Arrays.copyOf(data, data.length + 1);` and then store `extra` in the last position.',
    solution: `${header}        int extra = keyboard.nextInt();
        data = Arrays.copyOf(data, data.length + 1);
        data[data.length - 1] = extra;
        System.out.println(Arrays.toString(data));
    }
}
`,
    tests: [
      { name: 'Adding to three', stdin: '3\n10 20 30\n40\n', expected: '[10, 20, 30, 40]\n' },
      { name: 'Adding to one', stdin: '1\n5\n6\n', expected: '[5, 6]\n' },
    ],
  },
  {
    id: 'clasearrays-4',
    type: 'code',
    title: 'Are they equal?',
    prompt:
      'The input contains two arrays, each one preceded by its size. Say whether they have **the same contents**.\n\nFor the input:\n\n```text\n3\n1 2 3\n3\n1 2 3\n```\n\nthe output is:\n\n```text\nEqual\n```\n\nOtherwise print `Different`.',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] a = new int[keyboard.nextInt()];
        for (int i = 0; i < a.length; i++) {
            a[i] = keyboard.nextInt();
        }
        int[] b = new int[keyboard.nextInt()];
        for (int i = 0; i < b.length; i++) {
            b[i] = keyboard.nextInt();
        }

    }
}
`,
    hint: '`a == b` compares references. Use `Arrays.equals(a, b)`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] a = new int[keyboard.nextInt()];
        for (int i = 0; i < a.length; i++) {
            a[i] = keyboard.nextInt();
        }
        int[] b = new int[keyboard.nextInt()];
        for (int i = 0; i < b.length; i++) {
            b[i] = keyboard.nextInt();
        }
        System.out.println(Arrays.equals(a, b) ? "Equal" : "Different");
    }
}
`,
    tests: [
      { name: 'Same contents', stdin: '3\n1 2 3\n3\n1 2 3\n', expected: 'Equal\n' },
      { name: 'Different order', stdin: '3\n1 2 3\n3\n3 2 1\n', expected: 'Different\n' },
      { name: 'Different size', stdin: '2\n1 2\n3\n1 2 3\n', expected: 'Different\n' },
    ],
  },
  {
    id: 'clasearrays-5',
    type: 'quiz',
    title: 'Copy or alias',
    prompt: 'What does this code print?\n\n```java\nint[] a = {1, 2, 3};\nint[] b = Arrays.copyOf(a, a.length);\nb[0] = 50;\nSystem.out.println(a[0]);\n```',
    options: ['`50`', '`1`', '`0`', 'It throws an exception'],
    answer: 1,
    explanation: '`copyOf` creates a new, independent array: changing the copy doesn\'t affect the original.',
  },
  {
    id: 'clasearrays-6',
    type: 'quiz',
    title: 'Enlarging with copyOf',
    prompt: 'What does `b` contain after `int[] b = Arrays.copyOf(new int[] {4, 5}, 4);`?',
    options: ['`[4, 5]`', '`[4, 5, 0, 0]`', '`[4, 5, 4, 5]`', 'It gives an error because 4 is greater than the size'],
    answer: 1,
    explanation: 'If the requested size is larger, the new positions are filled with the default value of the type (0 for `int`).',
  },
];
