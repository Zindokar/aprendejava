import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'actividad-1',
    type: 'code',
    title: 'Programming the ATM',
    prompt:
      'Implement the ATM process from the lesson\'s diagram, showing each action on a line. The right PIN is `1234` and the balance, `100`. The input is the PINs the user types and, if it gets that far, the amount.\n\n1. `Insert card`.\n2. `Ask for PIN` (up to **3** attempts).\n3. If all three are wrong: `Retain card` and it ends.\n4. Otherwise: `Ask for amount`. If there is enough balance: `Dispense notes`; if not, `Show error`.\n5. `Return card`.\n\nFor the input `1111 1234 80`:\n\n```text\nInsert card\nAsk for PIN\nAsk for PIN\nAsk for amount\nDispense notes\nReturn card\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        final int PIN = 1234;
        double balance = 100;

    }
}
`,
    hint: 'A `while (!right && attempts < 3)` to ask for the PIN; then an `if (!right)` with `return` (final node) and a decision for the balance.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        final int PIN = 1234;
        double balance = 100;

        System.out.println("Insert card");
        int attempts = 0;
        boolean right = false;
        while (!right && attempts < 3) {
            System.out.println("Ask for PIN");
            right = keyboard.nextInt() == PIN;
            attempts++;
        }
        if (!right) {
            System.out.println("Retain card");
            return;
        }
        System.out.println("Ask for amount");
        double amount = keyboard.nextDouble();
        if (amount <= balance) {
            System.out.println("Dispense notes");
        } else {
            System.out.println("Show error");
        }
        System.out.println("Return card");
    }
}
`,
    tests: [
      { name: 'Second attempt', stdin: '1111 1234 80\n', expected: 'Insert card\nAsk for PIN\nAsk for PIN\nAsk for amount\nDispense notes\nReturn card\n' },
      { name: 'Card retained', stdin: '1 2 3\n', expected: 'Insert card\nAsk for PIN\nAsk for PIN\nAsk for PIN\nRetain card\n' },
      { name: 'Not enough balance', stdin: '1234 150\n', expected: 'Insert card\nAsk for PIN\nAsk for amount\nShow error\nReturn card\n' },
      { name: 'Third attempt, exactly the balance', stdin: '0 0 1234 100\n', expected: 'Insert card\nAsk for PIN\nAsk for PIN\nAsk for PIN\nAsk for amount\nDispense notes\nReturn card\n' },
    ],
  },
  {
    id: 'actividad-2',
    type: 'code',
    title: 'From code to diagram',
    prompt:
      'Write the description of the activity diagram of the `grade` method, in **PlantUML**, printing it with `System.out.println`. It must contain exactly, in this order: `start`, the action `:Read mark;`, a decision `if (mark >= 5) then (yes)` with the action `:Pass;`, `else (no)`, the action `:Fail;`, `endif` and `stop`. One instruction per line, without indentation.\n\n```java\nstatic void grade(Scanner keyboard) {\n    double mark = keyboard.nextDouble();\n    if (mark >= 5) {\n        System.out.println("Pass");\n    } else {\n        System.out.println("Fail");\n    }\n}\n```\n\nThe output is:\n\n```text\nstart\n:Read mark;\nif (mark >= 5) then (yes)\n:Pass;\nelse (no)\n:Fail;\nendif\nstop\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("start");

    }
}
`,
    hint: 'One `System.out.println(...)` line for each element of the diagram, in the order given.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("start");
        System.out.println(":Read mark;");
        System.out.println("if (mark >= 5) then (yes)");
        System.out.println(":Pass;");
        System.out.println("else (no)");
        System.out.println(":Fail;");
        System.out.println("endif");
        System.out.println("stop");
    }
}
`,
    tests: [{ name: 'Diagram', expected: 'start\n:Read mark;\nif (mark >= 5) then (yes)\n:Pass;\nelse (no)\n:Fail;\nendif\nstop\n' }],
  },
  {
    id: 'actividad-3',
    type: 'quiz',
    title: 'Diamond or bar',
    prompt: 'Which element indicates that several actions are carried out **in parallel**?',
    options: ['A decision diamond', 'A fork bar', 'A flow final node', 'A swimlane'],
    answer: 1,
    explanation: 'All the paths leaving the bar are run; the join bar waits for them all to finish.',
  },
  {
    id: 'actividad-4',
    type: 'quiz',
    title: 'Guards',
    prompt: 'What must the guards on the outputs of a decision fulfil?',
    options: [
      'All be true at the same time',
      'Be mutually exclusive and cover all the cases (that\'s why `[else]` is used)',
      'Be written in Java',
      'No special rule',
    ],
    answer: 1,
    explanation: 'If two guards were true at the same time, you wouldn\'t know which path to follow; if none were, the process would be stuck.',
  },
  {
    id: 'actividad-5',
    type: 'quiz',
    title: 'Swimlanes',
    prompt: 'What are swimlanes for in an activity diagram?',
    options: ['For indicating the order of the actions', 'For showing who is responsible for each action', 'For marking the loops', 'For separating the diagrams of different use cases'],
    answer: 1,
    explanation: 'Each swimlane is a participant: a role, a department or a system.',
  },
  {
    id: 'actividad-6',
    type: 'quiz',
    title: 'Final nodes',
    prompt: 'What is the difference between the activity final node (◉) and the flow final node (⊗)?',
    options: [
      'None',
      'The activity one ends the whole process; the flow one only ends that path, and the others carry on',
      'The flow one ends the whole process',
      'The activity one is only used with swimlanes',
    ],
    answer: 1,
    explanation: 'It matters when there are parallel paths.',
  },
];
