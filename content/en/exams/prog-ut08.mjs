import { java } from '../../_helpers.mjs';

export default {
  title: 'Unit 8 exam · Exception handling',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'What does this code print?\n\n```java\ntry {\n    System.out.print("1");\n    Integer.parseInt("two");\n    System.out.print("2");\n} catch (NumberFormatException e) {\n    System.out.print("3");\n}\nSystem.out.print("4");\n```',
      options: ['`1234`', '`134`', '`13`', '`124`'],
      answer: 1,
      explanation: 'After the exception the rest of the `try` is skipped, the `catch` runs and the program continues.',
    },
    {
      id: 'q2',
      prompt: 'When does the `finally` block run?',
      options: [
        'Only if an exception occurs',
        'Only if no exception occurs',
        'Always, whether there is an exception or not, and even if there is a `return`',
        'Only if the exception isn\'t caught',
      ],
      answer: 2,
      explanation: 'That\'s why it is the place for clean-up code.',
    },
    {
      id: 'q3',
      prompt: 'Why doesn\'t this code compile?\n\n```java\ntry {\n    int x = 10 / 0;\n} catch (RuntimeException e) {\n    System.out.println("A");\n} catch (ArithmeticException e) {\n    System.out.println("B");\n}\n```',
      options: [
        'Because `10 / 0` doesn\'t compile',
        'Because the second `catch` is unreachable: `ArithmeticException` is already caught by the first',
        'Because you can\'t put two `catch`es in a row',
        'Because a `finally` is missing',
      ],
      answer: 1,
      explanation: 'The more specific types must go before their superclasses.',
    },
    {
      id: 'q4',
      prompt: 'Which of these exceptions is **unchecked**?',
      options: ['`IOException`', '`InterruptedException`', '`IllegalArgumentException`', '`FileNotFoundException`'],
      answer: 2,
      explanation: '`IllegalArgumentException` inherits from `RuntimeException`.',
    },
    {
      id: 'q5',
      prompt: 'A method calls another one that may throw a **checked** exception. What does the compiler demand?',
      options: [
        'Nothing',
        'Catch it with `try-catch` or declare it with `throws`',
        'Always catch it with `catch (Exception e)`',
        'Declare the method as `static`',
      ],
      answer: 1,
      explanation: 'With checked exceptions you have to choose: handle it or pass it to the caller.',
    },
    {
      id: 'q6',
      prompt: 'What is the difference between `throw` and `throws`?',
      options: [
        'None, they are synonyms',
        '`throw` throws an exception; `throws` declares in the header that a method may throw it',
        '`throws` throws an exception; `throw` catches it',
        '`throw` is for unchecked and `throws` for checked',
      ],
      answer: 1,
      explanation: '`throw new X()` is a statement; `throws X` is part of the header.',
    },
    {
      id: 'q7',
      prompt: 'In a trace, what does the first line starting with `at` indicate?',
      options: ['Where the program started', 'The method and line where the exception occurred', 'Where the exception was caught', 'The last method that ended correctly'],
      answer: 1,
      explanation: 'The trace is read top down: first where it occurred, then the chain of calls.',
    },
    {
      id: 'q8',
      prompt: 'What must a class do to be your own checked exception?',
      options: ['Inherit from `RuntimeException`', 'Inherit from `Exception` (and not from `RuntimeException`)', 'Implement `AutoCloseable`', 'Inherit from `Error`'],
      answer: 1,
      explanation: 'Subclasses of `Exception` are checked, except those in the `RuntimeException` branch.',
    },
    {
      id: 'q9',
      prompt: 'What happens to the resource `r` if an exception is thrown inside `try (Resource r = new Resource()) { ... }`?',
      options: ['It is left open', 'It is closed automatically before going to the `catch`', 'It is only closed if there is a `finally`', 'The program doesn\'t compile'],
      answer: 1,
      explanation: 'try-with-resources guarantees that `close()` always runs.',
    },
    {
      id: 'q10',
      prompt: 'What is the best thing to do to avoid an `ArrayIndexOutOfBoundsException` when the index is calculated by your own code?',
      options: [
        'Catch it with `catch` and do nothing',
        'Check the index with an `if` (or fix the calculation)',
        'Declare `throws ArrayIndexOutOfBoundsException`',
        'Use a bigger array just in case',
      ],
      answer: 1,
      explanation: 'Unchecked exceptions are usually programming errors: they are fixed, not hidden.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut08-p1',
      type: 'code',
      title: 'The robust calculator',
      prompt:
        'The program reads operations in the format `number operator number` (operator `+`, `-`, `*` or `/`), one per line, and shows the integer result of each one. It must never stop:\n\n- If either number isn\'t an integer, show `Error: invalid number`.\n- If there is a division by 0, show `Error: division by zero`.\n- If the operator isn\'t one of the four, the method `calculate` must **throw** an `IllegalArgumentException` with the message `unknown operator`, and `main` shows `Error: ` followed by the message.\n\n`main` reads how many operations there are.\n\nFor the input:\n\n```text\n4\n7 * 6\n8 / 0\nx + 1\n5 % 2\n```\n\nThe output is:\n\n```text\n42\nError: division by zero\nError: invalid number\nError: unknown operator\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = Integer.parseInt(keyboard.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] parts = keyboard.nextLine().trim().split(" ");
            // Complete: convert, calculate and handle the errors
        }
    }

    static int calculate(int a, String op, int b) {
        // Complete
        return 0;
    }
}
`,
      hint: 'In `calculate`, a `switch` with a `default -> throw new IllegalArgumentException("unknown operator");`. In `main`, a `try` with three `catch`es: `NumberFormatException`, `ArithmeticException` and `IllegalArgumentException` (in that order: `NumberFormatException` is a subclass of `IllegalArgumentException`).',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = Integer.parseInt(keyboard.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] parts = keyboard.nextLine().trim().split(" ");
            try {
                int a = Integer.parseInt(parts[0]);
                int b = Integer.parseInt(parts[2]);
                System.out.println(calculate(a, parts[1], b));
            } catch (NumberFormatException e) {
                System.out.println("Error: invalid number");
            } catch (ArithmeticException e) {
                System.out.println("Error: division by zero");
            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }

    static int calculate(int a, String op, int b) {
        return switch (op) {
            case "+" -> a + b;
            case "-" -> a - b;
            case "*" -> a * b;
            case "/" -> a / b;
            default -> throw new IllegalArgumentException("unknown operator");
        };
    }
}
`,
      require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException', message: '`calculate` must throw `IllegalArgumentException` if the operator isn\'t valid.' }],
      tests: [
        { name: 'Example', stdin: '4\n7 * 6\n8 / 0\nx + 1\n5 % 2\n', expected: '42\nError: division by zero\nError: invalid number\nError: unknown operator\n' },
        { name: 'All correct', stdin: '3\n10 - 15\n9 / 2\n-3 + 3\n', expected: '-5\n4\n0\n' },
        { name: 'Second number wrong', stdin: '2\n4 + 2.5\n1 ^ 1\n', expected: 'Error: invalid number\nError: unknown operator\n' },
      ],
    },
    {
      id: 'exam-prog-ut08-p2',
      type: 'code',
      title: 'Enrolment with your own exception',
      prompt:
        'Create the **checked** exception `NoPlacesLeftException`, which stores the name of the **course** (with its getter `getCourse()`) and passes the message `No places left in ` followed by the course to the superclass.\n\nThen complete the method `enrol` of the class `Course`: if there are no places left, it throws the exception; if there are, it subtracts one.\n\n`main` reads the course name, the number of places and how many students try to enrol. It shows each enrolment and, when the places run out, the message and the course name separately, and stops enrolling.\n\nFor the input `DAM 2 4`:\n\n```text\nStudent 1 enrolled\nStudent 2 enrolled\nNo places left in DAM\nCourse full: DAM\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Course course = new Course(keyboard.next(), keyboard.nextInt());
        int students = keyboard.nextInt();

        try {
            for (int i = 1; i <= students; i++) {
                course.enrol();
                System.out.println("Student " + i + " enrolled");
            }
        } catch (NoPlacesLeftException e) {
            System.out.println(e.getMessage());
            System.out.println("Course full: " + e.getCourse());
        }
    }
}

