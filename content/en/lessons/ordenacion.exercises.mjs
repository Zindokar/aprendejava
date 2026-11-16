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

        // Sort the array here

        for (int d : data) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`;

export default [
  {
    id: 'ordenacion-1',
    type: 'code',
    title: 'Swapping the ends',
    prompt:
      'The program reads an array. Swap its **first** element with its **last** one (it must work for any size) and print the result.\n\nFor the input:\n\n```text\n5\n1 2 3 4 5\n```\n\nthe output is:\n\n```text\n5 2 3 4 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }

        // Swap the first and the last here

        for (int d : data) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    hint: 'Three steps with an auxiliary variable: `int aux = data[0];`, `data[0] = data[data.length - 1];`, `data[data.length - 1] = aux;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }

        int aux = data[0];
        data[0] = data[data.length - 1];
        data[data.length - 1] = aux;

        for (int d : data) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    tests: [
      { name: 'Five elements', stdin: '5\n1 2 3 4 5\n', expected: '5 2 3 4 1\n' },
      { name: 'Two elements', stdin: '2\n7 9\n', expected: '9 7\n' },
      { name: 'One element', stdin: '1\n4\n', expected: '4\n' },
    ],
  },
  {
    id: 'ordenacion-2',
    type: 'code',
    title: 'Your own bubble sort',
    prompt:
      'Sort the array from **smallest to largest** by writing the algorithm yourself (bubble or selection sort), **without using** `Arrays.sort`.\n\nFor the input:\n\n```text\n6\n5 2 8 1 9 3\n```\n\nthe output is:\n\n```text\n1 2 3 5 8 9\n```',
    starter: readArray,
    hint: 'Two nested loops. In bubble sort, the inner one goes from 0 to `length - 1 - pass` and compares `data[i]` with `data[i + 1]`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }

        for (int pass = 0; pass < data.length - 1; pass++) {
            for (int i = 0; i < data.length - 1 - pass; i++) {
                if (data[i] > data[i + 1]) {
                    int aux = data[i];
                    data[i] = data[i + 1];
                    data[i + 1] = aux;
                }
            }
        }

        for (int d : data) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*(sort|parallelSort)|\\.\\s*sorted\\s*\\(|Collections', message: 'Write the algorithm yourself, without `Arrays.sort`.' }],
    tests: [
      { name: 'Six numbers', stdin: '6\n5 2 8 1 9 3\n', expected: '1 2 3 5 8 9\n' },
      { name: 'Already sorted', stdin: '4\n1 2 3 4\n', expected: '1 2 3 4\n' },
      { name: 'Backwards and with repeats', stdin: '5\n9 7 7 3 -1\n', expected: '-1 3 7 7 9\n' },
      { name: 'One element', stdin: '1\n5\n', expected: '5\n' },
    ],
  },
  {
    id: 'ordenacion-3',
    type: 'code',
    title: 'From largest to smallest',
    prompt:
      'Sort the array from **largest to smallest**, also without `Arrays.sort`.\n\nFor the input:\n\n```text\n5\n4 9 1 7 3\n```\n\nthe output is:\n\n```text\n9 7 4 3 1\n```',
    starter: readArray,
    hint: 'It is the same algorithm with the comparison reversed: swap when the one on the left is **smaller** than the one on the right.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] data = new int[keyboard.nextInt()];
        for (int i = 0; i < data.length; i++) {
            data[i] = keyboard.nextInt();
        }

        for (int i = 0; i < data.length - 1; i++) {
            int maxPos = i;
            for (int j = i + 1; j < data.length; j++) {
                if (data[j] > data[maxPos]) {
                    maxPos = j;
                }
            }
            int aux = data[i];
            data[i] = data[maxPos];
            data[maxPos] = aux;
        }

        for (int d : data) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*(sort|parallelSort)|\\.\\s*sorted\\s*\\(|Collections', message: 'Write the algorithm yourself, without `Arrays.sort`.' }],
    tests: [
      { name: 'Five numbers', stdin: '5\n4 9 1 7 3\n', expected: '9 7 4 3 1\n' },
      { name: 'With repeats', stdin: '4\n2 2 5 1\n', expected: '5 2 2 1\n' },
      { name: 'Already in descending order', stdin: '3\n3 2 1\n', expected: '3 2 1\n' },
    ],
  },
  {
    id: 'ordenacion-4',
    type: 'code',
    title: 'The podium',
    prompt:
      'The input is the scores of a competition (at least three). Sort them with `Arrays.sort` and print the **top three**, from highest to lowest.\n\nFor the input:\n\n```text\n6\n72 95 60 88 91 79\n```\n\nthe output is:\n\n```text\nGold: 95\nSilver: 91\nBronze: 88\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] points = new int[keyboard.nextInt()];
        for (int i = 0; i < points.length; i++) {
            points[i] = keyboard.nextInt();
        }

    }
}
`,
    hint: '`Arrays.sort(points)` sorts from smallest to largest: the top three end up in the **last** three positions.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] points = new int[keyboard.nextInt()];
        for (int i = 0; i < points.length; i++) {
            points[i] = keyboard.nextInt();
        }
        Arrays.sort(points);
        int n = points.length;
        System.out.println("Gold: " + points[n - 1]);
        System.out.println("Silver: " + points[n - 2]);
        System.out.println("Bronze: " + points[n - 3]);
    }
}
`,
    require: [{ pattern: 'Arrays\\s*\\.\\s*sort', message: 'Sort with `Arrays.sort`.' }],
    tests: [
      { name: 'Six competitors', stdin: '6\n72 95 60 88 91 79\n', expected: 'Gold: 95\nSilver: 91\nBronze: 88\n' },
      { name: 'Only three', stdin: '3\n10 30 20\n', expected: 'Gold: 30\nSilver: 20\nBronze: 10\n' },
    ],
  },
  {
    id: 'ordenacion-5',
    type: 'quiz',
    title: 'One bubble pass',
    prompt: 'After **a single** complete bubble sort pass (sorting from smallest to largest) on `{4, 1, 3, 9, 2}`, what does the array look like?',
    options: ['`1 3 4 2 9`', '`1 2 3 4 9`', '`1 4 3 2 9`', '`4 1 3 2 9`'],
    answer: 0,
    explanation: 'Comparisons: 4-1 (swap) → 1 4 3 9 2; 4-3 (swap) → 1 3 4 9 2; 4-9 (no); 9-2 (swap) → 1 3 4 2 9. The largest ends up at the end.',
  },
  {
    id: 'ordenacion-6',
    type: 'quiz',
    title: 'Arrays.sort',
    prompt: 'What does `Arrays.sort(data);` do?',
    options: [
      'It returns a sorted copy and leaves `data` as it was',
      'It sorts the array `data` itself, from smallest to largest',
      'It sorts the array from largest to smallest',
      'It only checks whether the array is sorted',
    ],
    answer: 1,
    explanation: 'It sorts *in place*: it changes the array it receives and returns nothing.',
  },
];
