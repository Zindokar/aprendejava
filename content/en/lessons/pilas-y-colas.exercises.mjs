import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'pilas-1',
    type: 'code',
    title: 'Backwards with a stack',
    prompt:
      'Read a sentence and show it with the words in **reverse order**, using a stack (`Deque` with `push` and `pop`).\n\nFor the input `one two three four`:\n\n```text\nfour three two one\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");

    }
}
`,
    hint: 'Push all the words with `push`; then, while the stack isn\'t empty, `pop`. Join the result with `String.join(" ", ...)` or with a `StringBuilder`.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");

        Deque<String> stack = new ArrayDeque<>();
        for (String w : words) {
            stack.push(w);
        }

        StringBuilder sb = new StringBuilder();
        while (!stack.isEmpty()) {
            sb.append(stack.pop());
            if (!stack.isEmpty()) {
                sb.append(" ");
            }
        }
        System.out.println(sb);
    }
}
`,
    require: [
      { pattern: '\\.\\s*push\\s*\\(', message: 'Push with `push`.' },
      { pattern: '\\.\\s*pop\\s*\\(', message: 'Pop with `pop`.' },
    ],
    tests: [
      { name: 'Four words', stdin: 'one two three four\n', expected: 'four three two one\n' },
      { name: 'One', stdin: 'hello\n', expected: 'hello\n' },
    ],
  },
  {
    id: 'pilas-2',
    type: 'code',
    title: 'Balanced brackets',
    prompt:
      'Write the method `boolean balanced(String text)`, which checks with a stack whether the parentheses `(` `)` and square brackets `[` `]` are properly matched. The other characters are ignored.\n\n`main` reads several lines.\n\nFor the input:\n\n```text\n3\n(a[b]c)\n(a[b)c]\n((\n```\n\nThe output is:\n\n```text\nyes\nno\nno\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = Integer.parseInt(keyboard.nextLine().trim());
        for (int i = 0; i < n; i++) {
            System.out.println(balanced(keyboard.nextLine()) ? "yes" : "no");
        }
    }

    static boolean balanced(String text) {
        // Complete
        return true;
    }
}
`,
    hint: 'Push the opening ones. With a closing one: if the stack is empty or what you pop isn\'t its pair, `false`. At the end, the stack must be empty.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = Integer.parseInt(keyboard.nextLine().trim());
        for (int i = 0; i < n; i++) {
            System.out.println(balanced(keyboard.nextLine()) ? "yes" : "no");
        }
    }

    static boolean balanced(String text) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : text.toCharArray()) {
            if (c == '(' || c == '[') {
                stack.push(c);
            } else if (c == ')' || c == ']') {
                if (stack.isEmpty()) {
                    return false;
                }
                char open = stack.pop();
                if ((c == ')' && open != '(') || (c == ']' && open != '[')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }
}
`,
    require: [{ pattern: 'Deque\\s*<\\s*Character\\s*>', message: 'Use a stack `Deque<Character>`.' }],
    tests: [
      { name: 'Example', stdin: '3\n(a[b]c)\n(a[b)c]\n((\n', expected: 'yes\nno\nno\n' },
      { name: 'Closing without opening', stdin: '2\n)(\nnothing here\n', expected: 'no\nyes\n' },
      { name: 'Nested', stdin: '1\n[([])()]\n', expected: 'yes\n' },
    ],
  },
  {
    id: 'pilas-3',
    type: 'code',
    title: 'The bakery queue',
    prompt:
      'Simulate a queue with commands, one per line:\n\n- `arrives name`: the person joins the end of the queue.\n- `serve`: the first one is served; show `Served: name`, or `Nobody in the queue` if it is empty.\n\nAt the end, show `Left: n`. Use a `Queue` with `offer` and `poll`.\n\nFor the input:\n\n```text\n5\narrives Ada\narrives Alan\nserve\narrives Grace\nserve\n```\n\nThe output is:\n\n```text\nServed: Ada\nServed: Alan\nLeft: 1\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Queue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

    }
}
`,
    hint: 'Read the command with `next()`. If it is `arrives`, read the name and do `offer`. If it is `serve`, `String p = queue.poll();` and check whether it is `null`.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Queue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Queue<String> queue = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            String command = keyboard.next();
            if (command.equals("arrives")) {
                queue.offer(keyboard.next());
            } else {
                String p = queue.poll();
                if (p == null) {
                    System.out.println("Nobody in the queue");
                } else {
                    System.out.println("Served: " + p);
                }
            }
        }
        System.out.println("Left: " + queue.size());
    }
}
`,
    require: [
      { pattern: '\\.\\s*offer\\s*\\(', message: 'Add to the queue with `offer`.' },
      { pattern: '\\.\\s*poll\\s*\\(', message: 'Take from the queue with `poll`.' },
    ],
    tests: [
      { name: 'Example', stdin: '5\narrives Ada\narrives Alan\nserve\narrives Grace\nserve\n', expected: 'Served: Ada\nServed: Alan\nLeft: 1\n' },
      { name: 'Empty queue', stdin: '2\nserve\narrives Linus\n', expected: 'Nobody in the queue\nLeft: 1\n' },
    ],
  },
  {
    id: 'pilas-4',
    type: 'code',
    title: 'The most urgent first',
    prompt:
      'Read tasks with their priority (a number: **the smaller, the more urgent**) and show them in the order they must be done using a **`PriorityQueue`**. There won\'t be two tasks with the same priority.\n\nFor the input `4 wash 3 pay 1 buy 2 read 9`:\n\n```text\n1 pay\n2 buy\n3 wash\n9 read\n```',
    starter: java`
import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

    }
}

record Task(String name, int priority) { }
`,
    hint: '`PriorityQueue<Task> queue = new PriorityQueue<>(Comparator.comparingInt(Task::priority));` and take them out with `poll()` while it isn\'t empty.',
    solution: java`
import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        PriorityQueue<Task> queue = new PriorityQueue<>(Comparator.comparingInt(Task::priority));

        for (int i = 0; i < n; i++) {
            queue.offer(new Task(keyboard.next(), keyboard.nextInt()));
        }
        while (!queue.isEmpty()) {
            Task t = queue.poll();
            System.out.println(t.priority() + " " + t.name());
        }
    }
}

record Task(String name, int priority) { }
`,
    require: [{ pattern: 'PriorityQueue\\s*<\\s*Task\\s*>', message: 'Use a `PriorityQueue<Task>`.' }],
    tests: [
      { name: 'Example', stdin: '4 wash 3 pay 1 buy 2 read 9\n', expected: '1 pay\n2 buy\n3 wash\n9 read\n' },
      { name: 'In reverse order', stdin: '3 c 30 b 20 a 10\n', expected: '10 a\n20 b\n30 c\n' },
    ],
  },
  {
    id: 'pilas-5',
    type: 'quiz',
    title: 'LIFO and FIFO',
    prompt: '1, 2 and 3 are inserted, in that order, into a stack and a queue. What comes out first from each?',
    options: ['Stack: 1; queue: 1', 'Stack: 3; queue: 1', 'Stack: 1; queue: 3', 'Stack: 3; queue: 3'],
    answer: 1,
    explanation: 'The stack is LIFO (the last one in comes out); the queue is FIFO (the first one comes out).',
  },
  {
    id: 'pilas-6',
    type: 'quiz',
    title: 'poll on an empty queue',
    prompt: 'What happens when `poll()` is called on an empty `Queue`?',
    options: ['It throws `NoSuchElementException`', 'It returns `null`', 'It waits for an element to arrive', 'It returns 0'],
    answer: 1,
    explanation: '`poll` and `peek` return `null` if it is empty; `remove` and `element` throw an exception.',
  },
];
