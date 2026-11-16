import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'uml-1',
    type: 'code',
    title: 'Drawing a class',
    prompt:
      'Write a program that draws in text the UML box of a class. The input has the class name on the first line, then the attributes, a `--` line and then the operations. The box is as **wide** as the longest line plus 4 (two for the border and one space on each side); the name goes **centred** (if there is a spare space, on the right) and the rest aligned to the left. Use `+`, `-` and `|` for the borders.\n\nFor the input:\n\n```text\nAccount\n- balance: double\n--\n+ getBalance(): double\n```\n\nThe output is:\n\n```text\n+------------------------+\n|        Account         |\n+------------------------+\n| - balance: double      |\n+------------------------+\n| + getBalance(): double |\n+------------------------+\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String name = in.readLine().trim();
        List<String> attributes = new ArrayList<>();
        List<String> operations = new ArrayList<>();
        List<String> current = attributes;
        String line;
        while ((line = in.readLine()) != null) {
            if (line.trim().equals("--")) {
                current = operations;
            } else if (!line.isBlank()) {
                current.add(line.trim());
            }
        }

        // Draw the box

    }
}
`,
    hint: 'Calculate `width` as the maximum length of all the lines (name included). The border is `"+" + "-".repeat(width + 2) + "+"`. To centre: `left = (width - name.length()) / 2` spaces and the rest on the right. To align to the left: `String.format("| %-" + width + "s |", text)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String name = in.readLine().trim();
        List<String> attributes = new ArrayList<>();
        List<String> operations = new ArrayList<>();
        List<String> current = attributes;
        String line;
        while ((line = in.readLine()) != null) {
            if (line.trim().equals("--")) {
                current = operations;
            } else if (!line.isBlank()) {
                current.add(line.trim());
            }
        }

        int width = name.length();
        for (String s : attributes) width = Math.max(width, s.length());
        for (String s : operations) width = Math.max(width, s.length());

        String border = "+" + "-".repeat(width + 2) + "+";
        int left = (width - name.length()) / 2;
        int right = width - name.length() - left;

        System.out.println(border);
        System.out.println("| " + " ".repeat(left) + name + " ".repeat(right) + " |");
        System.out.println(border);
        for (String s : attributes) System.out.println(String.format("| %-" + width + "s |", s));
        System.out.println(border);
        for (String s : operations) System.out.println(String.format("| %-" + width + "s |", s));
        System.out.println(border);
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: 'Account\n- balance: double\n--\n+ getBalance(): double\n',
        expected: '+------------------------+\n|        Account         |\n+------------------------+\n| - balance: double      |\n+------------------------+\n| + getBalance(): double |\n+------------------------+\n',
      },
      {
        name: 'Longer name',
        stdin: 'BankAccount\n- x: int\n--\n',
        expected: '+-------------+\n| BankAccount |\n+-------------+\n| - x: int    |\n+-------------+\n+-------------+\n',
      },
    ],
  },
  {
    id: 'uml-2',
    type: 'quiz',
    title: 'Compartments',
    prompt: 'What do the three compartments of a class in UML contain, in order?',
    options: ['Attributes, name, operations', 'Name, attributes, operations', 'Name, operations, relationships', 'Package, name, attributes'],
    answer: 1,
    explanation: 'Only the name is mandatory; the other two can be left out depending on the level of detail.',
  },
  {
    id: 'uml-3',
    type: 'quiz',
    title: 'Types in UML',
    prompt: 'How is a private attribute `age` of integer type written in UML?',
    options: ['`private int age`', '`- age: int`', '`+ int: age`', '`age(int)`'],
    answer: 1,
    explanation: 'Visibility, name, colon and type: the type goes after.',
  },
  {
    id: 'uml-4',
    type: 'quiz',
    title: 'Structural or behavioural',
    prompt: 'Which of these is a **structural** diagram?',
    options: ['Use case', 'Sequence', 'Class', 'State'],
    answer: 2,
    explanation: 'Structural diagrams show which elements there are; behaviour ones, what happens over time.',
  },
  {
    id: 'uml-5',
    type: 'quiz',
    title: 'Interfaces',
    prompt: 'How is it indicated in UML that an element is an interface?',
    options: ['With the name in italics', 'With the «interface» stereotype above the name', 'With the name underlined', 'With a double border'],
    answer: 1,
    explanation: 'Italics indicate an abstract class or method; underlining, a static member.',
  },
  {
    id: 'uml-6',
    type: 'quiz',
    title: 'Finding the classes',
    prompt: 'In the sentence "The customer places orders that contain products", which elements are candidates for classes?',
    options: ['Places, contain', 'Customer, order, product', 'Only customer', 'The, that'],
    answer: 1,
    explanation: 'Nouns are usually classes; verbs, operations or relationships.',
  },
];
