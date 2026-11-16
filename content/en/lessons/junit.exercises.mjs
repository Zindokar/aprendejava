import { java } from '../../_helpers.mjs';

// ---------- Exercise 1: Discount ----------
const DISCOUNT_MAIN = java`
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.launcher.Launcher;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;

// Main runs your tests with JUnit 5, as the IDE would, against the correct code
// and against three versions with errors (mutants). You don't need to change it.
public class Main {
    public static void main(String[] args) {
        Discount.mutant = 0;
        long failures = run(DiscountTest.class, true);
        System.out.println(failures == 0 ? "With the correct code: all passed" : "With the correct code: " + failures + " fail");

        int detected = 0;
        for (int m = 1; m <= 3; m++) {
            Discount.mutant = m;
            if (run(DiscountTest.class, false) > 0) {
                detected++;
            }
        }
        System.out.println("Mutants detected: " + detected + " of 3");
    }

    static final Launcher JUNIT = LauncherFactory.create();

    // Runs the class's tests with JUnit and returns how many fail.
    static long run(Class<?> testClass, boolean show) {
        SummaryGeneratingListener summary = new SummaryGeneratingListener();
        JUNIT.execute(LauncherDiscoveryRequestBuilder.request().selectors(selectClass(testClass)).build(), summary);
        if (show) {
            summary.getSummary().getFailures().forEach(f -> System.out.println("  ✘ " + f.getTestIdentifier().getDisplayName() + ": " + f.getException().getMessage()));
        }
        return summary.getSummary().getTotalFailureCount();
    }
}

// Class under test. DON'T CHANGE IT: the "mutant" number turns on versions
// with deliberately introduced errors to check whether your tests detect them.
class Discount {
    static int mutant = 0;

    // Returns the price after applying the discount percentage (from 0 to 100).
    // If the percentage is outside that range, it throws IllegalArgumentException.
    static double apply(double price, int percent) {
        if (percent < 0 && mutant != 1) {
            throw new IllegalArgumentException("Negative percentage");
        }
        if (mutant == 2 ? percent >= 100 : percent > 100) {
            throw new IllegalArgumentException("Percentage greater than 100");
        }
        if (mutant == 3) {
            return price * percent / 100;
        }
        return price * (100 - percent) / 100;
    }
}
`;

// ---------- Exercise 2: Stack ----------
const STACK_MAIN = java`
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.launcher.Launcher;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;

// Main runs your tests with JUnit 5, as the IDE would, against the correct code
// and against three versions with errors (mutants). You don't need to change it.
public class Main {
    public static void main(String[] args) {
        Stack.mutant = 0;
        long failures = run(StackTest.class, true);
        System.out.println(failures == 0 ? "With the correct code: all passed" : "With the correct code: " + failures + " fail");

        int detected = 0;
        for (int m = 1; m <= 3; m++) {
            Stack.mutant = m;
            if (run(StackTest.class, false) > 0) {
                detected++;
            }
        }
        System.out.println("Mutants detected: " + detected + " of 3");
    }

    static final Launcher JUNIT = LauncherFactory.create();

    // Runs the class's tests with JUnit and returns how many fail.
    static long run(Class<?> testClass, boolean show) {
        SummaryGeneratingListener summary = new SummaryGeneratingListener();
        JUNIT.execute(LauncherDiscoveryRequestBuilder.request().selectors(selectClass(testClass)).build(), summary);
        if (show) {
            summary.getSummary().getFailures().forEach(f -> System.out.println("  ✘ " + f.getTestIdentifier().getDisplayName() + ": " + f.getException().getMessage()));
        }
        return summary.getSummary().getTotalFailureCount();
    }
}

// Class under test. DON'T CHANGE IT: the "mutant" number turns on versions with errors.
// A stack of texts: push() puts on top, pop() removes and returns the top one,
// isEmpty() says whether it has no elements. Popping an empty stack throws IllegalStateException.
class Stack {
    static int mutant = 0;
    private final java.util.ArrayList<String> data = new java.util.ArrayList<>();

    void push(String s) {
        data.add(s);
    }

    String pop() {
        if (data.isEmpty()) {
            if (mutant == 3) return null;
            throw new IllegalStateException("Empty stack");
        }
        return mutant == 2 ? data.remove(0) : data.remove(data.size() - 1);
    }

    boolean isEmpty() {
        return mutant == 1 ? data.size() <= 1 : data.isEmpty();
    }
}
`;

