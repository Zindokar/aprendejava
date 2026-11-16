Clear code largely explains itself: good names, short methods. But there are things the code can't say: what a class is for, what each parameter means, which values are accepted, which exceptions a method can throw. That information goes in the **documentation**, and in Java there's a standard tool for writing it alongside the code: **Javadoc**.

## Types of comments in Java

| Syntax | Use |
| --- | --- |
| `// text` | Single-line comment, for whoever reads the code |
| `/* text */` | Multi-line comment, the same |
| `/** text */` | **Documentation comment**: Javadoc processes it |

Normal comments explain the **why** of a decision in the code ("we use `long` because the cents can exceed the maximum of `int`"). Javadoc comments describe the **what**: how a class or method is used, without needing to read its code.

## Writing a Javadoc comment

It is written just **before** the class, method, constructor or attribute it documents:

```java
/**
 * Represents a bank account with a balance that can never be negative.
 *
 * @author Ada Lovelace
 * @version 1.2
 */
public class Account {

    /**
     * Withdraws money from the account if there is enough balance.
     * <p>
     * The operation isn't carried out if the amount is greater than the available balance.
     *
     * @param amount amount to withdraw, in euros; it must be positive
     * @return {@code true} if the withdrawal has been made, {@code false} if there wasn't enough balance
     * @throws IllegalArgumentException if the amount is zero or negative
     * @see #deposit(double)
     */
    public boolean withdraw(double amount) {
        // ...
    }
}
```

- The **first sentence** is the summary: it appears in the lists and in the IDE's suggestions. It should be short and end with a full stop.
- Then, a more detailed description if needed. Basic HTML can be used (`<p>`, `<ul>`, `<b>`).
- At the end, the **tags**, each on its own line.

## Main tags

| Tag | Where | Describes |
| --- | --- | --- |
| `@param name description` | Methods and constructors | A parameter (one tag per parameter, in order) |
| `@return description` | Methods that return something | The returned value |
| `@throws Type description` | Methods and constructors | An exception it can throw and when |
| `@author name` | Classes | Author |
| `@version text` | Classes | Version |
| `@since version` | Any | Since which version it exists |
| `@see reference` | Any | Link to another related class or method |
| `@deprecated explanation` | Any | It's obsolete and what to use instead |
| `{@code text}` | Inside the text | Formats as code |
| `{@link Class#method}` | Inside the text | Link to another element |

## Generating the documentation

The JDK's `javadoc` tool reads the code and generates an HTML website, with the same look as the official Java documentation:

```text
javadoc -d doc -author -version src/main/java/com/example/bank/*.java
```

With Maven: `mvn javadoc:javadoc` (the result goes in `target/site/apidocs`). In the IDE: *Tools → Generate JavaDoc* in IntelliJ, *Project → Generate Javadoc* in Eclipse.

The IDE also shows the documentation when you hover over a method or when autocompleting: that's why documenting your classes well helps the whole team while programming. If you type `/**` and press Enter above a method, the IDE creates the skeleton with the necessary `@param`, `@return` and `@throws`.

The official Java documentation (that of `String`, `ArrayList`…) is generated exactly like this, from the comments in its source code.

## What to document

- **Always** what is `public` or `protected`: it's what others will use.
- The **preconditions** (which values are accepted) and what happens if they aren't met.
- The **effects** that aren't obvious from the name.
- You don't need to document the obvious: a getter `getName()` with "Returns the name" adds nothing.

## Other project documentation

Javadoc documents the API, but a project needs more:

- **README**: what the project is, how it's installed, how it's run, how to contribute. It's the first thing you see on GitHub. It is written in **Markdown**.
- **CHANGELOG**: what changes in each version.
- **User documentation**: manuals and help.
- **Design documentation**: UML diagrams (units 5 and 6), architecture decisions.

## A miniature generator

Javadoc works by reading the source code and extracting the `/** */` comments and the declarations that follow them. The idea, greatly simplified:

```java-run
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String code = """
                /**
                 * Adds two numbers.
                 * @param a the first
                 * @param b the second
                 */
                public int add(int a, int b) { return a + b; }

                /** Returns the greater of two numbers. */
                public int max(int a, int b) { return Math.max(a, b); }
                """;

        Matcher m = Pattern.compile("/\\*\\*(.*?)\\*/\\s*public\\s+(.*?)\\s*\\{", Pattern.DOTALL).matcher(code);
        while (m.find()) {
            String comment = m.group(1).replaceAll("(?m)^\\s*\\*\\s?", "").trim();
            String summary = comment.split("\\.")[0] + ".";
            System.out.println(m.group(2) + "\n    " + summary);
        }
    }
}
```

> **Watch out:** Out-of-date documentation is worse than none, because it misleads. When you change what a method does, change its Javadoc too in the same commit.

> **Moka:** Document with in mind whoever will use your method without being able to read its code. Very often, that person will be you in six months.
