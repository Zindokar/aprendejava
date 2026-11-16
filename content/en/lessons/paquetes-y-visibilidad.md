A real program has dozens or hundreds of classes. Leaving them all together would be like keeping every file on your computer in a single folder. **Packages** organise them, and **access modifiers** decide what can be seen from outside each package. In unit 4 you used other people's packages with `import`; now you are going to organise your own.

## One file per class

Until now, in this playground, you have written all the classes in a single file. In a real project the rule is different:

- Each public class goes in **its own file**, named exactly like the class: `Student.java`, `Account.java`.
- A file can only contain **one** `public` class.

That's why the classes you wrote below `Main` didn't have `public`.

## Declaring a package

A **package** groups related classes. To put a class in a package, the **first line** of the file is the `package` statement:

```java
package shop.model;

public class Product {
    private String name;
    private double price;
    // ...
}
```

The package corresponds to **folders** on disk: `shop.model` is the folder `shop/model`, and `Product.java` is inside it. A typical project looks like this:

```text
src/
└── shop/
    ├── Main.java                 package shop;
    ├── model/
    │   ├── Product.java          package shop.model;
    │   └── Customer.java         package shop.model;
    └── util/
        └── Format.java           package shop.util;
```

The full name of the class includes its package: `shop.model.Product`. That way two classes with the same name can live together in different packages, like `java.util.Date` and `java.sql.Date`.

## Using classes from another package

Classes in the **same package** see each other without doing anything. To use one from **another package** you have to import it, just as you did with `Scanner`:

```java
package shop;

import shop.model.Product;
import shop.util.Format;

public class Main {
    public static void main(String[] args) {
        Product p = new Product("Keyboard", 30);
        System.out.println(Format.euros(p.getPrice()));
    }
}
```

`import shop.model.*;` imports all the classes in that package (but not those in its subpackages).

## How they are named

- In **lowercase**, with no spaces or dashes.
- Companies use their internet domain reversed, so that it is unique in the world: `com.google.gson`, `org.junit.jupiter`, `es.aleprofe.shop`.
- Packages starting with `java` and `javax` are reserved for the Java library.

It is common to split by role: `model` (the data classes), `util` (helpers), `view` or `ui` (the interface), `data` or `persistence` (files and databases).

## The four visibility levels

With packages, the access level you get by **not writing any modifier** starts to make sense:

| Modifier | Same class | Same package | Subclasses | Any class |
| --- | --- | --- | --- | --- |
| `private` | Yes | No | No | No |
| *(none)* | Yes | Yes | No | No |
| `protected` | Yes | Yes | Yes | No |
| `public` | Yes | Yes | Yes | Yes |

- The level without a modifier is called **package-private**: accessible to the classes in the same package and invisible to the rest.
- You'll see `protected` in the unit on inheritance.

It also applies to **classes**: a `public` class can be used from any package; a class without a modifier, only within its own.

```java
package shop.model;

public class Order {              // visible to everyone
    private int id;               // only Order
    double discount;              // only the shop.model package
    public double total() {       // everyone
        return 0;
    }
}

class TaxCalculator {             // only the shop.model package
    // ...
}
```

From `shop.Main`, `order.total()` works, but `order.discount` and `new TaxCalculator()` don't compile.

## Trying it in the playground

Here everything goes in one file, and all the classes in a file are in the same package. Even so you can see the difference between `private` and the other levels:

```java-run
public class Main {
    public static void main(String[] args) {
        Order o = new Order();

        o.discount = 0.1;                 // no modifier: same package, allowed
        System.out.println(o.total());    // public: allowed
        System.out.println(o.id);         // private: doesn't compile
    }
}

class Order {
    private int id = 7;
    double discount;

    public double total() {
        return 100 * (1 - discount);
    }
}
```

Delete the last line of `main` and you'll see that the rest works. If `Main` were in another package, `o.discount` wouldn't compile either.

## Which visibility to choose

The rule is to give **the least access that works**:

1. Start with `private`.
2. Open up to `public` only what is part of what the class offers to others.
3. Leave without a modifier the helper classes and methods that only their own package uses.

The less that can be seen from outside, the more freedom you have to change the inside without breaking anything. It is the same idea as encapsulation, now applied to groups of classes.

## Importing static members

`import static` lets you use static methods and constants without writing the class name:

```java-run
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {
    public static void main(String[] args) {
        System.out.println(sqrt(16));
        System.out.println(PI);
    }
}
```

Use it in moderation: if you overuse it, it's no longer clear where each name comes from.

## Compiling and running with packages

From the terminal, standing in the `src` folder, the name of the main class is written in full, with its package:

```text
javac shop/Main.java
java shop.Main
```

In practice, the development environment takes care of this: when you create a class it asks you which package it goes in, creates the folders and writes the `package` line for you.

> **Watch out:** The `package` line must match the folder the file is in. If you move the file by hand and don't change the line, the program stops compiling. Move classes from the development environment, which also updates the `import`s.

> **Moka:** A good package name tells you what's inside before you open it. If you don't know what to call a package, maybe you are mixing unrelated things in it.