export default [
  {
    id: 'junit-1',
    type: 'code',
    title: 'Tests that detect errors',
    prompt:
      'Write in `DiscountTest` the unit tests for the method `Discount.apply(price, percent)`, which returns the price with the discount applied and throws `IllegalArgumentException` if the percentage isn\'t between **0 and 100** (both valid).\n\nThe program runs your tests with the correct code (they must all pass) and then against **three versions with hidden errors** (they must fail with each one). Think about the equivalence classes and the **boundary values**. Use `assertEquals(expected, actual, 0.001)` to compare decimals and `assertThrows` for the exceptions.\n\nIf any test fails with the correct code, it shows which one and why. When everything is right, the output will be:\n\n```text\nWith the correct code: all passed\nMutants detected: 3 of 3\n```',
    starter:
      DISCOUNT_MAIN +
      java`
class DiscountTest {

    @Test
    void tenPercentOfOneHundred() {
        assertEquals(90.0, Discount.apply(100, 10), 0.001);
    }

    // Add more tests here

}
`,
    hint: 'You need, at least: a normal case (already there), a negative percentage that throws the exception, the boundary 100 (it is valid and leaves the price at 0) and a case that tells "discount" apart from "what is paid" with a percentage other than 50.',
    solution:
      DISCOUNT_MAIN +
      java`
class DiscountTest {

    @Test
    void tenPercentOfOneHundred() {
        assertEquals(90.0, Discount.apply(100, 10), 0.001);
    }

    @Test
    void negativePercentageThrowsException() {
        assertThrows(IllegalArgumentException.class, () -> Discount.apply(100, -1));
    }

    @Test
    void oneHundredPercentLeavesThePriceAtZero() {
        assertEquals(0.0, Discount.apply(80, 100), 0.001);
    }

    @Test
    void moreThanOneHundredThrowsException() {
        assertThrows(IllegalArgumentException.class, () -> Discount.apply(80, 101));
    }

    @Test
    void zeroPercentDoesNotChangeThePrice() {
        assertEquals(80.0, Discount.apply(80, 0), 0.001);
    }
}
`,
    require: [{ pattern: 'assertThrows\\s*\\(', message: 'Also test the cases where an exception must be thrown, with `assertThrows`.' }],
    forbid: [{ pattern: 'class\\s+DiscountTest[\\s\\S]*?\\bmutant\\b', message: 'The tests mustn\'t look at the `mutant` variable: they have to detect the errors by the result.' }],
    tests: [{ name: 'Tests and mutants', expected: 'With the correct code: all passed\nMutants detected: 3 of 3\n' }],
  },
  {
    id: 'junit-2',
    type: 'code',
    title: 'Testing a stack',
    prompt:
      'Write the tests for the `Stack` class in `StackTest`. According to its specification:\n\n- A new stack is empty; after pushing something, it isn\'t.\n- `pop()` returns the **last** element pushed.\n- Popping an empty stack throws `IllegalStateException`.\n\nAs in the previous exercise, your tests must pass with the correct class and detect the **three versions with errors**. Watch out: one of the errors only appears when the stack has **a single** element.\n\nWhen everything is right, the output will be:\n\n```text\nWith the correct code: all passed\nMutants detected: 3 of 3\n```',
    starter:
      STACK_MAIN +
      java`
class StackTest {

    @Test
    void newStackIsEmpty() {
        Stack s = new Stack();
        assertTrue(s.isEmpty());
    }

    // Add more tests here

}
`,
    hint: 'Test that after pushing a single element the stack isn\'t empty; that when pushing "a" and "b", "b" is popped first; and that popping an empty stack throws `IllegalStateException`.',
    solution:
      STACK_MAIN +
      java`
class StackTest {

    @Test
    void newStackIsEmpty() {
        Stack s = new Stack();
        assertTrue(s.isEmpty());
    }

    @Test
    void withOneElementIsNotEmpty() {
        Stack s = new Stack();
        s.push("a");
        assertFalse(s.isEmpty());
    }

    @Test
    void popsTheLastPushed() {
        Stack s = new Stack();
        s.push("a");
        s.push("b");
        assertEquals("b", s.pop());
        assertEquals("a", s.pop());
    }

    @Test
    void poppingEmptyThrowsException() {
        Stack s = new Stack();
        assertThrows(IllegalStateException.class, () -> s.pop());
    }
}
`,
    forbid: [{ pattern: 'class\\s+StackTest[\\s\\S]*?\\bmutant\\b', message: 'The tests mustn\'t look at the `mutant` variable.' }],
    tests: [{ name: 'Tests and mutants', expected: 'With the correct code: all passed\nMutants detected: 3 of 3\n' }],
  },
  {
    id: 'junit-3',
    type: 'quiz',
    title: 'The order of the arguments',
    prompt: 'In JUnit\'s `assertEquals(a, b)`, what goes in each position?',
    options: ['First the actual, then the expected', 'First the expected, then the actual', 'The order doesn\'t matter', 'Both are the expected value'],
    answer: 1,
    explanation: 'If they are swapped, the error message says the opposite of what happens.',
  },
  {
    id: 'junit-4',
    type: 'quiz',
    title: 'BeforeEach',
    prompt: 'When is a method annotated with `@BeforeEach` run?',
    options: ['Once before all the tests', 'Before each of the tests', 'After each test', 'Only if a test fails'],
    answer: 1,
    explanation: 'It is used to prepare a clean state for each test; `@BeforeAll` runs only once.',
  },
  {
    id: 'junit-5',
    type: 'quiz',
    title: 'Comparing decimals',
    prompt: 'Why is `assertEquals(0.3, result, 0.0001)` used instead of `assertEquals(0.3, result)` with decimal numbers?',
    options: [
      'Because it is faster',
      'Because `double`s have rounding errors and may not be exactly equal',
      'Because JUnit doesn\'t support `double`',
      'Because the third argument is the number of attempts',
    ],
    answer: 1,
    explanation: '`0.1 + 0.2` is `0.30000000000000004`; the *delta* allows for that small difference.',
  },
  {
    id: 'junit-6',
    type: 'quiz',
    title: 'TDD',
    prompt: 'What is the order of the TDD cycle?',
    options: [
      'Code, test, documentation',
      'Failing test (red), minimum code that makes it pass (green), refactoring',
      'Design, code, acceptance tests',
      'Refactor, test, program',
    ],
    answer: 1,
    explanation: 'Red, green, refactor: a short cycle repeated for each small piece of functionality.',
  },
];
