import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'inversa-1',
    type: 'code',
    title: 'From code to UML',
    prompt:
      'Write a simple reverse engineering tool: read the code of **one** Java class (one declaration per line) and generate its UML notation:\n\n- The line `class Name` (with or without `public`, and with optional `extends`/`implements`) gives the name of the class, which is shown on the first line. The relationships are shown **at the end**: if it inherits, `Parent <|-- Name`; if it implements an interface, `Interface <|.. Name`.\n- Each attribute (a line ending in `;` without brackets) is shown as `visibility name : type`.\n- Each method (a line with `(` that ends in `{`) is shown as `visibility name() : type` (without parameters, to simplify).\n\nVisibilities: `public` `+`, `private` `-`, `protected` `#`, nothing `~`. Ignore `static`, `final` and the initial values. The other lines (braces, method bodies) are ignored.\n\nFor the input:\n\n```text\npublic class Car extends Vehicle implements Comparable {\n    private int seats;\n    protected final String brand = "Seat";\n    public double tax() {\n        return 100;\n    }\n    boolean isBig() {\n        return seats > 5;\n    }\n}\n```\n\nThe output is:\n\n```text\nCar\n- seats : int\n# brand : String\n+ tax() : double\n~ isBig() : boolean\nVehicle <|-- Car\nComparable <|.. Car\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'For each line, remove the modifiers (`public`, `private`, `protected`, `static`, `final`) after noting the visibility. In an attribute, cut at `=` or at `;`: the type and the name remain. In a method, what comes before `(` is the type and the name. Ignore lines starting with `return`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> relationships = new ArrayList<>();
        String className = null;

        String line;
        while ((line = in.readLine()) != null) {
            String l = line.trim();
            if (l.isEmpty() || l.equals("{") || l.equals("}") || l.startsWith("return")) continue;

            String vis = "~";
            List<String> words = new ArrayList<>(List.of(l.split("\\s+")));
            if (words.remove("public")) vis = "+";
            if (words.remove("private")) vis = "-";
            if (words.remove("protected")) vis = "#";
            words.remove("static");
            words.remove("final");
            words.remove("abstract");

            if (words.get(0).equals("class")) {
                className = words.get(1);
                System.out.println(className);
                for (int i = 2; i < words.size() - 1; i++) {
                    if (words.get(i).equals("extends")) relationships.add(words.get(i + 1) + " <|-- " + className);
                    if (words.get(i).equals("implements")) relationships.add(words.get(i + 1) + " <|.. " + className);
                }
            } else if (l.contains("(") && l.endsWith("{")) {
                String header = String.join(" ", words);
                String[] typeName = header.substring(0, header.indexOf('(')).trim().split("\\s+");
                System.out.println(vis + " " + typeName[1] + "() : " + typeName[0]);
            } else if (l.endsWith(";") && !l.contains("(")) {
                String decl = String.join(" ", words);
                int cut = decl.contains("=") ? decl.indexOf('=') : decl.indexOf(';');
                String[] typeName = decl.substring(0, cut).trim().split("\\s+");
                System.out.println(vis + " " + typeName[1] + " : " + typeName[0]);
            }
        }
        relationships.forEach(System.out::println);
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: 'public class Car extends Vehicle implements Comparable {\n    private int seats;\n    protected final String brand = "Seat";\n    public double tax() {\n        return 100;\n    }\n    boolean isBig() {\n        return seats > 5;\n    }\n}\n',
        expected: 'Car\n- seats : int\n# brand : String\n+ tax() : double\n~ isBig() : boolean\nVehicle <|-- Car\nComparable <|.. Car\n',
      },
      {
        name: 'No inheritance, with statics',
        stdin: 'class Counter {\n    private static int total = 0;\n    public static int getTotal() {\n        return total;\n    }\n}\n',
        expected: 'Counter\n- total : int\n+ getTotal() : int\n',
      },
    ],
  },
  {
    id: 'inversa-2',
    type: 'quiz',
    title: 'Reverse engineering',
    prompt: 'What is reverse engineering applied to class diagrams?',
    options: [
      'Generating the code from the diagram',
      'Obtaining the diagram from the existing code',
      'Running the code backwards',
      'Testing the code with black-box tests',
    ],
    answer: 1,
    explanation: 'It is useful for understanding and documenting systems that already exist.',
  },
  {
    id: 'inversa-3',
    type: 'quiz',
    title: 'From attribute to relationship',
    prompt: 'A `Library` class has the attribute `private List<Book> books;`. What is drawn in the diagram?',
    options: [
      'Inheritance from `Library` to `Book`',
      'An association (or aggregation) from `Library` towards `Book` with multiplicity `*`',
      'A dependency',
      'Nothing: lists aren\'t represented',
    ],
    answer: 1,
    explanation: 'An attribute whose type is a collection of another class of the system is a relationship with multiple multiplicity.',
  },
  {
    id: 'inversa-4',
    type: 'quiz',
    title: 'What the code doesn\'t say',
    prompt: 'Which information is usually hard to deduce from the code alone?',
    options: [
      'The names of the classes',
      'Whether a whole-part relationship is aggregation or composition',
      'The types of the attributes',
      'Which class inherits from which',
    ],
    answer: 1,
    explanation: 'It depends on whether the part can live without the whole, something the code often doesn\'t show clearly.',
  },
  {
    id: 'inversa-5',
    type: 'quiz',
    title: 'Reflection',
    prompt: 'What does Java reflection (`java.lang.reflect`) allow?',
    options: [
      'A program to examine its own classes, attributes and methods at run time',
      'The program to run faster',
      'Compiling code at run time',
      'Drawing UML diagrams',
    ],
    answer: 0,
    explanation: 'It is used by reverse engineering tools, frameworks and JUnit itself to find the `@Test` methods.',
  },
  {
    id: 'inversa-6',
    type: 'quiz',
    title: 'Generated diagrams',
    prompt: 'A tool automatically generates the diagram of a project with 300 classes. What is the best thing to do?',
    options: [
      'Print it as it is',
      'Filter: keep the important classes, hide getters and setters and group by package',
      'Delete classes from the project so that it fits',
      'Nothing: a complete diagram is always better',
    ],
    answer: 1,
    explanation: 'A diagram is for communicating; with 300 classes and all their methods it can\'t be read.',
  },
];
