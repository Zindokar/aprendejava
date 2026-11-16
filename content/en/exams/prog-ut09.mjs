import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 9 exam · Collections and generics',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Which collection would you choose to store the ID numbers of the enrolled students, without repeats and regardless of order, with very fast lookups?',
      options: ['`ArrayList<String>`', '`HashSet<String>`', '`TreeMap<String, String>`', '`ArrayDeque<String>`'],
      answer: 1,
      explanation: 'A `HashSet` doesn\'t allow repeats and checks whether an element is there almost immediately.',
    },
    {
      id: 'q2',
      prompt: 'What does this code print?\n\n```java\nList<String> l = new ArrayList<>();\nl.add("a");\nl.add("b");\nl.add(0, "c");\nl.remove("a");\nSystem.out.println(l);\n```',
      options: ['`[b, c]`', '`[c, b]`', '`[c, a, b]`', '`[a, b]`'],
      answer: 1,
      explanation: 'After the `add`s: `[c, a, b]`. Removing "a" leaves `[c, b]`.',
    },
    {
      id: 'q3',
      prompt: 'Why doesn\'t `List<int> numbers = new ArrayList<>();` compile?',
      options: [
        'Because the initial size is missing',
        'Because generics only accept classes: you have to use `Integer`',
        'Because `List` is an interface',
        'Because the diamond `<>` is empty',
      ],
      answer: 1,
      explanation: 'Collections store objects; primitives are wrapped in their wrapper.',
    },
    {
      id: 'q4',
      prompt: 'What happens if you remove elements from an `ArrayList` with `list.remove(x)` inside a for-each that goes through it?',
      options: [
        'It works without problems',
        '`ConcurrentModificationException` is thrown',
        'All the elements are removed',
        'It doesn\'t compile',
      ],
      answer: 1,
      explanation: 'You have to use the `remove()` of an explicit `Iterator` or `removeIf`.',
    },
    {
      id: 'q5',
      prompt: 'What does `map.get(key)` return if the key doesn\'t exist in a `HashMap`?',
      options: ['An exception', '`0`', '`null`', 'An empty string'],
      answer: 2,
      explanation: 'To get a default value you use `getOrDefault`.',
    },
    {
      id: 'q6',
      prompt: 'What does this code print?\n\n```java\nMap<String, Integer> m = new TreeMap<>();\nm.put("pear", 3);\nm.put("kiwi", 5);\nm.put("pear", 1);\nSystem.out.println(m);\n```',
      options: ['`{pear=3, kiwi=5, pear=1}`', '`{kiwi=5, pear=1}`', '`{pear=1, kiwi=5}`', '`{kiwi=5, pear=3}`'],
      answer: 1,
      explanation: 'The repeated key replaces the value, and the `TreeMap` sorts the keys alphabetically.',
    },
    {
      id: 'q7',
      prompt: 'To store objects of a class of yours in a `HashSet` so that those with the same data aren\'t repeated, what must the class redefine?',
      options: ['Only `toString`', '`equals` and `hashCode`', 'Only `compareTo`', 'Nothing: the set detects it by itself'],
      answer: 1,
      explanation: '`HashSet` uses `hashCode` to locate and `equals` to compare.',
    },
    {
      id: 'q8',
      prompt: 'A class implements `Comparable<Student>` and its `compareTo` compares by name. What does `Collections.sort(list)` do?',
      options: [
        'Nothing: a `Comparator` is needed',
        'It sorts the students by name',
        'It sorts the students by the order in which they were created',
        'It throws an exception',
      ],
      answer: 1,
      explanation: 'Without a `Comparator`, `sort` uses the natural order defined by `compareTo`.',
    },
    {
      id: 'q9',
      prompt: '1, 2 and 3 are pushed (with `push`) onto an `ArrayDeque`. What does the first `pop()` return?',
      options: ['1', '2', '3', '`null`'],
      answer: 2,
      explanation: 'A stack is LIFO: the last one in comes out first.',
    },
    {
      id: 'q10',
      prompt: 'What does this code print?\n\n```java\nList<Integer> l = List.of(3, 8, 1, 6);\nSystem.out.println(l.stream()\n        .filter(n -> n > 2)\n        .map(n -> n * 10)\n        .toList());\n```',
      options: ['`[30, 80, 60]`', '`[3, 8, 6]`', '`[30, 80, 10, 60]`', '`3`'],
      answer: 0,
      explanation: '3, 8 and 6 are filtered, and each one is multiplied by 10.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut09-p1',
      type: 'code',
      title: 'The word ranking',
      prompt:
        'Read a text (one line) and count how many times each word appears, **ignoring uppercase**. Show the **3 most frequent words** in the format `word: times`, from most to least frequent; with the same number of times, in **alphabetical** order. If there are fewer than 3 different words, show the ones there are.\n\nFor the input `The sun and the sea and THE sky and a moon`:\n\n```text\nand: 3\nthe: 3\na: 1\n```',
      starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().toLowerCase().split(" ");

    }
}
`,
      hint: 'Count in a `Map<String, Integer>`. Put `entrySet()` into a list and sort it with `Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey())`, or with a lambda that compares first the values and then the keys.',
      solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().toLowerCase().split(" ");

        Map<String, Integer> count = new HashMap<>();
        for (String w : words) {
            count.put(w, count.getOrDefault(w, 0) + 1);
        }

        List<Map.Entry<String, Integer>> entries = new ArrayList<>(count.entrySet());
        entries.sort((a, b) -> {
            if (!a.getValue().equals(b.getValue())) {
                return Integer.compare(b.getValue(), a.getValue());
            }
            return a.getKey().compareTo(b.getKey());
        });

        for (int i = 0; i < Math.min(3, entries.size()); i++) {
            System.out.println(entries.get(i).getKey() + ": " + entries.get(i).getValue());
        }
    }
}
`,
      require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*Integer\\s*>', message: 'Count the words in a `Map<String, Integer>`.' }],
      tests: [
        { name: 'Example', stdin: 'The sun and the sea and THE sky and a moon\n', expected: 'and: 3\nthe: 3\na: 1\n' },
        { name: 'Two different words', stdin: 'hello Hello bye\n', expected: 'hello: 2\nbye: 1\n' },
        { name: 'All different', stdin: 'd c b a\n', expected: 'a: 1\nb: 1\nc: 1\n' },
      ],
    },
    {
      id: 'exam-prog-ut09-p2',
      type: 'code',
      title: 'Marks by subject',
      prompt:
        'Read marks in the format `student subject mark` and, using collections (or streams), show for each **subject**, in alphabetical order:\n\n`subject: average (n marks) best: student`\n\nwhere the average has two decimals and `best` is the student with the highest mark in that subject (if they tie, the one that appears first in the input).\n\n`main` reads how many marks there are.\n\nFor the input:\n\n```text\n5\nAda PROG 9\nAlan PROG 7.5\nAda ED 6\nGrace PROG 9\nAlan ED 8\n```\n\nThe output is:\n\n```text\nED: 7.00 (2 marks) best: Alan\nPROG: 8.50 (3 marks) best: Ada\n```',
      starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Mark> marks = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            marks.add(new Mark(keyboard.next(), keyboard.next(), keyboard.nextDouble()));
        }

        // Complete

    }
}

