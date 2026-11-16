Testing by hand, writing `println` and looking at the output, doesn't scale: with each change you'd have to repeat everything. **Automated unit tests** are code that tests code: they are written once and run in seconds as many times as needed. In Java, the standard tool is **JUnit 5**.

## A test with JUnit 5

Suppose this class we want to test:

```java
public class Calculator {
    public int add(int a, int b) {
        return a + b;
    }

    public int divide(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("Division by zero");
        }
        return a / b;
    }
}
```

Its test class, in `src/test/java`, with the same package:

```java
import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class CalculatorTest {
    private Calculator calc;

    @BeforeEach
    void prepareCalculator() {
        calc = new Calculator();            // a new object before each test
    }

    @Test
    void addsTwoPositives() {
        assertEquals(5, calc.add(2, 3));
    }

    @Test
    @DisplayName("Adding a negative subtracts")
    void addsWithNegative() {
        assertEquals(-1, calc.add(2, -3));
    }

    @Test
    void dividingByZeroThrowsException() {
        assertThrows(ArithmeticException.class, () -> calc.divide(7, 0));
    }
}
```

- Each method annotated with **`@Test`** is an independent test case.
- **Assertions** check the result. If one fails, the test is marked as failed and JUnit shows what was expected and what was obtained.
- The method's name must say **what it checks**: when it fails, the name will be the first thing you read.

When you run it, the IDE shows a **green** bar if they all pass or a **red** one if any fails, with the details of each.

## The AAA structure

A good test follows three steps, the **AAA** pattern:

```java
@Test
void withdrawingReducesTheBalance() {
    // Arrange
    Account account = new Account(100);

    // Act
    account.withdraw(30);

    // Assert
    assertEquals(70, account.getBalance());
}
```

Each test must check **a single thing**, and not depend on other tests or on the order in which they run.

## Main assertions

| Assertion | Checks |
| --- | --- |
| `assertEquals(expected, actual)` | That they are equal (with `equals`) |
| `assertEquals(expected, actual, delta)` | That two decimals differ by less than `delta` |
| `assertTrue(c)` / `assertFalse(c)` | That the condition is true / false |
| `assertNull(x)` / `assertNotNull(x)` | That it is / isn't `null` |
| `assertThrows(Type.class, () -> ...)` | That the code throws that exception |
| `assertAll(...)` | Several assertions, reporting all the ones that fail |

The order matters: first the **expected** value and then the **actual** one. The other way round, the error message reads backwards.

Decimals are never compared with exact equality: `0.1 + 0.2` isn't exactly `0.3`. That's why the version with `delta` exists.

## Test life cycle

| Annotation | Runs |
| --- | --- |
| `@BeforeEach` | Before **each** test (preparing objects) |
| `@AfterEach` | After each test (cleaning up) |
| `@BeforeAll` | Once, before all of them (`static` method; for example, opening a connection) |
| `@AfterAll` | Once, after all of them |
| `@Disabled` | Disables a test (saying why) |

## Parameterised tests

To test many values (for example, the boundary values from the black-box lesson) without repeating the method, **parameterised tests** are used:

```java
@ParameterizedTest
@CsvSource({ "4, Fail", "5, Pass", "6.99, Pass", "7, Very good", "9, Excellent" })
void gradesAccordingToTheMark(double mark, String expected) {
    assertEquals(expected, Marks.grade(mark));
}
```

## Adding JUnit to a project

With Maven, the dependency is added with `test` scope, and `mvn test` runs all the tests:

```xml
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.11.0</version>
    <scope>test</scope>
</dependency>
```

IDEs generate the skeleton of the test class (in IntelliJ, *Alt+Enter* on the class name → *Create Test*).

## JUnit in this playground

The playground has **real JUnit 5**: the `import`s and annotations are exactly the same as in the IDE. The only difference is that there's no "Run tests" button here, so `main` launches JUnit with its API (*Launcher*) and shows the result. In the exercises that `main` is already written: you only write the test class.

```java-run
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.engine.TestExecutionResult;
import org.junit.platform.launcher.TestExecutionListener;
import org.junit.platform.launcher.TestIdentifier;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;

public class Main {
    public static void main(String[] args) {
        System.out.println("CalculatorTest tests:");
        LauncherFactory.create().execute(
                LauncherDiscoveryRequestBuilder.request().selectors(selectClass(CalculatorTest.class)).build(),
                new TestExecutionListener() {
                    @Override
                    public void executionFinished(TestIdentifier test, TestExecutionResult result) {
                        if (test.isTest()) {
                            boolean ok = result.getStatus() == TestExecutionResult.Status.SUCCESSFUL;
                            String reason = result.getThrowable().map(t -> ": " + t.getMessage()).orElse("");
                            System.out.println((ok ? "  ✔ " : "  ✘ ") + test.getDisplayName() + reason);
                        }
                    }
                });
    }
}

class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    int divide(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("Division by zero");
        }
        return a / b;
    }
}

class CalculatorTest {
    Calculator calc = new Calculator();

    @Test
    void addsTwoPositives() {
        assertEquals(5, calc.add(2, 3));
    }

    @Test
    void integerDivision() {
        assertEquals(3, calc.divide(7, 2));
    }

    @Test
    void dividingByZeroThrowsException() {
        assertThrows(ArithmeticException.class, () -> calc.divide(7, 0));
    }

    @Test
    void badlyWrittenTest() {
        assertEquals(4, calc.add(2, 3));         // this one fails: the expected value is wrong
    }
}
```

Also, to check that your tests are good, the exercises also run them against versions of the class with **deliberately introduced errors** (*mutants*). Good tests pass with the correct code and **fail with each mutant**. This technique really exists and is called **mutation testing** (for example, with the PIT tool).

## TDD: the test first

**Test-Driven Development** reverses the usual order with a short cycle that is repeated:

1. **Red**: write a test for something that doesn't exist yet. It fails.
2. **Green**: write the **minimum** code to make it pass.
3. **Refactor**: improve the code without changing its behaviour; the tests warn you if you break something.

It forces you to think about the specification before the implementation and leaves the code covered by tests from day one.

> **Watch out:** A test without assertions always passes and checks nothing. And a test you've never seen fail may be badly written: break the code on purpose and check that it turns red.

> **Moka:** Automated tests are a safety net: they let you change the code without fear, because if you break something you find out in seconds and not in production.
