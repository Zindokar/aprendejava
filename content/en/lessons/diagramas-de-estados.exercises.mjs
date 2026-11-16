import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'estados-1',
    type: 'code',
    title: 'A state machine',
    prompt:
      'Implement the state machine of a **music player** according to this diagram:\n\n```plantuml\n@startuml\n[*] --> Stopped\nStopped --> Playing : play\nPlaying --> Paused : pause\nPaused --> Playing : play\nPlaying --> Stopped : stop\nPaused --> Stopped : stop\n@enduml\n```\n\nComplete the `enum State` and the method `process(String event)`: if the transition exists, it changes state and returns `true`; if not, it changes nothing and returns `false`. `main` processes the events from the input and shows the result of each one.\n\nFor the input `play pause stop pause play`:\n\n```text\nplay: STOPPED -> PLAYING\npause: PLAYING -> PAUSED\nstop: PAUSED -> STOPPED\npause: not allowed in STOPPED\nplay: STOPPED -> PLAYING\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Player p = new Player();
        while (keyboard.hasNext()) {
            String event = keyboard.next();
            State before = p.getState();
            if (p.process(event)) {
                System.out.println(event + ": " + before + " -> " + p.getState());
            } else {
                System.out.println(event + ": not allowed in " + before);
            }
        }
    }
}

enum State {
    STOPPED
    // Complete
}

class Player {
    private State state = State.STOPPED;

    State getState() {
        return state;
    }

    boolean process(String event) {
        // Complete
        return false;
    }
}
`,
    hint: 'Calculate the next state with a `switch` on the current state and, inside each case, look at the event; if there is no transition, return `null`. If the next one isn\'t `null`, change it and return `true`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Player p = new Player();
        while (keyboard.hasNext()) {
            String event = keyboard.next();
            State before = p.getState();
            if (p.process(event)) {
                System.out.println(event + ": " + before + " -> " + p.getState());
            } else {
                System.out.println(event + ": not allowed in " + before);
            }
        }
    }
}

enum State {
    STOPPED, PLAYING, PAUSED
}

class Player {
    private State state = State.STOPPED;

    State getState() {
        return state;
    }

    boolean process(String event) {
        State next = switch (state) {
            case STOPPED -> event.equals("play") ? State.PLAYING : null;
            case PLAYING -> event.equals("pause") ? State.PAUSED
                    : event.equals("stop") ? State.STOPPED : null;
            case PAUSED -> event.equals("play") ? State.PLAYING
                    : event.equals("stop") ? State.STOPPED : null;
        };
        if (next == null) {
            return false;
        }
        state = next;
        return true;
    }
}
`,
    require: [{ pattern: 'enum\\s+State\\s*\\{[^}]*PLAYING[^}]*PAUSED|enum\\s+State\\s*\\{[^}]*PAUSED[^}]*PLAYING', message: 'Add the states `PLAYING` and `PAUSED` to the `enum`.' }],
    tests: [
      { name: 'Example', stdin: 'play pause stop pause play\n', expected: 'play: STOPPED -> PLAYING\npause: PLAYING -> PAUSED\nstop: PAUSED -> STOPPED\npause: not allowed in STOPPED\nplay: STOPPED -> PLAYING\n' },
      { name: 'Events not allowed', stdin: 'stop play play pause pause stop\n', expected: 'stop: not allowed in STOPPED\nplay: STOPPED -> PLAYING\nplay: not allowed in PLAYING\npause: PLAYING -> PAUSED\npause: not allowed in PAUSED\nstop: PAUSED -> STOPPED\n' },
    ],
  },
  {
    id: 'estados-2',
    type: 'code',
    title: 'A table-driven machine',
    prompt:
      'Instead of programming the transitions by hand, they can be read from a **table**. The input first has the transitions, one per line, in the format `Source event Target`; then a `---` line; then the **initial state**; and finally, the events to process (one per line). Show the state after each event; if an event has no transition from the current state, show `ignored: event` and the state doesn\'t change. At the end, `Final state: X`.\n\nFor the input:\n\n```text\nDraft submit Review\nReview approve Published\nReview reject Draft\nPublished withdraw Draft\n---\nDraft\nsubmit\napprove\napprove\nwithdraw\n```\n\nThe output is:\n\n```text\nReview\nPublished\nignored: approve\nDraft\nFinal state: Draft\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        // Key: "Source event" → Target
        Map<String, String> transitions = new HashMap<>();

    }
}
`,
    hint: 'Store each transition with the key `source + " " + event`. To process an event, look up `transitions.get(state + " " + event)`: if it is `null`, it is ignored.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, String> transitions = new HashMap<>();

        String line;
        while (!(line = in.readLine().trim()).equals("---")) {
            String[] p = line.split("\\s+");
            transitions.put(p[0] + " " + p[1], p[2]);
        }
        String state = in.readLine().trim();
        while ((line = in.readLine()) != null) {
            String event = line.trim();
            if (event.isEmpty()) continue;
            String next = transitions.get(state + " " + event);
            if (next == null) {
                System.out.println("ignored: " + event);
            } else {
                state = next;
                System.out.println(state);
            }
        }
        System.out.println("Final state: " + state);
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: 'Draft submit Review\nReview approve Published\nReview reject Draft\nPublished withdraw Draft\n---\nDraft\nsubmit\napprove\napprove\nwithdraw\n',
        expected: 'Review\nPublished\nignored: approve\nDraft\nFinal state: Draft\n',
      },
      {
        name: 'Traffic light',
        stdin: 'Red tick Green\nGreen tick Amber\nAmber tick Red\n---\nRed\ntick\ntick\ntick\ntick\n',
        expected: 'Green\nAmber\nRed\nGreen\nFinal state: Green\n',
      },
    ],
  },
  {
    id: 'estados-3',
    type: 'quiz',
    title: 'A transition\'s label',
    prompt: 'In the transition `pay [amount > 0] / issueInvoice()`, what is each part?',
    options: [
      'State, event and action',
      'Event, guard (condition) and action',
      'Action, event and state',
      'Method, parameter and return',
    ],
    answer: 1,
    explanation: 'The event causes the transition, the guard must be met and the action is run when changing state.',
  },
  {
    id: 'estados-4',
    type: 'quiz',
    title: 'Transitions that don\'t exist',
    prompt: 'In an order\'s state diagram there is no arrow from *Delivered* to *Cancelled*. What does it mean?',
    options: [
      'That someone forgot to draw it',
      'That a delivered order can\'t be cancelled',
      'That cancellation is automatic',
      'That cancel isn\'t an event',
    ],
    answer: 1,
    explanation: 'Events without a transition from the current state aren\'t allowed: the diagram also defines what can\'t be done.',
  },
  {
    id: 'estados-5',
    type: 'quiz',
    title: 'State or activity',
    prompt: 'What is the difference between a box in a state diagram and one in an activity diagram?',
    options: [
      'None',
      'In the state diagram, the box is a situation the object stays in; in the activity diagram, an action that is carried out',
      'In the state diagram, the box is a class',
      'In the activity diagram, the box is an actor',
    ],
    answer: 1,
    explanation: 'A state waits for events; an action is run and finishes.',
  },
  {
    id: 'estados-6',
    type: 'quiz',
    title: 'Implementation',
    prompt: 'What is the most direct way to implement a simple state diagram in Java?',
    options: [
      'One class per transition',
      'An `enum` with the states, an attribute with the current state and one method per event that checks the valid transitions',
      'An array of booleans',
      'One exception per state',
    ],
    answer: 1,
    explanation: 'With many states and different behaviours, the State pattern is used, with one class per state.',
  },
];
