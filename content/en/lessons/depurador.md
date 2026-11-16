Tests tell you **that** something fails; finding **where** and **why** is **debugging**. Filling the code with `System.out.println` works for small programs, but the professional tool is the IDE's **debugger**, which lets you stop the program, look inside and move forward instruction by instruction.

> **This playground** has no interactive debugger. The examples in this lesson run normally; to practise with the debugger, copy them into your IDE and follow the steps given.

## The debugging process

1. **Reproduce** the failure: find an input that always causes it. Without this, there's no way of knowing whether it has been fixed.
2. **Locate** the defect: narrow down the area of code where it can be.
3. **Understand** the cause: seeing where isn't enough, you have to know why.
4. **Fix** the defect.
5. **Check** that the failure has gone and that nothing else has been broken (regression tests). Ideally, turn the input that failed into a new test case.

## Breakpoints

A **breakpoint** is a mark on a line where the program **stops** when it runs in debug mode. It is set by clicking in the editor's left margin, next to the line number (a red dot appears). Then the program is launched with "Debug" (the bug icon) instead of "Run".

When it stops, the IDE shows:

- **Variables**: the current value of all the local variables and the object's attributes.
- **Call stack** (*frames*): which method called which to get there. It's the same information as an exception's stack trace, but live.
- **Watches**: expressions recalculated at each step, such as `total / counter` or `list.size()`.

### Special breakpoints

- **Conditional**: they only stop if a condition is met, for example `i == 500`. Essential in long loops.
- **Exception**: they stop the program the moment an exception of a type is thrown, before it propagates.
- **Logpoints**: they don't stop, they just write a message to the console. Like a `println` that doesn't clutter the code.

## Stepping

With the program stopped, you control the execution:

| Action | Shortcut (IntelliJ) | What it does |
| --- | --- | --- |
| **Step over** | F8 | Runs the whole current line and stops at the next one. If there is a method call, it runs it without going in |
| **Step into** | F7 | If the line calls a method, it goes into it and stops at its first line |
| **Step out** | Shift+F8 | Finishes the current method and stops on returning to the caller |
| **Run to cursor** | Alt+F9 | Carries on up to the line where the cursor is |
| **Resume** | F9 | Keeps running until the next breakpoint |
| **Evaluate expression** | Alt+F8 | Calculates any expression with the current values |

You can also **change a variable's value** in the middle of the program, to try what would happen with another value without starting again.

## An example to practise with

This program should calculate the average of the passing marks, but it gives a wrong result:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] marks = { 4, 7, 9, 3, 5 };
        System.out.println("Average of passes: " + passAverage(marks));
    }

    static double passAverage(int[] marks) {
        int sum = 0;
        int passed = 0;
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] >= 5) {
                sum += marks[i];
            }
            passed++;
        }
        return (double) sum / passed;
    }
}
```

The average of 7, 9 and 5 is 7, but it comes out as 4.2. To find the failure in your IDE:

1. Put a breakpoint on the line `if (marks[i] >= 5)`.
2. Launch in debug mode and watch `sum` and `passed`.
3. Move forward with *step over* loop by loop: you'll see that `passed` also goes up when the mark is a 4.

The `passed++` is outside the `if`. A `println` inside the loop would have led to the same thing, but the debugger doesn't force you to touch the code.

## Debugging without a debugger

When there's no debugger available (on a server, in this playground), you turn to:

- **Traces** with `System.err.println`, which don't mix with the normal output.
- **Logs** with levels, using a *logging* library (`java.util.logging`, SLF4J): they are left in the code and activated when needed.
- **Assertions**: `assert condition : "message";` checks something that should always be true and throws `AssertionError` if it isn't. They are only checked if the JVM is launched with `-ea` (*enable assertions*).
- **Reducing the problem**: removing code until you're left with the minimum that still fails.

## Typical errors discovered by debugging

- Variables updated in the wrong place (inside or outside a block).
- Loops that go round one time too many or too few (*off-by-one*).
- Conditions with `<` instead of `<=`, or with `&&` instead of `||`.
- Comparing texts with `==` instead of `equals`.
- Integer division where a decimal was expected.
- An object modified through another reference (unit 4 of Programming).

> **Watch out:** Don't "fix" a failure by changing things at random until it works. If you don't know why it has stopped failing, you've probably hidden the defect, not fixed it.

> **Moka:** The debugger lets you see what the program really does, not what you think it does. Almost always, the error lies in the difference between the two.
