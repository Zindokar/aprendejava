Besides `class`, Java offers two specialised ways of defining types, which save a lot of code in two very common situations: when a value can only take **a few fixed values** (an `enum`) and when a class only exists to **group data** that doesn't change (a `record`).

## The problem with loose values

How do you store the status of an order? With what you have seen so far, with a `String` or an `int`:

```java
String status = "shipped";
// ...
if (status.equals("Shipped")) { ... }     // never true: the capital S
```

Nothing stops you from writing `"shiped"`, `"SHIPPED"` or `"potato"`. The compiler can't help, because to it any text is valid.

## Enumerations

An **`enum`** defines a type whose only possible values are those in a closed list:

```java-run
public class Main {
    public static void main(String[] args) {
        Status s = Status.SHIPPED;

        System.out.println(s);
        System.out.println(s == Status.SHIPPED);
        System.out.println(s == Status.DELIVERED);
    }
}

enum Status {
    PENDING, SHIPPED, DELIVERED, CANCELLED
}
```

A variable of type `Status` can only be one of those four values (or `null`). If you write `Status.SHIPED`, the program doesn't compile: the error is caught before running.

- The values are **constants**: they are written in uppercase.
- They are compared with **`==`**, without fear: there is a single object for each value.
- When printed, their name comes out.

## Enumerations and switch

`enum` and `switch` fit together perfectly. Inside the `case`s you write the value without the type's name:

```java-run
public class Main {
    public static void main(String[] args) {
        TrafficLight light = TrafficLight.AMBER;

        String order = switch (light) {
            case GREEN -> "Go";
            case AMBER -> "Slow down";
            case RED -> "Stop";
        };
        System.out.println(order);
    }
}

enum TrafficLight {
    GREEN, AMBER, RED
}
```

Since the `switch` covers every value, there is no need for `default`. And if one day a new colour is added to the `enum`, the compiler will warn that this `switch` is incomplete.

## Methods every enum has

```java-run
public class Main {
    public static void main(String[] args) {
        // values(): an array with all the values, in order
        for (Day d : Day.values()) {
            System.out.println(d.ordinal() + " " + d.name());
        }

        // valueOf(): from text to enum value
        Day chosen = Day.valueOf("WEDNESDAY");
        System.out.println(chosen);
    }
}

enum Day {
    MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY
}
```

| Method | What it does |
| --- | --- |
| `Day.values()` | Array with all the values |
| `Day.valueOf("MONDAY")` | The value with that exact name (if it doesn't exist, it throws `IllegalArgumentException`) |
| `d.name()` | Its name, as a `String` |
| `d.ordinal()` | Its position in the list, starting at 0 |
| `d.compareTo(other)` | Compares positions |

`valueOf` is the way to turn a text read from the keyboard into an `enum`; combine it with `toUpperCase()` to accept lowercase.

## Enumerations with data

An `enum` is a class: it can have attributes, a constructor and methods. Each value passes its data in parentheses:

```java-run
public class Main {
    public static void main(String[] args) {
        Size s = Size.L;
        System.out.println(s + ": " + s.getCentimetres() + " cm");

        for (Size size : Size.values()) {
            if (size.isLarge()) {
                System.out.println(size);
            }
        }
    }
}

enum Size {
    S(46), M(50), L(54), XL(58);        // ; before the attributes

    private final int centimetres;

    Size(int centimetres) {             // the constructor is always private
        this.centimetres = centimetres;
    }

    public int getCentimetres() {
        return centimetres;
    }

    public boolean isLarge() {
        return centimetres >= 54;
    }
}
```

You can't do `new Size(...)`: the only objects that exist are the ones in the list.

## An enum as an attribute

The usual thing is for the `enum` to be the type of an attribute of another class:

```java
class Order {
    private String item;
    private Status status = Status.PENDING;

    public void ship() {
        if (status == Status.PENDING) {
            status = Status.SHIPPED;
        }
    }
}
```

## Records

Many classes exist only to carry data: a point, a range of dates, a line of a file. Writing them by hand means repeating the same thing every time: private attributes, constructor, getters, `toString`, `equals` and `hashCode`. A **`record`** generates all of it from a single line:

```java-run
public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 7);
        Point b = new Point(3, 7);

        System.out.println(a.x() + ", " + a.y());   // accessors
        System.out.println(a);                       // toString
        System.out.println(a.equals(b));             // equals by contents
    }
}

record Point(int x, int y) { }
```

With `record Point(int x, int y) { }`, the compiler creates:

- Two `private final` attributes: `x` and `y`.
- A constructor with both parameters.
- One query method per attribute, **with the same name**: `x()` and `y()` (not `getX()`).
- `toString`, `equals` and `hashCode` based on all the attributes.

## Records are immutable

The attributes of a record are `final`: **there are no setters** and no way of changing them. To "change" a record you create a new one:

```java-run
public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 7);
        Point moved = p.shift(2, -1);

        System.out.println(p);
        System.out.println(moved);
        System.out.println(moved.distanceToOrigin());
    }
}

record Point(int x, int y) {

    Point shift(int dx, int dy) {
        return new Point(x + dx, y + dy);     // a new point
    }

    double distanceToOrigin() {
        return Math.sqrt(x * x + y * y);
    }
}
```

A record can have its own methods, as you can see. It can also validate its data with a **compact constructor**, written without parentheses or assignments:

```java
record Mark(String student, double value) {
    Mark {
        if (value < 0 || value > 10) {
            throw new IllegalArgumentException("Mark out of range");
        }
    }
}
```

## Class, enum or record?

| You need… | Use |
| --- | --- |
| A closed set of values (days, statuses, card suits) | `enum` |
| To group data that doesn't change (a point, a coordinate, a result) | `record` |
| An object with changing state and its own rules (an account, a cart) | `class` |

> **Watch out:** Don't store an enum's `ordinal()` anywhere to rebuild it later: if someone inserts a new value in the middle of the list, all the numbers change. Store the name.

> **Moka:** Every time you are about to write `String type` or `int status` with two or three possible values, think of an `enum`. Typos become compile errors.
