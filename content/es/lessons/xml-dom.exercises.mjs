import { java } from '../../_helpers.mjs';

const BIBLIOTECA = `<biblioteca>
  <libro id="1" prestado="no"><titulo>Dune</titulo><paginas>612</paginas></libro>
  <libro id="2" prestado="si"><titulo>Momo</titulo><paginas>304</paginas></libro>
  <libro id="3" prestado="si"><titulo>Ensayo sobre la ceguera</titulo><paginas>448</paginas></libro>
</biblioteca>
`;

const TIENDA = `<tienda>
  <producto precio="30" unidades="2">teclado</producto>
  <producto precio="4.5" unidades="10">cable</producto>
  <producto precio="150" unidades="1">monitor</producto>
</tienda>
`;

const LEER = java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;
`;

export default [
  {
    id: 'xml-1',
    type: 'code',
    title: 'Los títulos del catálogo',
    prompt:
      'El programa recibe por la entrada estándar un documento XML con libros y ya construye el árbol DOM. Recorre todos los elementos `<titulo>` con `getElementsByTagName` y muestra su texto, uno por línea.\n\nPara la entrada:\n\n```xml\n' + BIBLIOTECA + '```\n\nLa salida es:\n\n```text\nDune\nMomo\nEnsayo sobre la ceguera\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

        // Muestra el texto de cada <titulo>

    }
}
`,
    hint: '`NodeList titulos = doc.getElementsByTagName("titulo");` y un `for` hasta `titulos.getLength()` imprimiendo `titulos.item(i).getTextContent()`.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

        NodeList titulos = doc.getElementsByTagName("titulo");
        for (int i = 0; i < titulos.getLength(); i++) {
            System.out.println(titulos.item(i).getTextContent());
        }
    }
}
`,
    require: [{ pattern: 'getElementsByTagName\\s*\\(\\s*"titulo"\\s*\\)', message: 'Busca los elementos con `getElementsByTagName("titulo")`.' }],
    tests: [
      { name: 'Tres libros', stdin: BIBLIOTECA, expected: 'Dune\nMomo\nEnsayo sobre la ceguera\n' },
      { name: 'Sin libros', stdin: '<biblioteca/>\n', expected: '' },
    ],
  },
  {
    id: 'xml-2',
    type: 'code',
    title: 'Libros prestados',
    prompt:
      'Recorre los elementos `<libro>` y, para los que tienen el **atributo** `prestado="si"`, muestra su `id` y su título. Al final muestra cuántas páginas suman **todos** los libros.\n\nPara la entrada:\n\n```xml\n' + BIBLIOTECA + '```\n\nLa salida es:\n\n```text\n2: Momo\n3: Ensayo sobre la ceguera\nPáginas en total: 1364\n```',
    starter: LEER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList libros = doc.getElementsByTagName("libro");

        // Completa

    }
}
`,
    hint: 'Convierte cada nodo con `Element libro = (Element) libros.item(i);`. El atributo: `libro.getAttribute("prestado")`. Un hijo: `libro.getElementsByTagName("titulo").item(0).getTextContent()`.',
    solution: LEER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList libros = doc.getElementsByTagName("libro");

        int paginas = 0;
        for (int i = 0; i < libros.getLength(); i++) {
            Element libro = (Element) libros.item(i);
            String titulo = libro.getElementsByTagName("titulo").item(0).getTextContent();
            paginas += Integer.parseInt(libro.getElementsByTagName("paginas").item(0).getTextContent());
            if (libro.getAttribute("prestado").equals("si")) {
                System.out.println(libro.getAttribute("id") + ": " + titulo);
            }
        }
        System.out.println("Páginas en total: " + paginas);
    }
}
`,
    require: [{ pattern: '\\.\\s*getAttribute\\s*\\(\\s*"prestado"\\s*\\)', message: 'Lee el atributo con `getAttribute("prestado")`.' }],
    tests: [
      { name: 'Ejemplo', stdin: BIBLIOTECA, expected: '2: Momo\n3: Ensayo sobre la ceguera\nPáginas en total: 1364\n' },
      {
        name: 'Ninguno prestado',
        stdin: '<biblioteca><libro id="7" prestado="no"><titulo>X</titulo><paginas>10</paginas></libro></biblioteca>\n',
        expected: 'Páginas en total: 10\n',
      },
    ],
  },
  {
    id: 'xml-3',
    type: 'code',
    title: 'Valor del inventario',
    prompt:
      'Cada `<producto>` tiene los atributos `precio` y `unidades`, y su nombre como texto. Muestra cada producto con su importe (precio × unidades) y, al final, el valor total del inventario. Los precios usan punto decimal: conviértelos con `Double.parseDouble`.\n\nPara la entrada:\n\n```xml\n' + TIENDA + '```\n\nLa salida es:\n\n```text\nteclado: 60,00\ncable: 45,00\nmonitor: 150,00\nTotal: 255,00\n```',
    starter: LEER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

    }
}
`,
    hint: '`double precio = Double.parseDouble(p.getAttribute("precio"));`, `int unidades = Integer.parseInt(p.getAttribute("unidades"));` y el nombre con `p.getTextContent()`.',
    solution: LEER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList productos = doc.getElementsByTagName("producto");

        double total = 0;
        for (int i = 0; i < productos.getLength(); i++) {
            Element p = (Element) productos.item(i);
            double precio = Double.parseDouble(p.getAttribute("precio"));
            int unidades = Integer.parseInt(p.getAttribute("unidades"));
            double importe = precio * unidades;
            total += importe;
            System.out.printf("%s: %.2f%n", p.getTextContent(), importe);
        }
        System.out.printf("Total: %.2f%n", total);
    }
}
`,
    require: [{ pattern: 'getAttribute\\s*\\(\\s*"precio"\\s*\\)', message: 'Lee el atributo `precio`.' }],
    tests: [
      { name: 'Ejemplo', stdin: TIENDA, expected: 'teclado: 60,00\ncable: 45,00\nmonitor: 150,00\nTotal: 255,00\n' },
      { name: 'Tienda vacía', stdin: '<tienda></tienda>\n', expected: 'Total: 0,00\n' },
    ],
  },
  {
    id: 'xml-4',
    type: 'code',
    title: 'Generar un XML',
    prompt:
      'El programa lee alumnos con el formato `nombre nota` y debe construir un documento DOM con esta estructura (el elemento raíz `<grupo>` con un atributo `total` que indica cuántos alumnos hay):\n\n```xml\n<grupo total="2"><alumno nota="9">Ada</alumno><alumno nota="7">Alan</alumno></grupo>\n```\n\nEl código que convierte el árbol en texto ya está escrito. Completa la construcción con `createElement`, `setAttribute`, `setTextContent` y `appendChild`.\n\nPara la entrada `2 Ada 9 Alan 7`, la salida es la línea de arriba.',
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
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        // Construye el árbol

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");
        StringWriter salida = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(salida));
        System.out.println(salida);
    }
}
`,
    hint: '`Element raiz = doc.createElement("grupo"); raiz.setAttribute("total", String.valueOf(n)); doc.appendChild(raiz);` y en el bucle crea cada `alumno` y cuélgalo de `raiz`.',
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
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        Element raiz = doc.createElement("grupo");
        raiz.setAttribute("total", String.valueOf(n));
        doc.appendChild(raiz);
        for (int i = 0; i < n; i++) {
            Element alumno = doc.createElement("alumno");
            alumno.setTextContent(teclado.next());
            alumno.setAttribute("nota", teclado.next());
            raiz.appendChild(alumno);
        }

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");
        StringWriter salida = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(salida));
        System.out.println(salida);
    }
}
`,
    require: [
      { pattern: 'createElement\\s*\\(\\s*"grupo"\\s*\\)', message: 'Crea el elemento raíz `grupo`.' },
      { pattern: 'createElement\\s*\\(\\s*"alumno"\\s*\\)', message: 'Crea los elementos `alumno`.' },
      { pattern: '\\.\\s*appendChild\\s*\\(', message: 'Cuelga los elementos con `appendChild`.' },
    ],
    tests: [
      { name: 'Dos alumnos', stdin: '2 Ada 9 Alan 7\n', expected: '<grupo total="2"><alumno nota="9">Ada</alumno><alumno nota="7">Alan</alumno></grupo>\n' },
      { name: 'Ninguno', stdin: '0\n', expected: '<grupo total="0"/>\n' },
    ],
  },
  {
    id: 'xml-5',
    type: 'quiz',
    title: 'Bien formado',
    prompt: '¿Cuál de estos fragmentos es un XML **bien formado**?',
    options: [
      '`<a><b>texto</a></b>`',
      '`<a id=1>texto</a>`',
      '`<a><b>uno</b><b>dos</b></a>`',
      '`<a>uno</a><a>dos</a>`',
    ],
    answer: 2,
    explanation: 'El primero cierra en orden incorrecto, el segundo tiene el atributo sin comillas y el cuarto tiene dos elementos raíz.',
  },
  {
    id: 'xml-6',
    type: 'quiz',
    title: 'Cómo funciona DOM',
    prompt: '¿Qué caracteriza al modelo DOM frente a SAX o StAX?',
    options: [
      'Lee el documento elemento a elemento sin guardarlo',
      'Carga el documento entero en memoria como un árbol que se puede recorrer y modificar',
      'Solo sirve para crear documentos, no para leerlos',
      'Convierte el XML automáticamente en objetos de tus clases',
    ],
    answer: 1,
    explanation: 'DOM construye el árbol completo: es cómodo, pero consume más memoria con documentos grandes.',
  },
];
