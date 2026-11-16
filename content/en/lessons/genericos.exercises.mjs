import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'genericos-1',
    type: 'code',
    title: 'A box for anything',
    prompt:
      'Write the generic class `Box<T>` with:\n\n- A private attribute of type `T`.\n- `void store(T thing)`.\n- `T take()`: returns what is inside and leaves the box empty (set to `null`).\n- `boolean isEmpty()`.\n\n```text\ntrue\nfalse\nbook\ntrue\n42\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Box<String> b = new Box<>();
        System.out.println(b.isEmpty());
        b.store("book");
        System.out.println(b.isEmpty());
        System.out.println(b.take());
        System.out.println(b.isEmpty());

        Box<Integer> n = new Box<>();
        n.store(41);
        System.out.println(n.take() + 1);
    }
}

// Write the Box<T> class here
`,
    hint: 'In `take`: store the contents in a local variable `T thing = contents;`, set `contents = null;` and return `thing`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Box<String> b = new Box<>();
        System.out.println(b.isEmpty());
        b.store("book");
        System.out.println(b.isEmpty());
        System.out.println(b.take());
        System.out.println(b.isEmpty());

        Box<Integer> n = new Box<>();
        n.store(41);
        System.out.println(n.take() + 1);
    }
}

class Box<T> {
    private T contents;

    void store(T thing) {
        contents = thing;
    }

    T take() {
        T thing = contents;
        contents = null;
        return thing;
    }

    boolean isEmpty() {
        return contents == null;
    }
}
`,
    require: [{ pattern: 'class\\s+Box\\s*<\\s*T\\s*>', message: 'Declare the generic class `Box<T>`.' }],
    tests: [{ name: 'It works with texts and numbers', expected: 'true\nfalse\nbook\ntrue\n42\n' }],
  },
  {
    id: 'genericos-2',
    type: 'code',
    title: 'Counting occurrences of anything',
    prompt:
      'Write the static generic method `<T> int count(T[] data, T target)`, which returns how many times `target` appears in the array. Compare with `equals`.\n\n`main` uses it with texts and with numbers. It reads a sentence and a word to search for.\n\nFor the input:\n\n```text\nthe dog and the cat and the parrot\nthe\n```\n\nThe output is:\n\n```text\n3\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");
        String target = keyboard.nextLine();

        System.out.println(count(words, target));

        Integer[] numbers = { 1, 5, 2, 5, 3 };
        System.out.println(count(numbers, 5));
    }

    // Write the count method here

}
`,
    hint: '`static <T> int count(T[] data, T target) { int n = 0; for (T d : data) { if (d.equals(target)) n++; } return n; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");
        String target = keyboard.nextLine();

        System.out.println(count(words, target));

        Integer[] numbers = { 1, 5, 2, 5, 3 };
        System.out.println(count(numbers, 5));
    }

    static <T> int count(T[] data, T target) {
        int n = 0;
        for (T d : data) {
            if (d.equals(target)) {
                n++;
            }
        }
        return n;
    }
}
`,
    require: [{ pattern: 'static\\s+<\\s*T\\s*>\\s+int\\s+count\\s*\\(', message: 'Declare the generic method `static <T> int count(...)`.' }],
    tests: [
      { name: 'Example', stdin: 'the dog and the cat and the parrot\nthe\n', expected: '3\n2\n' },
      { name: 'It doesn\'t appear', stdin: 'one two three\nfour\n', expected: '0\n2\n' },
    ],
  },
  {
    id: 'genericos-3',
    type: 'code',
    title: 'The largest in a list',
    prompt:
      'Write the static generic method `<T extends Comparable<T>> T maximum(List<T> list)`, which returns the largest element of the list using `compareTo`. The list won\'t be empty.\n\n`main` reads numbers and words.\n\nFor the input:\n\n```text\n3 17 -2 9\npear apple plum kiwi\n```\n\nThe output is:\n\n```text\n17\nplum\n```',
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
        List<String> words = List.of(keyboard.nextLine().split(" "));

        System.out.println(maximum(numbers));
        System.out.println(maximum(words));
    }

    // Write the maximum method here

}
`,
    hint: 'Start with `T largest = list.get(0);` and go through the list: if `x.compareTo(largest) > 0`, `largest = x`.',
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
        List<String> words = List.of(keyboard.nextLine().split(" "));

        System.out.println(maximum(numbers));
        System.out.println(maximum(words));
    }

    static <T extends Comparable<T>> T maximum(List<T> list) {
        T largest = list.get(0);
        for (T x : list) {
            if (x.compareTo(largest) > 0) {
                largest = x;
            }
        }
        return largest;
    }
}
`,
    require: [{ pattern: '<\\s*T\\s+extends\\s+Comparable\\s*<\\s*T\\s*>\\s*>', message: 'Bound the type: `<T extends Comparable<T>>`.' }],
    tests: [
      { name: 'Example', stdin: '3 17 -2 9\npear apple plum kiwi\n', expected: '17\nplum\n' },
      { name: 'One element', stdin: '-5\nalone\n', expected: '-5\nalone\n' },
      { name: 'Uppercase first', stdin: '1 1\nzeta Alfa\n', expected: '1\nzeta\n' },
    ],
  },
  {
    id: 'genericos-4',
    type: 'code',
    title: 'A pair of values',
    prompt:
      'Write the immutable generic class `Pair<A, B>`, with a constructor, the getters `getFirst()` and `getSecond()` and a `toString()` with the format `first = second`. Then complete the method `swap`, which receives a `Pair<A, B>` and returns a `Pair<B, A>` with the values swapped.\n\n```text\nAda = 36\n36 = Ada\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Pair<String, Integer> p = new Pair<>("Ada", 36);
        Pair<Integer, String> q = swap(p);

        System.out.println(p);
        System.out.println(q);
    }

    static <A, B> Pair<B, A> swap(Pair<A, B> pair) {
        // Complete
        return null;
    }
}

