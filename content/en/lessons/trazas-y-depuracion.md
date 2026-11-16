With conditionals and loops your programs can now go wrong in interesting ways: they compile, they run... and they give a result that is not the expected one. Finding and fixing those faults is called **debugging**, and it is a skill you train just like programming.

## Three kinds of errors

| Kind | When it shows up | Who detects it | Example |
| --- | --- | --- | --- |
| **Compile-time** | When compiling | The compiler | A missing `;`, an undeclared variable |
| **Runtime** | While it runs | The JVM, with an exception | Dividing by zero |
| **Logic** | It never "shows up" | **You**, when checking the results | Adding where you should subtract |

The first two warn you. The logic error is the dangerous one: the program ends without complaining and delivers a wrong result. To find it you need to know what the program **really** does, which doesn't always match what you thought you wrote.

## The trace: running the program by hand

**Tracing** means following the program step by step, writing down the value of each variable in a table. Do it with this code before running it:

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 3;
        int b = 10;

        while (a < b) {
            a += 2;
            b--;
        }

        System.out.println(a + " " + b);
    }
}
```

| Step | `a` | `b` | `a < b` |
| --- | --- | --- | --- |
| Start | 3 | 10 | true → enters |
| 1st lap | 5 | 9 | true → repeats |
| 2nd lap | 7 | 8 | true → repeats |
| 3rd lap | 9 | 7 | false → leaves |

The output is `9 7`. The golden rule of tracing: **don't think about what the program "should" do; do what each line says**, just as the machine would.

## Tracing with println

When the program is long, let it tell you what it does: add temporary `println`s that show the variables at the key points. This program should add the numbers from 1 to 5 (15), but it prints something else:

```java-run
public class Main {
    public static void main(String[] args) {
        int sum = 0;

        for (int i = 1; i < 5; i++) {
            sum += i;
            System.out.println("[trace] i=" + i + " sum=" + sum);
        }

        System.out.println("Total: " + sum);
    }
}
```

The trace makes it obvious: the loop never reaches `i=5`. The fault is in the condition (`i < 5` instead of `i <= 5`). Fix it and, once it works, **delete the trace lines**: they are not part of the program.

## A method for debugging

1. **Reproduce the fault.** Find a specific input with which it always fails.
2. **Compare** what you expected with what you get. How exactly do they differ?
3. **Narrow it down.** With a trace, find the first moment a variable has an unexpected value. The error is just before it.
4. **Form a hypothesis** ("the loop does one lap too few") and test it.
5. **Change just one thing** and test again. Changing three things at once makes it impossible to know which one was right.
6. **Try other cases**, especially the boundaries: zero, a single value, the maximum value, negative numbers.

## The debugger

Development environments (IntelliJ IDEA, Eclipse, VS Code...) include a **debugger**, a tool that does the tracing for you:

- A **breakpoint** stops the program at the line you mark.
- With the program stopped you can **inspect** the value of every variable.
- You can move forward **step by step**: one line at a time (*step over*) or going into methods (*step into*).
- You can also **resume** execution until the next breakpoint.

It is exactly the same idea as the trace table, but automatic. You will use it in depth in the Development Environments module; here on the website, your debugger is tracing by hand and `println`.

## Typical faults in this unit

When something doesn't work, check this list first:

- `=` where you meant `==`, or `&&` where you meant `||`.
- A stray semicolon after `if (...)`, `while (...)` or `for (...)`.
- Missing braces: the `if` or the loop only controls the first statement.
- **Off-by-one error**: `<` where `<=` was needed, or starting at 1 instead of 0.
- Counters or accumulators not initialised, or **initialised inside the loop**.
- A control variable that never changes: infinite loop.
- Integer division where decimals were needed.
- In the classic `switch`, a forgotten `break`.

> **Watch out:** When a program fails, the temptation is to change things at random until it works. Even if it ends up working, you won't know why, and the fault will come back. First understand; then fix.

> **Moka:** A veteran's tip: explain the code line by line to someone, even if it's a rubber duck. Halfway through the explanation you usually find the fault yourself. Programmers call it, quite seriously, *rubber duck debugging*.
