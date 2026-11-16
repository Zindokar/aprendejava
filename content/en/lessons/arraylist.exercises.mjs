import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'arraylist-1',
    type: 'code',
    title: 'Until it says end',
    prompt:
      'Read words until you find `end` and store them in an `ArrayList<String>`. Then show the list and how many words it has.\n\nFor the input `sun moon star end`:\n\n```text\n[sun, moon, star]\n3 words\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`,
    hint: '`ArrayList<String> words = new ArrayList<>();`, a loop that reads with `next()` and `add`, and at the end `words.size()`.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        ArrayList<String> words = new ArrayList<>();

        String w = keyboard.next();
        while (!w.equals("end")) {
            words.add(w);
            w = keyboard.next();
        }

        System.out.println(words);
        System.out.println(words.size() + " words");
    }
}
`,
    require: [{ pattern: 'ArrayList\\s*<\\s*String\\s*>', message: 'Use an `ArrayList<String>`.' }],
    tests: [
      { name: 'Three words', stdin: 'sun moon star end\n', expected: '[sun, moon, star]\n3 words\n' },
      { name: 'None', stdin: 'end\n', expected: '[]\n0 words\n' },
      { name: 'Repeated', stdin: 'a a b end\n', expected: '[a, a, b]\n3 words\n' },
    ],
  },
  {
    id: 'arraylist-2',
    type: 'code',
    title: 'Above the average',
    prompt:
      'Read integers until `0` (which doesn\'t count) and store them in an `ArrayList<Integer>`. Show the average with two decimals and, then, the numbers that are **above** the average, separated by spaces. There will be at least one number.\n\nFor the input `4 8 6 2 10 0`:\n\n```text\nAverage: 6.00\n8 10 \n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`,
    hint: 'First fill the list and add up; then calculate the average with `(double) sum / list.size()`; finally, go through the list again printing the larger ones.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        ArrayList<Integer> numbers = new ArrayList<>();
        int sum = 0;

        int n = keyboard.nextInt();
        while (n != 0) {
            numbers.add(n);
            sum += n;
            n = keyboard.nextInt();
        }

        double average = (double) sum / numbers.size();
        System.out.printf("Average: %.2f%n", average);
        for (int x : numbers) {
            if (x > average) {
                System.out.print(x + " ");
            }
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: 'ArrayList\\s*<\\s*Integer\\s*>', message: 'Use an `ArrayList<Integer>`.' }],
    tests: [
      { name: 'Example', stdin: '4 8 6 2 10 0\n', expected: 'Average: 6.00\n8 10 \n' },
      { name: 'All equal', stdin: '5 5 5 0\n', expected: 'Average: 5.00\n\n' },
      { name: 'With negatives', stdin: '-3 1 3 0\n', expected: 'Average: 0.33\n1 3 \n' },
    ],
  },
  {
    id: 'arraylist-3',
    type: 'code',
    title: 'The to-do list',
    prompt:
      'Manage a to-do list with commands, one per line:\n\n- `+ text`: adds the task to the end.\n- `- n`: removes the task at position `n` (starting at 1). If it doesn\'t exist, show `Task n doesn\'t exist`.\n- `?`: shows the tasks numbered from 1, or `No tasks` if there are none.\n\n`main` reads how many commands there are. Tasks can contain spaces.\n\nFor the input:\n\n```text\n5\n+ buy bread\n+ study Java\n- 3\n- 1\n?\n```\n\nThe output is:\n\n```text\nTask 3 doesn\'t exist\n1. study Java\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = Integer.parseInt(keyboard.nextLine().trim());
        ArrayList<String> tasks = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String line = keyboard.nextLine();
            // Complete
        }
    }
}
`,
    hint: 'Look at the first character with `line.charAt(0)`. The rest of the line is `line.substring(2)`. To remove position `p` (from 1), check `p >= 1 && p <= tasks.size()` and do `tasks.remove(p - 1)`.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = Integer.parseInt(keyboard.nextLine().trim());
        ArrayList<String> tasks = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String line = keyboard.nextLine();
            char command = line.charAt(0);
            if (command == '+') {
                tasks.add(line.substring(2));
            } else if (command == '-') {
                int p = Integer.parseInt(line.substring(2).trim());
                if (p >= 1 && p <= tasks.size()) {
                    tasks.remove(p - 1);
                } else {
                    System.out.println("Task " + p + " doesn't exist");
                }
            } else if (tasks.isEmpty()) {
                System.out.println("No tasks");
            } else {
                for (int j = 0; j < tasks.size(); j++) {
                    System.out.println((j + 1) + ". " + tasks.get(j));
                }
            }
        }
    }
}
`,
    tests: [
      { name: 'Example', stdin: '5\n+ buy bread\n+ study Java\n- 3\n- 1\n?\n', expected: 'Task 3 doesn\'t exist\n1. study Java\n' },
      { name: 'Empty list', stdin: '2\n?\n- 1\n', expected: 'No tasks\nTask 1 doesn\'t exist\n' },
      { name: 'Removing in the middle', stdin: '5\n+ a\n+ b\n+ c\n- 2\n?\n', expected: '1. a\n2. c\n' },
    ],
  },
  {
    id: 'arraylist-4',
    type: 'code',
    title: 'Removing the fails',
    prompt:
      '`main` fills a list with marks. Use **`removeIf`** with a lambda to remove the marks **less than 5** and show the resulting list.\n\nFor the input `6 3 7.5 4.9 5 10 2`:\n\n```text\n[7.5, 5.0, 10.0]\n```\n\n(The first number says how many marks there are.)',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        ArrayList<Double> marks = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            marks.add(keyboard.nextDouble());
        }

        // Remove the marks less than 5

        System.out.println(marks);
    }
}
`,
    hint: '`marks.removeIf(mark -> mark < 5);`',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        ArrayList<Double> marks = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            marks.add(keyboard.nextDouble());
        }

        marks.removeIf(mark -> mark < 5);

        System.out.println(marks);
    }
}
`,
    require: [{ pattern: '\\.\\s*removeIf\\s*\\(', message: 'Use `removeIf` with a lambda.' }],
    tests: [
      { name: 'Example', stdin: '6 3 7.5 4.9 5 10 2\n', expected: '[7.5, 5.0, 10.0]\n' },
      { name: 'All passed', stdin: '2 5 6\n', expected: '[5.0, 6.0]\n' },
      { name: 'All failed', stdin: '3 1 2 3\n', expected: '[]\n' },
    ],
  },
  {
    id: 'arraylist-5',
    type: 'quiz',
    title: 'Primitive types',
    prompt: 'Which of these declarations does **not** compile?',
    options: ['`ArrayList<Integer> a = new ArrayList<>();`', '`ArrayList<int> a = new ArrayList<>();`', '`ArrayList<String> a = new ArrayList<>();`', '`List<Double> a = new ArrayList<>();`'],
    answer: 1,
    explanation: 'Collections only store objects: for integers you use the wrapper `Integer`.',
  },
  {
    id: 'arraylist-6',
    type: 'quiz',
    title: 'remove with integers',
    prompt: 'What does this code print?\n\n```java\nArrayList<Integer> a = new ArrayList<>();\na.add(10);\na.add(20);\na.add(30);\na.remove(1);\nSystem.out.println(a);\n```',
    options: ['`[20, 30]`', '`[10, 30]`', '`[10, 20, 30]`', 'It throws an exception'],
    answer: 1,
    explanation: 'With an `int` as the argument, `remove` removes by **position**: position 1 is the 20. To remove the value you would have to pass an `Integer`.',
  },
];
