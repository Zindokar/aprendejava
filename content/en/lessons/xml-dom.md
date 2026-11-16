Many programs exchange data in structured text files: configurations, catalogues, electronic invoices, Maven's own projects. One of the most widespread formats is **XML**. Java comes with everything needed to read and create it, and the most direct way is **DOM**, which loads the document as a tree of objects that is traversed just like a collection.

## An XML document

```xml
<?xml version="1.0" encoding="UTF-8"?>
<library>
    <book id="1" lent="no">
        <title>Dune</title>
        <author>Frank Herbert</author>
        <pages>612</pages>
    </book>
    <book id="2" lent="yes">
        <title>Momo</title>
        <author>Michael Ende</author>
        <pages>304</pages>
    </book>
</library>
```

The pieces of an XML file:

- **Elements**: an opening tag and a closing tag, `<title>...</title>`. They can contain text or other elements.
- **Attributes**: `name="value"` pairs inside the opening tag: `id="1"`.
- **Root element**: the only one that wraps all the others (`<library>`).
- **Declaration**: the first line, optional, with the version and the encoding.

An XML document is **well-formed** if it follows the rules: a single root element, every tag closed, correct nesting (what opens inside closes inside) and attribute values in quotes. If it isn't, no program will be able to read it.

## The DOM tree

**DOM** (*Document Object Model*) represents the document as a **tree of nodes**:

```text
Document
└── library                    (Element)
    ├── book  id=1             (Element with attributes)
    │   ├── title  → "Dune"    (Element with a Text node inside)
    │   ├── author → "Frank Herbert"
    │   └── pages  → "612"
    └── book  id=2
        └── ...
```

The classes are in `org.w3c.dom` (`Document`, `Element`, `Node`, `NodeList`) and in `javax.xml.parsers`, which contains the **parser** that reads the text and builds the tree.

## Reading a document

In these examples the XML is in a `String` so as not to depend on files; in the unit on files you'll replace the text with a `File` and the rest will be the same.

```java-run
import java.io.StringReader;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;
import org.xml.sax.InputSource;

public class Main {
    public static void main(String[] args) throws Exception {
        String xml = """
                <library>
                    <book id="1" lent="no">
                        <title>Dune</title>
                        <pages>612</pages>
                    </book>
                    <book id="2" lent="yes">
                        <title>Momo</title>
                        <pages>304</pages>
                    </book>
                </library>
                """;

        // 1. Create the parser and build the tree
        DocumentBuilder builder = DocumentBuilderFactory.newInstance().newDocumentBuilder();
        Document doc = builder.parse(new InputSource(new StringReader(xml)));

        // 2. Root element
        Element root = doc.getDocumentElement();
        System.out.println("Root: " + root.getTagName());

        // 3. All the <book> elements
        NodeList books = doc.getElementsByTagName("book");
        for (int i = 0; i < books.getLength(); i++) {
            Element book = (Element) books.item(i);

            String id = book.getAttribute("id");
            String title = book.getElementsByTagName("title").item(0).getTextContent();
            int pages = Integer.parseInt(book.getElementsByTagName("pages").item(0).getTextContent());

            System.out.println(id + ": " + title + " (" + pages + " pages)");
        }
    }
}
```

The text between `"""` is a **text block** (Java 15+): a multi-line `String` without having to escape the quotes.

The methods you'll use most:

| Method | What it returns |
| --- | --- |
| `doc.getDocumentElement()` | The root element |
| `element.getElementsByTagName("x")` | All the `<x>` descendants, in order, as a `NodeList` |
| `list.getLength()`, `list.item(i)` | Going through a `NodeList` (it isn't a collection: it doesn't allow for-each) |
| `element.getAttribute("a")` | The attribute's value, or `""` if it doesn't exist |
| `node.getTextContent()` | All the text the node contains |
| `element.getTagName()` | The tag name |

`item(i)` returns a `Node`. Since you know it is an element, it is converted to `Element` with a cast so that you can use `getAttribute` and `getElementsByTagName`.

## Text nodes and spaces

`getElementsByTagName` searches **all the levels** below the element. If you only want the direct children, you have to go through `getChildNodes()`, and there a surprise appears: the line breaks and indentation spaces between tags are nodes too, of the text type. That's why they are filtered by type:

```java
NodeList children = root.getChildNodes();
for (int i = 0; i < children.getLength(); i++) {
    if (children.item(i).getNodeType() == Node.ELEMENT_NODE) {
        Element child = (Element) children.item(i);
        // ...
    }
}
```

## Creating a document

The reverse path: you create an empty `Document`, make the elements with it and hang them from one another with `appendChild`. Then, a **`Transformer`** turns the tree into text:

```java-run
import java.io.StringWriter;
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
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        Element root = doc.createElement("group");
        root.setAttribute("course", "DAM");
        doc.appendChild(root);

        String[] names = { "Ada", "Alan" };
        double[] marks = { 9.5, 7.0 };
        for (int i = 0; i < names.length; i++) {
            Element student = doc.createElement("student");
            student.setAttribute("mark", String.valueOf(marks[i]));
            student.setTextContent(names[i]);
            root.appendChild(student);
        }

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.INDENT, "yes");
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");

        StringWriter output = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(output));
        System.out.println(output);
    }
}
```

| Method | What it does |
| --- | --- |
| `doc.createElement("x")` | Creates an `<x>` element (not yet hung in the tree) |
| `parent.appendChild(child)` | Adds it as the last child |
| `element.setAttribute("a", "v")` | Sets or changes an attribute |
| `element.setTextContent("t")` | Sets the element's text |
| `parent.removeChild(child)` | Removes it from the tree |

To save it to disk you would just replace the `StringWriter` with `new StreamResult(new File("group.xml"))`.

## Changing a document

Since the tree is in memory, changing it means reading and writing at the same time: find the nodes, change their attributes or texts, and turn it into text again. For example, marking all the books as returned:

```java
NodeList books = doc.getElementsByTagName("book");
for (int i = 0; i < books.getLength(); i++) {
    ((Element) books.item(i)).setAttribute("lent", "no");
}
```

## DOM and other options

DOM loads **the whole document into memory**: it is convenient because it lets you go back and forth and change it, but with huge files it uses a lot of memory. For those cases there are **SAX** and **StAX**, which read the document sequentially, element by element, without building the tree. And in real projects libraries like JAXB or Jackson are often used, which convert directly between XML and Java objects.

> **Watch out:** The exceptions of XML parsers (`ParserConfigurationException`, `SAXException`, `IOException`) are **checked**. In these examples they are declared with `throws Exception` in `main` so as not to distract; in a real program, catch them and warn that the file isn't valid.

> **Moka:** An XML document is a tree. If you know how to go through the tree (root, children, attributes, text), you know how to read any XML, however complicated it looks.
