import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sobrecarga-1',
    type: 'code',
    title: 'Two ways to calculate the area',
    prompt:
      'Define **two** methods called `area`:\n\n- `static int area(int side)`: area of a square.\n- `static int area(int width, int height)`: area of a rectangle.\n\n`main` is already written. Expected output:\n\n```text\n25\n12\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(3, 4));
    }

    // Define the two area methods here

}
`,
    hint: 'Both have the same name; change the number of parameters.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(3, 4));
    }

    static int area(int side) {
        return side * side;
    }

    static int area(int width, int height) {
        return width * height;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+area\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'The `area(int side)` version is missing.' },
      { pattern: 'static\\s+int\\s+area\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'The `area(int width, int height)` version is missing.' },
    ],
    tests: [{ name: 'Square and rectangle', expected: '25\n12\n' }],
  },
  {
    id: 'sobrecarga-2',
    type: 'code',
    title: 'Describing anything',
    prompt:
      'Overload the method `describe` with three versions that print one line each:\n\n- `describe(int n)` → `Integer: 7`\n- `describe(String s)` → `Text: hello`\n- `describe(boolean b)` → `Boolean: true`\n\n`main` is already written. Expected output:\n\n```text\nInteger: 7\nText: hello\nBoolean: true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        describe(7);
        describe("hello");
        describe(true);
    }

    // Define the three versions of describe here

}
`,
    hint: 'Three `static void describe(...)` methods, each with a parameter of a different type.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        describe(7);
        describe("hello");
        describe(true);
    }

    static void describe(int n) {
        System.out.println("Integer: " + n);
    }

    static void describe(String s) {
        System.out.println("Text: " + s);
    }

    static void describe(boolean b) {
        System.out.println("Boolean: " + b);
    }
}
`,
    require: [
      { pattern: 'describe\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'The `describe(int n)` version is missing.' },
      { pattern: 'describe\\s*\\(\\s*String\\s+\\w+\\s*\\)', message: 'The `describe(String s)` version is missing.' },
      { pattern: 'describe\\s*\\(\\s*boolean\\s+\\w+\\s*\\)', message: 'The `describe(boolean b)` version is missing.' },
    ],
    tests: [{ name: 'The three versions', expected: 'Integer: 7\nText: hello\nBoolean: true\n' }],
  },
  {
    id: 'sobrecarga-3',
    type: 'code',
    title: 'A default value',
    prompt:
      '`greet(String name, int times)` already exists. Add a version `greet(String name)` that greets **only once** by calling the other version (without repeating the loop or the `println`).\n\nExpected output:\n\n```text\nHello, Ada\nHello, Alan\nHello, Alan\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        greet("Ada");
        greet("Alan", 2);
    }

    static void greet(String name, int times) {
        for (int i = 0; i < times; i++) {
            System.out.println("Hello, " + name);
        }
    }

    // Add the version with a single parameter here

}
`,
    hint: 'The body of the new version is a single line: `greet(name, 1);`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        greet("Ada");
        greet("Alan", 2);
    }

    static void greet(String name, int times) {
        for (int i = 0; i < times; i++) {
            System.out.println("Hello, " + name);
        }
    }

    static void greet(String name) {
        greet(name, 1);
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+greet\\s*\\(\\s*String\\s+\\w+\\s*\\)', message: 'Add the version `greet(String name)`.' }],
    forbid: [{ pattern: 'println[\\s\\S]*println', message: 'Don\'t repeat the `println`: the new version must call the existing one.' }],
    tests: [{ name: 'Greets once and twice', expected: 'Hello, Ada\nHello, Alan\nHello, Alan\n' }],
  },
  {
    id: 'sobrecarga-4',
    type: 'quiz',
    title: 'Does it compile?',
    prompt: 'Which of these pairs of methods can **not** be in the same class?',
    options: [
      '`int twice(int n)` and `double twice(double n)`',
      '`void paint(int width)` and `void paint(int width, int height)`',
      '`int read()` and `double read()`',
      '`void show(String s, int n)` and `void show(int n, String s)`',
    ],
    answer: 2,
    explanation: 'Two methods can\'t differ only in their return type: given the call `read()` the compiler wouldn\'t know which one to choose.',
  },
  {
    id: 'sobrecarga-5',
    type: 'quiz',
    title: 'Which version runs',
    prompt:
      'What does `show(3);` print?\n\n```java\nstatic void show(double x) {\n    System.out.println("double");\n}\n\nstatic void show(long x) {\n    System.out.println("long");\n}\n```',
    options: ['`double`', '`long`', 'It doesn\'t compile: there is no version for `int`', 'Both lines'],
    answer: 1,
    explanation: 'There is no exact version for `int`, so Java applies the closest implicit conversion: from `int` to `long` before `double`.',
  },
];
