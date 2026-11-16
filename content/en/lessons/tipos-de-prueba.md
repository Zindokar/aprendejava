A program that compiles isn't finished: you have to check that it **does what it should**. Testing isn't a final formality, but a part of development as important as writing the code. In this unit you'll learn to design tests methodically, to run them automatically and to hunt for errors when they appear.

## What testing is for

Testing is **running a program with the intention of finding errors**. This definition has an important consequence: a test that finds an error is a **successful** test. Tests can show that there are errors, but never that there are none: a program with millions of possible inputs can't be tested with all of them.

That's why the goal is to choose **a few, well-chosen test cases**, with the highest probability of uncovering errors.

## Error, defect and failure

Three words that are often confused:

- **Error** (mistake): the incorrect human action. The programmer writes `<` where they should have written `<=`.
- **Defect** (*bug*): the result of that mistake in the code: the badly written condition.
- **Failure**: what is observed when running when the defect is triggered: the program says a 5 is a fail.

Tests detect **failures**; debugging looks for the **defect** that causes them.

## Test case

A **test case** specifies:

| Element | Example |
| --- | --- |
| Identifier | TC-03 |
| What is tested | Calculating the grade |
| Preconditions | The student exists |
| Input data | mark = 5 |
| **Expected result** | "Pass" |
| Actual result | (filled in when running) |

The expected result is decided **before** running, from the specification. If it is decided by looking at what comes out, it isn't a test.

## Test levels

Tests are done at different levels, from the smallest to the largest. Remember the V-model from unit 1: each level checks a development phase.

| Level | What it tests | Who | Example |
| --- | --- | --- | --- |
| **Unit** | Each unit (method, class) separately | Programmer | `calculateAverage` returns 7.5 for {5, 10} |
| **Integration** | That several units work together | Programmers | The service saves the mark in the database and it can be read |
| **System** | The complete system against the requirements | Test team | A teacher can enter and publish a group's marks |
| **Acceptance** | That the system satisfies the client | Client and users | The school validates the application before using it |

Unit tests are the most numerous, fastest and cheapest; system and acceptance tests, the slowest and most costly. That's why the **test pyramid** is drawn: many unit tests at the base, fewer integration tests and a few end-to-end tests at the top.

## Types of test by goal

- **Functional**: they check what the system does (the functional requirements).
- **Non-functional**: they check how it does it:
  - **Performance** and **load** tests: response times, behaviour with many users at once.
  - **Security** tests: that nothing can be accessed that shouldn't be.
  - **Usability** tests: that it's easy to use.
  - **Compatibility** tests: different browsers, operating systems, devices.
- **Regression** tests: running the existing tests again after a change, to check that nothing that worked has been broken. They are the main reason to **automate** tests.
- **Smoke tests**: a few quick tests to check that the basics work before testing in depth.

## Static and dynamic testing

- **Static**: the code is reviewed **without running it**: peer reviews, inspections, code analysers (unit 4).
- **Dynamic**: the program is **run** with test data. They are divided into two approaches you'll see in the next lessons:
  - **Black box**: the tests are designed from the specification, without looking at the code.
  - **White box**: they are designed looking at the code, to go through its paths.

## Testing a method by hand

Before automating, this is what a test looks like: calling the code with chosen data and comparing with what is expected.

```java-run
public class Main {
    public static void main(String[] args) {
        test("TC-01", 9.5, "Excellent");
        test("TC-02", 5.0, "Pass");          // boundary value
        test("TC-03", 4.99, "Fail");
        test("TC-04", 7.0, "Very good");
    }

    static void test(String id, double mark, String expected) {
        String actual = grade(mark);
        String status = actual.equals(expected) ? "OK" : "FAILED";
        System.out.println(id + " mark=" + mark + " expected=" + expected + " actual=" + actual + " → " + status);
    }

    // Code under test: it has a defect
    static String grade(double mark) {
        if (mark > 9) return "Excellent";
        if (mark > 7) return "Very good";
        if (mark > 5) return "Pass";
        return "Fail";
    }
}
```

Tests TC-02 and TC-04 uncover the defect: the limits use `>` when they should use `>=`. Notice that they are precisely the **boundary** values: you'll see it in the black-box lesson.

> **Watch out:** Whoever writes the code tends to test the cases they already thought of while programming, which are precisely the ones that work. Design the tests from the specification and, if you can, have someone else test your code.

> **Moka:** A test that passes gives you confidence; one that fails gives you information. Both are valuable, but the second saves the user from finding the failure.
