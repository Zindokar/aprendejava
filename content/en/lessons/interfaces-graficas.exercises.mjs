import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'gui-1',
    type: 'code',
    title: 'Registering listeners',
    prompt:
      'This program imitates how a Swing button works, without a screen: the class `Button` keeps a list of listeners and, when `press()` is called, notifies all of them. Complete the two methods of `Button` and, in `main`, register with **lambdas** two listeners: one that prints `Saving...` and another that counts the presses in the counter.\n\nFor the input `3` (presses):\n\n```text\nSaving...\nSaving...\nSaving...\nPressed 3 times\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int times = keyboard.nextInt();
        int[] counter = { 0 };

        Button save = new Button("Save");
        // Register the two listeners here

        for (int i = 0; i < times; i++) {
            save.press();
        }
        System.out.println("Pressed " + counter[0] + " times");
    }
}

interface ActionHandler {
    void actionPerformed(String source);
}

class Button {
    private String text;
    private List<ActionHandler> listeners = new ArrayList<>();

    Button(String text) {
        this.text = text;
    }

    void addListener(ActionHandler l) {
        // Complete
    }

    void press() {
        // Complete: notify all the listeners, passing them the button's text
    }
}
`,
    hint: '`addListener` does `listeners.add(l);` and `press` goes through the list calling `l.actionPerformed(text)`. In `main`: `save.addListener(source -> System.out.println("Saving..."));` and `save.addListener(source -> counter[0]++);`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int times = keyboard.nextInt();
        int[] counter = { 0 };

        Button save = new Button("Save");
        save.addListener(source -> System.out.println("Saving..."));
        save.addListener(source -> counter[0]++);

        for (int i = 0; i < times; i++) {
            save.press();
        }
        System.out.println("Pressed " + counter[0] + " times");
    }
}

interface ActionHandler {
    void actionPerformed(String source);
}

class Button {
    private String text;
    private List<ActionHandler> listeners = new ArrayList<>();

    Button(String text) {
        this.text = text;
    }

    void addListener(ActionHandler l) {
        listeners.add(l);
    }

    void press() {
        for (ActionHandler l : listeners) {
            l.actionPerformed(text);
        }
    }
}
`,
    require: [{ pattern: 'addListener\\s*\\([^)]*->[\\s\\S]*addListener\\s*\\([^)]*->', message: 'Register the two listeners with lambdas.' }],
    tests: [
      { name: 'Three presses', stdin: '3\n', expected: 'Saving...\nSaving...\nSaving...\nPressed 3 times\n' },
      { name: 'None', stdin: '0\n', expected: 'Pressed 0 times\n' },
    ],
  },
  {
    id: 'gui-2',
    type: 'code',
    title: 'The model of a calculator',
    prompt:
      'Before drawing a calculator you need its **model**, with nothing of the interface. Complete the class `Calculator`, which receives the keys one by one with `press(String key)`:\n\n- A digit (`0`-`9`) is added to the number being typed.\n- `+` or `-` stores the pending operation.\n- `=` applies the pending operation.\n- `C` clears everything.\n\n`getDisplay()` returns what the display would show: the number being typed or the last result (`0` at the start).\n\n`main` simulates the key presses from the input and shows the display after each `=`.\n\nFor the input `1 2 + 3 0 = - 2 =`:\n\n```text\n42\n40\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Calculator calc = new Calculator();
        while (keyboard.hasNext()) {
            String key = keyboard.next();
            calc.press(key);
            if (key.equals("=")) {
                System.out.println(calc.getDisplay());
            }
        }
    }
}

class Calculator {
    private long accumulated = 0;   // result so far
    private String typed = "";      // number being typed
    private char pending = ' ';     // pending operation: '+', '-' or ' '

    void press(String key) {
        // Complete
    }

    String getDisplay() {
        return typed.isEmpty() ? String.valueOf(accumulated) : typed;
    }
}
`,
    hint: 'Write a private method `apply()` that, if something has been typed, combines `accumulated` with that number according to `pending` (if there is no operation, the number becomes the accumulated value) and empties `typed`. Call it when `+`, `-` or `=` is pressed.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Calculator calc = new Calculator();
        while (keyboard.hasNext()) {
            String key = keyboard.next();
            calc.press(key);
            if (key.equals("=")) {
                System.out.println(calc.getDisplay());
            }
        }
    }
}

class Calculator {
    private long accumulated = 0;
    private String typed = "";
    private char pending = ' ';

    void press(String key) {
        char c = key.charAt(0);
        if (Character.isDigit(c)) {
            typed += c;
        } else if (c == '+' || c == '-') {
            apply();
            pending = c;
        } else if (c == '=') {
            apply();
            pending = ' ';
        } else if (c == 'C') {
            accumulated = 0;
            typed = "";
            pending = ' ';
        }
    }

    private void apply() {
        if (typed.isEmpty()) {
            return;
        }
        long n = Long.parseLong(typed);
        if (pending == '+') {
            accumulated += n;
        } else if (pending == '-') {
            accumulated -= n;
        } else {
            accumulated = n;
        }
        typed = "";
    }

    String getDisplay() {
        return typed.isEmpty() ? String.valueOf(accumulated) : typed;
    }
}
`,
    tests: [
      { name: 'Example', stdin: '1 2 + 3 0 = - 2 =\n', expected: '42\n40\n' },
      { name: 'Clear', stdin: '9 + 1 = C 5 =\n', expected: '10\n5\n' },
      { name: 'Chained', stdin: '1 0 0 - 1 + 1 0 =\n', expected: '109\n' },
      { name: 'Negative result', stdin: '3 - 1 0 =\n', expected: '-7\n' },
    ],
  },
  {
    id: 'gui-3',
    type: 'quiz',
    title: 'Event-driven',
    prompt: 'What characterises a program with a graphical interface compared with a console one?',
    options: [
      'That it runs faster',
      'That it sets up the interface and waits for the user to generate events, to which it reacts',
      'That it doesn\'t need a `main` method',
      'That it can\'t read files',
    ],
    answer: 1,
    explanation: 'It is event-driven programming: the order of execution is set by the user\'s actions.',
  },
  {
    id: 'gui-4',
    type: 'quiz',
    title: 'Reacting to a button',
    prompt: 'How do you indicate what must happen when a `JButton` is pressed?',
    options: [
      'By overriding the `click()` method of `JButton`',
      'By registering an `ActionListener` with `addActionListener`',
      'With a loop that checks whether the button is pressed',
      'By calling `button.setVisible(true)`',
    ],
    answer: 1,
    explanation: 'A listener is registered; Swing calls its `actionPerformed` each time it is pressed. With a lambda: `button.addActionListener(e -> ...)`.',
  },
  {
    id: 'gui-5',
    type: 'quiz',
    title: 'Layouts',
    prompt: 'Which layout manager places the components in a grid of cells of the same size, like the keypad of a calculator?',
    options: ['`FlowLayout`', '`BorderLayout`', '`GridLayout`', '`BoxLayout`'],
    answer: 2,
    explanation: '`new GridLayout(rows, columns)` divides the space into equal cells.',
  },
  {
    id: 'gui-6',
    type: 'quiz',
    title: 'Where the logic goes',
    prompt: 'Where should the interest calculation be in a banking application with a graphical interface?',
    options: [
      'Inside the `actionPerformed` of the "Calculate" button',
      'In a model class, with nothing of Swing, which the listener calls',
      'In the `main` method',
      'In the window\'s constructor',
    ],
    answer: 1,
    explanation: 'Separating the model from the view lets you test it without a screen and change the interface without touching the logic.',
  },
];
