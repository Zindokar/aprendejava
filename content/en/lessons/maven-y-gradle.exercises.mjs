import { java } from '../../_helpers.mjs';

const POM = `<project>
  <groupId>com.example</groupId>
  <artifactId>contacts</artifactId>
  <version>1.0.0</version>
  <dependencies>
    <dependency>
      <groupId>com.google.code.gson</groupId>
      <artifactId>gson</artifactId>
      <version>2.11.0</version>
    </dependency>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.0</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>
`;

export default [
  {
    id: 'maven-1',
    type: 'code',
    title: 'Reading a pom.xml',
    prompt:
      'Use what you learnt about XML in unit 9 of Programming: the program receives a `pom.xml` on the standard input. Show the project\'s coordinates (`groupId:artifactId:version`) and, after them, each dependency with the same format and its scope in square brackets (`compile` if it has no `<scope>`).\n\nWatch out: the `<groupId>` tags also appear inside the dependencies. For the project\'s, look for the **direct children** of the root element.\n\nFor the input:\n\n```xml\n' + POM + '```\n\nThe output is:\n\n```text\nProject: com.example:contacts:1.0.0\ncom.google.code.gson:gson:2.11.0 [compile]\norg.junit.jupiter:junit-jupiter:5.11.0 [test]\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        Element root = doc.getDocumentElement();

    }

    // Returns the text of the first DIRECT child of parent with that name, or null
    static String child(Element parent, String name) {
        NodeList children = parent.getChildNodes();
        for (int i = 0; i < children.getLength(); i++) {
            Node n = children.item(i);
            if (n.getNodeType() == Node.ELEMENT_NODE && n.getNodeName().equals(name)) {
                return n.getTextContent().trim();
            }
        }
        return null;
    }
}
`,
    hint: 'The `child` method is already done: use it with the root for the project\'s coordinates, and with each element of `doc.getElementsByTagName("dependency")` for the dependencies.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        Element root = doc.getDocumentElement();

        System.out.println("Project: " + child(root, "groupId") + ":" + child(root, "artifactId") + ":" + child(root, "version"));

        NodeList deps = doc.getElementsByTagName("dependency");
        for (int i = 0; i < deps.getLength(); i++) {
            Element d = (Element) deps.item(i);
            String scope = child(d, "scope");
            System.out.println(child(d, "groupId") + ":" + child(d, "artifactId") + ":" + child(d, "version")
                    + " [" + (scope == null ? "compile" : scope) + "]");
        }
    }

    static String child(Element parent, String name) {
        NodeList children = parent.getChildNodes();
        for (int i = 0; i < children.getLength(); i++) {
            Node n = children.item(i);
            if (n.getNodeType() == Node.ELEMENT_NODE && n.getNodeName().equals(name)) {
                return n.getTextContent().trim();
            }
        }
        return null;
    }
}
`,
    tests: [
      { name: 'Example', stdin: POM, expected: 'Project: com.example:contacts:1.0.0\ncom.google.code.gson:gson:2.11.0 [compile]\norg.junit.jupiter:junit-jupiter:5.11.0 [test]\n' },
      { name: 'No dependencies', stdin: '<project><groupId>a</groupId><artifactId>b</artifactId><version>0.1</version></project>\n', expected: 'Project: a:b:0.1\n' },
    ],
  },
  {
    id: 'maven-2',
    type: 'quiz',
    title: 'Coordinates',
    prompt: 'Which three pieces of data identify a dependency in Maven?',
    options: ['Name, author and date', '`groupId`, `artifactId` and `version`', 'Package, class and method', 'URL, user and password'],
    answer: 1,
    explanation: 'They are the coordinates used to locate any library in Maven Central.',
  },
  {
    id: 'maven-3',
    type: 'quiz',
    title: 'Phases',
    prompt: 'What does `mvn package` do?',
    options: [
      'It only compiles',
      'It compiles, runs the tests and, if they pass, generates the JAR in `target`',
      'It uploads the project to Maven Central',
      'It deletes the `target` folder',
    ],
    answer: 1,
    explanation: 'Asking for a phase runs all the previous ones in the life cycle: validate, compile, test and package.',
  },
  {
    id: 'maven-4',
    type: 'quiz',
    title: 'Test scope',
    prompt: 'A dependency has `<scope>test</scope>`. What does it mean?',
    options: [
      'That it is being tested and may have errors',
      'That it is only used to compile and run the tests, and isn\'t included in the application',
      'That it is only downloaded if compilation fails',
      'That it has to be installed by hand',
    ],
    answer: 1,
    explanation: 'That\'s the case of JUnit: the final program doesn\'t need it.',
  },
  {
    id: 'maven-5',
    type: 'quiz',
    title: 'Transitive dependencies',
    prompt: 'Your project uses library A, which in turn needs library B. What does Maven do?',
    options: [
      'It gives an error: B has to be added by hand',
      'It also downloads B automatically: it is a transitive dependency',
      'It ignores B',
      'It copies B\'s code inside A',
    ],
    answer: 1,
    explanation: 'Resolving the dependencies of dependencies is one of the great advantages of Maven and Gradle.',
  },
  {
    id: 'maven-6',
    type: 'quiz',
    title: 'The wrapper',
    prompt: 'What is the *wrapper* (`mvnw`, `gradlew`) included in a project for?',
    options: [
      'For compressing the project',
      'For using the exact version of Maven or Gradle the project needs, without having it installed',
      'For running the program without a JVM',
      'For encrypting the code',
    ],
    answer: 1,
    explanation: 'It guarantees that the whole team and the server build with the same version of the tool.',
  },
];
