import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'arrays-basico-1',
    type: 'code',
    title: 'Initialising an array with an increment',
    prompt:
      'Complete the method `init(n, ini, inc)`: it has to return an array of `n` integers in which the first one is `ini` and each of the following is **the previous one plus `inc`**.\n\nThe `main` reads `n`, `ini` and `inc` and writes the array. For the input `5 3 2`:\n\n```text\n[3, 5, 7, 9, 11]\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static int[] init(int n, int ini, int inc) {
        int[] aux = new int[n]; // n will be the length of the array

        // Your code here

        return aux;
    }

    // No need to touch the main: it reads n, ini and inc and writes the array.
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int ini = keyboard.nextInt();
        int inc = keyboard.nextInt();
        System.out.println(Arrays.toString(init(n, ini, inc)));
    }
}
`,
    hint: 'Put `ini` in position 0. Then go through the array from position 1: each element is `aux[c - 1] + inc`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static int[] init(int n, int ini, int inc) {
        // We declare an array, the one we are going to return
        int[] aux = new int[n]; // n will be the length of the array

        aux[0] = ini; // The first value will be ini

        for (int c = 1; c < aux.length; c++) {
            // The rest get the increment inc,
            // so the previous one + increment
            aux[c] = aux[c - 1] + inc;
        }

        return aux; // We return the array
    }

    // No need to touch the main: it reads n, ini and inc and writes the array.
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int ini = keyboard.nextInt();
        int inc = keyboard.nextInt();
        System.out.println(Arrays.toString(init(n, ini, inc)));
    }
}
`,
    require: [{ pattern: '\\bfor\\b|\\bwhile\\b', message: 'Fill the array with a loop.' }],
    tests: [
      { name: 'Five numbers, 2 by 2', stdin: '5 3 2\n', expected: '[3, 5, 7, 9, 11]\n' },
      { name: 'Negative increment', stdin: '4 10 -3\n', expected: '[10, 7, 4, 1]\n' },
      { name: 'A single element', stdin: '1 7 100\n', expected: '[7]\n' },
      { name: 'Zero increment', stdin: '3 0 0\n', expected: '[0, 0, 0]\n' },
    ],
  },
  {
    id: 'arrays-basico-2',
    type: 'code',
    title: 'Adding up the columns of a matrix',
    prompt:
      'Complete the method `sum(mat)`: it receives a matrix of `float` and returns an array with **the sum of each column** (position 0, the sum of column 0; position 1, that of column 1...).\n\nThe `main` reads the number of rows and columns, then the values row by row, and writes the array. For the input:\n\n```text\n2 3\n1 2 3\n4 5 6\n```\n\nthe output is:\n\n```text\n[5.0, 7.0, 9.0]\n```\n\nDecimals in the input are written with a point (`1.5`).',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static float[] sum(float[][] mat) {
        // One position for each column of mat
        float[] aux = new float[mat[0].length];

        // Your code here

        return aux;
    }

    // No need to touch the main: it reads the matrix and writes the sums.
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int rows = keyboard.nextInt();
        int columns = keyboard.nextInt();
        float[][] mat = new float[rows][columns];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) {
                mat[r][c] = keyboard.nextFloat();
            }
        }
        System.out.println(Arrays.toString(sum(mat)));
    }
}
`,
    hint: 'Go through the matrix with two nested loops (rows and columns) and accumulate each value in the position of its column: `aux[col] += mat[row][col]`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    /*
     * aux will be the returned array; its size is the number of columns of mat.
     * We add to each position of aux according to the position in mat, so each
     * position of aux starts at 0 and we add the value of that column of mat
     * for every row mat has.
     */
    public static float[] sum(float[][] mat) {
        float[] aux = new float[mat[0].length];

        for (int row = 0; row < mat.length; row++) {
            for (int col = 0; col < mat[row].length; col++) {
                aux[col] += mat[row][col];
            }
        }

        return aux;
    }

    // No need to touch the main: it reads the matrix and writes the sums.
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int rows = keyboard.nextInt();
        int columns = keyboard.nextInt();
        float[][] mat = new float[rows][columns];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) {
                mat[r][c] = keyboard.nextFloat();
            }
        }
        System.out.println(Arrays.toString(sum(mat)));
    }
}
`,
    tests: [
      { name: '2 x 3 matrix', stdin: '2 3\n1 2 3\n4 5 6\n', expected: '[5.0, 7.0, 9.0]\n' },
      { name: 'With decimals and negatives', stdin: '3 2\n1.5 2\n-1 0.25\n4 4\n', expected: '[4.5, 6.25]\n' },
      { name: 'A single row', stdin: '1 4\n7 0 -2 3\n', expected: '[7.0, 0.0, -2.0, 3.0]\n' },
    ],
  },
  {
    id: 'arrays-basico-3',
    type: 'code',
    title: 'The mean of an array',
    prompt:
      'Complete the method `mean(v)`: it returns the **mean** of the values in the array (their sum divided by how many there are), as a `float`.\n\nThe `main` reads how many numbers there are and then the numbers. For the input:\n\n```text\n4\n1 2 3 4\n```\n\nthe output is:\n\n```text\n2.5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static float mean(int[] v) {
        float avg = 0;

        // Your code here

        return avg;
    }

    // No need to touch the main: it reads the numbers and writes their mean.
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = keyboard.nextInt();
        }
        System.out.println(mean(v));
    }
}
`,
    hint: 'Add up all the values with a `for (int each : v)` and, at the end, divide by `v.length`. As `avg` is a `float`, the division does not lose the decimals.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static float mean(int[] v) {
        float avg = 0;

        // We add up all the values of v
        for (int each : v) {
            avg += each;
        }

        // We divide by the number of values added
        avg /= v.length;

        return avg; // We return the mean
    }

    // No need to touch the main: it reads the numbers and writes their mean.
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = keyboard.nextInt();
        }
        System.out.println(mean(v));
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*stream|IntStream|\\.average\\s*\\(', message: 'Work out the mean yourself, adding up with a loop.' }],
    tests: [
      { name: 'Mean with decimals', stdin: '4\n1 2 3 4\n', expected: '2.5\n' },
      { name: 'A single number', stdin: '1\n5\n', expected: '5.0\n' },
      { name: 'With negatives', stdin: '3\n-2 2 7\n', expected: '2.3333333\n' },
      { name: 'Five numbers', stdin: '5\n10 20 30 40 50\n', expected: '30.0\n' },
    ],
  },
  {
    id: 'arrays-basico-4',
    type: 'code',
    title: 'Counting multiples in a matrix',
    prompt:
      'The program reads a matrix of integers and then an integer value. Complete the `main` so that it **counts how many elements of the matrix are multiples of that value** and shows it.\n\nThe input starts with the number of rows and columns, continues with the values row by row and ends with the value. For the input:\n\n```text\n2 3\n1 2 3\n4 5 6\n2\n```\n\nthe output is:\n\n```text\nThe number of array elements that are multiples of the value read is: 3\n```\n\nRemember that 0 is a multiple of any number.',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        // A two-dimensional array of int elements is read
        int rows = input.nextInt();
        int columns = input.nextInt();
        int[][] myArray = new int[rows][columns];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) {
                myArray[r][c] = input.nextInt();
            }
        }

        // An int value is read
        int value = input.nextInt();

        // We count how many elements of the array are multiples of the value read
        int count = 0;

        // Your code here

        System.out.println("The number of array elements that are multiples of the value read is: " + count);
    }
}
`,
    hint: 'A number is a multiple of `value` if the remainder of dividing it by `value` is 0: `number % value == 0`. Go through each row and, inside it, each value of the row.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        // A two-dimensional array of int elements is read
        int rows = input.nextInt();
        int columns = input.nextInt();
        int[][] myArray = new int[rows][columns];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) {
                myArray[r][c] = input.nextInt();
            }
        }

        // An int value is read
        int value = input.nextInt();

        // We count how many elements of the array are multiples of the value read
        int count = 0;

        // We go through the rows of the array
        for (int[] row : myArray) {
            // Each column holds the values
            for (int column : row) {
                // If it is a multiple of the value read, we increase the counter
                if (column % value == 0) {
                    count++;
                }
            }
        }

        System.out.println("The number of array elements that are multiples of the value read is: " + count);
    }
}
`,
    require: [{ pattern: '%', message: 'Use the `%` operator (the remainder of the division) to know whether a number is a multiple of another.' }],
    tests: [
      { name: 'Multiples of 2', stdin: '2 3\n1 2 3\n4 5 6\n2\n', expected: 'The number of array elements that are multiples of the value read is: 3\n' },
      { name: 'With 0 and negatives', stdin: '3 3\n3 0 -9\n7 12 5\n6 1 30\n3\n', expected: 'The number of array elements that are multiples of the value read is: 6\n' },
      { name: 'None', stdin: '1 4\n1 2 3 4\n7\n', expected: 'The number of array elements that are multiples of the value read is: 0\n' },
      { name: 'All (multiples of 1)', stdin: '2 2\n5 10\n15 20\n1\n', expected: 'The number of array elements that are multiples of the value read is: 4\n' },
    ],
  },
];
