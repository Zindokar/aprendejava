import { java } from '../../_helpers.mjs';

const LIBRARY = `<library>
  <book id="1" lent="no"><title>Dune</title><pages>612</pages></book>
  <book id="2" lent="yes"><title>Momo</title><pages>304</pages></book>
  <book id="3" lent="yes"><title>Blindness</title><pages>448</pages></book>
</library>
`;

const SHOP = `<shop>
  <product price="30" units="2">keyboard</product>
  <product price="4.5" units="10">cable</product>
  <product price="150" units="1">monitor</product>
</shop>
`;

const READ = java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;
`;

export default [
  {
    id: 'xml-1',
    type: 'code',
    title: 'The titles in the catalogue',
    prompt:
      'The program receives an XML document with books on the standard input and already builds the DOM tree. Go through all the `<title>` elements with `getElementsByTagName` and show their text, one per line.\n\nFor the input:\n\n```xml\n' + LIBRARY + '```\n\nThe output is:\n\n```text\nDune\nMomo\nBlindness\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

        // Show the text of each <title>

    }
}
`,
    hint: '`NodeList titles = doc.getElementsByTagName("title");` and a `for` up to `titles.getLength()` printing `titles.item(i).getTextContent()`.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

        NodeList titles = doc.getElementsByTagName("title");
        for (int i = 0; i < titles.getLength(); i++) {
            System.out.println(titles.item(i).getTextContent());
        }
    }
}
`,
    require: [{ pattern: 'getElementsByTagName\\s*\\(\\s*"title"\\s*\\)', message: 'Find the elements with `getElementsByTagName("title")`.' }],
    tests: [
      { name: 'Three books', stdin: LIBRARY, expected: 'Dune\nMomo\nBlindness\n' },
      { name: 'No books', stdin: '<library/>\n', expected: '' },
    ],
  },
  {
    id: 'xml-2',
    type: 'code',
    title: 'Books on loan',
    prompt:
      'Go through the `<book>` elements and, for the ones with the **attribute** `lent="yes"`, show their `id` and their title. At the end show how many pages **all** the books add up to.\n\nFor the input:\n\n```xml\n' + LIBRARY + '```\n\nThe output is:\n\n```text\n2: Momo\n3: Blindness\nTotal pages: 1364\n```',
    starter: READ + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList books = doc.getElementsByTagName("book");

        // Complete

    }
}
`,
    hint: 'Convert each node with `Element book = (Element) books.item(i);`. The attribute: `book.getAttribute("lent")`. A child: `book.getElementsByTagName("title").item(0).getTextContent()`.',
    solution: READ + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList books = doc.getElementsByTagName("book");

        int pages = 0;
        for (int i = 0; i < books.getLength(); i++) {
            Element book = (Element) books.item(i);
            String title = book.getElementsByTagName("title").item(0).getTextContent();
            pages += Integer.parseInt(book.getElementsByTagName("pages").item(0).getTextContent());
            if (book.getAttribute("lent").equals("yes")) {
                System.out.println(book.getAttribute("id") + ": " + title);
            }
        }
        System.out.println("Total pages: " + pages);
    }
}
`,
    require: [{ pattern: '\\.\\s*getAttribute\\s*\\(\\s*"lent"\\s*\\)', message: 'Read the attribute with `getAttribute("lent")`.' }],
    tests: [
      { name: 'Example', stdin: LIBRARY, expected: '2: Momo\n3: Blindness\nTotal pages: 1364\n' },
      {
        name: 'None on loan',
        stdin: '<library><book id="7" lent="no"><title>X</title><pages>10</pages></book></library>\n',
        expected: 'Total pages: 10\n',
      },
    ],
  },
  {
    id: 'xml-3',
    type: 'code',
    title: 'Inventory value',
    prompt:
      'Each `<product>` has the attributes `price` and `units`, and its name as text. Show each product with its amount (price × units) and, at the end, the total value of the inventory. Prices use a decimal point: convert them with `Double.parseDouble`.\n\nFor the input:\n\n```xml\n' + SHOP + '```\n\nThe output is:\n\n```text\nkeyboard: 60.00\ncable: 45.00\nmonitor: 150.00\nTotal: 255.00\n```',
    starter: READ + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

    }
}
`,
    hint: '`double price = Double.parseDouble(p.getAttribute("price"));`, `int units = Integer.parseInt(p.getAttribute("units"));` and the name with `p.getTextContent()`.',
    solution: READ + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList products = doc.getElementsByTagName("product");

        double total = 0;
        for (int i = 0; i < products.getLength(); i++) {
            Element p = (Element) products.item(i);
            double price = Double.parseDouble(p.getAttribute("price"));
            int units = Integer.parseInt(p.getAttribute("units"));
            double amount = price * units;
            total += amount;
            System.out.printf("%s: %.2f%n", p.getTextContent(), amount);
        }
        System.out.printf("Total: %.2f%n", total);
    }
}
`,
    require: [{ pattern: 'getAttribute\\s*\\(\\s*"price"\\s*\\)', message: 'Read the `price` attribute.' }],
    tests: [
      { name: 'Example', stdin: SHOP, expected: 'keyboard: 60.00\ncable: 45.00\nmonitor: 150.00\nTotal: 255.00\n' },
      { name: 'Empty shop', stdin: '<shop></shop>\n', expected: 'Total: 0.00\n' },
    ],
  },
  {
    id: 'xml-4',
    type: 'code',
    title: 'Generating an XML document',
    prompt:
      'The program reads students in the format `name mark` and must build a DOM document with this structure (the root element `<group>` with an attribute `total` that says how many students there are):\n\n```xml\n<group total="2"><student mark="9">Ada</student><student mark="7">Alan</student></group>\n```\n\nThe code that turns the tree into text is already written. Complete the construction with `createElement`, `setAttribute`, `setTextContent` and `appendChild`.\n\nFor the input `2 Ada 9 Alan 7`, the output is the line above.',
    starter: java`
import java.io.StringWriter;
import java.util.Scanner;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.stream.StreamResult;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        // Build the tree

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");
        StringWriter output = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(output));
        System.out.println(output);
    }
}
`,
    hint: '`Element root = doc.createElement("group"); root.setAttribute("total", String.valueOf(n)); doc.appendChild(root);` and in the loop create each `student` and hang it from `root`.',
    solution: java`
import java.io.StringWriter;
import java.util.Scanner;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.stream.StreamResult;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        Element root = doc.createElement("group");
        root.setAttribute("total", String.valueOf(n));
        doc.appendChild(root);
        for (int i = 0; i < n; i++) {
            Element student = doc.createElement("student");
            student.setTextContent(keyboard.next());
            student.setAttribute("mark", keyboard.next());
            root.appendChild(student);
        }

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");
        StringWriter output = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(output));
        System.out.println(output);
    }
}
`,
    require: [
      { pattern: 'createElement\\s*\\(\\s*"group"\\s*\\)', message: 'Create the root element `group`.' },
      { pattern: 'createElement\\s*\\(\\s*"student"\\s*\\)', message: 'Create the `student` elements.' },
      { pattern: '\\.\\s*appendChild\\s*\\(', message: 'Hang the elements with `appendChild`.' },
    ],
    tests: [
      { name: 'Two students', stdin: '2 Ada 9 Alan 7\n', expected: '<group total="2"><student mark="9">Ada</student><student mark="7">Alan</student></group>\n' },
      { name: 'None', stdin: '0\n', expected: '<group total="0"/>\n' },
    ],
  },
  {
    id: 'xml-5',
    type: 'quiz',
    title: 'Well-formed',
    prompt: 'Which of these fragments is a **well-formed** XML document?',
    options: [
      '`<a><b>text</a></b>`',
      '`<a id=1>text</a>`',
      '`<a><b>one</b><b>two</b></a>`',
      '`<a>one</a><a>two</a>`',
    ],
    answer: 2,
    explanation: 'The first closes in the wrong order, the second has the attribute without quotes and the fourth has two root elements.',
  },
  {
    id: 'xml-6',
    type: 'quiz',
    title: 'How DOM works',
    prompt: 'What characterises the DOM model compared with SAX or StAX?',
    options: [
      'It reads the document element by element without storing it',
      'It loads the whole document into memory as a tree that can be traversed and changed',
      'It is only used to create documents, not to read them',
      'It converts the XML automatically into objects of your classes',
    ],
    answer: 1,
    explanation: 'DOM builds the complete tree: it is convenient, but it uses more memory with large documents.',
  },
];
