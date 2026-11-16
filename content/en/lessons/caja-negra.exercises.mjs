import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'cajanegra-1',
    type: 'code',
    title: 'Generating the boundary values',
    prompt:
      'Write a program that, given a valid range `a`–`b` (with `a < b`), generates the **boundary values** to be tested: `a-1, a, a+1, b-1, b, b+1`, indicating whether each one is valid. If two values coincide (for example, when the range is very small), don\'t repeat it: show each value once, in increasing order.\n\nFor the input `18 64`:\n\n```text\n17 not valid\n18 valid\n19 valid\n63 valid\n64 valid\n65 not valid\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();

    }
}
`,
    hint: 'Put the six values in a `TreeSet<Integer>`: it removes the repeated ones and sorts them. Then each value is valid if `a <= v && v <= b`.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int a = keyboard.nextInt();
        int b = keyboard.nextInt();

        TreeSet<Integer> values = new TreeSet<>();
        values.add(a - 1);
        values.add(a);
        values.add(a + 1);
        values.add(b - 1);
        values.add(b);
        values.add(b + 1);

        for (int v : values) {
            System.out.println(v + (v >= a && v <= b ? " valid" : " not valid"));
        }
    }
}
`,
    tests: [
      { name: 'Adult age', stdin: '18 64\n', expected: '17 not valid\n18 valid\n19 valid\n63 valid\n64 valid\n65 not valid\n' },
      { name: 'Small range', stdin: '1 2\n', expected: '0 not valid\n1 valid\n2 valid\n3 not valid\n' },
      { name: 'Negatives', stdin: '-10 10\n', expected: '-11 not valid\n-10 valid\n-9 valid\n9 valid\n10 valid\n11 not valid\n' },
    ],
  },
  {
    id: 'cajanegra-2',
    type: 'code',
    title: 'Finding the defect with the boundaries',
    prompt:
      'According to its specification, `ticketPrice(age)` costs **0 €** for children under 4 (0 to 3), **5 €** from 4 to 12, **9 €** from 13 to 64 and **6 €** from 65 onwards; for negative ages, `-1`. The implementation has **defects at the boundaries**. Run all the boundary values from the input, compare with what the specification says (calculate it in `expected`) and show the ones that fail in the format `age: expected X, got Y`.\n\nThe input is the list of ages to test.\n\nFor the input `-1 0 3 4 12 13 64 65`:\n\n```text\n4: expected 5, got 0\n65: expected 6, got 9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        while (keyboard.hasNextInt()) {
            int age = keyboard.nextInt();
            // Compare expected(age) with ticketPrice(age)

        }
    }

    // What the specification says: complete it
    static int expected(int age) {
        return 0;
    }

    // Implementation with defects: don't fix it
    static int ticketPrice(int age) {
        if (age < 0) return -1;
        if (age <= 4) return 0;
        if (age <= 12) return 5;
        if (age <= 65) return 9;
        return 6;
    }
}
`,
    hint: 'In `expected`: `if (age < 0) return -1; if (age <= 3) return 0; if (age <= 12) return 5; if (age <= 64) return 9; return 6;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        while (keyboard.hasNextInt()) {
            int age = keyboard.nextInt();
            int e = expected(age);
            int a = ticketPrice(age);
            if (e != a) {
                System.out.println(age + ": expected " + e + ", got " + a);
            }
        }
    }

    static int expected(int age) {
        if (age < 0) return -1;
        if (age <= 3) return 0;
        if (age <= 12) return 5;
        if (age <= 64) return 9;
        return 6;
    }

    static int ticketPrice(int age) {
        if (age < 0) return -1;
        if (age <= 4) return 0;
        if (age <= 12) return 5;
        if (age <= 65) return 9;
        return 6;
    }
}
`,
    require: [{ pattern: 'if\\s*\\(\\s*age\\s*<=\\s*65\\s*\\)\\s*return\\s+9\\s*;', message: 'Don\'t fix `ticketPrice`: the tests must detect its defects.' }],
    tests: [
      { name: 'Example', stdin: '-1 0 3 4 12 13 64 65\n', expected: '4: expected 5, got 0\n65: expected 6, got 9\n' },
      { name: 'Central values', stdin: '2 8 30 80\n', expected: '' },
      { name: 'High boundaries', stdin: '64 65 66\n', expected: '65: expected 6, got 9\n' },
    ],
  },
  {
    id: 'cajanegra-3',
    type: 'quiz',
    title: 'Classes for a range',
    prompt: 'A field accepts a quantity from **1 to 99** units. How many equivalence classes are there?',
    options: ['One valid', 'One valid and one invalid', 'One valid and two invalid', 'Ninety-nine valid'],
    answer: 2,
    explanation: 'Valid: from 1 to 99. Invalid: less than 1 and greater than 99.',
  },
  {
    id: 'cajanegra-4',
    type: 'quiz',
    title: 'Boundary values',
    prompt: 'For the range from 1 to 99, which set of values corresponds to boundary value analysis?',
    options: ['1, 50, 99', '0, 1, 2, 98, 99, 100', '-1, 0, 100', '1, 99'],
    answer: 1,
    explanation: 'The ends and the values on either side are tested: a−1, a, a+1, b−1, b, b+1.',
  },
  {
    id: 'cajanegra-5',
    type: 'quiz',
    title: 'Invalid cases',
    prompt: 'When designing test cases with equivalence classes, how many **invalid** classes should each case cover?',
    options: ['All possible ones', 'Exactly one', 'None', 'Two'],
    answer: 1,
    explanation: 'If a case has two incorrect pieces of data and the program rejects it, you don\'t know which of the two it detected.',
  },
  {
    id: 'cajanegra-6',
    type: 'quiz',
    title: 'Black box',
    prompt: 'What do black-box tests rely on to design the cases?',
    options: ['The source code', 'The specification: inputs and expected outputs', 'The structure of the database', 'The end user\'s experience'],
    answer: 1,
    explanation: 'The program is treated as a closed box; that\'s why they can be prepared before programming.',
  },
];
