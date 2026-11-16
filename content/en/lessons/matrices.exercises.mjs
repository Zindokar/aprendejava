import { java } from '../../_helpers.mjs';

const readMatrix = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int rows = keyboard.nextInt();
        int columns = keyboard.nextInt();
        int[][] m = new int[rows][columns];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) {
                m[r][c] = keyboard.nextInt();
            }
        }

    }
}
`;

const read = `
        Scanner keyboard = new Scanner(System.in);
        int rows = keyboard.nextInt();
        int columns = keyboard.nextInt();
        int[][] m = new int[rows][columns];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) {
                m[r][c] = keyboard.nextInt();
            }
        }
`;

export default [
  {
    id: 'matrices-1',
    type: 'code',
    title: 'The sum of everything',
    prompt:
      'The program already reads a matrix `m` (first the number of rows and columns, then the values). Calculate and print the **sum of all** its elements.\n\nFor the input:\n\n```text\n2 3\n1 2 3\n4 5 6\n```\n\nthe output is:\n\n```text\nSum: 21\n```',
    starter: readMatrix,
    hint: 'Two nested loops and an accumulator declared **before** both of them.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${read}
        int sum = 0;
        for (int r = 0; r < m.length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                sum += m[r][c];
            }
        }
        System.out.println("Sum: " + sum);
    }
}
`,
    tests: [
      { name: '2 x 3 matrix', stdin: '2 3\n1 2 3\n4 5 6\n', expected: 'Sum: 21\n' },
      { name: '1 x 1 matrix', stdin: '1 1\n7\n', expected: 'Sum: 7\n' },
      { name: 'With negatives', stdin: '2 2\n-1 -2\n3 4\n', expected: 'Sum: 4\n' },
    ],
  },
  {
    id: 'matrices-2',
    type: 'code',
    title: 'Sum of each row',
    prompt:
      'The program already reads the matrix `m`. Print the sum of **each row**, one per line.\n\nFor the input:\n\n```text\n3 2\n1 2\n3 4\n5 6\n```\n\nthe output is:\n\n```text\nRow 0: 3\nRow 1: 7\nRow 2: 11\n```',
    starter: readMatrix,
    hint: 'The accumulator is declared **inside** the row loop, so that it starts at 0 on each one.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${read}
        for (int r = 0; r < m.length; r++) {
            int sum = 0;
            for (int c = 0; c < m[r].length; c++) {
                sum += m[r][c];
            }
            System.out.println("Row " + r + ": " + sum);
        }
    }
}
`,
    tests: [
      { name: '3 x 2 matrix', stdin: '3 2\n1 2\n3 4\n5 6\n', expected: 'Row 0: 3\nRow 1: 7\nRow 2: 11\n' },
      { name: 'One row', stdin: '1 4\n5 5 5 5\n', expected: 'Row 0: 20\n' },
    ],
  },
  {
    id: 'matrices-3',
    type: 'code',
    title: 'Sum of each column',
    prompt:
      'The program already reads the matrix `m`. Print the sum of **each column**, one per line.\n\nFor the input:\n\n```text\n3 2\n1 2\n3 4\n5 6\n```\n\nthe output is:\n\n```text\nColumn 0: 9\nColumn 1: 12\n```',
    starter: readMatrix,
    hint: 'Swap the loops: the outer one goes through the columns and the inner one through the rows. The access is still `m[r][c]`.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${read}
        for (int c = 0; c < columns; c++) {
            int sum = 0;
            for (int r = 0; r < rows; r++) {
                sum += m[r][c];
            }
            System.out.println("Column " + c + ": " + sum);
        }
    }
}
`,
    tests: [
      { name: '3 x 2 matrix', stdin: '3 2\n1 2\n3 4\n5 6\n', expected: 'Column 0: 9\nColumn 1: 12\n' },
      { name: 'One column', stdin: '3 1\n4\n5\n6\n', expected: 'Column 0: 15\n' },
      { name: '2 x 3 matrix', stdin: '2 3\n1 2 3\n4 5 6\n', expected: 'Column 0: 5\nColumn 1: 7\nColumn 2: 9\n' },
    ],
  },
  {
    id: 'matrices-4',
    type: 'code',
    title: 'The identity matrix',
    prompt:
      'Read an integer `n`, create an `n` × `n` matrix with **ones on the main diagonal** and zeros everywhere else, and print it with the values separated by a space.\n\nFor the input `3`:\n\n```text\n1 0 0\n0 1 0\n0 0 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

    }
}
`,
    hint: 'When you create `new int[n][n]` everything is 0. You only have to set `m[i][i] = 1;` with a loop and then print with two loops.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int[][] m = new int[n][n];
        for (int i = 0; i < n; i++) {
            m[i][i] = 1;
        }
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                System.out.print(m[r][c] + " ");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: 'new\\s+int\\s*\\[[^\\]]*\\]\\s*\\[', message: 'Create a matrix with `new int[n][n]`.' }],
    tests: [
      { name: '3 x 3', stdin: '3\n', expected: '1 0 0\n0 1 0\n0 0 1\n' },
      { name: '1 x 1', stdin: '1\n', expected: '1\n' },
      { name: '4 x 4', stdin: '4\n', expected: '1 0 0 0\n0 1 0 0\n0 0 1 0\n0 0 0 1\n' },
    ],
  },
  {
    id: 'matrices-5',
    type: 'quiz',
    title: 'Two lengths',
    prompt: 'Given `int[][] m = new int[4][7];`, what are `m.length` and `m[0].length`?',
    options: ['`7` and `4`', '`4` and `7`', '`28` and `7`', '`4` and `4`'],
    answer: 1,
    explanation: '`m.length` is the number of rows (4) and `m[0].length`, the length of the first row, that is, the number of columns (7).',
  },
  {
    id: 'matrices-6',
    type: 'quiz',
    title: 'Row and column',
    prompt: 'What does this code print?\n\n```java\nint[][] m = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\nSystem.out.println(m[1][0] + m[0][2]);\n```',
    options: ['`5`', '`7`', '`9`', '`6`'],
    answer: 1,
    explanation: '`m[1][0]` is row 1, column 0 (the 4) and `m[0][2]` is row 0, column 2 (the 3). They add up to 7.',
  },
];
