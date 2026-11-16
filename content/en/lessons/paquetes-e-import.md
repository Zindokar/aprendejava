The Java standard library has more than four thousand classes. Nobody knows them by heart, and there is no need to: what sets a good programmer apart is not remembering them, but knowing **where they are** and **how to look up** what they do. That is what this lesson is about.

## Packages: folders of classes

Classes are organised in **packages**, which work like the folders on a disk: they group related classes and avoid name clashes. A package name is written in lowercase, with its levels separated by dots.

| Package | What it contains | Classes you already know |
| --- | --- | --- |
| `java.lang` | The fundamentals of the language | `String`, `Math`, `Integer`, `System`, `StringBuilder` |
| `java.util` | Utilities and data structures | `Scanner`, `Random` |
| `java.time` | Dates and times | `LocalDate`, `LocalTime`, `Period` |
| `java.time.format` | Date formatting | `DateTimeFormatter` |
| `java.io`, `java.nio.file` | Files and input/output | (you'll see them later) |

The **full name** of a class includes its package: the `Scanner` class is really called `java.util.Scanner`.

## import

To use a class from another package you have two options. The first is to write its full name every time:

```java-run
public class Main {
    public static void main(String[] args) {
        java.util.Random random = new java.util.Random(1);
        System.out.println(random.nextInt(100));
    }
}
```

It works, but it is tedious. The second is to **import** it at the top of the file: from then on the short name is enough.

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random random = new Random(1);
        System.out.println(random.nextInt(100));
    }
}
```

`import` statements go **before the class**, at the top of the file. `import` doesn't copy or load anything: it just tells the compiler "when I write `Random`, I mean `java.util.Random`".

## Importing a whole package

With an asterisk you import all the classes of a package at once:

```java
import java.util.*;      // Scanner, Random and all the rest of java.util
```

It is convenient, but it has two drawbacks: whoever reads the code doesn't know where each class comes from, and the asterisk **doesn't include subpackages** (`import java.time.*;` doesn't import `java.time.format.DateTimeFormatter`). The usual practice is to import class by class; development environments do it for you.

## java.lang: the package you don't import

Why have you never imported `String`, `Math` or `System`? Because they are in `java.lang`, the only package Java **imports automatically** in every file.

## When an import is missing

If you use a class without importing it, the compiler gives one of the most common and easiest-to-fix errors:

```java-run
public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        System.out.println("Hello");
    }
}
```

*cannot find symbol ... class Scanner* almost always means "you are missing the `import`". Add `import java.util.Scanner;` on the first line.

## Two classes with the same name

Packages allow classes with the same name to exist in different places. For example, there is a `Date` class in `java.util` and another one in `java.sql`. If you need both in the same file, import one and write the other with its full name. That is what packages are for: without them, two libraries by different authors couldn't use the same class name.

## Importing static methods

`import static` lets you use the static members of a class without writing its name:

```java-run
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {
    public static void main(String[] args) {
        System.out.println(sqrt(81));
        System.out.println(PI);
    }
}
```

In moderation: if it is overused, you can no longer tell where each method comes from.

## The API documentation

All the classes in the library are documented in the **Java API**, an official website generated from the code itself (with a tool called Javadoc). It is at <https://docs.oracle.com/en/java/javase/21/docs/api/>, or quicker: search the Internet for "java 21 String" and the first result is usually its page.

Each class page always has the same structure:

| Section | What it tells you |
| --- | --- |
| Header | The **package** (what you have to import) and a general description |
| *Field Summary* | Its public constants and attributes (`Math.PI`, `Integer.MAX_VALUE`) |
| *Constructor Summary* | The ways of creating an object with `new` |
| *Method Summary* | All its methods, with what they receive and what they return |

The important thing is knowing how to read the **header of a method**. This is a real line from the `String` documentation:

```text
String    substring(int beginIndex, int endIndex)
          Returns a string that is a substring of this string.
```

Everything you need comes from there: the method is called `substring`, it receives two `int`s and returns a `String`. If `static` appears in the first column, the method is called on the class (`Math.abs`); if not, on an object (`text.substring`).

```java-run
public class Main {
    public static void main(String[] args) {
        // From the String documentation:
        //   boolean  isBlank()              -> no arguments, returns boolean
        //   String   repeat(int count)      -> receives an int, returns a String
        //   static String valueOf(double d) -> static: called on the class

        System.out.println("   ".isBlank());
        System.out.println("ja".repeat(3));
        System.out.println(String.valueOf(3.5).length());
    }
}
```

The official documentation is in English, which is the working language of the profession: the sooner you get used to reading it, the better.

## Your own packages

Your classes can go in packages too: the first line of the file just has to be `package name.of.the.package;` and the file has to be in the matching folder. Until now you have worked in the **default package** (with no name), which is enough for single-class programs. You'll organise your code in packages when you start writing several classes.

> **Watch out:** If you can't find a method that "should exist", don't program it yet: look at the class documentation. Most likely it exists under another name.

> **Moka:** Nobody programs from memory. Professionals have the documentation open in another tab all day; looking it up isn't cheating, it's the job.
