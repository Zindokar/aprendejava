Finding by eye all the code smells, suspicious errors and style breaches of a project with thousands of lines is impossible. **Static code analysers** do it automatically: they read the code, **without running it**, and warn of the problems they find.

## Static and dynamic analysis

- **Static analysis**: examines the source code (or the bytecode) without running it. It finds style problems, possible errors and code smells.
- **Dynamic analysis**: observes the program while it runs: tests, coverage, performance profilers.

The compiler already does a basic static analysis (types, syntax). Analysers go much further.

## What they detect

| Category | Examples |
| --- | --- |
| **Possible errors** (*bugs*) | Comparing `String`s with `==`; a possible `NullPointerException`; a resource that isn't closed; `equals` without `hashCode`; a condition that is always true |
| **Code smells** | Methods that are too long or complex; duplicated code; too many parameters; dead code; unused variables |
| **Style** | Names that don't follow the conventions; lines that are too long; badly placed braces; unused `import`s |
| **Security** | Passwords written in the code; SQL queries built by concatenating text (injection risk); use of insecure algorithms |
| **Metrics** | Cyclomatic complexity, lines of code, duplication percentage, coverage |

## Tools for Java

| Tool | Speciality |
| --- | --- |
| **Checkstyle** | Code style and conventions (for example, Google's or Sun's) |
| **PMD** | Code smells and bad practices; it includes CPD, which detects copy-and-pasted code |
| **SpotBugs** | Probable errors, analysing the bytecode (successor to FindBugs) |
| **SonarQube / SonarLint** | A platform that combines all the above: errors, vulnerabilities, code smells, coverage, technical debt |
| **IDE inspections** | IntelliJ and Eclipse come with hundreds of built-in rules |

## How they are used

**In the IDE**, while you type: the plugin (SonarLint, Checkstyle) underlines the problems as if they were compiler warnings and usually offers the fix.

**In the build**, with Maven or Gradle: the analyser's plugin is added and the build fails if certain thresholds are exceeded.

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-checkstyle-plugin</artifactId>
    <version>3.5.0</version>
    <configuration>
        <configLocation>google_checks.xml</configLocation>
        <failOnViolation>true</failOnViolation>
    </configuration>
</plugin>
```

**In continuous integration**: the server analyses each change and publishes a report. SonarQube defines **quality gates**: for example, "new code can't have serious errors, must have at least 80 % coverage and less than 3 % duplication". If they aren't met, the *pull request* can't be merged.

## Severity of warnings

Analysers classify what they find by severity, typically from **blocker** or **critical** (it's surely an error or a serious vulnerability) to **minor** or **info** (style). Not every warning requires action, but they all deserve a look.

When a warning is a **false positive** (the analyser is wrong), it can be suppressed explicitly and with a justification, for example with `@SuppressWarnings("rule-name")` and a comment explaining why. What shouldn't be done is to disable rules just so that it stops complaining.

## A miniature analyser

The idea of an analyser is simple: go through the code looking for problematic patterns. This example looks for two of the most typical beginner errors:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] code = {
            "String name = keyboard.next();",
            "if (name == \"Ada\") {",
            "    System.out.println(\"Hello\");",
            "}",
            "int result = total / quantity;",
            "catch (Exception e) { }",
        };

        for (int i = 0; i < code.length; i++) {
            String line = code[i];
            if (line.matches(".*==\\s*\".*")) {
                System.out.println("Line " + (i + 1) + ": compares a String with ==; use equals()");
            }
            if (line.matches(".*catch\\s*\\(.*\\)\\s*\\{\\s*\\}.*")) {
                System.out.println("Line " + (i + 1) + ": empty catch; the exception is ignored");
            }
        }
    }
}
```

Real analysers don't work with text, but with the code's **syntax tree** (the same one the compiler builds), and that's why they understand the program much more precisely.

> **Watch out:** An analyser with no warnings doesn't guarantee correct code, just as 100 % coverage doesn't guarantee there are no errors. They are tools that complement tests and code reviews, not replace them.

> **Moka:** Let the machine watch the mechanical things (style, typical errors) so that reviews between people can focus on what matters: the design and the logic.
