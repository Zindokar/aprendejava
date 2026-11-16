import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'uml-atrib-1',
    type: 'code',
    title: 'From UML to Java',
    prompt:
      'Write a translator from UML attributes to Java declarations. Each line of the input has the form `visibility name : type`, and optionally ` = value` at the end. Translate the visibility (`+` public, `-` private, `#` protected, `~` no modifier) and write the Java declaration ending in `;`.\n\nFor the input:\n\n```text\n- name : String\n+ MAXIMUM : int = 30\n# balance : double = 0\n~ active : boolean\n```\n\nThe output is:\n\n```text\nprivate String name;\npublic int MAXIMUM = 30;\nprotected double balance = 0;\nboolean active;\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = in.readLine()) != null) {
            if (line.isBlank()) continue;
            System.out.println(translate(line.trim()));
        }
    }

    static String translate(String uml) {
        // Complete
        return uml;
    }
}
`,
    hint: 'The first character is the visibility. Split the rest by `=`: the left part has `name : type` (split it by `:` and `trim`) and the right part, if it exists, the value.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = in.readLine()) != null) {
            if (line.isBlank()) continue;
            System.out.println(translate(line.trim()));
        }
    }

    static String translate(String uml) {
        String modifier = switch (uml.charAt(0)) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
        String[] value = uml.substring(1).split("=", 2);
        String[] nameType = value[0].split(":");
        String name = nameType[0].trim();
        String type = nameType[1].trim();
        String initial = value.length > 1 ? " = " + value[1].trim() : "";
        return modifier + type + " " + name + initial + ";";
    }
}
`,
    tests: [
      { name: 'Example', stdin: '- name : String\n+ MAXIMUM : int = 30\n# balance : double = 0\n~ active : boolean\n', expected: 'private String name;\npublic int MAXIMUM = 30;\nprotected double balance = 0;\nboolean active;\n' },
      { name: 'Without spaces', stdin: '-marks:double[]\n+greeting:String="hello"\n', expected: 'private double[] marks;\npublic String greeting = "hello";\n' },
    ],
  },
  {
    id: 'uml-atrib-2',
    type: 'code',
    title: 'Implementing a class from the diagram',
    prompt:
      'Implement in Java the class `Product` according to this diagram, written in PlantUML:\n\n```plantuml\nclass Product {\n  - code : String {readOnly}\n  - price : double\n  - {static} created : int = 0\n  + Product(code : String, price : double)\n  + getCode() : String\n  + getPrice() : double\n  + raisePrice(percent : double)\n  + {static} getCreated() : int\n}\n```\n\n`raisePrice(10)` raises it by 10 %. `main` is already written.\n\nFor the input `A1 50 B2 20`:\n\n```text\nA1: 55.00\nCreated: 2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Product a = new Product(keyboard.next(), keyboard.nextDouble());
        Product b = new Product(keyboard.next(), keyboard.nextDouble());
        a.raisePrice(10);
        System.out.printf("%s: %.2f%n", a.getCode(), a.getPrice());
        System.out.println("Created: " + Product.getCreated());
    }
}

// Implement the Product class here
`,
    hint: '`{readOnly}` is translated as `final`; what is marked as static, as `static`. `raisePrice` returns nothing: `void`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Product a = new Product(keyboard.next(), keyboard.nextDouble());
        Product b = new Product(keyboard.next(), keyboard.nextDouble());
        a.raisePrice(10);
        System.out.printf("%s: %.2f%n", a.getCode(), a.getPrice());
        System.out.println("Created: " + Product.getCreated());
    }
}

class Product {
    private final String code;
    private double price;
    private static int created = 0;

    public Product(String code, double price) {
        this.code = code;
        this.price = price;
        created++;
    }

    public String getCode() {
        return code;
    }

    public double getPrice() {
        return price;
    }

    public void raisePrice(double percent) {
        price = price * (1 + percent / 100);
    }

    public static int getCreated() {
        return created;
    }
}
`,
    require: [
      { pattern: 'private\\s+final\\s+String\\s+code', message: '`code` is private and `{readOnly}`: `private final String code`.' },
      { pattern: 'private\\s+static\\s+int\\s+created', message: '`created` is private and static.' },
      { pattern: 'public\\s+void\\s+raisePrice\\s*\\(\\s*double\\s+percent\\s*\\)', message: 'Declare `public void raisePrice(double percent)`.' },
    ],
    tests: [
      { name: 'Example', stdin: 'A1 50 B2 20\n', expected: 'A1: 55.00\nCreated: 2\n' },
      { name: 'Another', stdin: 'X 200 Y 1\n', expected: 'X: 220.00\nCreated: 2\n' },
    ],
  },
  {
    id: 'uml-atrib-3',
    type: 'quiz',
    title: 'Visibility',
    prompt: 'Which UML symbol corresponds to `protected`?',
    options: ['`+`', '`-`', '`#`', '`~`'],
    answer: 2,
    explanation: '`+` public, `-` private, `#` protected and `~` package.',
  },
  {
    id: 'uml-atrib-4',
    type: 'quiz',
    title: 'Multiplicity',
    prompt: 'An attribute `phones : String [1..3]`. What does it indicate?',
    options: ['That the text has between 1 and 3 characters', 'That there are between one and three phone numbers', 'That the attribute is optional', 'That there are three attributes'],
    answer: 1,
    explanation: 'Multiplicity indicates how many values the attribute has; in Java, a collection or an array.',
  },
  {
    id: 'uml-atrib-5',
    type: 'quiz',
    title: 'Operations',
    prompt: 'Which Java header corresponds to `+ calculate(base : int, height : int) : double`?',
    options: [
      '`public calculate(int base, int height) double`',
      '`public double calculate(int base, int height)`',
      '`private double calculate(base int, height int)`',
      '`public void calculate(int base, int height)`',
    ],
    answer: 1,
    explanation: 'In Java the return type goes before the name and each parameter\'s type, before its name.',
  },
  {
    id: 'uml-atrib-6',
    type: 'quiz',
    title: 'Static members',
    prompt: 'How is a static attribute or operation represented in UML?',
    options: ['In italics', 'Underlined', 'In square brackets', 'With the `$` symbol'],
    answer: 1,
    explanation: 'Underlining indicates a class member (`static`). Italics indicate abstract.',
  },
];
