import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'referencias-1',
    type: 'code',
    title: 'A real copy',
    prompt:
      'The program wants to keep the original text and work with a copy, but since `copy = original` only copies the reference, both are changed. Fix it so that `copy` is a **different object** with the same initial contents.\n\n```text\nOriginal: plan\nCopy: plan B\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder original = new StringBuilder("plan");
        StringBuilder copy = original;

        copy.append(" B");

        System.out.println("Original: " + original);
        System.out.println("Copy: " + copy);
    }
}
`,
    hint: 'Create another object from the first one: `new StringBuilder(original)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder original = new StringBuilder("plan");
        StringBuilder copy = new StringBuilder(original);

        copy.append(" B");

        System.out.println("Original: " + original);
        System.out.println("Copy: " + copy);
    }
}
`,
    require: [{ pattern: 'new\\s+StringBuilder[\\s\\S]*new\\s+StringBuilder', message: 'You need two objects: create the copy with another `new StringBuilder(...)`.' }],
    tests: [{ name: 'The original doesn\'t change', expected: 'Original: plan\nCopy: plan B\n' }],
  },
  {
    id: 'referencias-2',
    type: 'code',
    title: 'Check before using',
    prompt:
      'The `length` method fails with a `NullPointerException` when it receives `null`. Change it so that, in that case, it returns `0`. Don\'t touch `main`.\n\n```text\n4\n0\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(length("Java"));
        System.out.println(length(""));
        System.out.println(length(null));
    }

    static int length(String text) {
        return text.length();
    }
}
`,
    hint: 'Before calling `length()`, check `if (text == null) { return 0; }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(length("Java"));
        System.out.println(length(""));
        System.out.println(length(null));
    }

    static int length(String text) {
        if (text == null) {
            return 0;
        }
        return text.length();
    }
}
`,
    require: [{ pattern: 'null', message: 'Check whether the text is `null`.' }],
    forbid: [{ pattern: '\\btry\\b', message: 'Don\'t use `try`: check for `null` before using the object.' }],
    tests: [{ name: 'No NullPointerException', expected: '4\n0\n0\n' }],
  },
  {
    id: 'referencias-3',
    type: 'quiz',
    title: 'Two names, one object',
    prompt:
      'What does this code print?\n\n```java\nStringBuilder a = new StringBuilder("x");\nStringBuilder b = a;\nb.append("y");\na.append("z");\nSystem.out.println(b);\n```',
    options: ['`xy`', '`xyz`', '`xz`', '`x`'],
    answer: 1,
    explanation: 'There is only one `new`, so `a` and `b` are the same object: both `append`s act on it.',
  },
  {
    id: 'referencias-4',
    type: 'quiz',
    title: 'Comparing with ==',
    prompt:
      'What does this code print?\n\n```java\nStringBuilder a = new StringBuilder("hello");\nStringBuilder b = new StringBuilder("hello");\nSystem.out.println(a == b);\n```',
    options: ['`true`, because they have the same text', '`false`, because they are two different objects', 'It doesn\'t compile', 'It depends on the JVM'],
    answer: 1,
    explanation: 'With objects, `==` compares references. Each `new` creates a different object, even if the contents match.',
  },
  {
    id: 'referencias-5',
    type: 'quiz',
    title: 'The garbage collector',
    prompt: 'When can the garbage collector remove an object?',
    options: [
      'When the programmer calls `delete`',
      'When there is no reference left pointing to it',
      'Right at the end of the line where it was created',
      'Never: objects live until the program ends',
    ],
    answer: 1,
    explanation: 'An unreachable object is a candidate for collection. It is automatic and the JVM decides when to do it.',
  },
  {
    id: 'referencias-6',
    type: 'quiz',
    title: 'NullPointerException',
    prompt: 'Which of these lines causes a `NullPointerException`?\n\n```java\nString s = null;\n```',
    options: ['`System.out.println(s);`', '`if (s == null) { ... }`', '`int n = s.length();`', '`String t = s;`'],
    answer: 2,
    explanation: 'The exception is thrown when calling a method (or accessing a member) through a null reference. Printing, comparing or copying a `null` gives no error.',
  },
];
