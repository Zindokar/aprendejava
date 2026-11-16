A dictionary links each word with its definition; a phone book, each name with a phone number; a report card, each student with their mark. In every case you search **by a key** to get **a value**. That structure is a **map** (`Map`), and it is probably the most useful collection of all.

## Key → value

A `Map<K, V>` stores **key → value** pairs. Keys aren't repeated; values can be.

```java-run
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> ages = new HashMap<>();

        ages.put("Ada", 36);
        ages.put("Alan", 41);
        ages.put("Grace", 85);

        System.out.println(ages.get("Alan"));       // 41
        System.out.println(ages.get("Linus"));      // null: it doesn't exist
        System.out.println(ages.size());

        ages.put("Ada", 37);                         // same key: it replaces
        System.out.println(ages.get("Ada"));
    }
}
```

- `put(key, value)` adds the pair. If the key already existed, it **replaces** the previous value.
- `get(key)` returns the value, or **`null`** if the key isn't there.

## Main operations

| Method | What it does |
| --- | --- |
| `put(k, v)` | Stores the pair (or replaces the value) |
| `get(k)` | Value associated with `k`, or `null` |
| `getOrDefault(k, d)` | Value associated with `k`, or `d` if it isn't there |
| `containsKey(k)` | Does the key exist? |
| `containsValue(v)` | Does any pair have that value? |
| `remove(k)` | Removes the pair with that key |
| `size()`, `isEmpty()`, `clear()` | As in the rest of the collections |
| `putIfAbsent(k, v)` | Only stores if the key didn't exist |

## Going through a map

A map isn't a `Collection`, so it isn't traversed directly. It offers three "views":

```java-run
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Double> marks = new TreeMap<>();
        marks.put("Grace", 9.5);
        marks.put("Ada", 8.0);
        marks.put("Alan", 7.25);

        // Only the keys
        for (String name : marks.keySet()) {
            System.out.println(name);
        }

        // Only the values
        double sum = 0;
        for (double m : marks.values()) {
            sum += m;
        }
        System.out.println("Sum: " + sum);

        // The complete pairs
        for (Map.Entry<String, Double> e : marks.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }
    }
}
```

Each `Map.Entry` is a pair with `getKey()` and `getValue()`. Going through `entrySet()` is the most efficient way when you need both.

## HashMap, TreeMap and LinkedHashMap

The three implementations correspond to those of sets (in fact, a `HashSet` is internally a `HashMap` that only uses the keys):

| Implementation | Order of the keys when traversing | Speed |
| --- | --- | --- |
| `HashMap` | None guaranteed | The fastest |
| `LinkedHashMap` | Insertion order | Almost the same |
| `TreeMap` | Sorted | Somewhat slower |

`TreeMap` also offers `firstKey()`, `lastKey()`, `headMap(k)`, `tailMap(k)`… like `TreeSet`.

## The counter pattern

The star use of maps: **counting** how many times each thing appears.

```java-run
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String text = "the dog and the cat and the parrot";
        Map<String, Integer> count = new TreeMap<>();

        for (String word : text.split(" ")) {
            int previous = count.getOrDefault(word, 0);
            count.put(word, previous + 1);
        }
        System.out.println(count);
    }
}
```

`getOrDefault(word, 0)` avoids the `null` the first time a word appears. There is an even shorter way: `count.merge(word, 1, Integer::sum);`, which means "if it isn't there, put 1; if it is, add 1".

## Maps with lists as values

The value can be anything, a collection too. That's how you **group**:

```java-run
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String[] students = { "Ada:DAM", "Alan:ASIR", "Grace:DAM", "Linus:ASIR", "Margaret:DAW" };
        Map<String, List<String>> byCourse = new TreeMap<>();

        for (String s : students) {
            String[] parts = s.split(":");
            byCourse.computeIfAbsent(parts[1], c -> new ArrayList<>()).add(parts[0]);
        }

        for (Map.Entry<String, List<String>> e : byCourse.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
```

`computeIfAbsent(key, function)` returns the list for that key and, if it doesn't exist yet, creates it first. Without it you would have to write:

```java
if (!byCourse.containsKey(course)) {
    byCourse.put(course, new ArrayList<>());
}
byCourse.get(course).add(name);
```

## Keys of your own classes

As with `HashSet`, a `HashMap` uses the `hashCode` and `equals` of the **keys**. If you use your own objects as keys, they must redefine both methods (or be records, which already have them). The most common thing is to use a `String`, a number or an `enum` as the key.

> **Watch out:** `get` returns `null` if the key isn't there, and unboxing that `null` into an `int` throws `NullPointerException`: `int n = map.get("x");` fails if `"x"` doesn't exist. Use `getOrDefault` or check first with `containsKey`.

> **Moka:** When a problem says "for each X, Y", think of a map from X to Y. For each word, how many times; for each course, its students; for each product, its price.
