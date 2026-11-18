Four exercises to practise the essentials of arrays: creating them, filling them with a loop, going through them to accumulate values and working with two-dimensional arrays.

## How they work

In almost all of them you will write **a method** that receives an array (or the data to create it) and returns a result. The `main` is already done: it reads the data from the input, calls your method and shows what it returns. You only have to complete the part marked with `// Your code here`.

> **Moka:** press **Run** before you start. The program compiles and shows a wrong result (zeros, an empty array...): that way you see what the `main` does and what is left for you.

## Recap: going through an array

There are two ways to go through an array. With a classic `for` you have the **position** of each element, and you need it if you are going to write to the array or look at the previous element. With an enhanced `for` (*for-each*) you get each **value** directly, and it is more convenient if you are only going to read:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] v = new int[4];          // four positions, from 0 to 3, all set to 0

        for (int i = 0; i < v.length; i++) {
            v[i] = i * 10;             // writing: you need the position
        }

        int sum = 0;
        for (int x : v) {              // reading: the value is enough
            sum += x;
        }

        System.out.println(Arrays.toString(v) + " add up to " + sum);
    }
}
```

`Arrays.toString(v)` turns the array into a text like `[0, 10, 20, 30]`: it is what the exercises use to show the arrays you return.

## Recap: two-dimensional arrays

A two-dimensional array is an array of rows, and each row is in turn an array. `mat.length` is the number of rows, and `mat[r].length` the number of columns of row `r`:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
        };

        for (int r = 0; r < mat.length; r++) {
            int rowSum = 0;
            for (int c = 0; c < mat[r].length; c++) {
                rowSum += mat[r][c];
            }
            System.out.println("Row " + r + ": " + rowSum);
        }
    }
}
```

> **Watch out:** in the exercises with decimals, both the input (`1.5`) and what `println` writes use a **decimal point**, because this version of the course runs with the US English regional settings.
