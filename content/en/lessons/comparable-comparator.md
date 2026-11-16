Sorting numbers or texts is easy: Java knows that 3 comes before 7 and that "Ada" comes before "Alan". But how do you sort a list of students? By name, by mark, by age? Java can't guess: you have to tell it. That's what two interfaces are for: **`Comparable`** and **`Comparator`**.

## Sorting a list

`Collections.sort` and the lists' `sort` method sort the elements **in the list itself**:

```java-run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = new ArrayList<>(List.of(42, 7, 15, 3));
        Collections.sort(numbers);
        System.out.println(numbers);

        List<String> names = new ArrayList<>(List.of("Grace", "Ada", "Linus", "Alan"));
        Collections.sort(names);
        System.out.println(names);

        Collections.reverse(names);
        System.out.println(names);
    }
}
```

It works because `Integer` and `String` implement `Comparable`: they know how to compare themselves with each other. With a class of yours, `Collections.sort` doesn't compile until you teach it.

## Comparable: the natural order

A class that implements **`Comparable<T>`** defines its **natural order** with the `compareTo` method:

```java
int compareTo(T other)
```

It must return:

| Result | Meaning |
| --- | --- |
| Negative | `this` goes **before** `other` |
| Zero | They are equivalent for the order |
| Positive | `this` goes **after** `other` |

```java-run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Student> group = new ArrayList<>();
        group.add(new Student("Grace", 9.5));
        group.add(new Student("Ada", 8.0));
        group.add(new Student("Alan", 7.25));

        Collections.sort(group);
        System.out.println(group);
    }
}

class Student implements Comparable<Student> {
    private String name;
    private double mark;

    Student(String name, double mark) {
        this.name = name;
        this.mark = mark;
    }

    String getName() { return name; }
    double getMark() { return mark; }

    @Override
    public int compareTo(Student other) {
        return name.compareTo(other.name);       // natural order: by name
    }

    @Override
    public String toString() {
        return name + " (" + mark + ")";
    }
}
```

To compare attributes you take advantage of methods that already exist: `String.compareTo` for texts, `Integer.compare(a, b)` and `Double.compare(a, b)` for numbers.

```java
return Double.compare(mark, other.mark);     // by mark, from lowest to highest
```

Don't subtract the numbers (`return age - other.age;`): with very large values the subtraction overflows and gives the wrong sign. `Integer.compare` is always correct.

With the natural order defined, the class works automatically in a **`TreeSet`** or as a key of a **`TreeMap`**, which is what they were missing in the lesson on sets.

## Comparator: other orders

A class only has one natural order, but sometimes you need several: the report card list by name, the ranking by mark. A **`Comparator<T>`** is an external object that knows how to compare two elements with `compare(a, b)`. Since it is a functional interface, it is written with a **lambda**:

```java-run
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Student> group = new ArrayList<>();
        group.add(new Student("Grace", 9.5));
        group.add(new Student("Ada", 8.0));
        group.add(new Student("Alan", 7.25));

        group.sort((a, b) -> Double.compare(a.getMark(), b.getMark()));
        System.out.println("By mark: " + group);

        group.sort((a, b) -> Double.compare(b.getMark(), a.getMark()));
        System.out.println("Ranking: " + group);
    }
}

class Student {
    private String name;
    private double mark;

    Student(String name, double mark) {
        this.name = name;
        this.mark = mark;
    }

    String getName() { return name; }
    double getMark() { return mark; }

    @Override
    public String toString() {
        return name + " (" + mark + ")";
    }
}
```

To reverse the order you just swap `a` and `b`.

## Comparator.comparing

Writing comparison lambdas is so common that `Comparator` comes with methods to build them from a getter:

```java-run
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Student> group = new ArrayList<>();
        group.add(new Student("Grace", 9.5, 2));
        group.add(new Student("Ada", 8.0, 1));
        group.add(new Student("Alan", 9.5, 1));
        group.add(new Student("Linus", 7.0, 2));

        group.sort(Comparator.comparing(Student::getName));
        System.out.println(group);

        group.sort(Comparator.comparingDouble(Student::getMark).reversed());
        System.out.println(group);

        // By year and, within each year, by mark from highest to lowest
        group.sort(Comparator.comparingInt(Student::getYear)
                .thenComparing(Comparator.comparingDouble(Student::getMark).reversed()));
        System.out.println(group);
    }
}

class Student {
    private String name;
    private double mark;
    private int year;

    Student(String name, double mark, int year) {
        this.name = name;
        this.mark = mark;
        this.year = year;
    }

    String getName() { return name; }
    double getMark() { return mark; }
    int getYear() { return year; }

    @Override
    public String toString() {
        return "Year " + year + " " + name + " (" + mark + ")";
    }
}
```

| Method | What it builds |
| --- | --- |
| `Comparator.comparing(getter)` | Sorts by that attribute (which must be `Comparable`) |
| `comparingInt`, `comparingDouble` | The same, for primitive numbers |
| `.reversed()` | The same order, backwards |
| `.thenComparing(other)` | Tie-breaking criterion |
| `Comparator.reverseOrder()` | Natural order reversed |

## Sorting arrays and sorted collections

The same works for arrays of objects and for giving an order to a `TreeSet` or `TreeMap`:

```java
Arrays.sort(arrayOfStudents, Comparator.comparing(Student::getName));

TreeSet<String> byLength = new TreeSet<>(Comparator.comparingInt(String::length));
```

## Comparable or Comparator

| | `Comparable` | `Comparator` |
| --- | --- | --- |
| Where it is written | Inside the class | Outside, where it is needed |
| Method | `compareTo(other)` | `compare(a, b)` |
| How many | One: the natural order | As many as you want |
| When | There is an obvious order (dates, numbers, codes) | One-off sorts or classes that aren't yours |

> **Watch out:** The natural order should be consistent with `equals`: if `compareTo` returns 0, the objects should be equal. A `TreeSet` considers two elements whose `compareTo` gives 0 to be **repeats**, even if `equals` says they are different: if you sort students only by mark, two students with the same mark won't fit together in the set.

> **Moka:** `Comparable` is what an object thinks of itself; `Comparator`, what you think of it at each moment.
