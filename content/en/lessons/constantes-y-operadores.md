You already know how to store data. Now it's time to **do things with it**: calculate, compare and combine conditions. The tools for that are operators.

## Constants: variables that don't vary

Some values must not change while the program runs: the VAT rate, the minutes in an hour, the maximum number of attempts. They are declared with the word **`final`** and, by convention, in upper case:

```java-run
public class Main {
    public static void main(String[] args) {
        final int MINUTES_PER_HOUR = 60;
        final double VAT = 0.21;

        System.out.println(MINUTES_PER_HOUR);
        System.out.println(VAT);

        // Remove the slashes from the next line and run:
        // VAT = 0.10;
    }
}
```

If you try to modify a constant, the program **does not compile**. Constants give a name to "magic numbers" (what was that `60` again?) and stop anyone from changing them by mistake.

## Arithmetic operators

| Operator | Operation | Example | Result |
| --- | --- | --- | --- |
| `+` | Addition | `7 + 2` | `9` |
| `-` | Subtraction | `7 - 2` | `5` |
| `*` | Multiplication | `7 * 2` | `14` |
| `/` | Division | `7 / 2` | `3` ⚠️ |
| `%` | Remainder (modulo) | `7 % 2` | `1` |

An **expression** is any combination of values, variables and operators that produces a result: `7 + 2`, `price * quantity`, `age >= 18`.

## Integer division

The most surprising result in the table is `7 / 2`. When **both operands are integers**, Java performs **integer division** and discards the decimals (it doesn't round: it truncates). It is enough for one of the two to be a decimal to get a real division:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2);
        System.out.println(7.0 / 2);
        System.out.println(7 % 2);
    }
}
```

The **`%`** operator returns the **remainder** of the integer division. Together, `/` and `%` solve a huge number of problems: finding out whether a number is even (`n % 2 == 0`), splitting a number into its digits or converting units:

```java-run
public class Main {
    public static void main(String[] args) {
        final int MINUTES_PER_HOUR = 60;
        int duration = 135;

        int hours = duration / MINUTES_PER_HOUR;
        int minutes = duration % MINUTES_PER_HOUR;

        System.out.println(hours + " h " + minutes + " min");
    }
}
```

> **Watch out:** Dividing an integer by zero (`5 / 0`) is not a compilation error: the program starts and stops with an `ArithmeticException` **exception**. It is your first *runtime* error.

## Compound assignment, increment and decrement

Modifying a variable based on its own value is so common that it has shortcuts:

| Shortcut | Equivalent to |
| --- | --- |
| `x += 5` | `x = x + 5` |
| `x -= 5` | `x = x - 5` |
| `x *= 2` | `x = x * 2` |
| `x /= 2` | `x = x / 2` |
| `x %= 3` | `x = x % 3` |
| `x++` | `x = x + 1` |
| `x--` | `x = x - 1` |

```java-run
public class Main {
    public static void main(String[] args) {
        int points = 10;
        points += 5;
        points *= 2;
        points--;
        System.out.println(points);
    }
}
```

`++` and `--` can go before (`++x`) or after (`x++`) the variable. If the statement does only that, it makes no difference. Inside a larger expression it **does** matter: `++x` increments and then uses the value; `x++` uses the value and then increments. To avoid confusion, use them in a statement of their own.

## Relational operators

They compare two values and return a **`boolean`**:

| Operator | Meaning |
| --- | --- |
| `==` | Equal to |
| `!=` | Not equal to |
| `>` `<` | Greater than, less than |
| `>=` `<=` | Greater than or equal to, less than or equal to |

```java-run
public class Main {
    public static void main(String[] args) {
        int age = 17;
        boolean isAdult = age >= 18;
        System.out.println(isAdult);
        System.out.println(age % 2 == 0);
    }
}
```

> **Watch out:** `=` assigns and `==` compares. Mixing them up is a classic. And remember: `==` is for primitive types; to compare the contents of two `String` values another mechanism is used (`equals`), which you will see later on.

## Logical operators

They combine `boolean` values to build more complex conditions:

| Operator | Name | It is `true` when... |
| --- | --- | --- |
| `a && b` | AND | **both** are `true` |
| `a \|\| b` | OR | **at least one** is `true` |
| `!a` | NOT | `a` is `false` |

```java-run
public class Main {
    public static void main(String[] args) {
        int age = 20;
        boolean hasTicket = false;
        boolean isVip = true;

        boolean canEnter = (age >= 18 && hasTicket) || isVip;
        System.out.println(canEnter);
        System.out.println(!canEnter);
    }
}
```

`&&` and `||` use **short-circuit** evaluation: if the result is already known from the first operand, the second one is not even looked at. In `false && anything` the result is always `false`.

## Precedence: who goes first

When an expression mixes operators, Java follows an order of **precedence**. From highest to lowest:

1. Parentheses `( )`
2. Unary: `++` `--` `!` `-` (sign)
3. Multiplicative: `*` `/` `%`
4. Additive: `+` `-`
5. Relational: `<` `<=` `>` `>=`
6. Equality: `==` `!=`
7. Logical AND: `&&`
8. Logical OR: `||`
9. Assignment: `=` `+=` `-=` ...

With equal precedence, evaluation goes from left to right.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(2 + 3 * 4);
        System.out.println((2 + 3) * 4);
        System.out.println(10 - 4 - 3);
    }
}
```

> **Moka:** There's no need to memorise the table. When in doubt, add **parentheses**: they cost nothing and make your intention clear.
