Your classes already store data and protect it. Now it's time for them to behave well when they are **printed** and when they are **compared**. For that there are three methods every Java class has, even if you don't write them, and which are worth redefining: `toString`, `equals` and `hashCode`.

## What happens when an object is printed

```java-run
public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 7);
        System.out.println(p);
    }
}

class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
```

Something like `Point@1b6d3586` comes out: the name of the class and a number. That is what the **`toString()`** method every class gets by default does, and it isn't much use.

## Redefining toString

`System.out.println(object)` and concatenation with `+` call `toString()` automatically. If you write your own, that one will be used:

```java-run
public class Main {
    public static void main(String[] args) {
        Point p = new Point(3, 7);

        System.out.println(p);                  // calls p.toString()
        System.out.println("I'm at " + p);      // so does this
    }
}

class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
```

The header has to be exactly `public String toString()`. Notice that `toString` **returns** the text, it doesn't print it: that way whoever receives it decides what to do with it.

**`@Override`** is an annotation that tells the compiler "this method replaces an inherited one". It isn't required, but always include it: if you get the name wrong (`tostring`, `ToString`), the compiler will warn you instead of silently creating a new method that nobody calls.

## The problem with comparing with ==

```java-run
public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 7);
        Point b = new Point(3, 7);
        Point c = a;

        System.out.println(a == b);        // false
        System.out.println(a == c);        // true
        System.out.println(a.equals(b));   // false, for now
    }
}

class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
```

`==` compares **references**: whether the two variables point to the same object. `a` and `b` are two different objects with the same contents, so it gives `false`. It is the same thing that happened with `String`s.

The **`equals`** method exists to compare by **contents**, but the default one does the same as `==`. Each class has to say what "being equal" means.

## Redefining equals

```java-run
public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 7);
        Point b = new Point(3, 7);
        Point c = new Point(1, 1);

        System.out.println(a.equals(b));         // true
        System.out.println(a.equals(c));         // false
        System.out.println(a.equals("hello"));   // false
        System.out.println(a.equals(null));      // false
    }
}

class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object other) {
        if (this == other) {
            return true;                        // it is the same object
        }
        if (other == null || getClass() != other.getClass()) {
            return false;                       // there's nothing, or it isn't a Point
        }
        Point p = (Point) other;                // now it can be treated as a Point
        return x == p.x && y == p.y;            // compare the contents
    }
}
```

The scheme always has the same steps:

1. **Is it the same object?** Then it is equal, without looking any further.
2. **Is it `null` or of another class?** Then it can't be equal.
3. **Convert** the parameter to our type with a *cast*: `(Point) other`.
4. **Compare the attributes** that define equality.

The parameter is of type **`Object`**, not `Point`. `Object` is the class all the others derive from; you'll see it in detail in the unit on inheritance. For now just remember that `equals` must accept any object.

For attributes that are objects (a `String`, a date) you in turn use `equals`, not `==`:

```java
return name.equals(p.name) && age == p.age;
```

If an attribute can be `null`, `Objects.equals(name, p.name)` compares without the risk of a `NullPointerException`.

## Which attributes count

You decide what equality means, depending on what the class represents. Two `Point`s are equal if their coordinates match. Two `Person` objects are the same person if they have the same ID number, even if one record has the old address:

```java
@Override
public boolean equals(Object other) {
    if (this == other) return true;
    if (other == null || getClass() != other.getClass()) return false;
    Person p = (Person) other;
    return idNumber.equals(p.idNumber);   // only the ID identifies the person
}
```

## hashCode

**`hashCode()`** returns an integer that summarises the object. Collections like `HashSet` and `HashMap` (you'll see them later) use it to find objects quickly. There is a contract you must respect:

**If two objects are equal according to `equals`, they must have the same `hashCode`.**

That's why the practical rule is: **if you redefine `equals`, redefine `hashCode` too**, using the same attributes. The `Objects` class does it in one line:

```java-run
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        Point a = new Point(3, 7);
        Point b = new Point(3, 7);

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Point {
    private int x;
    private int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object other) {
        if (this == other) return true;
        if (other == null || getClass() != other.getClass()) return false;
        Point p = (Point) other;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }
}
```

The other way round isn't required: two different objects may have the same `hashCode`.

## Summary

| Method | What for | If you don't redefine it |
| --- | --- | --- |
| `String toString()` | Text that represents the object | `Class@1b6d3586` |
| `boolean equals(Object o)` | Comparing by contents | Compares references, like `==` |
| `int hashCode()` | Summary number for collections | A different number per object |

Development environments generate all three automatically, but you need to know how to read them and decide which attributes take part.

> **Watch out:** If you write `public boolean equals(Point other)`, with `Point` instead of `Object`, you aren't redefining `equals`: you are creating another, different method, and collections will keep using the original. With `@Override` in front, the compiler stops you.

> **Moka:** A good `toString` saves you hours of debugging: instead of printing attribute by attribute, you print the object and see all of it.
