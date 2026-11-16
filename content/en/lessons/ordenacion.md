A list of marks, a ranking, a phone book: sorted data is easier to read and, as you saw with binary search, much faster to look up. **Sorting** is one of the most studied problems in computing. Day to day you will use the method Java provides, but it is worth knowing how to write a couple of simple algorithms by hand: it is a classic exercise and it teaches you to think with arrays.

## Swapping two elements

All sorting algorithms are based on the same operation: **swapping** two elements of the array. You need an auxiliary variable so as not to lose a value along the way:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] data = {10, 20, 30};

        int aux = data[0];
        data[0] = data[2];
        data[2] = aux;

        System.out.println(data[0] + " " + data[1] + " " + data[2]);
    }
}
```

## Bubble sort

The idea of **bubble sort**: go through the array comparing each element with the **next** one and, if they are in the wrong order, swap them. On each pass the largest value "floats" to the end, like a bubble. It is repeated until everything is sorted.

With `{5, 2, 8, 1}`, the first pass does this:

| Comparison | Swap? | Array |
| --- | --- | --- |
| 5 and 2 | Yes | `2 5 8 1` |
| 5 and 8 | No | `2 5 8 1` |
| 8 and 1 | Yes | `2 5 1 8` |

The 8 is already in its place. The second pass will place the 5, and so on.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] data = {5, 2, 8, 1, 9, 3};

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
```

Two details about the limits:

- The inner loop goes up to `length - 1` because it compares `data[i]` with `data[i + 1]`: if `i` reached the last index, `i + 1` would go outside the array.
- `pass` is also subtracted because the last elements are already in place and there is no need to look at them again.

## Selection sort

**Selection sort** reasons differently: it finds the **smallest** element of the whole array and puts it in the first position; then it finds the smallest of what is left and puts it in the second; and so on until the end.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] data = {5, 2, 8, 1, 9, 3};

        for (int i = 0; i < data.length - 1; i++) {
            int minPos = i;
            for (int j = i + 1; j < data.length; j++) {
                if (data[j] < data[minPos]) {
                    minPos = j;
                }
            }

            int aux = data[i];
            data[i] = data[minPos];
            data[minPos] = aux;
        }

        for (int d : data) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
```

The inner loop is the "position of the minimum" algorithm you already know, applied to the part of the array still to be sorted. It makes far fewer swaps than bubble sort: one per pass.

## Descending order

To sort from largest to smallest you just **reverse the comparison**: in bubble sort, swap when `data[i] < data[i + 1]`; in selection sort, look for the maximum instead of the minimum.

## Sorting texts

`String`s are not compared with `<` or `>`, but with `compareTo`, which returns a negative number if the first text comes first in alphabetical order:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] names = {"Marta", "Ana", "Zoe", "Luis"};

        for (int pass = 0; pass < names.length - 1; pass++) {
            for (int i = 0; i < names.length - 1 - pass; i++) {
                if (names[i].compareTo(names[i + 1]) > 0) {
                    String aux = names[i];
                    names[i] = names[i + 1];
                    names[i + 1] = aux;
                }
            }
        }

        System.out.println(String.join(", ", names));
    }
}
```

`compareTo` distinguishes uppercase from lowercase (all uppercase letters come before lowercase ones); to ignore that there is `compareToIgnoreCase`.

## In practice: Arrays.sort

Bubble and selection sort are easy to understand but **slow**: with twice as much data they take four times as long. For a million elements they would make around a trillion comparisons. Professional algorithms (quicksort, mergesort) do the same job in about twenty million.

You don't have to program them: they are already in the library. The static method **`Arrays.sort`** sorts an array from smallest to largest:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] data = {5, 2, 8, 1, 9, 3};
        String[] names = {"Marta", "Ana", "Zoe", "Luis"};

        Arrays.sort(data);
        Arrays.sort(names);

        System.out.println(Arrays.toString(data));
        System.out.println(Arrays.toString(names));
    }
}
```

`Arrays.sort` **changes the array itself** (it doesn't return a copy), and `Arrays.toString` turns it into a text ready to print. The `Arrays` class has its own lesson a little later.

| | Bubble / selection | `Arrays.sort` |
| --- | --- | --- |
| When? | To learn, in exercises and exams | In any real program |
| Speed | Slow with lots of data | Very fast |
| Code | You write it | One line |

> **Watch out:** In bubble sort, the typical mistake is letting `i + 1` go outside the array. If an `ArrayIndexOutOfBoundsException` appears, check the limit of the inner loop: it has to be `length - 1`, not `length`.

> **Moka:** Knowing how to write a bubble sort won't make you a better programmer on its own; knowing **why** it is slow will. Choosing the right algorithm matters more than writing fast.