// Write NoPlacesLeftException here

class Course {
    private String name;
    private int places;

    Course(String name, int places) {
        this.name = name;
        this.places = places;
    }

    void enrol() throws NoPlacesLeftException {
        // Complete
    }
}
`,
      hint: 'The exception: `class NoPlacesLeftException extends Exception` with an attribute `course` and a constructor that calls `super("No places left in " + course)`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Course course = new Course(keyboard.next(), keyboard.nextInt());
        int students = keyboard.nextInt();

        try {
            for (int i = 1; i <= students; i++) {
                course.enrol();
                System.out.println("Student " + i + " enrolled");
            }
        } catch (NoPlacesLeftException e) {
            System.out.println(e.getMessage());
            System.out.println("Course full: " + e.getCourse());
        }
    }
}

class NoPlacesLeftException extends Exception {
    private final String course;

    NoPlacesLeftException(String course) {
        super("No places left in " + course);
        this.course = course;
    }

    String getCourse() {
        return course;
    }
}

class Course {
    private String name;
    private int places;

    Course(String name, int places) {
        this.name = name;
        this.places = places;
    }

    void enrol() throws NoPlacesLeftException {
        if (places == 0) {
            throw new NoPlacesLeftException(name);
        }
        places--;
    }
}
`,
      require: [
        { pattern: 'class\\s+NoPlacesLeftException\\s+extends\\s+Exception\\b', message: '`NoPlacesLeftException` must inherit from `Exception`.' },
        { pattern: 'throw\\s+new\\s+NoPlacesLeftException', message: 'Throw `NoPlacesLeftException` in `enrol`.' },
      ],
      tests: [
        { name: 'Example', stdin: 'DAM 2 4\n', expected: 'Student 1 enrolled\nStudent 2 enrolled\nNo places left in DAM\nCourse full: DAM\n' },
        { name: 'Places to spare', stdin: 'DAW 30 2\n', expected: 'Student 1 enrolled\nStudent 2 enrolled\n' },
        { name: 'No places', stdin: 'ASIR 0 1\n', expected: 'No places left in ASIR\nCourse full: ASIR\n' },
      ],
    },
  ],
};
