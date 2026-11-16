When you pass a variable to a method, does the method work with **your** variable or with a copy? It is one of the classic questions in any programming exam, and in Java the answer is simple: **always with a copy**. Java passes every argument **by value**.

## Parameters are copies

When a method is called, the value of each argument is **copied** into the corresponding parameter. From then on they are two independent variables: changing the parameter doesn't affect the original variable.

```java-run
public class Main {
    public static void main(String[] args) {
        int balance = 100;
        doubleIt(balance);
        System.out.println("In main: " + balance);
    }

    static void doubleIt(int amount) {
        amount = amount * 2;
        System.out.println("In doubleIt: " + amount);
    }
}
```

`balance` is still 100. The method received a copy of the value, doubled it and, at the end, that copy disappeared along with the rest of its local variables. It wouldn't matter if the parameter were also called `balance`: they would still be two different variables.

## The right way: return the result

If you want a method to "change" a value belonging to the caller, make it **return** the new value and assign it yourself:

```java-run
public class Main {
    public static void main(String[] args) {
        int balance = 100;
        balance = doubleIt(balance);
        System.out.println("In main: " + balance);
    }

    static int doubleIt(int amount) {
        return amount * 2;
    }
}
```

That way it is visible, in the call itself, that `balance` changes. A method that can't touch your variables is a method **you can trust**.

## The impossible swap

The classic example: a method that swaps two variables. With primitives, in Java **it can't be done**:

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 1;
        int b = 2;
        swap(a, b);
        System.out.println("a = " + a + ", b = " + b);
    }

    static void swap(int x, int y) {
        int aux = x;
        x = y;
        y = aux;
    }
}
```

The method swaps its copies `x` and `y`, which disappear at the end. `a` and `b` don't notice anything.

## Primitive types and reference types

To understand the rest of the lesson you need to tell apart two families of types:

| | Primitive types | Reference types |
| --- | --- | --- |
| Which they are | `int`, `double`, `char`, `boolean`... | `String`, `Scanner`, arrays and any object |
| What the variable stores | The **value** directly | A **reference**: the "address" where the object is |

A variable of a reference type doesn't contain the object, but an **arrow** pointing to it. Think of a TV remote: the remote isn't the TV, but it lets you control it.

## Passing a reference

Java still passes by value, but now what is copied is **the reference**. The method receives a copy of the remote... which points to **the same TV**. That's why it can change the **contents** of the object.

You'll see it with an **array**, a variable that stores several numbered values (you'll study them in depth in unit 5; here it is enough to know that `marks[0]` is its first value):

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {4, 6, 8};
        raiseFirst(marks);
        System.out.println(marks[0]);
    }

    static void raiseFirst(int[] list) {
        list[0] = list[0] + 1;
    }
}
```

It prints `5`: `marks` and `list` are two different references, but they point to the **same array**, and the method has changed what is inside.

What the method **can't** do is make the original variable point to another object. If it reassigns the parameter, only its copy of the reference changes:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = {4, 6, 8};
        replace(marks);
        System.out.println(marks[0]);
    }

    static void replace(int[] list) {
        list = new int[] {0, 0, 0};   // the copy now points to another array
        list[0] = 99;
    }
}
```

It still prints `4`.

## The case of String

`String` is a reference type, but with a peculiarity: `String`s are **immutable**, that is, their contents can't be changed once created. Any operation that seems to modify a text actually creates **another**, new text. That's why, in practice, a `String` passed to a method behaves like a primitive: the original never changes.

```java-run
public class Main {
    public static void main(String[] args) {
        String name = "Ada";
        addSurname(name);
        System.out.println(name);
    }

    static void addSurname(String text) {
        text = text + " Lovelace";
    }
}
```

## Summary

| If the method... | Does the caller notice? |
| --- | --- |
| Assigns a new value to a primitive parameter | No |
| Assigns a new object to a reference parameter | No |
| Changes the **contents** of the object the parameter points to | **Yes** |

> **Watch out:** "Java passes objects by reference" is a sentence you'll hear often and it is **false**. Java always passes by value; what happens is that, with objects, the value that is copied is a reference.

> **Moka:** Pocket rule: a method can never change **what your variable points to**, but it can change **what is inside** the thing it points to.
