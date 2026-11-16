import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'refactor-1',
    type: 'code',
    title: 'Removing the duplicated code',
    prompt:
      'The program calculates the area of three rooms with the same calculation copied three times. **Refactor it** by extracting a method `static double area(double length, double width)` that is called three times. The output must be **exactly the same**.\n\nFor the input `4 3 5 2.5 3 3`:\n\n```text\nLiving room: 12.00 m²\nKitchen: 12.50 m²\nBathroom: 9.00 m²\nTotal: 33.50 m²\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double l1 = keyboard.nextDouble(), w1 = keyboard.nextDouble();
        double l2 = keyboard.nextDouble(), w2 = keyboard.nextDouble();
        double l3 = keyboard.nextDouble(), w3 = keyboard.nextDouble();

        double s1 = l1 * w1;
        if (s1 < 0) s1 = 0;
        System.out.printf("Living room: %.2f m²%n", s1);

        double s2 = l2 * w2;
        if (s2 < 0) s2 = 0;
        System.out.printf("Kitchen: %.2f m²%n", s2);

        double s3 = l3 * w3;
        if (s3 < 0) s3 = 0;
        System.out.printf("Bathroom: %.2f m²%n", s3);

        System.out.printf("Total: %.2f m²%n", s1 + s2 + s3);
    }
}
`,
    hint: '`static double area(double length, double width) { double s = length * width; return s < 0 ? 0 : s; }` and in `main`: `double s1 = area(l1, w1);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double l1 = keyboard.nextDouble(), w1 = keyboard.nextDouble();
        double l2 = keyboard.nextDouble(), w2 = keyboard.nextDouble();
        double l3 = keyboard.nextDouble(), w3 = keyboard.nextDouble();

        double s1 = area(l1, w1);
        double s2 = area(l2, w2);
        double s3 = area(l3, w3);
        System.out.printf("Living room: %.2f m²%n", s1);
        System.out.printf("Kitchen: %.2f m²%n", s2);
        System.out.printf("Bathroom: %.2f m²%n", s3);
        System.out.printf("Total: %.2f m²%n", s1 + s2 + s3);
    }

    static double area(double length, double width) {
        double surface = length * width;
        return surface < 0 ? 0 : surface;
    }
}
`,
    require: [
      { pattern: 'static\\s+double\\s+area\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)', message: 'Extract the method `static double area(double length, double width)`.' },
      { pattern: 'area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\(', message: 'Call `area` for each room.' },
    ],
    forbid: [{ pattern: 'if\\s*\\(\\s*s[123]\\s*<\\s*0\\s*\\)', message: 'The negative check must be only inside `area`.' }],
    tests: [
      { name: 'Example', stdin: '4 3 5 2.5 3 3\n', expected: 'Living room: 12.00 m²\nKitchen: 12.50 m²\nBathroom: 9.00 m²\nTotal: 33.50 m²\n' },
      { name: 'With a negative', stdin: '2 2 -1 4 1 1\n', expected: 'Living room: 4.00 m²\nKitchen: 0.00 m²\nBathroom: 1.00 m²\nTotal: 5.00 m²\n' },
    ],
  },
  {
    id: 'refactor-2',
    type: 'code',
    title: 'Names and magic numbers',
    prompt:
      'This method calculates the final price of a ticket, but nobody understands what it does. Refactor it **without changing its result**:\n\n- Rename the method to `ticketPrice` and its parameters to `kilometres` and `age`.\n- Replace the magic numbers with the constants `PRICE_PER_KM` (0.12), `CHILD_AGE` (12), `SENIOR_AGE` (65) and `DISCOUNT` (0.5), declared `static final`.\n\nFor the input `100 8`:\n\n```text\n6.00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int km = keyboard.nextInt();
        int age = keyboard.nextInt();
        System.out.printf("%.2f%n", calc(km, age));
    }

    static double calc(int a, int b) {
        double r = a * 0.12;
        if (b < 12 || b >= 65) {
            r = r * 0.5;
        }
        return r;
    }
}
`,
    hint: '`static final double PRICE_PER_KM = 0.12;` and so on with the others. Remember to change the call in `main` too.',
    solution: java`
