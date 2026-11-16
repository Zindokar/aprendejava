Java is an **object-oriented** language. Until now you have programmed with loose data (an `int`, a `double`) and loose methods. In an object-oriented program the data and the operations that work on it go **together**, forming objects. In this unit you won't create your own classes yet: you are going to learn to **use** the ones Java already comes with, and there are thousands.

## What an object is

Look around you: a TV, a bank account, a video game character. Each of those "objects" has:

- **State**: the data that describes it. A TV has a channel, a volume and is either on or off.
- **Behaviour**: what can be done with it. Switch it on, change the channel, turn up the volume.

In programming an **object** is exactly that: a set of data (its **attributes**) together with the operations that act on them (its **methods**).

You have already used objects. A `String` is one: its state is the characters of the text and its methods let you ask it things.

```java-run
public class Main {
    public static void main(String[] args) {
        String greeting = "Hello, world";

        System.out.println(greeting.length());
        System.out.println(greeting.toUpperCase());
        System.out.println(greeting.charAt(0));
    }
}
```

## Classes and objects

A **class** is the **mould** objects are made from: it defines which attributes and which methods all objects of its type will have. An **object** is a specific item made with that mould; it is also called an **instance** of the class.

| | Class | Object |
| --- | --- | --- |
| What it is | The blueprint, the mould | A specific item |
| How many there are | One | As many as are created |
| Everyday example | The blueprint of a car model | Your car, with its number plate and its colour |
| Example in Java | `String` | `"Hello"`, `"Ada"`, `"Java"` |

`"Hello"` and `"Ada"` are two different objects of the same class: they have the same methods (`length()`, `toUpperCase()`...), but each one has its own state (its own letters). **In Java, the class is the type of the variable.**

## Sending messages: the dot operator

To ask an object for something you write its name, a **dot** and the method, with its arguments in parentheses:

```text
object.method(arguments)
```

```java-run
public class Main {
    public static void main(String[] args) {
        String name = "Ada Lovelace";

        int letters = name.length();                // no arguments
        boolean starts = name.startsWith("Ada");    // one argument
        String piece = name.substring(4, 12);       // two

        System.out.println(letters);
        System.out.println(starts);
        System.out.println(piece);
    }
}
```

It is the same idea as calling a method, but the method **acts on that specific object**. `name.length()` returns the length of *that* text, not of another one.

## Objects that change

`String`s never change (you'll see this in detail later). Other objects do have a state that evolves. A `StringBuilder` is a **modifiable** text: each call to `append` adds something to it.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder list = new StringBuilder();

        list.append("bread");
        list.append(", milk");
        list.append(", eggs");

        System.out.println(list);
        System.out.println(list.length());

        list.reverse();
        System.out.println(list);
    }
}
```

The same object `list` answers `length()` differently depending on what you did to it before: **its state has changed**. The word `new` is what creates the object; that is the topic of the next lesson.

## Instance methods and static methods

There are two kinds of methods and they are called in different ways:

| Kind | Called on... | Example |
| --- | --- | --- |
| **Instance** | An object | `name.length()` |
| **Static** (`static`) | The class | `Math.sqrt(25)`, `Integer.parseInt("7")` |

An instance method needs an object: it makes no sense to ask "how long is it?" without saying which text. A static method doesn't depend on any object: the square root of 25 is always the same. The methods you wrote yourself in the previous unit were all static.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.sqrt(25));        // static: Class.method()
        System.out.println(Math.max(3, 8));

        String text = "java";
        System.out.println(text.toUpperCase());   // instance: object.method()
    }
}
```

A trick for telling them apart when reading code: by convention classes start with an **uppercase** letter and variables with a lowercase one.

## Chaining calls

If a method returns an object, you can ask it for something else straight away, on the same line:

```java-run
public class Main {
    public static void main(String[] args) {
        String input = "   Programming   ";

        String clean = input.trim().toUpperCase().substring(0, 4);
        System.out.println(clean);
    }
}
```

It is read from left to right: remove the spaces, turn the result to uppercase and take the first four letters of that.

## Primitive types and objects

| | Primitive types | Objects |
| --- | --- | --- |
| Examples | `int`, `double`, `boolean`, `char` | `String`, `Scanner`, `StringBuilder` |
| The type is written in | lowercase | Uppercase (it is a class) |
| Have methods | No | Yes |
| The variable stores | The value | A reference to the object |

That's why `5.length()` doesn't exist, but `"five".length()` does.

> **Watch out:** Don't mistake `text.length()` for an attribute. The parentheses are required when calling a method, even if it takes no arguments: `text.length` doesn't compile.

> **Moka:** You don't need to know how a TV is built inside to use it: the remote is enough. Objects are the same. You will use `String` or `Scanner` thousands of times without ever seeing their code; all you need to know are their methods.
