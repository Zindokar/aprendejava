import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'iteradores-1',
    type: 'code',
    title: 'Going through with an iterator',
    prompt:
      'Go through the list of names with an explicit **`Iterator`** (`hasNext` and `next`) and print each name in uppercase.\n\nFor the input `ada alan grace`:\n\n```text\nADA\nALAN\nGRACE\n```',
    starter: java`
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> names = List.of(keyboard.nextLine().split(" "));

        // Go through it with an Iterator

    }
}
`,
    hint: '`Iterator<String> it = names.iterator(); while (it.hasNext()) { System.out.println(it.next().toUpperCase()); }`',
    solution: java`
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> names = List.of(keyboard.nextLine().split(" "));

        Iterator<String> it = names.iterator();
        while (it.hasNext()) {
            System.out.println(it.next().toUpperCase());
        }
    }
}
`,
    require: [
      { pattern: 'Iterator\\s*<\\s*String\\s*>', message: 'Declare an `Iterator<String>`.' },
      { pattern: '\\.\\s*hasNext\\s*\\(', message: 'Use `hasNext()` to know whether there are elements left.' },
    ],
    tests: [
      { name: 'Three names', stdin: 'ada alan grace\n', expected: 'ADA\nALAN\nGRACE\n' },
      { name: 'One', stdin: 'linus\n', expected: 'LINUS\n' },
    ],
  },
  {
    id: 'iteradores-2',
    type: 'code',
    title: 'Removing without exceptions',
    prompt:
      'The program tries to remove the short words (of **3 letters or fewer**) inside a for-each, and fails with `ConcurrentModificationException`. Rewrite the loop with an **`Iterator`** and its `remove()` method.\n\nFor the input `the sun of the evening is orange`:\n\n```text\n[evening, orange]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> words = new ArrayList<>(List.of(keyboard.nextLine().split(" ")));

        for (String w : words) {
            if (w.length() <= 3) {
                words.remove(w);
            }
        }
        System.out.println(words);
    }
}
`,
    hint: '`Iterator<String> it = words.iterator(); while (it.hasNext()) { if (it.next().length() <= 3) { it.remove(); } }`',
    solution: java`
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> words = new ArrayList<>(List.of(keyboard.nextLine().split(" ")));

        Iterator<String> it = words.iterator();
        while (it.hasNext()) {
            if (it.next().length() <= 3) {
                it.remove();
            }
        }
        System.out.println(words);
    }
}
`,
    require: [{ pattern: '\\bit\\w*\\s*\\.\\s*remove\\s*\\(\\s*\\)|\\.\\s*remove\\s*\\(\\s*\\)', message: 'Remove with the iterator\'s `remove()`.' }],
    forbid: [{ pattern: 'removeIf', message: 'This time do it with an explicit `Iterator`, without `removeIf`.' }],
    tests: [
      { name: 'Example', stdin: 'the sun of the evening is orange\n', expected: '[evening, orange]\n' },
      { name: 'None short', stdin: 'programming java\n', expected: '[programming, java]\n' },
      { name: 'All short', stdin: 'a bb ccc\n', expected: '[]\n' },
    ],
  },
  {
    id: 'iteradores-3',
    type: 'code',
    title: 'For any collection',
    prompt:
      'Write the static method `int sumEven(Collection<Integer> numbers)`, which returns the sum of the even numbers. Since it receives a `Collection`, it must work both with the list and with the set that `main` passes to it.\n\nFor the input `2 3 4 4 7 10`:\n\n```text\nList: 20\nSet: 16\n```\n\n(In the set, the repeated 4 only counts once.)',
    starter: java`
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            list.add(Integer.parseInt(s));
        }
        Set<Integer> set = new HashSet<>(list);

        System.out.println("List: " + sumEven(list));
        System.out.println("Set: " + sumEven(set));
    }

    // Write sumEven here

}
`,
    hint: '`static int sumEven(Collection<Integer> numbers) { int s = 0; for (int n : numbers) { if (n % 2 == 0) s += n; } return s; }`',
    solution: java`
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            list.add(Integer.parseInt(s));
        }
        Set<Integer> set = new HashSet<>(list);

        System.out.println("List: " + sumEven(list));
        System.out.println("Set: " + sumEven(set));
    }

    static int sumEven(Collection<Integer> numbers) {
        int sum = 0;
        for (int n : numbers) {
            if (n % 2 == 0) {
                sum += n;
            }
        }
        return sum;
    }
}
`,
    require: [{ pattern: 'int\\s+sumEven\\s*\\(\\s*Collection\\s*<\\s*Integer\\s*>\\s*\\w+\\s*\\)', message: 'The parameter must be `Collection<Integer>`.' }],
    tests: [
      { name: 'Example', stdin: '2 3 4 4 7 10\n', expected: 'List: 20\nSet: 16\n' },
      { name: 'No evens', stdin: '1 3 5\n', expected: 'List: 0\nSet: 0\n' },
      { name: 'All repeated', stdin: '6 6 6\n', expected: 'List: 18\nSet: 6\n' },
    ],
  },
  {
    id: 'iteradores-4',
    type: 'code',
    title: 'Correcting on the fly',
    prompt:
      'Use a **`ListIterator`** to go through the list of marks and replace with `set` every mark greater than 10 with `10` and every negative mark with `0`.\n\nFor the input `7 12 -1 5 10`:\n\n```text\n[7, 10, 0, 5, 10]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> marks = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            marks.add(Integer.parseInt(s));
        }

        // Correct the marks with a ListIterator

        System.out.println(marks);
    }
}
`,
    hint: '`ListIterator<Integer> it = marks.listIterator(); while (it.hasNext()) { int n = it.next(); if (n > 10) it.set(10); else if (n < 0) it.set(0); }`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> marks = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            marks.add(Integer.parseInt(s));
        }

        ListIterator<Integer> it = marks.listIterator();
        while (it.hasNext()) {
            int n = it.next();
            if (n > 10) {
                it.set(10);
            } else if (n < 0) {
                it.set(0);
            }
        }

        System.out.println(marks);
    }
}
`,
    require: [
      { pattern: 'ListIterator\\s*<\\s*Integer\\s*>', message: 'Use a `ListIterator<Integer>`.' },
      { pattern: '\\.\\s*set\\s*\\(', message: 'Replace the values with `set`.' },
    ],
    tests: [
      { name: 'Example', stdin: '7 12 -1 5 10\n', expected: '[7, 10, 0, 5, 10]\n' },
      { name: 'Nothing to correct', stdin: '0 10\n', expected: '[0, 10]\n' },
    ],
  },
  {
    id: 'iteradores-5',
    type: 'quiz',
    title: 'What isn\'t a Collection',
    prompt: 'Which of these interfaces does **not** inherit from `Collection`?',
    options: ['`List`', '`Set`', '`Queue`', '`Map`'],
    answer: 3,
    explanation: '`Map` stores key-value pairs and forms its own hierarchy; it can\'t be traversed directly with for-each.',
  },
  {
    id: 'iteradores-6',
    type: 'quiz',
    title: 'next twice',
    prompt: 'With the list `[1, 2, 3, 4]`, what does this code print?\n\n```java\nIterator<Integer> it = list.iterator();\nwhile (it.hasNext()) {\n    if (it.next() % 2 == 1) {\n        System.out.print(it.next() + " ");\n    }\n}\n```',
    options: ['`1 3 `', '`2 4 `', '`1 2 3 4 `', 'It throws an exception'],
    answer: 1,
    explanation: 'Each `next()` moves forward: the 1 is checked and the 2 is printed; the 3 is checked and the 4 is printed.',
  },
];
