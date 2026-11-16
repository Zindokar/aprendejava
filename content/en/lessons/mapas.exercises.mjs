import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'mapas-1',
    type: 'code',
    title: 'The phone book',
    prompt:
      'Read a phone book: first how many contacts there are and, for each one, the name and the phone number. Store it in a `HashMap<String, String>`. Then read names until `end` and show the phone number of each one, or `Unknown` if it isn\'t there.\n\nFor the input:\n\n```text\n2\nAda 600111222\nAlan 600333444\nAlan Linus end\n```\n\nThe output is:\n\n```text\n600333444\nUnknown\n```',
    starter: java`
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

    }
}
`,
    hint: 'To look up: `book.getOrDefault(name, "Unknown")`.',
    solution: java`
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Map<String, String> book = new HashMap<>();

        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            book.put(keyboard.next(), keyboard.next());
        }

        String name = keyboard.next();
        while (!name.equals("end")) {
            System.out.println(book.getOrDefault(name, "Unknown"));
            name = keyboard.next();
        }
    }
}
`,
    require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*String\\s*>', message: 'Use a `Map<String, String>`.' }],
    tests: [
      { name: 'Example', stdin: '2\nAda 600111222\nAlan 600333444\nAlan Linus end\n', expected: '600333444\nUnknown\n' },
      { name: 'Updated contact', stdin: '2\nAda 1\nAda 2\nAda end\n', expected: '2\n' },
      { name: 'Empty phone book', stdin: '0\nAda end\n', expected: 'Unknown\n' },
    ],
  },
  {
    id: 'mapas-2',
    type: 'code',
    title: 'Letter frequency',
    prompt:
      'Read a word and count how many times each letter appears. Show them in **alphabetical order**, one per line, in the format `letter: times`. Use a `TreeMap<Character, Integer>`.\n\nFor the input `banana`:\n\n```text\na: 3\nb: 1\nn: 2\n```',
    starter: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String word = keyboard.next();

    }
}
`,
    hint: 'For each `char c`: `count.put(c, count.getOrDefault(c, 0) + 1);`. Then go through `count.entrySet()`.',
    solution: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String word = keyboard.next();

        Map<Character, Integer> count = new TreeMap<>();
        for (char c : word.toCharArray()) {
            count.put(c, count.getOrDefault(c, 0) + 1);
        }

        for (Map.Entry<Character, Integer> e : count.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
`,
    require: [{ pattern: 'TreeMap\\s*<', message: 'Use a `TreeMap`.' }],
    tests: [
      { name: 'banana', stdin: 'banana\n', expected: 'a: 3\nb: 1\nn: 2\n' },
      { name: 'One letter', stdin: 'zzz\n', expected: 'z: 3\n' },
      { name: 'All different', stdin: 'java\n', expected: 'a: 2\nj: 1\nv: 1\n' },
    ],
  },
  {
    id: 'mapas-3',
    type: 'code',
    title: 'Sales by product',
    prompt:
      'Read a list of sales in the format `product amount` and accumulate the **total sold of each product**. Show the products in alphabetical order with their total (two decimals) and, at the end, the product that sold most.\n\n`main` reads how many sales there are.\n\nFor the input:\n\n```text\n5\ncoffee 1.5\ntoast 2\ncoffee 1.5\njuice 3\ncoffee 1.2\n```\n\nThe output is:\n\n```text\ncoffee: 4.20\njuice: 3.00\ntoast: 2.00\nBest seller: coffee\n```',
    starter: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

    }
}
`,
    hint: 'Accumulate with `sales.put(p, sales.getOrDefault(p, 0.0) + amount)`. For the best seller, go through `entrySet()` keeping the entry with the highest value (with a strict `>`, the first in alphabetical order wins).',
    solution: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Map<String, Double> sales = new TreeMap<>();

        for (int i = 0; i < n; i++) {
            String product = keyboard.next();
            double amount = keyboard.nextDouble();
            sales.put(product, sales.getOrDefault(product, 0.0) + amount);
        }

        String best = null;
        double highest = -1;
        for (Map.Entry<String, Double> e : sales.entrySet()) {
            System.out.printf("%s: %.2f%n", e.getKey(), e.getValue());
            if (e.getValue() > highest) {
                highest = e.getValue();
                best = e.getKey();
            }
        }
        System.out.println("Best seller: " + best);
    }
}
`,
    require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*Double\\s*>', message: 'Use a `Map<String, Double>`.' }],
    tests: [
      { name: 'Example', stdin: '5\ncoffee 1.5\ntoast 2\ncoffee 1.5\njuice 3\ncoffee 1.2\n', expected: 'coffee: 4.20\njuice: 3.00\ntoast: 2.00\nBest seller: coffee\n' },
      { name: 'One product', stdin: '1\nwater 0.8\n', expected: 'water: 0.80\nBest seller: water\n' },
      { name: 'Tie', stdin: '2\njuice 2\nbun 2\n', expected: 'bun: 2.00\njuice: 2.00\nBest seller: bun\n' },
    ],
  },
  {
    id: 'mapas-4',
    type: 'code',
    title: 'Grouping by initial',
    prompt:
      'Read a list of names and group them by their **first letter** in a `TreeMap<Character, List<String>>`. Within each group, the names go in the order they were read. Use `computeIfAbsent`.\n\nFor the input `Ana Bruno Alba Carla Beatriz Andrés`:\n\n```text\nA: [Ana, Alba, Andrés]\nB: [Bruno, Beatriz]\nC: [Carla]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] names = keyboard.nextLine().split(" ");

    }
}
`,
    hint: '`groups.computeIfAbsent(name.charAt(0), c -> new ArrayList<>()).add(name);`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] names = keyboard.nextLine().split(" ");

        Map<Character, List<String>> groups = new TreeMap<>();
        for (String name : names) {
            groups.computeIfAbsent(name.charAt(0), c -> new ArrayList<>()).add(name);
        }

        for (Map.Entry<Character, List<String>> e : groups.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*computeIfAbsent\\s*\\(', message: 'Use `computeIfAbsent`.' }],
    tests: [
      { name: 'Example', stdin: 'Ana Bruno Alba Carla Beatriz Andrés\n', expected: 'A: [Ana, Alba, Andrés]\nB: [Bruno, Beatriz]\nC: [Carla]\n' },
      { name: 'One group', stdin: 'Zoe Zaida\n', expected: 'Z: [Zoe, Zaida]\n' },
    ],
  },
  {
    id: 'mapas-5',
    type: 'quiz',
    title: 'Repeated key',
    prompt: 'What does this code print?\n\n```java\nMap<String, Integer> m = new HashMap<>();\nm.put("a", 1);\nm.put("b", 2);\nm.put("a", 3);\nSystem.out.println(m.size() + " " + m.get("a"));\n```',
    options: ['`3 1`', '`3 3`', '`2 3`', '`2 1`'],
    answer: 2,
    explanation: 'Keys aren\'t repeated: the second `put` with `"a"` replaces the value. Two pairs remain.',
  },
  {
    id: 'mapas-6',
    type: 'quiz',
    title: 'A key that isn\'t there',
    prompt: 'With an empty `Map<String, Integer> m = new HashMap<>();`, what happens with `int x = m.get("z");`?',
    options: ['`x` is 0', '`x` is -1', 'It throws `NullPointerException`', 'It doesn\'t compile'],
    answer: 2,
    explanation: '`get` returns `null`, and converting that `null` into an `int` throws `NullPointerException`. `getOrDefault("z", 0)` avoids it.',
  },
];