// Write the Pair<A, B> class here
`,
    hint: '`return new Pair<>(pair.getSecond(), pair.getFirst());`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Pair<String, Integer> p = new Pair<>("Ada", 36);
        Pair<Integer, String> q = swap(p);

        System.out.println(p);
        System.out.println(q);
    }

    static <A, B> Pair<B, A> swap(Pair<A, B> pair) {
        return new Pair<>(pair.getSecond(), pair.getFirst());
    }
}

class Pair<A, B> {
    private final A first;
    private final B second;

    Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    A getFirst() {
        return first;
    }

    B getSecond() {
        return second;
    }

    @Override
    public String toString() {
        return first + " = " + second;
    }
}
`,
    require: [{ pattern: 'class\\s+Pair\\s*<\\s*A\\s*,\\s*B\\s*>', message: 'Declare the generic class `Pair<A, B>`.' }],
    tests: [{ name: 'Pair and swapped', expected: 'Ada = 36\n36 = Ada\n' }],
  },
  {
    id: 'genericos-5',
    type: 'quiz',
    title: 'The advantage',
    prompt: 'What is the main advantage of using `ArrayList<String>` instead of an untyped `ArrayList`?',
    options: [
      'The list takes up less memory',
      'The compiler prevents you from putting in anything that isn\'t a `String` and no casts are needed when taking things out',
      'The list sorts itself',
      'It lets you store primitive types',
    ],
    answer: 1,
    explanation: 'Type errors are detected at compile time instead of becoming `ClassCastException`s at run time.',
  },
  {
    id: 'genericos-6',
    type: 'quiz',
    title: 'Bounded types',
    prompt: 'Given `static <T extends Number> double twice(T x) { return x.doubleValue() * 2; }`, which call does **not** compile?',
    options: ['`twice(5)`', '`twice(2.5)`', '`twice("3")`', '`twice(7L)`'],
    answer: 2,
    explanation: '`T` must be `Number` or a subclass. `Integer`, `Double` and `Long` are; `String` isn\'t.',
  },
];
