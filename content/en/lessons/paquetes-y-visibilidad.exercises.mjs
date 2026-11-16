import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'visibilidad-1',
    type: 'code',
    title: 'Hands off what is private',
    prompt:
      'This program doesn\'t compile: `main` tries to use a private attribute and a private method of `Box` directly. Fix **only `main`** so that it uses the class\'s public methods.\n\n```text\n15\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Box box = new Box();

        box.contents = 10;
        box.add(5);
        System.out.println(box.contents);
    }
}

class Box {
    private int contents;

    public void put(int amount) {
        if (amount > 0) {
            add(amount);
        }
    }

    public int getContents() {
        return contents;
    }

    private void add(int amount) {
        contents += amount;
    }
}
`,
    hint: 'Use `box.put(10);`, `box.put(5);` and `box.getContents()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Box box = new Box();

        box.put(10);
        box.put(5);
        System.out.println(box.getContents());
    }
}

class Box {
    private int contents;

    public void put(int amount) {
        if (amount > 0) {
            add(amount);
        }
    }

    public int getContents() {
        return contents;
    }

    private void add(int amount) {
        contents += amount;
    }
}
`,
    require: [
      { pattern: 'private\\s+int\\s+contents', message: 'Don\'t change the class: `contents` must stay `private`.' },
      { pattern: 'private\\s+void\\s+add', message: 'Don\'t change the class: `add` must stay `private`.' },
    ],
    tests: [{ name: 'Uses the public interface', expected: '15\n' }],
  },
  {
    id: 'visibilidad-2',
    type: 'code',
    title: 'A private helper',
    prompt:
      'The `Validator` class repeats the same check in two methods. Extract it into a **private** method `boolean inRange(int value, int min, int max)` and use it in `validHour` (0–23) and `validMinute` (0–59).\n\n`main` reads an hour and a minute.\n\nFor the input `23 60`:\n\n```text\ntrue\nfalse\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Validator v = new Validator();

        System.out.println(v.validHour(keyboard.nextInt()));
        System.out.println(v.validMinute(keyboard.nextInt()));
    }
}

class Validator {
    public boolean validHour(int hour) {
        return hour >= 0 && hour <= 23;
    }

    public boolean validMinute(int minute) {
        return minute >= 0 && minute <= 59;
    }
}
`,
    hint: '`private boolean inRange(int value, int min, int max) { return value >= min && value <= max; }` and `return inRange(hour, 0, 23);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Validator v = new Validator();

        System.out.println(v.validHour(keyboard.nextInt()));
        System.out.println(v.validMinute(keyboard.nextInt()));
    }
}

class Validator {
    public boolean validHour(int hour) {
        return inRange(hour, 0, 23);
    }

    public boolean validMinute(int minute) {
        return inRange(minute, 0, 59);
    }

    private boolean inRange(int value, int min, int max) {
        return value >= min && value <= max;
    }
}
`,
    require: [
      { pattern: 'private\\s+boolean\\s+inRange\\s*\\(', message: 'Define the method `private boolean inRange(...)`.' },
      { pattern: 'inRange\\s*\\([^)]*\\)[\\s\\S]*inRange\\s*\\([^)]*\\)[\\s\\S]*inRange\\s*\\(', message: 'Use `inRange` in both public methods.' },
    ],
    tests: [
      { name: 'Valid hour, invalid minute', stdin: '23 60\n', expected: 'true\nfalse\n' },
      { name: 'Both valid', stdin: '0 0\n', expected: 'true\ntrue\n' },
      { name: 'Invalid hour', stdin: '24 59\n', expected: 'false\ntrue\n' },
      { name: 'Negatives', stdin: '-1 -1\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'visibilidad-3',
    type: 'quiz',
    title: 'No modifier',
    prompt: 'A method declared without any access modifier, `void calculate()`, is accessible from…',
    options: ['Only its own class', 'The classes in its same package', 'Any class in the program', 'Only the classes that import it'],
    answer: 1,
    explanation: 'It is the "package-private" level: visible inside the package and invisible outside.',
  },
  {
    id: 'visibilidad-4',
    type: 'quiz',
    title: 'Packages and folders',
    prompt: 'The `Invoice` class starts with `package es.shop.sales;`. Where must its file be, inside the source code folder?',
    options: ['`Invoice.java`, at the root', '`es.shop.sales/Invoice.java`', '`es/shop/sales/Invoice.java`', '`sales/shop/es/Invoice.java`'],
    answer: 2,
    explanation: 'Each part of the package name is a folder, in the same order.',
  },
  {
    id: 'visibilidad-5',
    type: 'quiz',
    title: 'What needs an import',
    prompt: 'The class `shop.Main` uses `shop.Basket`, `shop.model.Product` and `String`. Which ones does it need to import?',
    options: ['All three', 'Only `shop.model.Product`', '`shop.Basket` and `shop.model.Product`', 'None'],
    answer: 1,
    explanation: '`Basket` is in its same package and `String` belongs to `java.lang`, which is imported automatically. `shop.model` is a different package, even though its name starts the same way.',
  },
  {
    id: 'visibilidad-6',
    type: 'quiz',
    title: 'The least access',
    prompt: 'A helper method is only used by other methods in its same class. What visibility should it have?',
    options: ['`public`, in case it is needed later', '`private`', 'No modifier', '`protected`'],
    answer: 1,
    explanation: 'You always give the least access that works. Opening it up later is easy; closing it when others already use it isn\'t.',
  },
];
