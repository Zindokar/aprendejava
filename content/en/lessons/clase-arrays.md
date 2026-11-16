Printing, sorting, searching, comparing, copying... These operations are so common with arrays that Java comes with them already programmed in a utility class: **`Arrays`**, from the `java.util` package. All its methods are static and receive the array as an argument.

## Printing an array

If you print an array directly, you don't see its elements:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] data = {5, 2, 8};

        System.out.println(data);
        System.out.println(Arrays.toString(data));

        int[][] matrix = {{1, 2}, {3, 4}};
        System.out.println(Arrays.deepToString(matrix));
    }
}
```

The first line shows something like `[I@1b6d3586`: the type of the array and an internal code, not its contents. `Arrays.toString` turns it into readable text, and `Arrays.deepToString` does the same with matrices. They are essential for debugging.

## The most used methods

| Method | What it does |
| --- | --- |
| `Arrays.toString(a)` | Returns the array as text: `[5, 2, 8]` |
| `Arrays.sort(a)` | Sorts the array from smallest to largest (it changes it) |
| `Arrays.fill(a, value)` | Fills the whole array with that value |
| `Arrays.equals(a, b)` | `true` if they have the same elements in the same order |
| `Arrays.copyOf(a, n)` | Returns a **copy** with `n` elements |
| `Arrays.copyOfRange(a, from, to)` | Copy of a piece (`to` not included) |
| `Arrays.binarySearch(a, value)` | Binary search; the array **must be sorted** |

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] data = new int[5];
        Arrays.fill(data, 7);
        System.out.println(Arrays.toString(data));

        int[] marks = {6, 3, 9, 1, 8};
        Arrays.sort(marks);
        System.out.println(Arrays.toString(marks));

        System.out.println(Arrays.binarySearch(marks, 8));
    }
}
```

## Comparing arrays

An array is an object, so `==` compares **references**: it only tells you whether they are the same array. To compare the contents there is `Arrays.equals`:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = {1, 2, 3};

        System.out.println(a == b);
        System.out.println(Arrays.equals(a, b));
    }
}
```

## Copying an array

You already know that `b = a` **doesn't copy** the array: it copies the reference, and both variables share the data. To have an **independent** array you have to create another one and copy the elements. `Arrays.copyOf` does it in one line:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] original = {1, 2, 3};

        int[] alias = original;                                  // the same array
        int[] copy = Arrays.copyOf(original, original.length);   // another array

        alias[0] = 99;
        copy[1] = 77;

        System.out.println(Arrays.toString(original));
        System.out.println(Arrays.toString(copy));
    }
}
```

The change made through `alias` affects `original`; the one made in `copy` doesn't. There is also `original.clone()`, which does the same, and you can always copy by hand with a loop.

## Changing the size

An array can't grow, but `copyOf` lets you create a **bigger copy** (the new positions are filled with the default value) or a smaller one (it is trimmed). By reassigning the variable you get the effect of "enlarging" the array:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] data = {1, 2, 3};

        data = Arrays.copyOf(data, 5);     // it now has 5 positions
        data[3] = 4;
        data[4] = 5;
        System.out.println(Arrays.toString(data));

        int[] first = Arrays.copyOf(data, 2);
        int[] middle = Arrays.copyOfRange(data, 1, 4);
        System.out.println(Arrays.toString(first));
        System.out.println(Arrays.toString(middle));
    }
}
```

That is how the dynamic lists (`ArrayList`) you'll see in the unit on collections work inside: when they run out of room, they create a bigger array and copy the data.

## Shallow copy

In an array of **objects** (or in a matrix), `copyOf` copies the **references**, not the objects. The copy is a new array, but its slots point to the same objects as the original. This is called a **shallow copy**:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[][] original = {{1, 2}, {3, 4}};
        int[][] copy = Arrays.copyOf(original, original.length);

        copy[0][0] = 99;     // both share row 0

        System.out.println(Arrays.deepToString(original));
    }
}
```

To really copy a matrix you have to copy **each row**:

```java
int[][] copy = new int[original.length][];
for (int i = 0; i < original.length; i++) {
    copy[i] = Arrays.copyOf(original[i], original[i].length);
}
```

> **Watch out:** `Arrays.binarySearch` on an unsorted array gives no warning: it returns any result. Sort first with `Arrays.sort`.

> **Moka:** A general rule of the Java library: classes whose name is a plural (`Arrays`, `Collections`, `Files`, `Objects`) are toolboxes with static methods for working with what their singular name says.
