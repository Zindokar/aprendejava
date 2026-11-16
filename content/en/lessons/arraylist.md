Arrays have a problem you will already have suffered: their size is fixed when they are created. In unit 6, to store a team's players, you needed an array, a counter and to check by hand whether there was room left. **`ArrayList`** solves all of that: it is a list that **grows and shrinks by itself**.

## Creating a list

`ArrayList` is in the `java.util` package. When creating it, you state, between `< >`, the **type of the elements**:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();

        names.add("Ada");
        names.add("Alan");
        names.add("Grace");

        System.out.println(names);
        System.out.println("There are " + names.size() + " names");
    }
}
```

- `ArrayList<String>` reads "list of `String`". The compiler won't let you put anything else in.
- The empty `<>` on the right (the **diamond operator**) takes the type from the left.
- The list starts empty, and `add` adds to the end. You don't have to worry about the size.
- `System.out.println` shows the whole list in square brackets.

## Basic operations

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> shopping = new ArrayList<>();
        shopping.add("bread");
        shopping.add("milk");
        shopping.add("eggs");

        System.out.println(shopping.get(1));          // read position 1
        shopping.set(1, "lactose-free milk");         // change position 1
        shopping.add(0, "coffee");                    // insert at the start
        System.out.println(shopping);

        shopping.remove("bread");                     // remove by value
        shopping.remove(0);                           // remove by position
        System.out.println(shopping);

        System.out.println(shopping.contains("eggs"));
        System.out.println(shopping.indexOf("eggs"));
        System.out.println(shopping.isEmpty());
    }
}
```

| Method | What it does |
| --- | --- |
| `add(e)` | Adds to the end |
| `add(i, e)` | Inserts at position `i` and shifts the rest |
| `get(i)` | Returns the element at position `i` |
| `set(i, e)` | Replaces the element at position `i` |
| `remove(i)` / `remove(e)` | Removes by position or by value (the first occurrence) |
| `size()` | Number of elements |
| `isEmpty()` | `true` if it has none |
| `contains(e)` | `true` if it is there |
| `indexOf(e)` | Position of the first occurrence, or `-1` |
| `clear()` | Empties it |

Positions start at 0, as in arrays, and going outside throws `IndexOutOfBoundsException`. Note that it is `size()`, with parentheses: neither `length` (arrays) nor `length()` (texts).

`contains`, `indexOf` and `remove(e)` use **`equals`** to compare. With your own classes they will only work properly if you have redefined `equals`, as you learnt in unit 6.

## Going through a list

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Ada");
        names.add("Alan");
        names.add("Grace");

        // With an index
        for (int i = 0; i < names.size(); i++) {
            System.out.println(i + ": " + names.get(i));
        }

        // With for-each, when the position isn't needed
        for (String n : names) {
            System.out.println(n.toUpperCase());
        }
    }
}
```

## Lists of numbers: the wrappers

Only **classes** can go between `< >`, not primitive types. `ArrayList<int>` doesn't compile. To store numbers you use the wrapper classes you saw in unit 4: `Integer`, `Double`, `Character`, `Boolean`…

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> marks = new ArrayList<>();
        marks.add(7);          // autoboxing: the int 7 becomes an Integer
        marks.add(10);
        marks.add(4);

        int sum = 0;
        for (int m : marks) {  // unboxing: each Integer becomes an int again
            sum += m;
        }
        System.out.println("Average: " + (double) sum / marks.size());
    }
}
```

Java converts automatically between `int` and `Integer` (*autoboxing* and *unboxing*), so you hardly notice. There is a trap: with an `ArrayList<Integer>`, `remove(2)` removes **position** 2, not the number 2. To remove the value you have to write `remove(Integer.valueOf(2))`.

## Lists of objects

The most common thing is to store objects of your classes. The `Team` from unit 6 becomes much simpler:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        Team t = new Team();
        t.sign(new Player("Ada", 12));
        t.sign(new Player("Alan", 7));
        t.sign(new Player("Grace", 20));

        System.out.println(t.totalGoals());
        System.out.println(t.getPlayers());
    }
}

class Player {
    private String name;
    private int goals;

    Player(String name, int goals) {
        this.name = name;
        this.goals = goals;
    }

    int getGoals() {
        return goals;
    }

    @Override
    public String toString() {
        return name + " (" + goals + ")";
    }
}

class Team {
    private ArrayList<Player> players = new ArrayList<>();

    void sign(Player p) {
        players.add(p);             // no maximum capacity or counter
    }

    int totalGoals() {
        int total = 0;
        for (Player p : players) {
            total += p.getGoals();
        }
        return total;
    }

    ArrayList<Player> getPlayers() {
        return players;
    }
}
```

## Removing while going through

Removing elements inside a for-each throws `ConcurrentModificationException`. To remove the ones that meet a condition, the simplest way is `removeIf` with a lambda, like the ones in unit 7:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> numbers = new ArrayList<>();
        for (int i = 1; i <= 10; i++) {
            numbers.add(i);
        }

        numbers.removeIf(n -> n % 2 == 0);      // out with the even ones
        System.out.println(numbers);
    }
}
```

## Array or ArrayList

| | Array | `ArrayList` |
| --- | --- | --- |
| Size | Fixed | Grows and shrinks |
| Primitive types | Yes (`int[]`) | No, wrappers (`ArrayList<Integer>`) |
| Read / write | `a[i]`, `a[i] = x` | `get(i)`, `set(i, x)` |
| Current size | `a.length` | `list.size()` |
| Inserting or removing in the middle | By hand | `add(i, x)`, `remove(i)` |

Use arrays when the size is fixed and known (the days of the week, a board's matrix). For almost everything else, `ArrayList`.

> **Watch out:** Declare variables with the `List` interface instead of the class: `List<String> names = new ArrayList<>();`. That way you can change the implementation without touching the rest of the code. You'll see it in more detail in the next lessons.

> **Moka:** If you catch yourself writing an array with a counter next to it, stop: that's a hand-made `ArrayList`.
