import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'formato-1',
    type: 'code',
    title: 'An aligned table',
    prompt:
      'Read products with their price and show them in a table: the name aligned to the **left** in 10 characters and the price aligned to the **right** in 8, with two decimals. Use `printf` with widths (`%-10s` and `%8.2f`).\n\nFor the input `3 bread 1.2 oil 7.95 cheese 12`:\n\n```text\nbread         1.20\noil           7.95\ncheese       12.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            String name = keyboard.next();
            double price = keyboard.nextDouble();
            System.out.println(name + " " + price);
        }
    }
}
`,
    hint: '`System.out.printf("%-10s%8.2f%n", name, price);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            String name = keyboard.next();
            double price = keyboard.nextDouble();
            System.out.printf("%-10s%8.2f%n", name, price);
        }
    }
}
`,
    tests: [
      { name: 'Example', stdin: '3 bread 1.2 oil 7.95 cheese 12\n', expected: 'bread         1.20\noil           7.95\ncheese       12.00\n' },
      { name: 'Large price', stdin: '1 laptop 1499.5\n', expected: 'laptop     1499.50\n' },
    ],
  },
  {
    id: 'formato-2',
    type: 'code',
    title: 'The price in three countries',
    prompt:
      'Read an amount and show it as **currency** with `NumberFormat.getCurrencyInstance` in three settings: Spain (`es-ES`), the United States (`Locale.US`) and the United Kingdom (`Locale.UK`), one per line, preceded by the code of the `Locale`.\n\nFor the input `1234.5`:\n\n```text\nes_ES: 1.234,50 €\nen_US: $1,234.50\nen_GB: £1,234.50\n```\n\n(In the Spanish format, the space before the `€` is a non-breaking space; `NumberFormat` already puts it.)',
    starter: java`
import java.text.NumberFormat;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double amount = keyboard.nextDouble();
        Locale[] countries = { Locale.of("es", "ES"), Locale.US, Locale.UK };

    }
}
`,
    hint: '`for (Locale l : countries) { System.out.println(l + ": " + NumberFormat.getCurrencyInstance(l).format(amount)); }`',
    solution: java`
import java.text.NumberFormat;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double amount = keyboard.nextDouble();
        Locale[] countries = { Locale.of("es", "ES"), Locale.US, Locale.UK };

        for (Locale l : countries) {
            System.out.println(l + ": " + NumberFormat.getCurrencyInstance(l).format(amount));
        }
    }
}
`,
    require: [{ pattern: 'getCurrencyInstance\\s*\\(', message: 'Use `NumberFormat.getCurrencyInstance`.' }],
    tests: [
      { name: 'Example', stdin: '1234.5\n', expected: 'es_ES: 1.234,50 €\nen_US: $1,234.50\nen_GB: £1,234.50\n' },
      { name: 'Small', stdin: '0.99\n', expected: 'es_ES: 0,99 €\nen_US: $0.99\nen_GB: £0.99\n' },
    ],
  },
  {
    id: 'formato-3',
    type: 'code',
    title: 'Changing the format of a date',
    prompt:
      'Read a date in `yyyy-mm-dd` format (the ISO standard, which `LocalDate.parse` understands without a pattern) and show it in two formats with `DateTimeFormatter.ofPattern`:\n\n1. `MM/dd/yyyy`\n2. The day of the week, the month in letters, the day and the year, in US English: `EEEE, MMMM d, yyyy`.\n\nFor the input `2025-03-05`:\n\n```text\n03/05/2025\nWednesday, March 5, 2025\n```',
    starter: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate date = LocalDate.parse(keyboard.next());

        System.out.println(date);
    }
}
`,
    hint: '`DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy", Locale.US)` and `date.format(...)`.',
    solution: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        LocalDate date = LocalDate.parse(keyboard.next());

        System.out.println(date.format(DateTimeFormatter.ofPattern("MM/dd/yyyy")));
        System.out.println(date.format(DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy", Locale.US)));
    }
}
`,
    require: [{ pattern: 'DateTimeFormatter\\s*\\.\\s*ofPattern\\s*\\(', message: 'Use `DateTimeFormatter.ofPattern`.' }],
    tests: [
      { name: 'Example', stdin: '2025-03-05\n', expected: '03/05/2025\nWednesday, March 5, 2025\n' },
      { name: 'End of the year', stdin: '2024-12-31\n', expected: '12/31/2024\nTuesday, December 31, 2024\n' },
    ],
  },
  {
    id: 'formato-4',
    type: 'code',
    title: 'Saving with a point, showing like a German',
    prompt:
      'The program simulates a computer configured in German: after reading the number, it changes the default `Locale` to `Locale.GERMANY`, which uses a decimal comma. The method `toFileText(double x)` must return the number with **two decimals and a decimal point**, whatever the regional settings, in order to save it to a file. Use `String.format` with `Locale.ROOT`. `main` also shows the number with the local (German) format.\n\nFor the input `3.14159`:\n\n```text\nFile: 3.14\nScreen: 3,14\n```',
    starter: java`
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double x = keyboard.nextDouble();
        Locale.setDefault(Locale.GERMANY);

        System.out.println("File: " + toFileText(x));
        System.out.printf("Screen: %.2f%n", x);
    }

    static String toFileText(double x) {
        return String.format("%.2f", x);
    }
}
`,
    hint: '`return String.format(Locale.ROOT, "%.2f", x);`',
    solution: java`
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double x = keyboard.nextDouble();
        Locale.setDefault(Locale.GERMANY);

        System.out.println("File: " + toFileText(x));
        System.out.printf("Screen: %.2f%n", x);
    }

    static String toFileText(double x) {
        return String.format(Locale.ROOT, "%.2f", x);
    }
}
`,
    require: [{ pattern: 'Locale\\s*\\.\\s*ROOT', message: 'Use `Locale.ROOT` for the file format.' }],
    tests: [
      { name: 'Example', stdin: '3.14159\n', expected: 'File: 3.14\nScreen: 3,14\n' },
      { name: 'Large', stdin: '1234.5\n', expected: 'File: 1234.50\nScreen: 1234,50\n' },
    ],
  },
  {
    id: 'formato-5',
    type: 'quiz',
    title: 'A specifier',
    prompt: 'What does `System.out.printf("[%5d]", 42);` print?',
    options: ['`[42]`', '`[   42]`', '`[42   ]`', '`[00042]`'],
    answer: 1,
    explanation: 'Width 5 aligned to the right: three spaces and the number. With `%-5d` it would go to the left and with `%05d`, padded with zeros.',
  },
  {
    id: 'formato-6',
    type: 'quiz',
    title: 'Date patterns',
    prompt: 'Which `DateTimeFormatter` pattern produces `03/07/25` for March 7, 2025?',
    options: ['`M/d/yy`', '`MM/dd/yy`', '`mm/dd/yy`', '`MM/DD/YY`'],
    answer: 1,
    explanation: '`MM` and `dd` pad with a zero and `yy` gives the year with two digits. Watch out: lowercase `mm` means **minutes**.',
  },
];
