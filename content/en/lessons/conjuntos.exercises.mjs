import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'conjuntos-1',
    type: 'code',
    title: 'Different words',
    prompt:
      'Read a sentence and show how many **different** words it has and which they are, in alphabetical order. Ignore uppercase and lowercase (turn everything to lowercase). Use a `TreeSet`.\n\nFor the input `The dog and the cat and THE parrot`:\n\n```text\n5 different words\n[and, cat, dog, parrot, the]\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().toLowerCase().split(" ");

    }
}
`,
    hint: '`TreeSet<String> different = new TreeSet<>();` and add each word with `add`. Then `different.size()`.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().toLowerCase().split(" ");

        TreeSet<String> different = new TreeSet<>();
        for (String w : words) {
            different.add(w);
        }
        System.out.println(different.size() + " different words");
        System.out.println(different);
    }
}
`,
    require: [{ pattern: 'TreeSet\\s*<\\s*String\\s*>', message: 'Use a `TreeSet<String>`.' }],
    tests: [
      { name: 'Example', stdin: 'The dog and the cat and THE parrot\n', expected: '5 different words\n[and, cat, dog, parrot, the]\n' },
      { name: 'No repeats', stdin: 'one two three\n', expected: '3 different words\n[one, three, two]\n' },
      { name: 'All the same', stdin: 'Yes yes YES\n', expected: '1 different words\n[yes]\n' },
    ],
  },
  {
    id: 'conjuntos-2',
    type: 'code',
    title: 'The first repeat',
    prompt:
      'Read integers until `0` and show the **first one that appears for the second time**. If none is repeated, show `No repeats`. Use a `HashSet` and take advantage of the fact that `add` returns `false` if the element was already there.\n\nFor the input `4 7 1 9 7 4 0`:\n\n```text\n7\n```',
    starter: java`
import java.util.HashSet;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`,
    hint: 'Go through the numbers; if `!seen.add(n)`, that is the first repeat: print it and finish.',
    solution: java`
import java.util.HashSet;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Set<Integer> seen = new HashSet<>();

        int n = keyboard.nextInt();
        while (n != 0) {
            if (!seen.add(n)) {
                System.out.println(n);
                return;
            }
            n = keyboard.nextInt();
        }
        System.out.println("No repeats");
    }
}
`,
    require: [{ pattern: 'HashSet\\s*<', message: 'Use a `HashSet`.' }],
    tests: [
      { name: 'Example', stdin: '4 7 1 9 7 4 0\n', expected: '7\n' },
      { name: 'No repeats', stdin: '1 2 3 0\n', expected: 'No repeats\n' },
      { name: 'In a row', stdin: '5 5 0\n', expected: '5\n' },
      { name: 'Empty', stdin: '0\n', expected: 'No repeats\n' },
    ],
  },
  {
    id: 'conjuntos-3',
    type: 'code',
    title: 'Hobbies in common',
    prompt:
      'Read two lines with the hobbies of two people, separated by spaces. Show, in alphabetical order:\n\n1. The hobbies they have **in common**.\n2. The ones **only the first** has.\n3. **All** the hobbies between the two.\n\nUse `TreeSet` and the methods `retainAll`, `removeAll` and `addAll` on copies.\n\nFor the input:\n\n```text\ncinema reading running cooking\nrunning swimming cinema\n```\n\nThe output is:\n\n```text\nIn common: [cinema, running]\nOnly the first: [cooking, reading]\nAll: [cinema, cooking, reading, running, swimming]\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Set<String> a = new TreeSet<>(List.of(keyboard.nextLine().split(" ")));
        Set<String> b = new TreeSet<>(List.of(keyboard.nextLine().split(" ")));

    }
}
`,
    hint: '`Set<String> common = new TreeSet<>(a); common.retainAll(b);` and the same with `removeAll` and `addAll`.',
    solution: java`
