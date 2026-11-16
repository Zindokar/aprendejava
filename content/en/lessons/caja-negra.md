In **black-box** testing the program is treated as a closed box: you don't look at the code, only at **what goes in and what comes out**. The test cases are designed from the **specification**. Since you can't test with every possible input, you need techniques to choose a few that represent them all. The two fundamental ones are **equivalence classes** and **boundary value analysis**.

## Equivalence classes

An **equivalence class** is a set of inputs for which the program is expected to behave **the same way**. If it works with one value of the class, it is assumed to work with all of them; if it fails with one, it will fail with all of them. So **one test case per class** is enough.

You have to identify **valid** classes (correct inputs) and **invalid** classes (inputs the program must reject).

### Example

> Specification: the function receives a person's **age** (an integer) and returns `"minor"` if they are under 18, `"adult"` from 18 to 64 and `"retired"` from 65 to 120. Any other value is an error.

| Input | Valid classes | Invalid classes |
| --- | --- | --- |
| Age | V1: 0 ≤ age ≤ 17; V2: 18 ≤ age ≤ 64; V3: 65 ≤ age ≤ 120 | I1: age < 0; I2: age > 120; I3: not an integer |

Test cases: one per class, for example 10 (V1), 40 (V2), 80 (V3), -5 (I1), 150 (I2), "abc" (I3).

### Rules for identifying classes

| If the specification says… | Classes |
| --- | --- |
| A **range** of values (from 1 to 99) | One valid (inside) and two invalid (below and above) |
| A specific **number** of values (from 1 to 3 surnames) | One valid and two invalid (none, more than three) |
| A **set** of values treated differently (DAM, DAW, ASIR) | One valid for each value and one invalid (any other) |
| A **condition** that must be met (starts with a letter) | One valid (it meets it) and one invalid (it doesn't) |

When combining them into test cases: each valid case can cover **several valid classes** at once, but each invalid case must cover **a single invalid class**. If a case had two incorrect pieces of data, when it was rejected you wouldn't know which of the two was detected.

## Boundary value analysis

Experience shows that errors pile up at the **edges** of the classes: `<` instead of `<=`, a loop that goes round one time too many, an array that starts at 1… Boundary value analysis complements equivalence classes by choosing the values **right on the edges and on either side of them**.

For a range from `a` to `b`, you test: **a−1, a, a+1, b−1, b, b+1**.

In the age example, the boundaries of V2 (18 to 64) give: 17, 18, 19, 63, 64, 65. And those of the whole range: -1, 0, 120, 121.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] cases = { -1, 0, 17, 18, 64, 65, 120, 121 };
        for (int age : cases) {
            System.out.println(age + " → " + classify(age));
        }
    }

    // Do the boundary values detect the defect?
    static String classify(int age) {
        if (age < 0 || age > 120) return "error";
        if (age < 18) return "minor";
        if (age < 64) return "adult";
        return "retired";
    }
}
```

The case `64` gives "retired" when the specification says "adult". Any value of the class, such as 40, would never have detected it.

## Other black-box techniques

- **Error guessing**: using experience to test the cases that usually fail: zero, the empty string, `null`, single-element lists, repeated values, special characters.
- **Decision tables**: when the result depends on **combinations of conditions**, a table is made with all the combinations and the expected action for each one, and each column is a test case.
- **State transition**: when the system has states (an order pending, shipped, delivered), the valid and invalid transitions are tested.

## Advantages and limits

Black-box testing tests what the user sees and can be prepared **before** the code is written, with just the specification. But it doesn't guarantee that all the code has been gone through: there may be code no test runs. That's what white-box testing is for, which you'll see in the next lesson. The two techniques complement each other.

> **Watch out:** Remember to always include the **invalid** classes. A program that works with the correct data but breaks with an incorrect one is just as wrong.

> **Moka:** If you can only choose a few cases, choose the edges. That's where almost all errors hide.
