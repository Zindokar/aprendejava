A program that only prints fixed sentences is not much use. To do something useful it needs to **remember data**: an age, a price, a name. That is what variables are for.

## What is a variable?

A **variable** is a place in memory with a **name**, a **type** and a **value**. Picture a box with a label: the label is the name, the shape of the box is the type (what kind of things fit in it) and what is inside is the value.

```java-run
public class Main {
    public static void main(String[] args) {
        int age = 18;
        String name = "Lucy";

        System.out.println(name);
        System.out.println(age);
    }
}
```

Notice that `name` and `age` go **without quotes** inside `println`: we don't want to print the word "age", but the value stored in the variable.

## Declaring, assigning and initialising

Creating a variable is called **declaring** it: you state the type and the name. Giving it a value is **assigning**, and it is done with the `=` operator.

```java
int points;        // declaration
points = 100;      // assignment
int lives = 3;     // declaration + initial assignment (initialisation)
```

> **Watch out:** In Java `=` does not mean "is equal to", but "store in". `lives = 3` reads: *store a 3 in lives*.

Java is a **statically typed** language: every variable has a fixed type from the moment it is declared, and the compiler won't let you store something of another type in it, or use it before giving it a value. Check it by running this and reading the error:

```java-run
public class Main {
    public static void main(String[] args) {
        int total;
        System.out.println(total);
    }
}
```

## Variables vary

The value of a variable can change as many times as needed. Each assignment **replaces** the previous value:

```java-run
public class Main {
    public static void main(String[] args) {
        int lives = 3;
        System.out.println(lives);

        lives = 2;
        System.out.println(lives);

        lives = lives - 1;
        System.out.println(lives);
    }
}
```

The line `lives = lives - 1` may look odd if you think of it as mathematics. Read it from right to left: first `lives - 1` is calculated and then the result is stored in `lives`.

## Showing text and variables together

The `+` operator between a text and any other value **concatenates** them (joins them together):

```java-run
public class Main {
    public static void main(String[] args) {
        String name = "Lucy";
        int age = 18;
        System.out.println(name + " is " + age + " years old");
    }
}
```

Be careful with the spaces: you have to put them inside the quotes yourself.

## Identifiers: the rules for names

The name of a variable (and of a class, a method...) is an **identifier**. Java imposes some rules:

- It can only contain **letters, digits, `_` and `$`**.
- It **cannot start with a digit**: `day2` is fine, `2day` is not.
- It **cannot contain spaces** or hyphens: `total-price` is not valid.
- It **cannot be a reserved word** of the language: `class`, `int`, `public`, `static`, `void`, `if`, `for`...
- It is case-sensitive: `total` and `Total` are different variables.

## Conventions: make it readable

Besides the rules (which are mandatory), there are **conventions** that the whole Java community follows:

| Element | Convention | Examples |
| --- | --- | --- |
| Variables and methods | `lowerCamelCase` | `age`, `totalPrice`, `numberOfStudents` |
| Classes | `UpperCamelCase` | `Main`, `String`, `BankAccount` |
| Constants | `UPPERCASE_WITH_UNDERSCORES` | `VAT`, `MAX_ATTEMPTS` |

And the most important rule: use **names that explain what they hold**. `priceWithVat` is better than `p2`, and `x` is only a good name in mathematics.

## var: let the compiler work out the type

Since Java 10 you can write `var` instead of the type when you initialise the variable on the same line. The compiler works out the type from the value:

```java
var city = "Seville";      // the compiler infers String
var inhabitants = 680000;  // the compiler infers int
```

The variable still has a fixed type; you just don't write it yourself. While you are learning, it is better to write the type explicitly: it forces you to think about what you are storing.

## Comments

**Comments** are notes for people; the compiler ignores them completely.

```java
// Single-line comment

/* Comment
   spanning several lines */

/**
 * Documentation comment (Javadoc).
 * You will see it in the Development Environments module.
 */
```

> **Moka:** A good comment explains **why** you do something, not **what** you do. `lives = lives - 1; // subtract one life` adds nothing the code doesn't already say.
