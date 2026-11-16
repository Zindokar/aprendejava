Writing good tests is half the job. The other half is **always running them**, without depending on someone remembering, and **documenting** them to know what has been tested, with what result and what is still pending.

## Automating execution

Unit tests are run at three moments:

1. **In the IDE**, while you program: a click or a shortcut runs those of the class you're working on.
2. **When building the project**: `mvn test` or `gradle test` run all of them, and if any fails, the build stops. Nobody can generate a JAR with red tests.
3. **In continuous integration**, every time someone pushes changes to the repository.

## Continuous integration

**Continuous integration** (CI) means that a server, every time someone pushes code to the repository, **downloads the project, compiles it and runs all the tests** automatically. If something fails, it warns the team within minutes, while it's still easy to know which change broke it.

Usual tools: **GitHub Actions**, **GitLab CI**, **Jenkins**. In GitHub Actions a file in the repository is enough:

```yaml
# .github/workflows/tests.yml
name: Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 21
      - run: mvn --batch-mode test
```

With each `push`, GitHub runs the tests on a clean machine and shows a green or red mark next to the commit. In a *pull request*, merging can be blocked until the tests pass.

The next step is **continuous delivery** (CD): if everything passes, the system packages and deploys the application automatically.

## Test reports

When running the tests, Maven (with the *Surefire* plugin) generates a **report** in `target/surefire-reports`, in XML format, which IDEs and CI servers understand:

```xml
<testsuite name="CalculatorTest" tests="4" failures="1" errors="0" skipped="0" time="0.031">
  <testcase name="addsTwoPositives" time="0.002"/>
  <testcase name="integerDivision" time="0.001"/>
  <testcase name="divideByZero" time="0.004"/>
  <testcase name="addsWithNegative" time="0.001">
    <failure message="expected: &lt;-1&gt; but was: &lt;5&gt;"/>
  </testcase>
</testsuite>
```

- **failure**: an assertion hasn't been met (the code doesn't do what was expected).
- **error**: an unexpected exception occurred during the test.
- **skipped**: the test is disabled.

## Coverage in the report

With the **JaCoCo** plugin you also get a **coverage** report (the one from the white-box lesson) in HTML: the percentage of lines and branches run by the tests, class by class, with the code coloured. Many teams set a minimum (for example, 80 %) and continuous integration fails if it isn't reached.

## Documenting the tests

In projects of a certain size, tests are planned and documented formally. The reference standard is **ISO/IEC/IEEE 29119** (successor to IEEE 829). The main documents are:

| Document | Contents |
| --- | --- |
| **Test plan** | What will and won't be tested, with what strategy, what resources and schedule, criteria for considering testing finished |
| **Test case specification** | Each case: identifier, objective, preconditions, input data, steps, expected result |
| **Execution log** | Which cases were run, when, on which version, with what result |
| **Incident report** | Each failure found: how to reproduce it, expected and actual result, severity |
| **Final report** | Summary of what was tested, results, open incidents and an assessment of the quality |

### Reporting an incident

A good incident report (a *bug report*) lets you reproduce the failure without asking anything of whoever found it:

| Field | Example |
| --- | --- |
| Title | The average comes out wrong when a student has no marks |
| Version | 1.4.2 |
| Steps to reproduce | 1. Create a student. 2. Don't give them any marks. 3. Open their report card |
| Expected result | The average appears as "—" |
| Actual result | "NaN" appears |
| Severity / priority | Medium / high |
| Attachments | Screenshot, stack trace |

Incidents are managed in tools such as **GitHub Issues**, **GitLab** or **Jira**, where they are assigned, discussed and closed when fixed.

## Testing beyond unit tests

Other levels are automated too:

- **Integration**, with real databases in containers (Testcontainers).
- **Web interface**, driving a real browser (Selenium, Playwright).
- **Performance and load**, simulating thousands of users (JMeter, Gatling).
- **Test doubles** (*mocks*, with Mockito): fake objects that replace slow or external dependencies to test a class in isolation.

> **Watch out:** A test that sometimes fails and sometimes doesn't (*flaky test*) is worse than not having it: the team gets used to ignoring red. If a test depends on the time, the order or the network, fix it.

> **Moka:** What isn't automated ends up not being done. If the tests run by themselves on every change, no discipline is needed: just look at the colour.
