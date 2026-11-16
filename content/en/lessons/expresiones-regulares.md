How do you check that a text is a valid postcode? With what you know so far: check that it has five characters and that they are all digits, with a loop. And an ID card number, a phone number, a number plate? Each format would need its own loop. **Regular expressions** solve all those cases with a single idea: **describing the shape** the text must have.

## What a regular expression is

A **regular expression** (or *regex*) is a **pattern**: a text that, with some special symbols, describes a set of possible texts. "Five digits" is written `\d{5}`; "one or more lowercase letters", `[a-z]+`.

The `String` method `matches` checks whether a **whole** text fits a pattern:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("41001".matches("\\d{5}"));
        System.out.println("4100".matches("\\d{5}"));
        System.out.println("4100A".matches("\\d{5}"));
    }
}
```

> **Watch out:** In regular expressions the backslash `\` has a meaning of its own, and inside a Java `String` it does too. That's why in code you have to write it **doubled**: the pattern `\d` is written `"\\d"`.

## The basic symbols

**Character classes**: they describe *which* character can appear.

| Pattern | Matches |
| --- | --- |
| `a` | Exactly the character `a` |
| `.` | Any character |
| `[abc]` | One of those characters: `a`, `b` or `c` |
| `[a-z]` | A lowercase letter (a range) |
| `[A-Za-z0-9]` | A letter or a digit |
| `[^abc]` | Any character **except** those |
| `\d` | A digit, the same as `[0-9]` |
| `\w` | A letter, a digit or an underscore |
| `\s` | A whitespace character (space, tab, line break) |

**Quantifiers**: they say *how many times* what comes right before them is repeated.

| Pattern | Repetitions |
| --- | --- |
| `x?` | Zero or one time (optional) |
| `x*` | Zero or more times |
| `x+` | One or more times |
| `x{3}` | Exactly three |
| `x{2,4}` | Between two and four |
| `x{2,}` | Two or more |

**Others**:

| Pattern | Meaning |
| --- | --- |
| `(ab)+` | Parentheses group: `ab` repeated one or more times |
| `cat\|dog` | Alternative: one thing or the other |
| `\.` | A literal full stop (the backslash removes the special meaning) |

## Validating formats

With those pieces you can describe almost every common format:

```java-run
public class Main {
    public static void main(String[] args) {
        // Spanish ID card (DNI): eight digits and an uppercase letter
        System.out.println("12345678Z".matches("\\d{8}[A-Z]"));

        // Spanish mobile number: starts with 6 or 7 and has nine digits
        System.out.println("612345678".matches("[67]\\d{8}"));

        // Number plate: four digits, an optional space and three letters
        System.out.println("1234 BCD".matches("\\d{4} ?[A-Z]{3}"));

        // Time in hh:mm format (roughly)
        System.out.println("09:45".matches("\\d{2}:\\d{2}"));
    }
}
```

Read each pattern from left to right, piece by piece: `[67]` (a 6 or a 7), `\d{8}` (eight digits).

A program that validates what the user types:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String code = keyboard.nextLine();

        if (code.matches("[A-Z]{3}-\\d{4}")) {
            System.out.println("Valid product code");
        } else {
            System.out.println("Wrong format: expected something like ABC-1234");
        }
    }
}
```
```stdin
JAV-2025
```

`matches` requires the **whole** text to match: `"ABC-1234x"` isn't valid.

## Replacing: replaceAll

`replaceAll(pattern, replacement)` changes **all** the parts of the text that match the pattern:

```java-run
public class Main {
    public static void main(String[] args) {
        String text = "Tel: 612 34 56 78  (mobile)";

        System.out.println(text.replaceAll("\\d", "#"));       // hides the digits
        System.out.println(text.replaceAll("\\s+", " "));      // several spaces → one
        System.out.println(text.replaceAll("[^0-9]", ""));     // keeps only the digits
    }
}
```

The last one is a very useful trick: `[^0-9]` means "anything that isn't a digit", and replacing it with nothing cleans up the text.

## Splitting: split

`split` also takes a regular expression, which lets you split by more than one symbol or by repeated spaces:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        String sentence = "  one   two three    four ";
        String[] words = sentence.trim().split("\\s+");
        System.out.println(words.length);
        System.out.println(Arrays.toString(words));

        String data = "ana;luis,marta;pepe";
        System.out.println(Arrays.toString(data.split("[;,]")));
    }
}
```

## Finding every occurrence: Pattern and Matcher

To locate **each piece** of the text that fits a pattern you use two classes from the `java.util.regex` package: `Pattern` (the compiled pattern) and `Matcher` (the searcher). With `find()` you move from match to match, and `group()` returns the text found:

```java-run
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String text = "Orders: A-104, B-27 and C-3301. Total: 3.";

        Pattern pattern = Pattern.compile("[A-Z]-\\d+");
        Matcher finder = pattern.matcher(text);

        while (finder.find()) {
            System.out.println(finder.group() + " at position " + finder.start());
        }
    }
}
```

## Use your head

Regular expressions are very powerful and for that very reason they are overused. Two pieces of advice:

- A pattern **checks the shape**, not the meaning: `\d{2}:\d{2}` accepts `99:99`, which isn't a time. Validate the format with the regex and the values with normal code.
- If the pattern doesn't fit on one line or nobody can read it, split it up or solve it another way.

> **Moka:** An old programmers' joke: "I had a problem and decided to use a regular expression. Now I have two problems." Use them for what they are good at, validating and splitting simple formats, and they'll save you a lot of code.
