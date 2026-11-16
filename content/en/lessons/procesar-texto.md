A `String` is, deep down, an array of characters with methods. Everything you have learnt about arrays (going through, counting, searching, accumulating) works for **processing text**: counting words, reversing a sentence, encrypting a message. In this lesson you'll bring together `String`, `char` and `StringBuilder` to do it properly.

## Going through a text

Character by character, with an index or with a for-each over `toCharArray()`:

```java-run
public class Main {
    public static void main(String[] args) {
        String text = "Hello Java";

        for (int i = 0; i < text.length(); i++) {
            System.out.print(text.charAt(i) + "-");
        }
        System.out.println();

        int spaces = 0;
        for (char c : text.toCharArray()) {
            if (c == ' ') {
                spaces++;
            }
        }
        System.out.println("Spaces: " + spaces);
    }
}
```

Remember: `charAt` returns a `char`, and `char`s are compared with `==` and written with **single** quotes.

## chars are numbers

Each character has a numeric code, and those of the letters are **consecutive**: `'a'` is 97, `'b'` 98... That lets you do arithmetic with them:

```java-run
public class Main {
    public static void main(String[] args) {
        char letter = 'c';

        System.out.println((int) letter);           // its code
        System.out.println((char) (letter + 1));    // the next letter
        System.out.println(letter - 'a');           // its position in the alphabet, from 0
        System.out.println(letter >= 'a' && letter <= 'z');

        char digit = '7';
        System.out.println(digit - '0');            // the numeric value of the digit
    }
}
```

`letter - 'a'` and `digit - '0'` are two classic tricks: they turn a letter into its position number and a digit character into its value.

## The problem with concatenating in a loop

Since `String`s are immutable, each `+=` creates a **new text** by copying everything before it. In a long loop that means thousands of discarded objects:

```java
String result = "";
for (int i = 0; i < 10000; i++) {
    result += i;        // creates 10,000 intermediate Strings
}
```

## StringBuilder

**`StringBuilder`** is a **mutable** text: the same object is changed, without creating copies. It is the right tool for building a text piece by piece.

| Method | What it does |
| --- | --- |
| `append(x)` | Adds to the end (accepts any type) |
| `insert(pos, x)` | Inserts at a position |
| `deleteCharAt(pos)` | Deletes a character |
| `delete(from, to)` | Deletes a stretch |
| `setCharAt(pos, c)` | Replaces a character |
| `reverse()` | Reverses it |
| `length()`, `charAt(pos)` | The same as in `String` |
| `toString()` | Returns the resulting `String` |

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");

        sb.append(" 21");
        sb.insert(0, "Hello, ");
        sb.setCharAt(0, 'h');
        System.out.println(sb);

        sb.reverse();
        System.out.println(sb);

        String result = sb.toString();
        System.out.println(result.length());
    }
}
```

## Building a transformed text

The usual pattern: go through the original text, decide what to do with each character and add the result to a `StringBuilder`. For example, removing the vowels:

```java-run
public class Main {
    public static void main(String[] args) {
        String text = "Programming in Java";
        StringBuilder noVowels = new StringBuilder();

        for (char c : text.toCharArray()) {
            if ("aeiouAEIOU".indexOf(c) == -1) {
                noVowels.append(c);
            }
        }

        System.out.println(noVowels);
    }
}
```

`"aeiouAEIOU".indexOf(c)` is a shortcut for asking "is `c` one of these letters?": it returns `-1` if it isn't.

## A simple cipher

The **Caesar cipher** replaces each letter with the one a few positions further on in the alphabet. It combines everything above: `char` arithmetic, modulo to wrap around when you reach `z` and a `StringBuilder`:

```java-run
public class Main {
    public static void main(String[] args) {
        String message = "hello zebra";
        int shift = 3;
        StringBuilder encrypted = new StringBuilder();

        for (char c : message.toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                int position = (c - 'a' + shift) % 26;
                encrypted.append((char) ('a' + position));
            } else {
                encrypted.append(c);
            }
        }

        System.out.println(encrypted);
    }
}
```

## Words: split and join

To work word by word, `split` cuts a text into pieces and returns an array of `String`s:

```java-run
public class Main {
    public static void main(String[] args) {
        String sentence = "the quick brown fox jumps";
        String[] words = sentence.split(" ");

        System.out.println("Words: " + words.length);

        String longest = words[0];
        for (String w : words) {
            if (w.length() > longest.length()) {
                longest = w;
            }
        }
        System.out.println("The longest: " + longest);

        System.out.println(String.join("-", words));
    }
}
```

If there can be **several spaces in a row** between the words, `split(" ")` produces empty words. The solution is `text.trim().split("\\s+")`, which splits on "one or more spaces"; you'll fully understand it in the next lesson, on regular expressions.

## String or StringBuilder?

| Situation | Use |
| --- | --- |
| A text that doesn't change, or is used as it is | `String` |
| A few concatenations outside loops | `String` and `+` |
| Building a text inside a loop | `StringBuilder` |
| Inserting, deleting or reversing characters | `StringBuilder` |

> **Watch out:** `StringBuilder` doesn't have an `equals` that compares the contents: `sb1.equals(sb2)` compares references. To compare, convert to `String`: `sb1.toString().equals(sb2.toString())`.

> **Moka:** Think of `String` as a printed text and of `StringBuilder` as a pencil draft. You write on the draft and, when it is finished, you make a clean copy with `toString()`.