import java.util.List;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Set<String> a = new TreeSet<>(List.of(keyboard.nextLine().split(" ")));
        Set<String> b = new TreeSet<>(List.of(keyboard.nextLine().split(" ")));

        Set<String> common = new TreeSet<>(a);
        common.retainAll(b);
        Set<String> onlyA = new TreeSet<>(a);
        onlyA.removeAll(b);
        Set<String> all = new TreeSet<>(a);
        all.addAll(b);

        System.out.println("In common: " + common);
        System.out.println("Only the first: " + onlyA);
        System.out.println("All: " + all);
    }
}
`,
    require: [
      { pattern: '\\.\\s*retainAll\\s*\\(', message: 'Calculate the intersection with `retainAll`.' },
      { pattern: '\\.\\s*removeAll\\s*\\(', message: 'Calculate the difference with `removeAll`.' },
      { pattern: '\\.\\s*addAll\\s*\\(', message: 'Calculate the union with `addAll`.' },
    ],
    tests: [
      { name: 'Example', stdin: 'cinema reading running cooking\nrunning swimming cinema\n', expected: 'In common: [cinema, running]\nOnly the first: [cooking, reading]\nAll: [cinema, cooking, reading, running, swimming]\n' },
      { name: 'Nothing in common', stdin: 'a b\nc\n', expected: 'In common: []\nOnly the first: [a, b]\nAll: [a, b, c]\n' },
      { name: 'Equal', stdin: 'x y\ny x\n', expected: 'In common: [x, y]\nOnly the first: []\nAll: [x, y]\n' },
    ],
  },
  {
    id: 'conjuntos-4',
    type: 'code',
    title: 'No repeats and no scrambling',
    prompt:
      'Read a list of cities visited (with repeats) and show them **without repeats and in the order of the first visit**. Use a `LinkedHashSet`.\n\nFor the input `Seville Cadiz Seville Huelva Cadiz`:\n\n```text\n[Seville, Cadiz, Huelva]\n```',
    starter: java`
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> visits = List.of(keyboard.nextLine().split(" "));

    }
}
`,
    hint: '`Set<String> cities = new LinkedHashSet<>(visits);`',
    solution: java`
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> visits = List.of(keyboard.nextLine().split(" "));

        Set<String> cities = new LinkedHashSet<>(visits);
        System.out.println(cities);
    }
}
`,
    require: [{ pattern: 'LinkedHashSet\\s*<', message: 'Use a `LinkedHashSet`.' }],
    tests: [
      { name: 'Example', stdin: 'Seville Cadiz Seville Huelva Cadiz\n', expected: '[Seville, Cadiz, Huelva]\n' },
      { name: 'Reverse alphabetical order', stdin: 'Zamora Avila Zamora\n', expected: '[Zamora, Avila]\n' },
    ],
  },
  {
    id: 'conjuntos-5',
    type: 'quiz',
    title: 'Which implementation',
    prompt: 'You need to store numbers without repeats and always get them sorted from smallest to largest. What do you use?',
    options: ['`ArrayList<Integer>`', '`HashSet<Integer>`', '`TreeSet<Integer>`', '`LinkedHashSet<Integer>`'],
    answer: 2,
    explanation: '`TreeSet` doesn\'t allow repeats and keeps the elements in their natural order.',
  },
  {
    id: 'conjuntos-6',
    type: 'quiz',
    title: 'Repeated objects',
    prompt: 'The `Point` class does **not** redefine `equals` or `hashCode`. How many elements does the set have?\n\n```java\nSet<Point> s = new HashSet<>();\ns.add(new Point(1, 2));\ns.add(new Point(1, 2));\ns.add(new Point(3, 4));\n```',
    options: ['1', '2', '3', 'It doesn\'t compile'],
    answer: 2,
    explanation: 'Without their own `equals` and `hashCode`, each object is only equal to itself: the two `Point(1, 2)` count as different.',
  },
];
