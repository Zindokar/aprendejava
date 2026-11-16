import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'casosuso-1',
    type: 'code',
    title: 'What is run in the end?',
    prompt:
      'A use case model is described with three types of line:\n\n- `Actor -- Case`: the actor takes part in the use case.\n- `Case include Other`: when `Case` is run, `Other` is **always** run too.\n- `Case extend Base`: `Case` **can** be added to `Base` (it isn\'t always run).\n\nAfter a `?` line, an actor is asked about. Show, in **alphabetical order**, all the use cases that are run **compulsorily** when the actor uses any of theirs: their direct ones and, recursively, all the included ones. The «extend» ones don\'t count.\n\nFor the input:\n\n```text\nStudent -- Enrol\nStudent -- CheckMarks\nEnrol include LogIn\nCheckMarks include LogIn\nLogIn include CheckPassword\nPayByCard extend Enrol\nTeacher -- EnterMarks\n?\nStudent\n```\n\nThe output is:\n\n```text\nCheckMarks\nCheckPassword\nEnrol\nLogIn\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, List<String>> actorCases = new HashMap<>();
        Map<String, List<String>> included = new HashMap<>();

        String line;
        while (!(line = in.readLine().trim()).equals("?")) {
            String[] p = line.split("\\s+");
            // Complete: store the "--" and "include" relationships

        }
        String actor = in.readLine().trim();

        TreeSet<String> result = new TreeSet<>();
        // Complete

        result.forEach(System.out::println);
    }
}
`,
    hint: 'Store with `computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2])`. To go through them, a recursive method `visit(useCase)` that, if the case wasn\'t already in `result`, adds it and visits its included ones.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

public class Main {
    static Map<String, List<String>> included = new HashMap<>();
    static TreeSet<String> result = new TreeSet<>();

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, List<String>> actorCases = new HashMap<>();

        String line;
        while (!(line = in.readLine().trim()).equals("?")) {
            String[] p = line.split("\\s+");
            if (p[1].equals("--")) {
                actorCases.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2]);
            } else if (p[1].equals("include")) {
                included.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2]);
            }
        }
        String actor = in.readLine().trim();

        for (String useCase : actorCases.getOrDefault(actor, List.of())) {
            visit(useCase);
        }
        result.forEach(System.out::println);
    }

    static void visit(String useCase) {
        if (result.add(useCase)) {
            for (String other : included.getOrDefault(useCase, List.of())) {
                visit(other);
            }
        }
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: 'Student -- Enrol\nStudent -- CheckMarks\nEnrol include LogIn\nCheckMarks include LogIn\nLogIn include CheckPassword\nPayByCard extend Enrol\nTeacher -- EnterMarks\n?\nStudent\n',
        expected: 'CheckMarks\nCheckPassword\nEnrol\nLogIn\n',
      },
      {
        name: 'Another actor',
        stdin: 'Student -- Enrol\nEnrol include LogIn\nTeacher -- EnterMarks\nEnterMarks include LogIn\nEnterMarks include SaveRecord\n?\nTeacher\n',
        expected: 'EnterMarks\nLogIn\nSaveRecord\n',
      },
    ],
  },
  {
    id: 'casosuso-2',
    type: 'quiz',
    title: 'What an actor is',
    prompt: 'Which of these can **not** be an actor in a use case diagram?',
    options: ['A type of user, such as "Customer"', 'An external system, such as "Payment gateway"', 'An internal class of the system, such as `OrderDAO`', 'Time, such as "Clock"'],
    answer: 2,
    explanation: 'Actors are external to the system; internal classes don\'t appear in this diagram.',
  },
  {
    id: 'casosuso-3',
    type: 'quiz',
    title: 'Include',
    prompt: '*Withdraw money* and *Check balance* always need *Validate card*. Which relationship do you use?',
    options: ['«extend» from *Validate card*', '«include» towards *Validate card*', 'Generalization', 'An association with the actor'],
    answer: 1,
    explanation: '«include» is used for behaviour that is compulsory and common to several use cases.',
  },
  {
    id: 'casosuso-4',
    type: 'quiz',
    title: 'Extend',
    prompt: 'When *Placing an order*, the customer **can** apply a discount coupon. How is it modelled?',
    options: [
      '*Place order* «include» *Apply coupon*',
      '*Apply coupon* «extend» *Place order*',
      '*Place order* «extend» *Apply coupon*',
      'With a generalization',
    ],
    answer: 1,
    explanation: 'It\'s optional, so it\'s an extension, and the arrow goes from the extending one to the base case.',
  },
  {
    id: 'casosuso-5',
    type: 'quiz',
    title: 'A good use case',
    prompt: 'Which of these is a well-formulated use case?',
    options: ['Press the Send button', 'Student database', 'Apply for a grant', 'Home screen'],
    answer: 2,
    explanation: 'A verb in the infinitive describing something of value for the actor.',
  },
  {
    id: 'casosuso-6',
    type: 'quiz',
    title: 'Generalization of actors',
    prompt: 'In the diagram, the actor *Administrator* inherits from the actor *User* (generalization). What does it imply?',
    options: [
      'That the administrator can only do their own use cases',
      'That the administrator can perform all of *User*\'s use cases, as well as their own',
      'That *User* can do everything the administrator can',
      'That they are the same actor',
    ],
    answer: 1,
    explanation: 'The specialized actor inherits the associations of the general one.',
  },
];