import java.util.Scanner;

public class Main {
    static final double PRICE_PER_KM = 0.12;
    static final int CHILD_AGE = 12;
    static final int SENIOR_AGE = 65;
    static final double DISCOUNT = 0.5;

    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int km = keyboard.nextInt();
        int age = keyboard.nextInt();
        System.out.printf("%.2f%n", ticketPrice(km, age));
    }

    static double ticketPrice(int kilometres, int age) {
        double price = kilometres * PRICE_PER_KM;
        if (age < CHILD_AGE || age >= SENIOR_AGE) {
            price = price * DISCOUNT;
        }
        return price;
    }
}
`,
    require: [
      { pattern: 'static\\s+double\\s+ticketPrice\\s*\\(\\s*int\\s+kilometres\\s*,\\s*int\\s+age\\s*\\)', message: 'Rename the method to `ticketPrice(int kilometres, int age)`.' },
      { pattern: 'static\\s+final\\s+double\\s+PRICE_PER_KM', message: 'Declare the constant `PRICE_PER_KM`.' },
      { pattern: 'static\\s+final\\s+int\\s+CHILD_AGE', message: 'Declare the constant `CHILD_AGE`.' },
      { pattern: 'static\\s+final\\s+int\\s+SENIOR_AGE', message: 'Declare the constant `SENIOR_AGE`.' },
      { pattern: 'static\\s+final\\s+double\\s+DISCOUNT', message: 'Declare the constant `DISCOUNT`.' },
    ],
    forbid: [{ pattern: 'ticketPrice\\s*\\([^)]*\\)\\s*\\{[^}]*(0\\.12|0\\.5|\\b12\\b|\\b65\\b)', message: 'No magic numbers must be left inside the method: use the constants.' }],
    tests: [
      { name: 'Child', stdin: '100 8\n', expected: '6.00\n' },
      { name: 'Adult', stdin: '250 30\n', expected: '30.00\n' },
      { name: 'Senior at the boundary', stdin: '50 65\n', expected: '3.00\n' },
      { name: 'Child boundary', stdin: '10 12\n', expected: '1.20\n' },
    ],
  },
  {
    id: 'refactor-3',
    type: 'quiz',
    title: 'What refactoring is',
    prompt: 'Which of these changes is a refactoring?',
    options: [
      'Fixing a calculation that gave a wrong result',
      'Adding the option to export to PDF',
      'Splitting a long method into three smaller methods, without changing what it does',
      'Changing the colour of the buttons at the client\'s request',
    ],
    answer: 2,
    explanation: 'Refactoring improves the structure without altering the observable behaviour.',
  },
  {
    id: 'refactor-4',
    type: 'quiz',
    title: 'Identifying the smell',
    prompt: 'In a class there is `if (type == 3) { price = price * 0.85; }`. Which code smell is detected?',
    options: ['Dead code', 'Magic numbers', 'Large class', 'Speculative generality'],
    answer: 1,
    explanation: 'What is type 3? What is 0.85? They should be named constants, or an `enum`.',
  },
  {
    id: 'refactor-5',
    type: 'quiz',
    title: 'The safety net',
    prompt: 'What is essential to have before refactoring some code?',
    options: ['A UML diagram', 'Automated tests that pass', 'The client\'s permission', 'A printed copy of the code'],
    answer: 1,
    explanation: 'The tests confirm that the behaviour hasn\'t changed after each step.',
  },
  {
    id: 'refactor-6',
    type: 'quiz',
    title: 'Technical debt',
    prompt: 'What is technical debt?',
    options: [
      'The money owed to software suppliers',
      'The future cost of the shortcuts and poor solutions taken to go faster, which make each change more expensive',
      'The licences still to be paid',
      'The time left to finish the project',
    ],
    answer: 1,
    explanation: 'Like a debt, it generates interest until it is "paid off" by refactoring.',
  },
];
