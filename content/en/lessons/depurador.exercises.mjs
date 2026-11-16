import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'depurar-1',
    type: 'code',
    title: 'The average of the passes',
    prompt:
      'The lesson\'s `passAverage` method gives a wrong result. Find the defect (follow the values of `sum` and `passed` in each loop, with your IDE\'s debugger or with traces) and fix it. If there is no pass, it must return `0`.\n\nFor the input `4 7 9 3 5`:\n\n```text\n7.00\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] marks = Arrays.stream(keyboard.nextLine().trim().split(" ")).mapToInt(Integer::parseInt).toArray();
        System.out.printf("%.2f%n", passAverage(marks));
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
`,
    hint: '`passed++` must go inside the `if`. And before dividing, check whether `passed` is 0.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int[] marks = Arrays.stream(keyboard.nextLine().trim().split(" ")).mapToInt(Integer::parseInt).toArray();
        System.out.printf("%.2f%n", passAverage(marks));
    }

    static double passAverage(int[] marks) {
        int sum = 0;
        int passed = 0;
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] >= 5) {
                sum += marks[i];
                passed++;
            }
        }
        if (passed == 0) {
            return 0;
        }
        return (double) sum / passed;
    }
}
`,
    tests: [
      { name: 'Example', stdin: '4 7 9 3 5\n', expected: '7.00\n' },
      { name: 'No passes', stdin: '1 2 3\n', expected: '0.00\n' },
      { name: 'All passed', stdin: '5 6\n', expected: '5.50\n' },
    ],
  },
  {
    id: 'depurar-2',
    type: 'code',
    title: 'One loop too many',
    prompt:
      'The method `reverse` should return the text backwards, but it throws an exception. Find the defect and fix it.\n\nFor the input `debugger`:\n\n```text\nreggubed\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        System.out.println(reverse(keyboard.nextLine()));
    }

    static String reverse(String text) {
        StringBuilder sb = new StringBuilder();
        for (int i = text.length(); i >= 0; i--) {
            sb.append(text.charAt(i));
        }
        return sb.toString();
    }
}
`,
    hint: 'The last valid index of a text is `length() - 1`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        System.out.println(reverse(keyboard.nextLine()));
    }

    static String reverse(String text) {
        StringBuilder sb = new StringBuilder();
        for (int i = text.length() - 1; i >= 0; i--) {
            sb.append(text.charAt(i));
        }
        return sb.toString();
    }
}
`,
    forbid: [{ pattern: '\\.\\s*reverse\\s*\\(\\s*\\)', message: 'Fix the loop instead of using `StringBuilder.reverse()`.' }],
    tests: [
      { name: 'Example', stdin: 'debugger\n', expected: 'reggubed\n' },
      { name: 'One letter', stdin: 'a\n', expected: 'a\n' },
      { name: 'With spaces', stdin: 'ab cd\n', expected: 'dc ba\n' },
    ],
  },
  {
    id: 'depurar-3',
    type: 'code',
    title: 'Texts that don\'t match',
    prompt:
      'The program counts how many times the searched word appears in a list, but it always gives 0 with words read from the keyboard. Find and fix the defect.\n\nThe first line is the searched word and the second, the list.\n\nFor the input:\n\n```text\nsun\nsun moon sun star\n```\n\nThe output is:\n\n```text\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String searched = keyboard.nextLine().trim();
        String[] list = keyboard.nextLine().split(" ");
        System.out.println(count(list, searched));
    }

    static int count(String[] list, String searched) {
        int n = 0;
        for (String w : list) {
            if (w == searched) {
                n++;
            }
        }
        return n;
    }
}
`,
    hint: 'Texts are compared by content with `equals`, not with `==`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String searched = keyboard.nextLine().trim();
        String[] list = keyboard.nextLine().split(" ");
        System.out.println(count(list, searched));
    }

    static int count(String[] list, String searched) {
        int n = 0;
        for (String w : list) {
            if (w.equals(searched)) {
                n++;
            }
        }
        return n;
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'sun\nsun moon sun star\n', expected: '2\n' },
      { name: 'It doesn\'t appear', stdin: 'sea\nsun moon\n', expected: '0\n' },
    ],
  },
  {
    id: 'depurar-4',
    type: 'quiz',
    title: 'Step into or step over',
    prompt: 'The debugger is stopped on the line `total = calculateVat(price);` and you want to see what happens **inside** `calculateVat`. Which action do you use?',
    options: ['Step over', 'Step into', 'Step out', 'Resume'],
    answer: 1,
    explanation: '*Step into* goes into the called method; *step over* runs it whole without going in.',
  },
  {
    id: 'depurar-5',
    type: 'quiz',
    title: 'A thousand-iteration loop',
    prompt: 'A failure only appears in iteration 750 of a loop. What is most effective?',
    options: [
      'Pressing *step over* 750 times',
      'A conditional breakpoint with the condition `i == 750`',
      'Adding 750 `println`s',
      'Rewriting the loop',
    ],
    answer: 1,
    explanation: 'The conditional breakpoint stops the program only when the condition is met.',
  },
  {
    id: 'depurar-6',
    type: 'quiz',
    title: 'First step',
    prompt: 'What is the first step in debugging a failure?',
    options: [
      'Changing the code until it works',
      'Reproducing it: finding an input that always causes it',
      'Reinstalling the IDE',
      'Deleting the failing tests',
    ],
    answer: 1,
    explanation: 'Without being able to reproduce it, you can neither locate it nor check that it has been fixed.',
  },
];
