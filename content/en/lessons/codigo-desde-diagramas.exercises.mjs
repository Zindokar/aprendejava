import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'generar-1',
    type: 'code',
    title: 'A skeleton generator',
    prompt:
      'Write a code generator like those in modelling tools. Read a class in UML notation: the first line is the name; then, attributes (`visibility name : type`) and operations (`visibility name(param : type, ...) : returnType`, or without `: returnType` if it is `void`). Generate the Java skeleton with the exact format of the example: 4-space indentation, a blank line between attributes and methods, empty bodies `{ }` in `void` methods and `{ return null; }`… except numeric types (`int`, `double`) with `{ return 0; }` and `boolean` with `{ return false; }`.\n\nFor the input:\n\n```text\nAccount\n- holder : String\n- balance : double\n+ deposit(amount : double)\n+ withdraw(amount : double) : boolean\n+ getHolder() : String\n```\n\nThe output is:\n\n```text\nclass Account {\n    private String holder;\n    private double balance;\n\n    public void deposit(double amount) { }\n    public boolean withdraw(double amount) { return false; }\n    public String getHolder() { return null; }\n}\n```',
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
        List<String> methods = new ArrayList<>();
        String line;
        while ((line = in.readLine()) != null) {
            if (line.isBlank()) continue;
            if (line.contains("(")) methods.add(line.trim());
            else attributes.add(line.trim());
        }

        // Generate the code

    }

    static String visibility(char c) {
        return switch (c) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
    }
}
`,
    hint: 'For a method: the return type is what comes after the last `)` and the colon (or `void`). The parameters, what is between the brackets: split them by commas, and each one by `:` to swap name and type.',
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
        List<String> methods = new ArrayList<>();
        String line;
        while ((line = in.readLine()) != null) {
            if (line.isBlank()) continue;
            if (line.contains("(")) methods.add(line.trim());
            else attributes.add(line.trim());
        }

        System.out.println("class " + name + " {");
        for (String a : attributes) {
            String[] parts = a.substring(1).split(":");
            System.out.println("    " + visibility(a.charAt(0)) + parts[1].trim() + " " + parts[0].trim() + ";");
        }
        if (!attributes.isEmpty() && !methods.isEmpty()) {
            System.out.println();
        }
        for (String m : methods) {
            int open = m.indexOf('(');
            int close = m.lastIndexOf(')');
            String methodName = m.substring(1, open).trim();
            String rest = m.substring(close + 1).trim();
            String returnType = rest.startsWith(":") ? rest.substring(1).trim() : "void";

            List<String> params = new ArrayList<>();
            String inside = m.substring(open + 1, close).trim();
            if (!inside.isEmpty()) {
                for (String p : inside.split(",")) {
                    String[] np = p.split(":");
                    params.add(np[1].trim() + " " + np[0].trim());
                }
            }
            String body = switch (returnType) {
                case "void" -> "{ }";
                case "int", "double", "long", "float" -> "{ return 0; }";
                case "boolean" -> "{ return false; }";
                default -> "{ return null; }";
            };
            System.out.println("    " + visibility(m.charAt(0)) + returnType + " " + methodName + "(" + String.join(", ", params) + ") " + body);
        }
        System.out.println("}");
    }

    static String visibility(char c) {
        return switch (c) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: 'Account\n- holder : String\n- balance : double\n+ deposit(amount : double)\n+ withdraw(amount : double) : boolean\n+ getHolder() : String\n',
        expected: 'class Account {\n    private String holder;\n    private double balance;\n\n    public void deposit(double amount) { }\n    public boolean withdraw(double amount) { return false; }\n    public String getHolder() { return null; }\n}\n',
      },
      {
        name: 'Several parameters',
        stdin: 'Point\n# x : int\n+ distance(other : Point, scale : double) : double\n~ move(dx : int, dy : int)\n',
        expected: 'class Point {\n    protected int x;\n\n    public double distance(Point other, double scale) { return 0; }\n    void move(int dx, int dy) { }\n}\n',
      },
    ],
  },
  {
    id: 'generar-2',
    type: 'quiz',
    title: 'Multiplicity and code',
    prompt: 'In the diagram, `Course "1" --> "0..*" Student` (navigable towards `Student`). Which attribute does `Course` have?',
    options: ['`private Student student;`', '`private List<Student> students;`', '`private Course course;`', 'None'],
    answer: 1,
    explanation: 'The `0..*` multiplicity at the navigable end is implemented with a collection.',
  },
  {
    id: 'generar-3',
    type: 'quiz',
    title: 'Forward engineering',
    prompt: 'What is forward engineering?',
    options: [
      'Obtaining the diagram from the code',
      'Generating the code from the diagram',
      'Running the code directly',
      'Testing the code before writing it',
    ],
    answer: 1,
    explanation: 'The opposite direction, from code to diagram, is reverse engineering.',
  },
  {
    id: 'generar-4',
    type: 'quiz',
    title: 'What isn\'t generated',
    prompt: 'Which part of the code can **not** be generated from a class diagram?',
    options: ['The attributes', 'The method headers', 'The inheritance relationships', 'The logic inside the methods'],
    answer: 3,
    explanation: 'The class diagram describes the structure, not the detailed behaviour.',
  },
  {
    id: 'generar-5',
    type: 'quiz',
    title: 'Round trip',
    prompt: 'Which problem does *round-trip* engineering solve?',
    options: [
      'The diagram and the code getting out of sync when one of them is modified',
      'The code being slow',
      'Missing tests',
      'Conflicts in Git',
    ],
    answer: 0,
    explanation: 'It lets you regenerate the code without losing what was written and update the diagram with the changes in the code.',
  },
  {
    id: 'generar-6',
    type: 'quiz',
    title: 'Composition in code',
    prompt: 'The diagram indicates `House *-- Room`. How is it reflected in the code?',
    options: [
      '`House` receives the already created rooms as a parameter',
      '`House` creates its own rooms (with `new`) and stores them',
      '`Room` inherits from `House`',
      '`House` uses `Room` only as a parameter of a method',
    ],
    answer: 1,
    explanation: 'In composition, the whole is responsible for creating and destroying its parts.',
  },
];
