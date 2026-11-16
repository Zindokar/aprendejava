import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'edicion-1',
    type: 'code',
    title: 'What the IDE would generate',
    prompt:
      'Write by hand what the IDE would generate for the class `Book`, with the attributes `isbn` and `title`:\n\n- A constructor with both attributes.\n- The getters `getIsbn()` and `getTitle()`.\n- `toString()` with the format IntelliJ uses: `Book{isbn=\'...\', title=\'...\'}`.\n- `equals` and `hashCode` that use **only the ISBN** (two books with the same ISBN are the same book).\n\n`main` reads two books (ISBN and a one-word title).\n\nFor the input `978-84 Dune 978-84 Arrakis`:\n\n```text\nBook{isbn=\'978-84\', title=\'Dune\'}\ntrue\ntrue\n```',
    starter: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Book a = new Book(keyboard.next(), keyboard.next());
        Book b = new Book(keyboard.next(), keyboard.next());

        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Book {
    private String isbn;
    private String title;

    // Write here what the IDE would generate

}
`,
    hint: '`toString`: `return "Book{isbn=\'" + isbn + "\', title=\'" + title + "\'}";`. In `equals`, compare only `isbn`; in `hashCode`, `Objects.hash(isbn)`.',
    solution: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Book a = new Book(keyboard.next(), keyboard.next());
        Book b = new Book(keyboard.next(), keyboard.next());

        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Book {
    private String isbn;
    private String title;

    public Book(String isbn, String title) {
        this.isbn = isbn;
        this.title = title;
    }

    public String getIsbn() {
        return isbn;
    }

    public String getTitle() {
        return title;
    }

    @Override
    public String toString() {
        return "Book{isbn='" + isbn + "', title='" + title + "'}";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Book book = (Book) o;
        return Objects.equals(isbn, book.isbn);
    }

    @Override
    public int hashCode() {
        return Objects.hash(isbn);
    }
}
`,
    require: [
      { pattern: 'String\\s+getIsbn\\s*\\(', message: 'Add the getter `getIsbn()`.' },
      { pattern: 'String\\s+getTitle\\s*\\(', message: 'Add the getter `getTitle()`.' },
    ],
    tests: [
      { name: 'Same ISBN', stdin: '978-84 Dune 978-84 Arrakis\n', expected: "Book{isbn='978-84', title='Dune'}\ntrue\ntrue\n" },
      { name: 'Different ISBN', stdin: '111 Momo 222 Momo\n', expected: "Book{isbn='111', title='Momo'}\nfalse\nfalse\n" },
    ],
  },
  {
    id: 'edicion-2',
    type: 'code',
    title: 'Naming conventions',
    prompt:
      'Write a program that says what kind of element an identifier suggests according to the **Java conventions**:\n\n- All uppercase letters, digits and underscores, with at least one letter (`MAX_VALUE`) → `constant`.\n- Starts with an uppercase letter and has no underscores (`BankAccount`) → `class`.\n- Starts with a lowercase letter and has no underscores (`calculateAverage`) → `variable or method`.\n- Any other case → `doesn\'t follow the conventions`.\n\nUse regular expressions (`matches`).\n\nFor the input `4 MAX_VALUE BankAccount calculateAverage my_variable`:\n\n```text\nMAX_VALUE: constant\nBankAccount: class\ncalculateAverage: variable or method\nmy_variable: doesn\'t follow the conventions\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            String id = keyboard.next();

        }
    }
}
`,
    hint: 'Constant: `id.matches("[A-Z0-9_]*[A-Z][A-Z0-9_]*")`. Class: `id.matches("[A-Z][A-Za-z0-9]*")`. Variable: `id.matches("[a-z][A-Za-z0-9]*")`. Check the constant first: `MAX` also fits as a class.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            String id = keyboard.next();
            String kind;
            if (id.matches("[A-Z0-9_]*[A-Z][A-Z0-9_]*") && !Character.isDigit(id.charAt(0))) {
                kind = "constant";
            } else if (id.matches("[A-Z][A-Za-z0-9]*")) {
                kind = "class";
            } else if (id.matches("[a-z][A-Za-z0-9]*")) {
                kind = "variable or method";
            } else {
                kind = "doesn't follow the conventions";
            }
            System.out.println(id + ": " + kind);
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Use regular expressions with `matches`.' }],
    tests: [
      { name: 'Example', stdin: '4 MAX_VALUE BankAccount calculateAverage my_variable\n', expected: 'MAX_VALUE: constant\nBankAccount: class\ncalculateAverage: variable or method\nmy_variable: doesn\'t follow the conventions\n' },
      { name: 'Edge cases', stdin: '4 PI X total2 My_Class\n', expected: 'PI: constant\nX: constant\ntotal2: variable or method\nMy_Class: doesn\'t follow the conventions\n' },
    ],
  },
  {
    id: 'edicion-3',
    type: 'quiz',
    title: 'Templates',
    prompt: 'In IntelliJ IDEA, what does the `sout` template generate?',
    options: ['`String out;`', '`System.out.println();`', '`public static void main(String[] args)`', 'A for loop'],
    answer: 1,
    explanation: 'It is one of the most used templates; `psvm` generates `main` and `fori`, a loop.',
  },
  {
    id: 'edicion-4',
    type: 'quiz',
    title: 'Navigating',
    prompt: 'You want to see all the places in the project where the method `calculateMark` is called. Which IDE feature do you use?',
    options: ['Go to declaration', 'Find usages', 'Reformat the code', 'Generate code'],
    answer: 1,
    explanation: '*Find usages* lists all the calls, understanding the code, not just the text.',
  },
  {
    id: 'edicion-5',
    type: 'quiz',
    title: 'A common format',
    prompt: 'Why is it worth the whole team using the same code formatting configuration?',
    options: [
      'Because the program runs faster',
      'So that the differences in Git show only real changes and not spaces or indentation',
      'Because otherwise it doesn\'t compile',
      'To take up less disk space',
    ],
    answer: 1,
    explanation: 'A common format makes the code uniform and reviews of changes much clearer.',
  },
  {
    id: 'edicion-6',
    type: 'quiz',
    title: 'Generated code',
    prompt: 'The IDE has generated `equals` using all the attributes of `Person`, including the address. What should you do?',
    options: [
      'Nothing: generated code is always correct',
      'Review it and decide which attributes really identify a person (for example, only the ID number)',
      'Delete it: `equals` isn\'t needed',
      'Make all the attributes `static`',
    ],
    answer: 1,
    explanation: 'The IDE writes the code, but the design decision is yours.',
  },
];
