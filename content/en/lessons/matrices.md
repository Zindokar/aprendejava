An array stores a row of data. But a lot of data has two dimensions: a chessboard, the marks of each student in each subject, the pixels of an image, a spreadsheet. For them there are **two-dimensional arrays**, or **matrices**.

## Rows and columns

A matrix is a table in which each element is identified by **two indexes**: first the **row**, then the **column**. Both start at 0.

```text
              column 0    column 1    column 2
   row 0          7           4           9
   row 1          6           8           5

   marks[1][2] is 5   (row 1, column 2)
```

## Declaring and creating

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] marks = new int[2][3];     // 2 rows, 3 columns

        marks[0][0] = 7;
        marks[1][2] = 5;

        System.out.println(marks[0][0]);
        System.out.println(marks[1][2]);
        System.out.println(marks[0][1]);   // default value: 0
    }
}
```

The type has two pairs of square brackets, `int[][]`. Just like with arrays, it can be created with the values already in place, one list in braces per row:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] marks = {
            {7, 4, 9},
            {6, 8, 5}
        };

        System.out.println(marks[1][0]);
    }
}
```

## A matrix is an array of arrays

In Java there are no "real" matrices: a matrix is **an array whose elements are arrays**. `marks` is an array of 2 elements, and each one (`marks[0]`, `marks[1]`) is an array of 3 integers. That's where the two lengths come from:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] marks = {
            {7, 4, 9},
            {6, 8, 5}
        };

        System.out.println(marks.length);      // number of rows
        System.out.println(marks[0].length);   // number of columns (of row 0)
    }
}
```

## Going through a matrix

Two dimensions, **two nested loops**: the outer one goes through the rows and the inner one through the columns of each row.

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] table = {
            {1, 2, 3, 4},
            {5, 6, 7, 8},
            {9, 10, 11, 12}
        };

        for (int row = 0; row < table.length; row++) {
            for (int col = 0; col < table[row].length; col++) {
                System.out.printf("%4d", table[row][col]);
            }
            System.out.println();
        }
    }
}
```

The limit of the inner loop is `table[row].length`: the length **of that row**. If you are only going to read, a double for-each also works:

```java
for (int[] row : table) {
    for (int value : row) {
        System.out.print(value + " ");
    }
    System.out.println();
}
```

## Adding up by rows and by columns

To process **row by row**, the accumulator is reset at the start of each row:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] marks = {
            {7, 4, 9},
            {6, 8, 5}
        };

        for (int row = 0; row < marks.length; row++) {
            int sum = 0;
            for (int col = 0; col < marks[row].length; col++) {
                sum += marks[row][col];
            }
            System.out.println("Student " + row + ": sum " + sum);
        }
    }
}
```

To process **column by column**, the loops are swapped: the outer one goes through the columns and the inner one through the rows.

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] marks = {
            {7, 4, 9},
            {6, 8, 5}
        };

        for (int col = 0; col < marks[0].length; col++) {
            int sum = 0;
            for (int row = 0; row < marks.length; row++) {
                sum += marks[row][col];
            }
            System.out.println("Subject " + col + ": sum " + sum);
        }
    }
}
```

In both cases the access is `marks[row][col]`: what changes is **which loop goes outside**.

> **Watch out:** The order of the indexes is always `[row][column]`. Mixing them up doesn't give a compile error: it gives an `ArrayIndexOutOfBoundsException` or, worse, wrong results if the matrix is square.

## Reading a matrix

```java-run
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

        System.out.println("Bottom right corner: " + m[rows - 1][columns - 1]);
    }
}
```
```stdin
2 3
1 2 3
4 5 6
```

## Square matrices and diagonals

A matrix with the same number of rows as columns is **square**. In it, it makes sense to talk about the **main diagonal**, made up of the elements whose row matches their column:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        int sum = 0;
        for (int i = 0; i < m.length; i++) {
            sum += m[i][i];
        }
        System.out.println("Main diagonal: " + sum);
    }
}
```

For the diagonal you don't need two loops: a single index that works as both row and column is enough.

## Rows of different lengths

Since each row is an independent array, the rows **don't have to be the same length**. It is an *irregular* (or jagged) *matrix*:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] triangle = {
            {1},
            {1, 1},
            {1, 2, 1},
            {1, 3, 3, 1}
        };

        for (int[] row : triangle) {
            for (int value : row) {
                System.out.print(value + " ");
            }
            System.out.println();
        }
    }
}
```

That's why it's a good idea to always use `m[row].length` in the inner loop, and not assume that all rows are the same.

> **Moka:** If you get tangled up with the indexes, draw the table on paper and write the row numbers on the left and the column numbers on top. Thirty seconds with a pencil save half an hour of debugging.
