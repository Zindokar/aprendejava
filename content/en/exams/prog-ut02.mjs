import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`;

export default {
  title: 'Unit 2 exam · Control structures',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'What does this code print?\n\n```java\nint n = 7;\nif (n > 5) {\n    System.out.print("A");\n} else if (n > 3) {\n    System.out.print("B");\n} else {\n    System.out.print("C");\n}\n```',
      options: ['`A`', '`AB`', '`B`', '`ABC`'],
      answer: 0,
      explanation: 'In an `else if` chain only the block of the first true condition runs.',
    },
    {
      id: 'q2',
      prompt: 'What does this code print?\n\n```java\nint x = 5;\nif (x > 10);\n{\n    System.out.println("Big");\n}\n```',
      options: ['Nothing', '`Big`', 'It doesn\'t compile', 'It depends on the JVM'],
      answer: 1,
      explanation: 'The semicolon after the condition is the (empty) body of the `if`. The block that follows is independent and always runs.',
    },
    {
      id: 'q3',
      prompt: 'Which of these types can you **not** `switch` on?',
      options: ['`int`', '`String`', '`char`', '`double`'],
      answer: 3,
      explanation: '`switch` compares against specific values and doesn\'t accept decimal types or `boolean`.',
    },
    {
      id: 'q4',
      prompt: 'What does this code print?\n\n```java\nint n = 1;\nswitch (n) {\n    case 1: System.out.print("one ");\n    case 2: System.out.print("two ");\n        break;\n    case 3: System.out.print("three ");\n}\n```',
      options: ['`one`', '`one two`', '`one two three`', '`two`'],
      answer: 1,
      explanation: 'In the classic `switch`, without `break` execution falls into the next case. It stops at the `break` of case 2.',
    },
    {
      id: 'q5',
      prompt: 'What value is stored in `r`?\n\n```java\nint a = 4;\nint b = 9;\nint r = a > b ? a - b : b - a;\n```',
      options: ['`-5`', '`5`', '`13`', '`4`'],
      answer: 1,
      explanation: 'Since `a > b` is false, the ternary returns the second value: `b - a`, which is 5.',
    },
    {
      id: 'q6',
      prompt: 'What is the correct condition to check that `x` is **outside** the interval from 1 to 100?',
      options: ['`x < 1 && x > 100`', '`x < 1 || x > 100`', '`1 > x > 100`', '`!(x >= 1 || x <= 100)`'],
      answer: 1,
      explanation: 'A number can\'t be both less than 1 and greater than 100: you need `||`. It is the negation (De Morgan) of `x >= 1 && x <= 100`.',
    },
    {
      id: 'q7',
      prompt: 'How many times is `*` printed?\n\n```java\nfor (int i = 0; i <= 10; i += 2) {\n    System.out.print("*");\n}\n```',
      options: ['5', '6', '10', '11'],
      answer: 1,
      explanation: '`i` takes the values 0, 2, 4, 6, 8 and 10: six laps.',
    },
    {
      id: 'q8',
      prompt: 'What is the difference between `while` and `do-while`?',
      options: [
        '`do-while` doesn\'t need a condition',
        '`do-while` runs the block at least once, because it checks the condition at the end',
        '`while` is faster',
        '`while` is only used for counting',
      ],
      answer: 1,
      explanation: '`while` checks before each lap (it can do zero); `do-while` checks afterwards (it does at least one).',
    },
    {
      id: 'q9',
      prompt: 'What does this code print?\n\n```java\nfor (int i = 1; i <= 5; i++) {\n    if (i == 2) {\n        continue;\n    }\n    if (i == 4) {\n        break;\n    }\n    System.out.print(i);\n}\n```',
      options: ['`13`', '`135`', '`1345`', '`123`'],
      answer: 0,
      explanation: 'With 2 the lap is skipped (`continue`); with 4 the loop ends (`break`). Only 1 and 3 are printed.',
    },
    {
      id: 'q10',
      prompt: 'What is the value of `sum` at the end?\n\n```java\nint sum = 0;\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        sum += j;\n    }\n}\n```',
      options: ['`6`', '`9`', '`10`', '`18`'],
      answer: 2,
      explanation: 'With i=1 it adds 1; with i=2 it adds 1+2; with i=3 it adds 1+2+3. In total 1 + 3 + 6 = 10.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut02-p1',
      title: 'Problem 1 · The number pyramid',
      prompt:
        'Read an integer `n` (between 1 and 9) and draw a triangle of `n` rows in which row `k` repeats the number `k` `k` times, without spaces.\n\nFor the input `4`:\n\n```text\n1\n22\n333\n4444\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int row = 1; row <= n; row++) {
            for (int i = 0; i < row; i++) {
                System.out.print(row);
            }
            System.out.println();
        }
    }
}
`,
      tests: [
        { name: 'Example from the task', stdin: '4\n', expected: '1\n22\n333\n4444\n' },
        { name: 'One row', stdin: '1\n', expected: '1\n' },
        { name: 'Six rows', stdin: '6\n', expected: '1\n22\n333\n4444\n55555\n666666\n' },
      ],
    },
    {
      id: 'exam-prog-ut02-p2',
      title: 'Problem 2 · Class statistics',
      prompt:
        'Read integer marks until a `-1` arrives (which is not a mark). Marks outside the range 0 to 10 **are ignored**. At the end print how many valid marks there are, how many passes (mark greater than or equal to 5) and the highest mark. If there are no valid marks, print only `No marks`.\n\nFor the input `7 3 12 9 5 -1`:\n\n```text\nMarks: 4\nPassed: 3\nHighest: 9\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int marks = 0;
        int passed = 0;
        int highest = -1;
        int mark = keyboard.nextInt();
        while (mark != -1) {
            if (mark >= 0 && mark <= 10) {
                marks++;
                if (mark >= 5) {
                    passed++;
                }
                if (mark > highest) {
                    highest = mark;
                }
            }
            mark = keyboard.nextInt();
        }
        if (marks == 0) {
            System.out.println("No marks");
        } else {
            System.out.println("Marks: " + marks);
            System.out.println("Passed: " + passed);
            System.out.println("Highest: " + highest);
        }
    }
}
`,
      tests: [
        { name: 'Example from the task', stdin: '7 3 12 9 5 -1\n', expected: 'Marks: 4\nPassed: 3\nHighest: 9\n' },
        { name: 'No marks', stdin: '-1\n', expected: 'No marks\n' },
        { name: 'Only invalid marks', stdin: '15 -7 11 -1\n', expected: 'No marks\n' },
        { name: 'Everyone failed', stdin: '0 2 4 -1\n', expected: 'Marks: 3\nPassed: 0\nHighest: 4\n' },
      ],
    },
  ],
};
