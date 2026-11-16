import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tiposprueba-1',
    type: 'code',
    title: 'Running a battery of cases',
    prompt:
      'The method `isLeap` has a **defect**. Complete `main` so that it runs the test cases arriving on the input (each one: identifier, year and expected result `true`/`false`) and shows `id: OK` or `id: FAILED (expected X, got Y)`. At the end, show how many have failed. **Don\'t fix** `isLeap`: the goal is for the tests to detect it.\n\nRemember: a year is a leap year if it is divisible by 4, except those divisible by 100 that aren\'t divisible by 400.\n\nFor the input `3 TC1 2024 true TC2 1900 false TC3 2000 true`:\n\n```text\nTC1: OK\nTC2: OK\nTC3: FAILED (expected true, got false)\nFailures: 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int failures = 0;

        for (int i = 0; i < n; i++) {
            String id = keyboard.next();
            int year = keyboard.nextInt();
            boolean expected = keyboard.nextBoolean();
            // Complete

        }
        System.out.println("Failures: " + failures);
    }

    // Don't fix it: it has a defect the tests must detect
    static boolean isLeap(int year) {
        return year % 4 == 0 && year % 100 != 0;
    }
}
`,
    hint: '`boolean actual = isLeap(year);` and compare it with `expected`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        int failures = 0;

        for (int i = 0; i < n; i++) {
            String id = keyboard.next();
            int year = keyboard.nextInt();
            boolean expected = keyboard.nextBoolean();
            boolean actual = isLeap(year);
            if (actual == expected) {
                System.out.println(id + ": OK");
            } else {
                System.out.println(id + ": FAILED (expected " + expected + ", got " + actual + ")");
                failures++;
            }
        }
        System.out.println("Failures: " + failures);
    }

    static boolean isLeap(int year) {
        return year % 4 == 0 && year % 100 != 0;
    }
}
`,
    require: [{ pattern: 'return\\s+year\\s*%\\s*4\\s*==\\s*0\\s*&&\\s*year\\s*%\\s*100\\s*!=\\s*0\\s*;', message: 'Don\'t fix `isLeap`: the tests have to detect its defect.' }],
    tests: [
      { name: 'Example', stdin: '3 TC1 2024 true TC2 1900 false TC3 2000 true\n', expected: 'TC1: OK\nTC2: OK\nTC3: FAILED (expected true, got false)\nFailures: 1\n' },
      { name: 'No failures', stdin: '2 A 2023 false B 2028 true\n', expected: 'A: OK\nB: OK\nFailures: 0\n' },
    ],
  },
  {
    id: 'tiposprueba-2',
    type: 'quiz',
    title: 'A successful test',
    prompt: 'According to the classic definition, when is a test successful?',
    options: ['When it finds no errors', 'When it finds an error', 'When it is quick', 'When the client does it'],
    answer: 1,
    explanation: 'Testing is running with the intention of finding errors: if it manages to, the test has fulfilled its goal.',
  },
  {
    id: 'tiposprueba-3',
    type: 'quiz',
    title: 'Levels',
    prompt: 'You check that the enrolment module saves the data correctly in the database and that the marks module can read it. What test level is it?',
    options: ['Unit', 'Integration', 'Acceptance', 'Usability'],
    answer: 1,
    explanation: 'The collaboration between several parts of the system is being tested.',
  },
  {
    id: 'tiposprueba-4',
    type: 'quiz',
    title: 'Regression',
    prompt: 'What are regression tests?',
    options: [
      'Tests done at the beginning of the project',
      'Running the existing tests again after a change to check that nothing has been broken',
      'Tests that measure performance',
      'Tests the client does',
    ],
    answer: 1,
    explanation: 'That\'s why it\'s worth automating them: they are repeated after every change.',
  },
  {
    id: 'tiposprueba-5',
    type: 'quiz',
    title: 'Error, defect and failure',
    prompt: 'When running the program, a user sees that the invoice total is wrong. What have they observed?',
    options: ['An error', 'A defect', 'A failure', 'A regression'],
    answer: 2,
    explanation: 'The failure is the visible manifestation; the defect is in the code and the error was the mistake of whoever wrote it.',
  },
  {
    id: 'tiposprueba-6',
    type: 'quiz',
    title: 'The expected result',
    prompt: 'When must the expected result of a test case be decided?',
    options: [
      'After running it, copying what comes out',
      'Before running it, from the specification',
      'It isn\'t needed: it\'s enough that there are no exceptions',
      'The compiler decides it',
    ],
    answer: 1,
    explanation: 'If the expected result is copied from the output, the test will confirm the defects instead of detecting them.',
  },
];
