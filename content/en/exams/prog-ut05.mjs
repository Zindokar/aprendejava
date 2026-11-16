import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 5 exam · Arrays and strings',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Given `int[] a = new int[6];`, what happens when `a[6] = 1;` runs?',
      options: ['A 1 is stored in the last element', 'The array grows automatically', 'An `ArrayIndexOutOfBoundsException` is thrown', 'It doesn\'t compile'],
      answer: 2,
      explanation: 'Valid indexes go from 0 to 5. The compiler doesn\'t detect it; it fails at run time.',
    },
    {
      id: 'q2',
      prompt: 'What does this code print?\n\n```java\nint[] a = {3, 6, 9};\nint[] b = a;\nb[1] = 0;\nSystem.out.println(a[1]);\n```',
      options: ['`6`', '`0`', '`3`', '`9`'],
      answer: 1,
      explanation: '`b = a` copies the reference: `a` and `b` are the same array.',
    },
    {
      id: 'q3',
      prompt: 'What does this code print?\n\n```java\nint[] data = {4, 8, 15, 16};\nint total = 0;\nfor (int i = 0; i < data.length; i += 2) {\n    total += data[i];\n}\nSystem.out.println(total);\n```',
      options: ['`43`', '`19`', '`24`', '`12`'],
      answer: 1,
      explanation: 'The loop visits indexes 0 and 2: 4 + 15 = 19.',
    },
    {
      id: 'q4',
      prompt: 'What is the difference between `data.length` (array) and `text.length()` (String)?',
      options: [
        'None: they can be used interchangeably',
        'In arrays `length` is an attribute, without parentheses; in `String`, `length()` is a method',
        '`length` counts from 0 and `length()` from 1',
        '`length()` only exists in arrays',
      ],
      answer: 1,
      explanation: 'It is an irregularity of the language you have to remember: `array.length` and `text.length()`.',
    },
    {
      id: 'q5',
      prompt: 'In linear search, what is returned by convention when the value isn\'t in the array?',
      options: ['`0`', '`-1`', '`null`', 'The size of the array'],
      answer: 1,
      explanation: '`-1` can\'t be a valid index, so it is used to mean "not found". `0` would be ambiguous: it is the first position.',
    },
    {
      id: 'q6',
      prompt: 'In bubble sort from smallest to largest, what is guaranteed after the **first pass**?',
      options: ['That the array is sorted', 'That the smallest element is at the beginning', 'That the largest element is at the end', 'Nothing'],
      answer: 2,
      explanation: 'On each pass the largest of the remaining elements "floats" to its final position at the end.',
    },
    {
      id: 'q7',
      prompt: 'Given `int[][] m = new int[3][5];`, how many elements does it have in total and which is the last one?',
      options: ['8 elements; `m[3][5]`', '15 elements; `m[2][4]`', '15 elements; `m[3][5]`', '8 elements; `m[2][4]`'],
      answer: 1,
      explanation: '3 rows × 5 columns = 15. The indexes go up to `rows - 1` and `columns - 1`.',
    },
    {
      id: 'q8',
      prompt: 'What does `int[] c = Arrays.copyOf(a, a.length);` do?',
      options: [
        'It makes `c` and `a` the same array',
        'It creates a new, independent array with the same values as `a`',
        'It sorts `a` and stores it in `c`',
        'It empties the array `a`',
      ],
      answer: 1,
      explanation: '`copyOf` creates a copy: changing `c` doesn\'t affect `a`.',
    },
    {
      id: 'q9',
      prompt: 'What does `System.out.println((char) (\'A\' + 2));` print?',
      options: ['`A2`', '`67`', '`C`', '`B`'],
      answer: 2,
      explanation: 'The code of `A` plus 2 is the code of `C`; the cast to `char` shows it as a letter.',
    },
    {
      id: 'q10',
      prompt: 'Which of these texts matches the pattern `\\d{2}-[a-z]+`?',
      options: ['`5-abc`', '`12-ABC`', '`12-`', '`12-xyz`'],
      answer: 3,
      explanation: 'You need exactly two digits, a dash and one or more lowercase letters.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut05-p1',
      title: 'Problem 1 · Above the average',
      prompt:
        'The input starts with the number of marks (at least one) and continues with the marks, which are integers. Print the **average** with two decimals and, on the next line, the marks that are **strictly above** the average, in the same order they arrived and separated by a space. If there are none, leave that line empty.\n\nFor the input:\n\n```text\n5\n4 9 6 3 8\n```\n\nthe output is:\n\n```text\nAverage: 6.00\n9 8\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int amount = keyboard.nextInt();
        int[] marks = new int[amount];
        int sum = 0;
        for (int i = 0; i < amount; i++) {
            marks[i] = keyboard.nextInt();
            sum += marks[i];
        }
        double average = (double) sum / amount;
        System.out.printf("Average: %.2f%n", average);
        StringBuilder sb = new StringBuilder();
        for (int mark : marks) {
            if (mark > average) {
                sb.append(mark).append(" ");
            }
        }
        System.out.println(sb.toString().trim());
    }
}
`,
      tests: [
        { name: 'Example from the task', stdin: '5\n4 9 6 3 8\n', expected: 'Average: 6.00\n9 8\n' },
        { name: 'All equal', stdin: '3\n7 7 7\n', expected: 'Average: 7.00\n\n' },
        { name: 'Average with decimals', stdin: '4\n1 2 3 5\n', expected: 'Average: 2.75\n3 5\n' },
      ],
    },
    {
      id: 'exam-prog-ut05-p2',
      title: 'Problem 2 · Diagonals',
      prompt:
        'The input starts with an integer `n` and continues with the `n` × `n` values of a square matrix, row by row. Print the sum of the **main diagonal** (from top left to bottom right) and that of the **secondary diagonal** (from top right to bottom left).\n\nFor the input:\n\n```text\n3\n1 2 3\n4 5 6\n7 8 9\n```\n\nthe output is:\n\n```text\nMain: 15\nSecondary: 15\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int[][] m = new int[n][n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                m[r][c] = keyboard.nextInt();
            }
        }
        int mainSum = 0;
        int secondary = 0;
        for (int i = 0; i < n; i++) {
            mainSum += m[i][i];
            secondary += m[i][n - 1 - i];
        }
        System.out.println("Main: " + mainSum);
        System.out.println("Secondary: " + secondary);
    }
}
`,
      tests: [
        { name: 'Example from the task', stdin: '3\n1 2 3\n4 5 6\n7 8 9\n', expected: 'Main: 15\nSecondary: 15\n' },
        { name: '2 x 2 matrix', stdin: '2\n1 2\n3 4\n', expected: 'Main: 5\nSecondary: 5\n' },
        { name: 'Different diagonals', stdin: '3\n2 0 1\n0 3 0\n5 0 4\n', expected: 'Main: 9\nSecondary: 9\n' },
        { name: '1 x 1 matrix', stdin: '1\n7\n', expected: 'Main: 7\nSecondary: 7\n' },
        { name: 'Four by four', stdin: '4\n1 0 0 2\n0 1 2 0\n0 2 1 0\n3 0 0 1\n', expected: 'Main: 4\nSecondary: 9\n' },
      ],
    },
  ],
};
