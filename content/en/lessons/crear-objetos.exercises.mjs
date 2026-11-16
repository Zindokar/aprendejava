import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'crear-1',
    type: 'code',
    title: 'Create your object',
    prompt:
      'Create a `StringBuilder` object with the initial text `Java`, add ` 21` to it with `append` and print the result and its length.\n\n```text\nJava 21\n7\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Create the StringBuilder here

    }
}
`,
    hint: '`StringBuilder sb = new StringBuilder("Java");` and then `sb.append(" 21");`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");
        sb.append(" 21");
        System.out.println(sb);
        System.out.println(sb.length());
    }
}
`,
    require: [
      { pattern: 'new\\s+StringBuilder\\s*\\(\\s*"Java"\\s*\\)', message: 'Create the object with `new StringBuilder("Java")`.' },
      { pattern: '\\.\\s*append\\s*\\(', message: 'Add the rest with `append`.' },
    ],
    tests: [{ name: 'Creates and changes the object', expected: 'Java 21\n7\n' }],
  },
  {
    id: 'crear-2',
    type: 'code',
    title: 'Two independent objects',
    prompt:
      'Create **two** `StringBuilder` objects: `red`, with the text `red`, and `blue`, with the text `blue`. Reverse **only the first one** with `reverse()` and print both.\n\n```text\nder\nblue\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: 'Two `new StringBuilder(...)`, one call `red.reverse();` and two `println`s.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder red = new StringBuilder("red");
        StringBuilder blue = new StringBuilder("blue");
        red.reverse();
        System.out.println(red);
        System.out.println(blue);
    }
}
`,
    require: [
      { pattern: 'new\\s+StringBuilder[\\s\\S]*new\\s+StringBuilder', message: 'Create two `StringBuilder` objects.' },
      { pattern: '\\.\\s*reverse\\s*\\(\\s*\\)', message: 'Use the `reverse()` method.' },
    ],
    forbid: [{ pattern: '"der"', message: 'Don\'t write the reversed text by hand: use `reverse()`.' }],
    tests: [{ name: 'Only the first one changes', expected: 'der\nblue\n' }],
  },
  {
    id: 'crear-3',
    type: 'code',
    title: 'A thousand die rolls',
    prompt:
      'Create a `Random` object and simulate **1000 rolls** of a six-sided die with `nextInt(6) + 1`. Check that **all** of them are between 1 and 6 and count how many rolls you made. Print:\n\n```text\nRolls: 1000\nAll valid: true\n```',
    starter: java`
import java.util.Random;

public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`Random die = new Random();` Inside a `for` of 1000 laps, if a roll is less than 1 or greater than 6, set a flag `valid` to `false`.',
    solution: java`
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random die = new Random();
        int rolls = 0;
        boolean valid = true;
        for (int i = 0; i < 1000; i++) {
            int value = die.nextInt(6) + 1;
            rolls++;
            if (value < 1 || value > 6) {
                valid = false;
            }
        }
        System.out.println("Rolls: " + rolls);
        System.out.println("All valid: " + valid);
    }
}
`,
    require: [
      { pattern: 'new\\s+Random\\s*\\(', message: 'Create an object with `new Random()`.' },
      { pattern: '\\.\\s*nextInt\\s*\\(', message: 'Generate each roll with `nextInt`.' },
      { pattern: '\\b(for|while)\\b', message: 'Repeat the rolls with a loop.' },
    ],
    tests: [{ name: 'A thousand correct rolls', expected: 'Rolls: 1000\nAll valid: true\n' }],
  },
  {
    id: 'crear-4',
    type: 'quiz',
    title: 'Three things on one line',
    prompt: 'In `Scanner keyboard = new Scanner(System.in);`, which part **creates** the object?',
    options: ['`Scanner keyboard`', '`new Scanner(System.in)`', 'The `=` sign', '`System.in`'],
    answer: 1,
    explanation: '`new` followed by the constructor creates the object. `Scanner keyboard` only declares the variable and `=` stores the reference in it.',
  },
  {
    id: 'crear-5',
    type: 'quiz',
    title: 'What a constructor is',
    prompt: 'What is a constructor?',
    options: [
      'A special method, with the same name as the class, that initialises the object when it is created',
      'The variable that stores the reference to the object',
      'A static method that returns the number of objects created',
      'Another name for the class',
    ],
    answer: 0,
    explanation: 'The constructor runs with `new` and leaves the object in a valid initial state. A class can have several, with different parameters.',
  },
];
