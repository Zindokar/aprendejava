import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'propias-1',
    type: 'code',
    title: 'Your first exception',
    prompt:
      'Create the **checked** exception `FullCapacityException`, with a constructor that receives the message. The rest of the program already uses it.\n\n`main` reads how many people try to enter a room with a capacity of 3.\n\nFor the input `5`:\n\n```text\nPerson 1 enters\nPerson 2 enters\nPerson 3 enters\nFull capacity (3 people)\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Room room = new Room(3);

        try {
            for (int i = 1; i <= n; i++) {
                room.enter();
                System.out.println("Person " + i + " enters");
            }
        } catch (FullCapacityException e) {
            System.out.println(e.getMessage());
        }
    }
}

// Write FullCapacityException here

class Room {
    private int capacity;
    private int inside;

    Room(int capacity) {
        this.capacity = capacity;
    }

    void enter() throws FullCapacityException {
        if (inside == capacity) {
            throw new FullCapacityException("Full capacity (" + capacity + " people)");
        }
        inside++;
    }
}
`,
    hint: '`class FullCapacityException extends Exception { FullCapacityException(String message) { super(message); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Room room = new Room(3);

        try {
            for (int i = 1; i <= n; i++) {
                room.enter();
                System.out.println("Person " + i + " enters");
            }
        } catch (FullCapacityException e) {
            System.out.println(e.getMessage());
        }
    }
}

class FullCapacityException extends Exception {
    FullCapacityException(String message) {
        super(message);
    }
}

class Room {
    private int capacity;
    private int inside;

    Room(int capacity) {
        this.capacity = capacity;
    }

    void enter() throws FullCapacityException {
        if (inside == capacity) {
            throw new FullCapacityException("Full capacity (" + capacity + " people)");
        }
        inside++;
    }
}
`,
    require: [{ pattern: 'class\\s+FullCapacityException\\s+extends\\s+Exception\\b', message: '`FullCapacityException` must inherit from `Exception` (checked).' }],
    tests: [
      { name: 'It fills up', stdin: '5\n', expected: 'Person 1 enters\nPerson 2 enters\nPerson 3 enters\nFull capacity (3 people)\n' },
      { name: 'Everyone fits', stdin: '2\n', expected: 'Person 1 enters\nPerson 2 enters\n' },
      { name: 'Exactly the capacity', stdin: '3\n', expected: 'Person 1 enters\nPerson 2 enters\nPerson 3 enters\n' },
    ],
  },
  {
    id: 'propias-2',
    type: 'code',
    title: 'Throwing your own',
    prompt:
      'The exception `WrongPinException` already exists. Complete the method `validate(int pin)` of `Card`: if the pin doesn\'t match the card\'s, it must **throw** it with the message `Wrong PIN`; if it matches, it prints `Access granted`.\n\n`main` reads up to 3 attempts and stops as soon as one is correct. The card has the pin `1234`.\n\nFor the input `1111 1234 9999`:\n\n```text\nWrong PIN\nAccess granted\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Card c = new Card(1234);

        for (int i = 0; i < 3; i++) {
            try {
                c.validate(keyboard.nextInt());
                break;
            } catch (WrongPinException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class WrongPinException extends Exception {
    WrongPinException(String message) {
        super(message);
    }
}

class Card {
    private int pin;

    Card(int pin) {
        this.pin = pin;
    }

    void validate(int attempt) throws WrongPinException {
        // Complete
    }
}
`,
    hint: '`if (attempt != pin) { throw new WrongPinException("Wrong PIN"); }` and then the success message.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Card c = new Card(1234);

        for (int i = 0; i < 3; i++) {
            try {
                c.validate(keyboard.nextInt());
                break;
            } catch (WrongPinException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class WrongPinException extends Exception {
    WrongPinException(String message) {
        super(message);
    }
}

class Card {
    private int pin;

    Card(int pin) {
        this.pin = pin;
    }

    void validate(int attempt) throws WrongPinException {
        if (attempt != pin) {
            throw new WrongPinException("Wrong PIN");
        }
        System.out.println("Access granted");
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+WrongPinException', message: 'Throw `WrongPinException` with `throw new`.' }],
    tests: [
      { name: 'On the second attempt', stdin: '1111 1234 9999\n', expected: 'Wrong PIN\nAccess granted\n' },
      { name: 'Three failures', stdin: '1 2 3\n', expected: 'Wrong PIN\nWrong PIN\nWrong PIN\n' },
      { name: 'First time', stdin: '1234 0 0\n', expected: 'Access granted\n' },
    ],
  },
  {
    id: 'propias-3',
    type: 'code',
    title: 'An exception with data',
    prompt:
      'Complete the exception `InvalidMarkException`: besides the message (`Invalid mark`), it must store the **mark** that caused the error in a private attribute and offer it with `double getMark()`.\n\n`main` reads several marks and, for the invalid ones, uses `getMark()`.\n\nFor the input `3 7 12.5 -1`:\n\n```text\nSaved: 7.0\nInvalid mark: 12.5\nInvalid mark: -1.0\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                double mark = check(keyboard.nextDouble());
                System.out.printf("Saved: %.1f%n", mark);
            } catch (InvalidMarkException e) {
                System.out.printf("%s: %.1f%n", e.getMessage(), e.getMark());
            }
        }
    }

    static double check(double mark) throws InvalidMarkException {
        if (mark < 0 || mark > 10) {
            throw new InvalidMarkException(mark);
        }
        return mark;
    }
}

