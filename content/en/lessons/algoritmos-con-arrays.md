Having the data in an array lets you ask it questions: which one is the largest? What do they add up to? Is this value there? At what position? The answers are always variations of the patterns you learnt with loops, now applied to the elements of an array. They are **algorithms** every programmer knows by heart.

## Adding up and calculating the average

An accumulator and a traversal:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {7, 4, 9, 6, 8};
        int sum = 0;

        for (int mark : marks) {
            sum += mark;
        }

        double average = (double) sum / marks.length;
        System.out.println("Sum: " + sum);
        System.out.printf("Average: %.2f%n", average);
    }
}
```

## Maximum and minimum

You take the **first element** as the candidate and compare it with the rest:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] temperatures = {-3, -8, -1, -12, -5};

        int highest = temperatures[0];
        for (int i = 1; i < temperatures.length; i++) {
            if (temperatures[i] > highest) {
                highest = temperatures[i];
            }
        }

        System.out.println("Highest: " + highest);
    }
}
```

If you care about **where** the maximum is and not just its value, store the **index** instead of the value:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] cities = {"Soria", "Seville", "Bilbao", "Cordoba"};
        int[] temperatures = {22, 38, 25, 41};

        int position = 0;
        for (int i = 1; i < temperatures.length; i++) {
            if (temperatures[i] > temperatures[position]) {
                position = i;
            }
        }

        System.out.println("The hottest: " + cities[position] + " (" + temperatures[position] + ")");
    }
}
```

Two arrays that share an index (city `i` and its temperature `i`) are called **parallel arrays**. They are a useful workaround until you learn to create your own classes.

## Counting

How many elements meet a condition? A counter inside the traversal:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] ages = {15, 22, 17, 30, 18, 12};
        int adults = 0;

        for (int age : ages) {
            if (age >= 18) {
                adults++;
            }
        }

        System.out.println("Adults: " + adults);
    }
}
```

## Linear search

To find out whether a value is in the array (and where) you check the elements **one by one** until you find it. This is called **linear** or sequential **search**. The convention is to return the index, or **`-1` if it isn't there**:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] codes = {104, 250, 87, 311, 42};

        System.out.println(search(codes, 311));
        System.out.println(search(codes, 999));
    }

    static int search(int[] data, int target) {
        for (int i = 0; i < data.length; i++) {
            if (data[i] == target) {
                return i;        // found: stop searching
            }
        }
        return -1;               // went through everything without finding it
    }
}
```

The `return` inside the loop acts as a `break`: as soon as the value appears, there is no point in going on. The `return -1` can only go **after** the loop; a very common mistake is to put it in an `else` inside, so that the method gives up after looking only at the first element.

To search for texts, remember to compare with `equals`:

```java
if (names[i].equals(target)) { ... }
```

## Binary search

If the array is **sorted**, you can search much, much faster. It is what you do when looking up a word in a dictionary: you open it in the middle, check whether the word comes before or after and discard the other half. And repeat.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] sorted = {3, 8, 15, 21, 34, 47, 52, 68, 79, 90};

        System.out.println(binarySearch(sorted, 52));
        System.out.println(binarySearch(sorted, 50));
    }

    static int binarySearch(int[] data, int target) {
        int left = 0;
        int right = data.length - 1;

        while (left <= right) {
            int middle = (left + right) / 2;

            if (data[middle] == target) {
                return middle;
            } else if (data[middle] < target) {
                left = middle + 1;     // it is in the right half
            } else {
                right = middle - 1;    // it is in the left half
            }
        }
        return -1;
    }
}
```

Each step discards half of what is left. The difference in speed is huge:

| Elements | Linear search (worst case) | Binary search (worst case) |
| --- | --- | --- |
| 100 | 100 comparisons | 7 |
| 1,000,000 | 1,000,000 | 20 |
| 1,000,000,000 | 1,000,000,000 | 30 |

> **Watch out:** Binary search **only works if the array is sorted**. On unsorted data it gives wrong results without warning.

## Checking whether all or any meet something

Two flag patterns that are easily confused:

- **Does any meet it?** You start by assuming not (`false`) and change it to `true` when you find one.
- **Do all meet it?** You start by assuming yes (`true`) and change it to `false` when you find one that **doesn't**.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {7, 5, 9, 6};

        boolean allPassed = true;
        for (int mark : marks) {
            if (mark < 5) {
                allPassed = false;
                break;
            }
        }

        System.out.println(allPassed ? "Everyone passes" : "Someone failed");
    }
}
```

> **Moka:** Sum, maximum, counting, search. Before writing code, ask yourself which of these algorithms you need: nine out of ten array problems are one of them, or two combined.