record Mark(String student, String subject, double value) { }
`,
      hint: 'Group into a `TreeMap<String, List<Mark>>` with `computeIfAbsent`. For each subject, go through its list adding up and looking for the highest mark (with a strict `>`, the first one wins).',
      solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Mark> marks = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            marks.add(new Mark(keyboard.next(), keyboard.next(), keyboard.nextDouble()));
        }

        Map<String, List<Mark>> bySubject = new TreeMap<>();
        for (Mark mark : marks) {
            bySubject.computeIfAbsent(mark.subject(), s -> new ArrayList<>()).add(mark);
        }

        for (Map.Entry<String, List<Mark>> e : bySubject.entrySet()) {
            List<Mark> list = e.getValue();
            double sum = 0;
            Mark best = list.get(0);
            for (Mark mark : list) {
                sum += mark.value();
                if (mark.value() > best.value()) {
                    best = mark;
                }
            }
            System.out.printf("%s: %.2f (%d marks) best: %s%n",
                    e.getKey(), sum / list.size(), list.size(), best.student());
        }
    }
}

record Mark(String student, String subject, double value) { }
`,
      tests: [
        { name: 'Example', stdin: '5\nAda PROG 9\nAlan PROG 7.5\nAda ED 6\nGrace PROG 9\nAlan ED 8\n', expected: 'ED: 7.00 (2 marks) best: Alan\nPROG: 8.50 (3 marks) best: Ada\n' },
        { name: 'One subject', stdin: '1\nLinus BD 4.25\n', expected: 'BD: 4.25 (1 marks) best: Linus\n' },
        { name: 'Three subjects', stdin: '3\nA Z 1\nB M 2\nC A 3\n', expected: 'A: 3.00 (1 marks) best: C\nM: 2.00 (1 marks) best: B\nZ: 1.00 (1 marks) best: A\n' },
      ],
    },
  ],
};
