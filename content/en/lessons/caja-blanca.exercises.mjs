import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'cajablanca-1',
    type: 'code',
    title: 'Calculating the cyclomatic complexity',
    prompt:
      'Write a program that approximately calculates the **cyclomatic complexity** of a fragment of Java code: **1 + number of decisions**, counting as a decision each occurrence of the words `if`, `while`, `for` and `case`, and of the operators `&&`, `||` and `?`.\n\nThe code arrives on the standard input (several lines). The words must appear as whole words: `ifBalance` or `format` don\'t count. Show the complexity and its interpretation: `simple` (up to 10), `moderate` (11 to 20) or `complex` (more than 20).\n\nFor the input:\n\n```text\nif (a > 0 && b > 0) {\n    for (int i = 0; i < a; i++) {\n        total += i;\n    }\n}\nreturn total > 10 ? "high" : "low";\n```\n\nThe output is:\n\n```text\nV(G) = 5 (simple)\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String code = new Scanner(System.in).useDelimiter("\\A").next();

    }
}
`,
    hint: 'With regular expressions: `Pattern.compile("\\\\b(if|while|for|case)\\\\b|&&|\\\\|\\\\||\\\\?")` and a `Matcher` whose `find()` calls you count.',
    solution: java`
import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String code = new Scanner(System.in).useDelimiter("\\A").next();

        Matcher m = Pattern.compile("\\b(if|while|for|case)\\b|&&|\\|\\||\\?").matcher(code);
        int decisions = 0;
        while (m.find()) {
            decisions++;
        }
        int vg = decisions + 1;
        String level = vg <= 10 ? "simple" : vg <= 20 ? "moderate" : "complex";
        System.out.println("V(G) = " + vg + " (" + level + ")");
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'if (a > 0 && b > 0) {\n    for (int i = 0; i < a; i++) {\n        total += i;\n    }\n}\nreturn total > 10 ? "high" : "low";\n', expected: 'V(G) = 5 (simple)\n' },
      { name: 'No decisions', stdin: 'int x = 1;\nString format = "ok";\nifBalance = 3;\n', expected: 'V(G) = 1 (simple)\n' },
      {
        name: 'A long switch',
        stdin: 'switch (d) {\ncase 1: case 2: case 3: case 4: case 5: case 6:\ncase 7: case 8: case 9: case 10: case 11: case 12:\n}\nwhile (a || b) { }\n',
        expected: 'V(G) = 15 (moderate)\n',
      },
    ],
  },
  {
    id: 'cajablanca-2',
    type: 'code',
    title: 'Covering all the branches',
    prompt:
      'The method `fare` has **four branches**, marked with `record("A")`… `record("D")`. The program runs the tests you write in the `tests` array (pairs of age, is a student?) and shows the coverage. Choose the **minimum** number of tests (four) to reach **100 %** branch coverage, in the order A, B, C, D.\n\nThe output must be:\n\n```text\nA B C D\nCoverage: 4/4\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;

public class Main {
    static List<String> branches = new ArrayList<>();

    public static void main(String[] args) {
        // Each test: { age, isStudent (1 = yes, 0 = no) }
        int[][] tests = {
            { 30, 0 },
        };

        for (int[] t : tests) {
            fare(t[0], t[1] == 1);
        }
        System.out.println(String.join(" ", branches));
        System.out.println("Coverage: " + branches.stream().distinct().count() + "/4");
    }

    static void record(String branch) {
        branches.add(branch);
    }

    static double fare(int age, boolean student) {
        if (age < 12) {
            record("A");
            return 0;
        } else if (age >= 65) {
            record("B");
            return 3;
        } else if (student) {
            record("C");
            return 5;
        }
        record("D");
        return 9;
    }
}
`,
    hint: 'You need a child, an older person, an adult student and an adult who isn\'t a student, in that order.',
    solution: java`
import java.util.ArrayList;
import java.util.List;

public class Main {
    static List<String> branches = new ArrayList<>();

    public static void main(String[] args) {
        int[][] tests = {
            { 8, 0 },
            { 70, 0 },
            { 20, 1 },
            { 30, 0 },
        };

        for (int[] t : tests) {
            fare(t[0], t[1] == 1);
        }
        System.out.println(String.join(" ", branches));
        System.out.println("Coverage: " + branches.stream().distinct().count() + "/4");
    }

    static void record(String branch) {
        branches.add(branch);
    }

    static double fare(int age, boolean student) {
        if (age < 12) {
            record("A");
            return 0;
        } else if (age >= 65) {
            record("B");
            return 3;
        } else if (student) {
            record("C");
            return 5;
        }
        record("D");
        return 9;
    }
}
`,
    tests: [{ name: 'Full coverage with four tests', expected: 'A B C D\nCoverage: 4/4\n' }],
  },
  {
    id: 'cajablanca-3',
    type: 'quiz',
    title: 'Counting decisions',
    prompt: 'What is the cyclomatic complexity of this method?\n\n```java\nint f(int a, int b) {\n    int r = 0;\n    if (a > 0) {\n        r = a;\n    }\n    while (b > 0) {\n        r += b;\n        b--;\n    }\n    return r;\n}\n```',
    options: ['1', '2', '3', '4'],
    answer: 2,
    explanation: 'There are two decisions (`if` and `while`): V(G) = 2 + 1 = 3.',
  },
  {
    id: 'cajablanca-4',
    type: 'quiz',
    title: 'With the graph formula',
    prompt: 'A flow graph has 9 edges and 7 nodes. What is its cyclomatic complexity?',
    options: ['2', '4', '16', '18'],
    answer: 1,
    explanation: 'V(G) = edges − nodes + 2 = 9 − 7 + 2 = 4.',
  },
  {
    id: 'cajablanca-5',
    type: 'quiz',
    title: 'What V(G) indicates',
    prompt: 'Besides the complexity of the code, what does cyclomatic complexity indicate?',
    options: [
      'The time it takes to run',
      'The minimum number of test cases to go through all the independent paths',
      'The number of lines in the method',
      'The number of errors it has',
    ],
    answer: 1,
    explanation: 'Each independent path needs at least one test case.',
  },
  {
    id: 'cajablanca-6',
    type: 'quiz',
    title: 'Full coverage',
    prompt: 'A method\'s tests reach 100 % statement coverage. What can you state?',
    options: [
      'That the method has no errors',
      'That all its lines have been run at least once',
      'That all possible paths have been tested',
      'That the method meets the specification',
    ],
    answer: 1,
    explanation: 'Running a line isn\'t checking that it is correct for all values.',
  },
];
