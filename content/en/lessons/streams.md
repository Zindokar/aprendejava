Many loops over collections repeat the same scheme: go through, keep some elements, transform them and accumulate a result. The **Stream API**, combined with the lambdas from unit 7, lets you write those operations as a **chain of steps**, saying *what* you want instead of *how* to go through it.

## From loop to stream

Calculating the sum of the squares of the even numbers, with a loop:

```java
int sum = 0;
for (int n : numbers) {
    if (n % 2 == 0) {
        sum += n * n;
    }
}
```

With a stream:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);

        int sum = numbers.stream()
                .filter(n -> n % 2 == 0)      // keep the even ones
                .mapToInt(n -> n * n)         // turn them into their square
                .sum();                       // add them up

        System.out.println(sum);
    }
}
```

It reads almost like a sentence: "from the numbers, filter the even ones, turn them into their square and add them up".

## How a stream works

A **stream** is a sequence of elements that flows through a chain of operations. It always has three parts:

1. **Source**: where the data comes from. `list.stream()`, `Arrays.stream(array)`, `Stream.of(a, b, c)`.
2. **Intermediate operations**: they transform the stream and return another stream. You can chain as many as you want: `filter`, `map`, `sorted`, `distinct`, `limit`…
3. **Terminal operation**: it produces the result and closes the stream: `collect`, `count`, `sum`, `forEach`…

A stream **doesn't change** the original collection, and it **can only be used once**. Also, the intermediate operations don't run until the terminal one arrives (they are *lazy*).

## filter, map and collect

The three most important operations:

```java-run
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> names = List.of("Ada", "Alan", "Grace", "Linus", "Al");

        List<String> result = names.stream()
                .filter(n -> n.length() > 3)            // only those with more than 3 letters
                .map(String::toUpperCase)               // to uppercase
                .collect(Collectors.toList());          // gather into a list

        System.out.println(result);
        System.out.println(names);                      // the original doesn't change
    }
}
```

| Operation | Receives | What it does |
| --- | --- | --- |
| `filter(condition)` | A `Predicate` | Lets through only the ones that meet it |
| `map(function)` | A `Function` | Transforms each element into another (it can be of another type) |
| `collect(collector)` | A `Collector` | Gathers the result into a collection |

Since Java 16, instead of `.collect(Collectors.toList())` you can simply write **`.toList()`**, which returns an immutable list.

## More intermediate operations

```java-run
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> data = List.of(5, 3, 8, 3, 1, 8, 9, 2);

        System.out.println(data.stream().distinct().toList());               // no repeats
        System.out.println(data.stream().sorted().toList());                 // sorted
        System.out.println(data.stream()
                .sorted(Comparator.reverseOrder()).limit(3).toList());       // the 3 largest
        System.out.println(data.stream().skip(5).toList());                  // skip 5
    }
}
```

## Terminal operations

```java-run
import java.util.List;
import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        List<Integer> marks = List.of(7, 4, 9, 5, 10, 3);

        System.out.println(marks.stream().count());                          // how many
        System.out.println(marks.stream().filter(m -> m >= 5).count());      // passes
        System.out.println(marks.stream().anyMatch(m -> m == 10));           // is any 10?
        System.out.println(marks.stream().allMatch(m -> m >= 0));            // are all ≥ 0?

        System.out.println(marks.stream().mapToInt(m -> m).sum());
        System.out.println(marks.stream().mapToInt(m -> m).average().orElse(0));
        System.out.println(marks.stream().mapToInt(m -> m).max().getAsInt());

        Optional<Integer> firstFail = marks.stream().filter(m -> m < 5).findFirst();
        System.out.println(firstFail.orElse(-1));
    }
}
```

- `mapToInt` turns the stream into an **`IntStream`**, which has `sum`, `average`, `max`, `min`.
- Operations that may have no result (`average`, `max`, `findFirst` on an empty stream) return an **`Optional`**: a box that may be empty. With `orElse(value)` you get its contents or a default value.

## Streams of objects

Where they shine most is with lists of objects:

```java-run
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Student> group = List.of(
                new Student("Ada", "DAM", 9.5),
                new Student("Alan", "ASIR", 4.0),
                new Student("Grace", "DAM", 7.0),
                new Student("Linus", "ASIR", 8.5),
                new Student("Margaret", "DAM", 3.5));

        // Names of the DAM students who passed, sorted by mark from highest to lowest
        List<String> dam = group.stream()
                .filter(s -> s.course().equals("DAM"))
                .filter(s -> s.mark() >= 5)
                .sorted(Comparator.comparingDouble(Student::mark).reversed())
                .map(Student::name)
                .toList();
        System.out.println(dam);

        // Average of the whole group
        double average = group.stream().mapToDouble(Student::mark).average().orElse(0);
        System.out.printf("Average: %.2f%n", average);
    }
}

record Student(String name, String course, double mark) { }
```

## Grouping and joining

`Collectors` offers more powerful collectors than `toList`:

```java-run
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> words = List.of("sun", "sea", "moon", "cloud", "rain", "sky");

        // Join into a text
        System.out.println(words.stream().collect(Collectors.joining(", ", "[", "]")));

        // Group by length (in a TreeMap so that it comes out sorted)
        Map<Integer, List<String>> byLength = words.stream()
                .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.toList()));
        System.out.println(byLength);

        // Count by length
        Map<Integer, Long> howMany = words.stream()
                .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));
        System.out.println(howMany);
    }
}
```

Compare `groupingBy` with the `computeIfAbsent` from the lesson on maps: it does the same in one line.

## Loop or stream?

Streams don't replace every loop. Use them when the problem is to **filter, transform and summarise** a collection: they end up shorter and clearer. If the process has a lot of logic, several results at once or you need to leave halfway with `break`, a loop is still the best option.

> **Watch out:** Don't change outside variables from inside a stream (`forEach(n -> sum += n)` doesn't compile: the variable must be effectively final). If you need a result, use the right terminal operation: `sum`, `count`, `collect`…

> **Moka:** A well-written stream reads from top to bottom like a recipe: where the data comes from, what you do to it and what you get at the end.
