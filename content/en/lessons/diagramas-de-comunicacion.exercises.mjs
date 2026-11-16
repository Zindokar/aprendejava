import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'comunicacion-1',
    type: 'code',
    title: 'Ordering the messages',
    prompt:
      'In a communication diagram, the messages appear scattered around the drawing with their sequence numbers. Write a program that **sorts** them according to UML decimal numbering: they are compared level by level as numbers (`2.10` goes after `2.9`), and a message goes before its nested ones (`2` before `2.1`). Show the sorted messages with an **indentation** of two spaces for each nesting level.\n\nEach line of the input has the number and the message separated by `: `.\n\nFor the input:\n\n```text\n2.1: getBalance()\n1: validatePin(pin)\n2.10: record()\n2: withdraw(50)\n2.2: subtract(50)\n3: printReceipt()\n2.2.1: checkLimit()\n```\n\nThe output is:\n\n```text\n1: validatePin(pin)\n2: withdraw(50)\n  2.1: getBalance()\n  2.2: subtract(50)\n    2.2.1: checkLimit()\n  2.10: record()\n3: printReceipt()\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> messages = new ArrayList<>();
        String line;
        while ((line = in.readLine()) != null) {
            if (!line.isBlank()) messages.add(line.trim());
        }

        // Sort with a Comparator and show with indentation

    }

    // Returns a negative number, zero or a positive number, like compareTo
    static int compare(String a, String b) {
        // Complete: compare "2.10" with "2.9" level by level
        return a.compareTo(b);
    }
}
`,
    hint: 'Split each number by dots (`split("\\\\.")`) and compare the parts one by one as integers; if they all match, the one with fewer levels goes first. The indentation is `"  ".repeat(levels - 1)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> messages = new ArrayList<>();
        String line;
        while ((line = in.readLine()) != null) {
            if (!line.isBlank()) messages.add(line.trim());
        }

        messages.sort((x, y) -> compare(number(x), number(y)));
        for (String m : messages) {
            int levels = number(m).split("\\.").length;
            System.out.println("  ".repeat(levels - 1) + m);
        }
    }

    static String number(String message) {
        return message.substring(0, message.indexOf(':')).trim();
    }

    static int compare(String a, String b) {
        String[] pa = a.split("\\.");
        String[] pb = b.split("\\.");
        for (int i = 0; i < Math.min(pa.length, pb.length); i++) {
            int c = Integer.compare(Integer.parseInt(pa[i]), Integer.parseInt(pb[i]));
            if (c != 0) return c;
        }
        return Integer.compare(pa.length, pb.length);
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: '2.1: getBalance()\n1: validatePin(pin)\n2.10: record()\n2: withdraw(50)\n2.2: subtract(50)\n3: printReceipt()\n2.2.1: checkLimit()\n',
        expected: '1: validatePin(pin)\n2: withdraw(50)\n  2.1: getBalance()\n  2.2: subtract(50)\n    2.2.1: checkLimit()\n  2.10: record()\n3: printReceipt()\n',
      },
      { name: 'From 9 to 11', stdin: '11: c()\n9: a()\n10: b()\n', expected: '9: a()\n10: b()\n11: c()\n' },
    ],
  },
  {
    id: 'comunicacion-2',
    type: 'quiz',
    title: 'Numbering',
    prompt: 'In a communication diagram, what does the number `3.2` on a message indicate?',
    options: [
      'That it is message number 3.2 in decimal',
      'That it is the second message sent while message 3 is being run',
      'That it is sent three and a half times',
      'That object 3 sends it to object 2',
    ],
    answer: 1,
    explanation: 'Decimal numbering reflects the nesting of the calls.',
  },
  {
    id: 'comunicacion-3',
    type: 'quiz',
    title: 'Equivalence',
    prompt: 'What is the relationship between a sequence diagram and a communication diagram?',
    options: [
      'None: they describe different things',
      'They contain the same information about the messages, but the sequence diagram highlights time and the communication diagram the links',
      'The communication diagram is a type of class diagram',
      'The sequence diagram is only for actors',
    ],
    answer: 1,
    explanation: 'Tools can convert one into the other.',
  },
  {
    id: 'comunicacion-4',
    type: 'quiz',
    title: 'Links and classes',
    prompt: 'In a communication diagram there is a link between `:Order` and `:Customer` through which messages are sent. What must exist in the class diagram?',
    options: [
      'Nothing',
      'Some relationship (association or dependency) that lets one object reach the other',
      'Inheritance between `Order` and `Customer`',
      'A common interface',
    ],
    answer: 1,
    explanation: 'If an object sends a message to another, it has to know it: through an attribute, a parameter or a local variable.',
  },
  {
    id: 'comunicacion-5',
    type: 'quiz',
    title: 'Order',
    prompt: 'In what order are the messages `1`, `1.2`, `1.10`, `1.1` and `2` run?',
    options: ['1, 1.1, 1.10, 1.2, 2', '1, 1.1, 1.2, 1.10, 2', '1.1, 1.2, 1.10, 1, 2', '1, 2, 1.1, 1.2, 1.10'],
    answer: 1,
    explanation: 'They are compared level by level as integers, and each message goes before the ones sent while it runs.',
  },
  {
    id: 'comunicacion-6',
    type: 'quiz',
    title: 'When to use it',
    prompt: 'What is a communication diagram especially useful for?',
    options: [
      'For showing complex loops and alternatives',
      'For seeing at a glance which objects collaborate with which and detecting objects with too many connections',
      'For gathering requirements with the client',
      'For describing an object\'s states',
    ],
    answer: 1,
    explanation: 'For the detailed order and `alt` or `loop` fragments, the sequence diagram is clearer.',
  },
];
