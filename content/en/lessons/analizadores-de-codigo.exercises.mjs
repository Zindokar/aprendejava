import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'analizador-1',
    type: 'code',
    title: 'Your own style analyser',
    prompt:
      'Write a small style analyser, like Checkstyle. Read Java code line by line from the standard input and apply three rules, showing each warning in the format `Line N: message` (a line can have several warnings; show them in the order of the rules):\n\n1. A line with more than **80** characters → `line too long (L characters)`.\n2. A line with a **tab** → `use spaces instead of tabs`.\n3. A line ending in spaces → `trailing spaces`.\n\nAt the end, `N warnings`.\n\nFor the input (line 2 starts with a tab and line 3 ends with two spaces):\n\n```text\npublic class A {\n\tint x;\n    int y;  \n}\n```\n\nThe output is:\n\n```text\nLine 2: use spaces instead of tabs\nLine 3: trailing spaces\n2 warnings\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Keep a line counter and another for warnings. For the rules: `line.length() > 80`, `line.contains("\\t")` and `line.endsWith(" ")`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String line;
        int number = 0;
        int warnings = 0;
        while ((line = in.readLine()) != null) {
            number++;
            if (line.length() > 80) {
                System.out.println("Line " + number + ": line too long (" + line.length() + " characters)");
                warnings++;
            }
            if (line.contains("\t")) {
                System.out.println("Line " + number + ": use spaces instead of tabs");
                warnings++;
            }
            if (line.endsWith(" ")) {
                System.out.println("Line " + number + ": trailing spaces");
                warnings++;
            }
        }
        System.out.println(warnings + " warnings");
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'public class A {\n\tint x;\n    int y;  \n}\n', expected: 'Line 2: use spaces instead of tabs\nLine 3: trailing spaces\n2 warnings\n' },
      { name: 'Long line with a tab', stdin: '\t' + 'x'.repeat(85) + '\n', expected: 'Line 1: line too long (86 characters)\nLine 1: use spaces instead of tabs\n2 warnings\n' },
      { name: 'Clean code', stdin: 'class B {\n}\n', expected: '0 warnings\n' },
    ],
  },
  {
    id: 'analizador-2',
    type: 'code',
    title: 'Fixing the warnings',
    prompt:
      'An analyser has flagged three problems in this code: it **compares texts with `==`**, it has an **empty `catch`** and an **unused variable** (`temp`). Fix them: use `equals`, make the `catch` show `Invalid number: ` followed by the text, and remove the variable. The behaviour with valid inputs must not change.\n\nFor the input `admin 42`:\n\n```text\nWelcome, administrator\nThe double is 84\n```\n\nFor the input `ada x`:\n\n```text\nHello, ada\nInvalid number: x\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String user = keyboard.next();
        String text = keyboard.next();
        int temp = 0;

        if (user == "admin") {
            System.out.println("Welcome, administrator");
        } else {
            System.out.println("Hello, " + user);
        }

        try {
            System.out.println("The double is " + Integer.parseInt(text) * 2);
        } catch (NumberFormatException e) {
        }
    }
}
`,
    hint: '`user.equals("admin")` and, inside the `catch`, `System.out.println("Invalid number: " + text);`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String user = keyboard.next();
        String text = keyboard.next();

        if (user.equals("admin")) {
            System.out.println("Welcome, administrator");
        } else {
            System.out.println("Hello, " + user);
        }

        try {
            System.out.println("The double is " + Integer.parseInt(text) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Invalid number: " + text);
        }
    }
}
`,
    forbid: [
      { pattern: '\\btemp\\b', message: 'Remove the unused variable `temp`.' },
      { pattern: '==\\s*"', message: 'Compare the texts with `equals`.' },
    ],
    tests: [
      { name: 'Administrator', stdin: 'admin 42\n', expected: 'Welcome, administrator\nThe double is 84\n' },
      { name: 'Invalid number', stdin: 'ada x\n', expected: 'Hello, ada\nInvalid number: x\n' },
    ],
  },
  {
    id: 'analizador-3',
    type: 'quiz',
    title: 'Static',
    prompt: 'What characterizes **static** code analysis?',
    options: ['That it is done by running the program', 'That it examines the code without running it', 'That it only measures performance', 'That the end user does it'],
    answer: 1,
    explanation: 'Tests and profilers are dynamic analysis; analysers such as PMD or SonarQube, static.',
  },
  {
    id: 'analizador-4',
    type: 'quiz',
    title: 'Choosing a tool',
    prompt: 'The team wants the build to fail if the code doesn\'t follow Google\'s style guide. Which tool is the most suitable?',
    options: ['Checkstyle', 'JUnit', 'JaCoCo', 'Git'],
    answer: 0,
    explanation: 'Checkstyle checks style conventions and can be integrated into Maven or Gradle.',
  },
  {
    id: 'analizador-5',
    type: 'quiz',
    title: 'Quality gate',
    prompt: 'What is a *quality gate* in SonarQube?',
    options: [
      'A firewall that protects the server',
      'A set of conditions the code must meet (errors, coverage, duplication…) to be accepted',
      'A password to access the report',
      'The maximum number of lines in a file',
    ],
    answer: 1,
    explanation: 'If they aren\'t met, continuous integration can block the change from being merged.',
  },
  {
    id: 'analizador-6',
    type: 'quiz',
    title: 'False positives',
    prompt: 'The analyser flags a warning that, after reviewing it, turns out not to be a real problem. What is the right thing to do?',
    options: [
      'Disable that rule in the whole project',
      'Suppress the warning only at that point, justifying it with a comment',
      'Uninstall the analyser',
      'Change the code even if it gets worse',
    ],
    answer: 1,
    explanation: 'Local, justified suppression records the decision without losing the rule in the rest of the code.',
  },
];
