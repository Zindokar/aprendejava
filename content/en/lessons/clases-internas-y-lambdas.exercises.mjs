import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'lambdas-1',
    type: 'code',
    title: 'From anonymous class to lambda',
    prompt:
      '`main` uses an anonymous class to implement `Operation`. Replace it with a **lambda expression** that does the same.\n\nFor the input `6 7`:\n\n```text\n42\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();

        Operation multiply = new Operation() {
            @Override
            public int apply(int x, int y) {
                return x * y;
            }
        };

        System.out.println(multiply.apply(a, b));
    }
}

@FunctionalInterface
interface Operation {
    int apply(int x, int y);
}
`,
    hint: '`Operation multiply = (x, y) -> x * y;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();

        Operation multiply = (x, y) -> x * y;

        System.out.println(multiply.apply(a, b));
    }
}

@FunctionalInterface
interface Operation {
    int apply(int x, int y);
}
`,
    require: [{ pattern: '->', message: 'Use a lambda expression (`->`).' }],
    forbid: [{ pattern: 'new\\s+Operation\\s*\\(', message: 'Remove the anonymous class: replace it with the lambda.' }],
    tests: [
      { name: '6 times 7', stdin: '6 7\n', expected: '42\n' },
      { name: 'With negatives', stdin: '-3 5\n', expected: '-15\n' },
    ],
  },
  {
    id: 'lambdas-2',
    type: 'code',
    title: 'A calculator of lambdas',
    prompt:
      'Complete the array `ops` with **four lambdas** of type `Operation`, in this order: addition, subtraction, multiplication and the **larger** of the two numbers. The rest of the program already uses them.\n\nFor the input `9 4`:\n\n```text\n13\n5\n36\n9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();

        Operation[] ops = {
            // Write the four lambdas here, separated by commas
        };

        for (Operation op : ops) {
            System.out.println(op.apply(a, b));
        }
    }
}

@FunctionalInterface
interface Operation {
    int apply(int x, int y);
}
`,
    hint: '`(x, y) -> x + y`, `(x, y) -> x - y`… and for the larger, `(x, y) -> Math.max(x, y)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();

        Operation[] ops = {
            (x, y) -> x + y,
            (x, y) -> x - y,
            (x, y) -> x * y,
            (x, y) -> Math.max(x, y)
        };

        for (Operation op : ops) {
            System.out.println(op.apply(a, b));
        }
    }
}

@FunctionalInterface
interface Operation {
    int apply(int x, int y);
}
`,
    require: [{ pattern: '->[\\s\\S]*->[\\s\\S]*->[\\s\\S]*->', message: 'Write the four operations as lambdas.' }],
    tests: [
      { name: '9 and 4', stdin: '9 4\n', expected: '13\n5\n36\n9\n' },
      { name: '2 and 10', stdin: '2 10\n', expected: '12\n-8\n20\n10\n' },
    ],
  },
  {
    id: 'lambdas-3',
    type: 'code',
    title: 'Filtering with a Predicate',
    prompt:
      'Write the static method `int count(String[] words, Predicate<String> condition)`, which returns how many words meet the condition. `main` uses it with two lambdas.\n\n`main` reads a sentence.\n\nFor the input `The cat eats tasty salmon`:\n\n```text\nLong: 2\nWith a: 4\n```',
    starter: java`
import java.util.Scanner;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");

        System.out.println("Long: " + count(words, w -> w.length() > 4));
        System.out.println("With a: " + count(words, w -> w.contains("a")));
    }

    // Write count here

}
`,
    hint: 'Go through the array and add 1 every time `condition.test(w)` is `true`.',
    solution: java`
import java.util.Scanner;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] words = keyboard.nextLine().split(" ");

        System.out.println("Long: " + count(words, w -> w.length() > 4));
        System.out.println("With a: " + count(words, w -> w.contains("a")));
    }

    static int count(String[] words, Predicate<String> condition) {
        int total = 0;
        for (String w : words) {
            if (condition.test(w)) {
                total++;
            }
        }
        return total;
    }
}
`,
    require: [{ pattern: 'int\\s+count\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*\\w+\\s*,\\s*Predicate\\s*<\\s*String\\s*>\\s*\\w+\\s*\\)', message: 'Define `static int count(String[] words, Predicate<String> condition)`.' }],
    tests: [
      { name: 'Example', stdin: 'The cat eats tasty salmon\n', expected: 'Long: 2\nWith a: 4\n' },
      { name: 'None', stdin: 'I you he\n', expected: 'Long: 0\nWith a: 0\n' },
      { name: 'All', stdin: 'apple banana orange\n', expected: 'Long: 3\nWith a: 3\n' },
    ],
  },
  {
    id: 'lambdas-4',
    type: 'code',
    title: 'A static nested class',
    prompt:
      'Inside the `Phonebook` class, declare a **static** nested class `Contact` with the attributes `name` and `phone`, a constructor and a `toString()` that returns `name: phone`. `main` uses it as `Phonebook.Contact`.\n\n```text\nAda: 600111222\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Phonebook.Contact c = new Phonebook.Contact("Ada", "600111222");
        System.out.println(c);
    }
}

class Phonebook {
    // Declare the nested class Contact here

}
`,
    hint: '`static class Contact { private String name; private String phone; ... }` inside the braces of `Phonebook`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Phonebook.Contact c = new Phonebook.Contact("Ada", "600111222");
        System.out.println(c);
    }
}

class Phonebook {
    static class Contact {
        private String name;
        private String phone;

        Contact(String name, String phone) {
            this.name = name;
            this.phone = phone;
        }

        @Override
        public String toString() {
            return name + ": " + phone;
        }
    }
}
`,
    require: [{ pattern: 'static\\s+class\\s+Contact\\b', message: 'Declare `static class Contact` inside `Phonebook`.' }],
    tests: [{ name: 'The contact is shown', expected: 'Ada: 600111222\n' }],
  },
  {
    id: 'lambdas-5',
    type: 'quiz',
    title: 'Functional interface',
    prompt: 'Which of these interfaces can be implemented with a lambda expression?',
    options: [
      '`interface A { void one(); void two(); }`',
      '`interface B { int calculate(int x); }`',
      '`interface C { }`',
      '`interface D { int MAX = 5; }`',
    ],
    answer: 1,
    explanation: 'A lambda implements a functional interface: exactly one abstract method.',
  },
  {
    id: 'lambdas-6',
    type: 'quiz',
    title: 'Reading a lambda',
    prompt: 'Given `Function<Integer, Integer> f = x -> x * x + 1;`, what does `f.apply(3)` return?',
    options: ['`7`', '`10`', '`16`', '`9`'],
    answer: 1,
    explanation: '3 · 3 + 1 = 10. Since the body is a single expression, its value is returned without writing `return`.',
  },
];
