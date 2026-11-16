import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'streams-1',
    type: 'code',
    title: 'From loop to stream',
    prompt:
      'The method `passed` uses a loop to return the marks greater than or equal to 5. Rewrite it **in a single statement** with a stream (`filter` and `toList`), without loops.\n\nFor the input `7 4 9 5 2`:\n\n```text\n[7, 9, 5]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> marks = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            marks.add(Integer.parseInt(s));
        }
        System.out.println(passed(marks));
    }

    static List<Integer> passed(List<Integer> marks) {
        List<Integer> result = new ArrayList<>();
        for (int m : marks) {
            if (m >= 5) {
                result.add(m);
            }
        }
        return result;
    }
}
`,
    hint: '`return marks.stream().filter(m -> m >= 5).toList();`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> marks = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            marks.add(Integer.parseInt(s));
        }
        System.out.println(passed(marks));
    }

    static List<Integer> passed(List<Integer> marks) {
        return marks.stream().filter(m -> m >= 5).toList();
    }
}
`,
    require: [
      { pattern: '\\.\\s*stream\\s*\\(\\s*\\)', message: 'Use `marks.stream()`.' },
      { pattern: '\\.\\s*filter\\s*\\(', message: 'Filter with `filter`.' },
    ],
    forbid: [{ pattern: 'result\\s*\\.\\s*add', message: 'Replace the loop with the stream.' }],
    tests: [
      { name: 'Example', stdin: '7 4 9 5 2\n', expected: '[7, 9, 5]\n' },
      { name: 'None', stdin: '1 2\n', expected: '[]\n' },
      { name: 'All', stdin: '10 5\n', expected: '[10, 5]\n' },
    ],
  },
  {
    id: 'streams-2',
    type: 'code',
    title: 'Statistics in one line each',
    prompt:
      'Read integers and calculate with streams (`mapToInt`, `sum`, `max`, `average`, `count`…):\n\n1. The sum.\n2. The maximum.\n3. The average, with two decimals.\n4. How many are negative.\n\nFor the input `4 -2 10 7 -5`:\n\n```text\nSum: 14\nMaximum: 10\nAverage: 2.80\nNegatives: 2\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> numbers = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            numbers.add(Integer.parseInt(s));
        }

    }
}
`,
    hint: '`numbers.stream().mapToInt(n -> n).sum()`, `.max().getAsInt()`, `.average().orElse(0)` and `numbers.stream().filter(n -> n < 0).count()`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<Integer> numbers = new ArrayList<>();
        for (String s : keyboard.nextLine().split(" ")) {
            numbers.add(Integer.parseInt(s));
        }

        int sum = numbers.stream().mapToInt(n -> n).sum();
        int maximum = numbers.stream().mapToInt(n -> n).max().getAsInt();
        double average = numbers.stream().mapToInt(n -> n).average().orElse(0);
        long negatives = numbers.stream().filter(n -> n < 0).count();

        System.out.println("Sum: " + sum);
        System.out.println("Maximum: " + maximum);
        System.out.printf("Average: %.2f%n", average);
        System.out.println("Negatives: " + negatives);
    }
}
`,
    require: [{ pattern: '\\.\\s*mapToInt\\s*\\(', message: 'Use `mapToInt` to get an `IntStream`.' }],
    forbid: [{ pattern: '\\bfor\\s*\\([^)]*:\\s*numbers\\s*\\)', message: 'Calculate the results with streams, without going through `numbers` with a loop.' }],
    tests: [
      { name: 'Example', stdin: '4 -2 10 7 -5\n', expected: 'Sum: 14\nMaximum: 10\nAverage: 2.80\nNegatives: 2\n' },
      { name: 'One number', stdin: '-3\n', expected: 'Sum: -3\nMaximum: -3\nAverage: -3.00\nNegatives: 1\n' },
    ],
  },
  {
    id: 'streams-3',
    type: 'code',
    title: 'Names of the best',
    prompt:
      'With the list of products, use a single stream to get the **names in uppercase** of the products with **price greater than 20**, sorted by **price from highest to lowest**, and join them with `Collectors.joining(", ")`.\n\nFor the input `4 mouse 15 keyboard 35 monitor 180 cable 25`:\n\n```text\nMONITOR, KEYBOARD, CABLE\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Product> products = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            products.add(new Product(keyboard.next(), keyboard.nextDouble()));
        }

        String result = "";
        // Calculate result with a stream

        System.out.println(result);
    }
}

