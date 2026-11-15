import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'operadores-1',
    type: 'code',
    title: 'From seconds to minutes',
    prompt:
      'A song lasts `duration = 215` seconds. Declare a **constant** `SECONDS_PER_MINUTE` and use `/` and `%` to calculate the minutes and seconds. Print:\n\n```text\n3 min 35 s\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int duration = 215;

        // Declare the constant and calculate minutes and seconds

    }
}
`,
    hint: 'Integer division gives the whole minutes and the remainder (`%`) gives the seconds left over.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int duration = 215;

        final int SECONDS_PER_MINUTE = 60;
        int minutes = duration / SECONDS_PER_MINUTE;
        int seconds = duration % SECONDS_PER_MINUTE;
        System.out.println(minutes + " min " + seconds + " s");
    }
}
`,
    require: [
      { pattern: 'final\\s+int\\s+SECONDS_PER_MINUTE\\b', message: 'Declare the constant `final int SECONDS_PER_MINUTE`.' },
      { pattern: '%', message: 'Use the `%` operator to get the seconds left over.' },
    ],
    tests: [{ name: 'Converts 215 seconds', expected: '3 min 35 s\n' }],
  },
  {
    id: 'operadores-2',
    type: 'code',
    title: 'The digits of a number',
    prompt:
      'Given `number = 472`, get its three digits using only `/` and `%`, and print:\n\n```text\nHundreds: 4\nTens: 7\nUnits: 2\n```\n\nYour program must keep working if the value of `number` is changed to any other three-digit number.',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int number = 472;

    }
}
`,
    hint: '`number % 10` gives the units. `number / 10` "removes" the last digit. `number / 100` gives the hundreds.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int number = 472;
        int hundreds = number / 100;
        int tens = number / 10 % 10;
        int units = number % 10;
        System.out.println("Hundreds: " + hundreds);
        System.out.println("Tens: " + tens);
        System.out.println("Units: " + units);
    }
}
`,
    require: [
      { pattern: 'number\\s*%', message: 'Use `%` on `number` to split the digits.' },
      { pattern: 'number\\s*/', message: 'Use `/` on `number` to split the digits.' },
    ],
    tests: [{ name: 'Splits the digits of 472', expected: 'Hundreds: 4\nTens: 7\nUnits: 2\n' }],
  },
  {
    id: 'operadores-3',
    type: 'code',
    title: 'Assignment shortcuts',
    prompt:
      'Starting from `energy = 50`, apply **in this order**, using the shorthand operators:\n\n1. Add 30 (`+=`)\n2. Divide it by 4 (`/=`)\n3. Subtract 1 (`--`)\n4. Multiply it by 3 (`*=`)\n\nPrint the final result:\n\n```text\n57\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int energy = 50;

        System.out.println(energy);
    }
}
`,
    hint: '50 + 30 = 80 → 80 / 4 = 20 → 20 - 1 = 19 → 19 * 3 = 57.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int energy = 50;
        energy += 30;
        energy /= 4;
        energy--;
        energy *= 3;
        System.out.println(energy);
    }
}
`,
    require: [
      { pattern: '\\+=', message: 'Use `+=`.' },
      { pattern: '/=', message: 'Use `/=`.' },
      { pattern: '--', message: 'Use `--`.' },
      { pattern: '\\*=', message: 'Use `*=`.' },
    ],
    tests: [{ name: 'Final result', expected: '57\n' }],
  },
  {
    id: 'operadores-4',
    type: 'code',
    title: 'Leap year',
    prompt:
      'A year is a **leap year** if it is divisible by 4 and not by 100, or else if it is divisible by 400. Store in the variable `boolean isLeap` the result of that condition for `year`, using `&&`, `||` and `%`.\n\nFor `year = 2024` it must print:\n\n```text\n2024 leap year: true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int year = 2024;

        boolean isLeap = false; // replace false with the condition

        System.out.println(year + " leap year: " + isLeap);
    }
}
`,
    hint: '"Divisible by 4" is written `year % 4 == 0`. Use parentheses to group the `&&` part.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int year = 2024;

        boolean isLeap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;

        System.out.println(year + " leap year: " + isLeap);
    }
}
`,
    require: [
      { pattern: '&&', message: 'Use the `&&` operator.' },
      { pattern: '\\|\\|', message: 'Use the `||` operator.' },
      { pattern: 'year\\s*%\\s*400', message: 'You still need to check whether it is divisible by 400.' },
    ],
    forbid: [{ pattern: 'isLeap\\s*=\\s*true\\s*;', message: 'Don\'t assign `true` directly: write the condition.' }],
    tests: [{ name: '2024 is a leap year', expected: '2024 leap year: true\n' }],
  },
  {
    id: 'operadores-5',
    type: 'quiz',
    title: 'Integer division',
    prompt: 'What value is stored in `average`?\n\n```java\nint sum = 15;\ndouble average = sum / 2;\n```',
    options: ['`7.5`', '`7.0`', '`8.0`', 'It doesn\'t compile'],
    answer: 1,
    explanation: '`sum / 2` is a division between integers: it gives 7. Then that 7 is stored in a `double` as 7.0. The type of the destination variable doesn\'t change how the operation is done.',
  },
  {
    id: 'operadores-6',
    type: 'quiz',
    title: 'Precedence',
    prompt: 'What is the result of `10 - 2 * 3 + 8 / 4`?',
    options: ['`26`', '`8`', '`6`', '`4`'],
    answer: 2,
    explanation: 'First `2 * 3 = 6` and `8 / 4 = 2`; then, from left to right: `10 - 6 + 2 = 6`.',
  },
];