class InvalidMarkException extends Exception {
    // Complete: attribute, constructor and getMark()

}
`,
    hint: '`private final double mark;` and a constructor `InvalidMarkException(double mark) { super("Invalid mark"); this.mark = mark; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                double mark = check(keyboard.nextDouble());
                System.out.printf("Saved: %.1f%n", mark);
            } catch (InvalidMarkException e) {
                System.out.printf("%s: %.1f%n", e.getMessage(), e.getMark());
            }
        }
    }

    static double check(double mark) throws InvalidMarkException {
        if (mark < 0 || mark > 10) {
            throw new InvalidMarkException(mark);
        }
        return mark;
    }
}

class InvalidMarkException extends Exception {
    private final double mark;

    InvalidMarkException(double mark) {
        super("Invalid mark");
        this.mark = mark;
    }

    double getMark() {
        return mark;
    }
}
`,
    require: [{ pattern: 'super\\s*\\(\\s*"Invalid mark"\\s*\\)', message: 'Pass the message `"Invalid mark"` to the superclass with `super(...)`.' }],
    tests: [
      { name: 'Example', stdin: '3 7 12.5 -1\n', expected: 'Saved: 7.0\nInvalid mark: 12.5\nInvalid mark: -1.0\n' },
      { name: 'All valid', stdin: '2 0 10\n', expected: 'Saved: 0.0\nSaved: 10.0\n' },
    ],
  },
  {
    id: 'propias-4',
    type: 'code',
    title: 'A family of exceptions',
    prompt:
      'Create a hierarchy of **checked** exceptions for a booking system:\n\n- `BookingException`, which inherits from `Exception` and receives the message.\n- `PastDateException` and `RoomTakenException`, which inherit from `BookingException`. Their constructors receive **nothing**: they pass the messages `The date has already passed` and `Room taken`, respectively, to the superclass.\n\n`main` reads several days and rooms; today is day 10 and room 101 is taken.\n\nFor the input `3 5 102 12 101 15 103`:\n\n```text\nDate: The date has already passed\nOther problem: Room taken\nBooking made: day 15, room 103\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            int day = keyboard.nextInt();
            int room = keyboard.nextInt();
            try {
                book(day, room);
                System.out.println("Booking made: day " + day + ", room " + room);
            } catch (PastDateException e) {
                System.out.println("Date: " + e.getMessage());
            } catch (BookingException e) {
                System.out.println("Other problem: " + e.getMessage());
            }
        }
    }

    static void book(int day, int room) throws BookingException {
        if (day < 10) {
            throw new PastDateException();
        }
        if (room == 101) {
            throw new RoomTakenException();
        }
    }
}

// Write the three exceptions here
`,
    hint: '`class PastDateException extends BookingException { PastDateException() { super("The date has already passed"); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        for (int i = 0; i < n; i++) {
            int day = keyboard.nextInt();
            int room = keyboard.nextInt();
            try {
                book(day, room);
                System.out.println("Booking made: day " + day + ", room " + room);
            } catch (PastDateException e) {
                System.out.println("Date: " + e.getMessage());
            } catch (BookingException e) {
                System.out.println("Other problem: " + e.getMessage());
            }
        }
    }

    static void book(int day, int room) throws BookingException {
        if (day < 10) {
            throw new PastDateException();
        }
        if (room == 101) {
            throw new RoomTakenException();
        }
    }
}

class BookingException extends Exception {
    BookingException(String message) {
        super(message);
    }
}

class PastDateException extends BookingException {
    PastDateException() {
        super("The date has already passed");
    }
}

class RoomTakenException extends BookingException {
    RoomTakenException() {
        super("Room taken");
    }
}
`,
    require: [
      { pattern: 'class\\s+BookingException\\s+extends\\s+Exception\\b', message: '`BookingException` must inherit from `Exception`.' },
      { pattern: 'class\\s+PastDateException\\s+extends\\s+BookingException\\b', message: '`PastDateException` must inherit from `BookingException`.' },
      { pattern: 'class\\s+RoomTakenException\\s+extends\\s+BookingException\\b', message: '`RoomTakenException` must inherit from `BookingException`.' },
    ],
    tests: [
      { name: 'Example', stdin: '3 5 102 12 101 15 103\n', expected: 'Date: The date has already passed\nOther problem: Room taken\nBooking made: day 15, room 103\n' },
      { name: 'Both causes: the date wins', stdin: '1 3 101\n', expected: 'Date: The date has already passed\n' },
      { name: 'Today', stdin: '1 10 200\n', expected: 'Booking made: day 10, room 200\n' },
    ],
  },
  {
    id: 'propias-5',
    type: 'quiz',
    title: 'Checked or unchecked',
    prompt: 'You declare `class SoldOutException extends RuntimeException`. What does it imply?',
    options: [
      'That the methods that throw it must declare it with `throws`',
      'That it is unchecked: the compiler doesn\'t force you to catch it or declare it',
      'That it can\'t be caught with `catch`',
      'That it can\'t have a message',
    ],
    answer: 1,
    explanation: 'Everything that inherits from `RuntimeException` is unchecked. It can be caught just like any other.',
  },
  {
    id: 'propias-6',
    type: 'quiz',
    title: 'The message',
    prompt: 'Why does the constructor of your own exception usually call `super(message)`?',
    options: [
      'Because it is required for it to compile',
      'So that `getMessage()`, inherited from `Throwable`, returns that text',
      'So that the exception is checked',
      'So that it is printed on screen automatically',
    ],
    answer: 1,
    explanation: 'The message is stored in the superclass; without passing it, `getMessage()` would return `null`.',
  },
];