record Product(String name, double price) { }
`,
    hint: '`.filter(p -> p.price() > 20).sorted(Comparator.comparingDouble(Product::price).reversed()).map(p -> p.name().toUpperCase()).collect(Collectors.joining(", "))`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Product> products = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            products.add(new Product(keyboard.next(), keyboard.nextDouble()));
        }

        String result = products.stream()
                .filter(p -> p.price() > 20)
                .sorted(Comparator.comparingDouble(Product::price).reversed())
                .map(p -> p.name().toUpperCase())
                .collect(Collectors.joining(", "));

        System.out.println(result);
    }
}

record Product(String name, double price) { }
`,
    require: [{ pattern: 'Collectors\\s*\\.\\s*joining\\s*\\(', message: 'Join the names with `Collectors.joining`.' }],
    tests: [
      { name: 'Example', stdin: '4 mouse 15 keyboard 35 monitor 180 cable 25\n', expected: 'MONITOR, KEYBOARD, CABLE\n' },
      { name: 'None expensive', stdin: '2 a 1 b 20\n', expected: '\n' },
      { name: 'One', stdin: '1 chair 49.99\n', expected: 'CHAIR\n' },
    ],
  },
  {
    id: 'streams-4',
    type: 'code',
    title: 'Counting by course',
    prompt:
      'Read students in the format `name course` and use `Collectors.groupingBy` with `Collectors.counting()` to count **how many students there are in each course**. Show the map sorted by course (use `TreeMap::new`).\n\nFor the input `5 Ada DAM Alan ASIR Grace DAM Linus DAW Margaret DAM`:\n\n```text\n{ASIR=1, DAM=3, DAW=1}\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Student> students = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            students.add(new Student(keyboard.next(), keyboard.next()));
        }

        // Group and count

    }
}

record Student(String name, String course) { }
`,
    hint: '`Map<String, Long> count = students.stream().collect(Collectors.groupingBy(Student::course, TreeMap::new, Collectors.counting()));`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Student> students = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            students.add(new Student(keyboard.next(), keyboard.next()));
        }

        Map<String, Long> count = students.stream()
                .collect(Collectors.groupingBy(Student::course, TreeMap::new, Collectors.counting()));
        System.out.println(count);
    }
}

record Student(String name, String course) { }
`,
    require: [{ pattern: 'Collectors\\s*\\.\\s*groupingBy\\s*\\(', message: 'Use `Collectors.groupingBy`.' }],
    tests: [
      { name: 'Example', stdin: '5 Ada DAM Alan ASIR Grace DAM Linus DAW Margaret DAM\n', expected: '{ASIR=1, DAM=3, DAW=1}\n' },
      { name: 'One course', stdin: '2 A DAM B DAM\n', expected: '{DAM=2}\n' },
    ],
  },
  {
    id: 'streams-5',
    type: 'quiz',
    title: 'Intermediate or terminal',
    prompt: 'Which of these operations is **terminal**?',
    options: ['`filter`', '`map`', '`sorted`', '`count`'],
    answer: 3,
    explanation: '`count` produces a result and closes the stream. The others return another stream and can be chained.',
  },
  {
    id: 'streams-6',
    type: 'quiz',
    title: 'What it prints',
    prompt: 'What does this code print?\n\n```java\nList<String> l = List.of("one", "two", "three", "four");\nSystem.out.println(l.stream()\n        .filter(s -> s.length() > 3)\n        .map(String::length)\n        .toList());\n```',
    options: ['`[three, four]`', '`[5, 4]`', '`[3, 3, 5, 4]`', '`2`'],
    answer: 1,
    explanation: '"three" and "four" pass the filter, and `map` replaces each word with its length.',
  },
];
