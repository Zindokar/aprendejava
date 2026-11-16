Black-box tests look at the program from the outside. **White-box** (or glass-box) tests look at it **from the inside**: they are designed from the **code**, with the goal of making the tests go through its instructions, its decisions and its paths. That way you uncover code no test runs and, therefore, that nobody has checked.

## Coverage

**Coverage** measures which part of the code the tests run. There are several criteria, from least to most demanding:

| Criterion | What it requires | Example with `if (a > 0 && b > 0)` |
| --- | --- | --- |
| **Statement** | That each instruction is run at least once | A case that enters the `if` is enough |
| **Decision** (branch) | That each decision takes the true and the false value | One case that enters and another that doesn't |
| **Condition** | That each simple condition (`a > 0`, `b > 0`) is true and false | `a` and `b` must take both values |
| **Path** | That all the program's possible paths are gone through | It grows very fast: with loops, it can be infinite |

100 % statement coverage is a reasonable minimum, but it guarantees nothing: a line that has been run isn't a **correct** line. Coverage tools (JaCoCo, the one built into IntelliJ) colour in green the lines run by the tests and in red those that aren't.

## The flow graph

To analyse the paths, the code is drawn as a **flow graph**:

- Each **node** represents one or more statements run one after another, or a condition.
- Each **edge** represents a possible step from one node to another.
- The **regions** are the closed areas bounded by the edges, also counting the outer one.

```java
static String classify(int n) {
    String r;                       // 1
    if (n < 0) {                    // 1
        r = "negative";             // 2
    } else if (n == 0) {            // 3
        r = "zero";                 // 4
    } else {
        r = "positive";             // 5
    }
    return r;                       // 6
}
```

```text
        (1) n<0?
       /       \
     (2)       (3) n==0?
      |       /       \
      |     (4)       (5)
       \     |       /
        \    |      /
            (6)
```

## Cyclomatic complexity

McCabe's **cyclomatic complexity**, V(G), measures how many **independent paths** a program has. It indicates two things: how complex the code is and **how many test cases** are needed, at least, to go through all the independent paths. It is calculated in three equivalent ways:

| Formula | In the example |
| --- | --- |
| V(G) = edges − nodes + 2 | 7 − 6 + 2 = **3** |
| V(G) = predicate (decision) nodes + 1 | 2 + 1 = **3** |
| V(G) = number of regions | 2 closed + 1 outer = **3** |

The second is the most practical on the code: **count the decisions and add one**. Each `if`, `while`, `for`, `case` and each `&&` or `||` in a compound condition adds a decision.

| V(G) | Usual interpretation |
| --- | --- |
| 1 – 10 | Simple code, low risk |
| 11 – 20 | Moderately complex |
| 21 – 50 | Complex, high risk |
| > 50 | It can't be tested properly: it has to be split up |

A method with high complexity is hard to understand, to test and to maintain. Code analysers (unit 4) warn when a method exceeds it.

## Independent paths and test cases

An **independent path** introduces at least one new edge compared with the previous ones. In the example, with V(G) = 3:

| Path | Nodes | Test case | Expected result |
| --- | --- | --- | --- |
| P1 | 1 → 2 → 6 | n = -5 | `"negative"` |
| P2 | 1 → 3 → 4 → 6 | n = 0 | `"zero"` |
| P3 | 1 → 3 → 5 → 6 | n = 7 | `"positive"` |

With these three cases all the statements and all the branches are run.

## Measuring coverage

Coverage tools count which lines are run. The idea can be imitated by hand: mark each branch and see which ones a battery of tests visits.

```java-run
import java.util.TreeSet;

public class Main {
    static TreeSet<String> visited = new TreeSet<>();

    public static void main(String[] args) {
        int[] tests = { 5, 12 };              // do they cover all the branches?
        for (int t : tests) {
            classify(t);
        }
        System.out.println("Branches visited: " + visited);
        System.out.println("Branch coverage: " + visited.size() + "/3");
    }

    static String classify(int n) {
        if (n < 0) {
            visited.add("A");
            return "negative";
        } else if (n == 0) {
            visited.add("B");
            return "zero";
        }
        visited.add("C");
        return "positive";
    }
}
```

Two tests, and both along the same path: 33 % branch coverage. Add `-1` and `0` to the array and you'll reach 100 %.

## White box and black box

| | Black box | White box |
| --- | --- | --- |
| Based on | The specification | The code |
| Detects | Missing features or ones that don't do what was asked | Untested code, forgotten paths, dead code |
| Doesn't detect | Code nobody tests | **Missing** features (you can't cover what doesn't exist) |
| When it's designed | Before programming | After programming |

They complement each other: first black-box cases are designed and then they are measured with white-box criteria to add the missing ones.

> **Watch out:** 100 % coverage doesn't mean there are no errors. It means all the lines have been run at least once, not that their result has been checked with the values that make them fail.

> **Moka:** If you need twenty tests to cover a method, the problem isn't the tests: it's the method. Split it up.
