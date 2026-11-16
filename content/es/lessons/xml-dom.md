Muchos programas intercambian datos en ficheros de texto con estructura: configuraciones, catálogos, facturas electrónicas, los propios proyectos de Maven. Uno de los formatos más extendidos es **XML**. Java trae de serie lo necesario para leerlo y crearlo, y la forma más directa es **DOM**, que carga el documento como un árbol de objetos que se recorre igual que una colección.

## Un documento XML

```xml
<?xml version="1.0" encoding="UTF-8"?>
<biblioteca>
    <libro id="1" prestado="no">
        <titulo>Dune</titulo>
        <autor>Frank Herbert</autor>
        <paginas>612</paginas>
    </libro>
    <libro id="2" prestado="si">
        <titulo>Momo</titulo>
        <autor>Michael Ende</autor>
        <paginas>304</paginas>
    </libro>
</biblioteca>
```

Las piezas de un XML:

- **Elementos**: una etiqueta de apertura y otra de cierre, `<titulo>...</titulo>`. Pueden contener texto u otros elementos.
- **Atributos**: pares `nombre="valor"` dentro de la etiqueta de apertura: `id="1"`.
- **Elemento raíz**: el único que envuelve a todos los demás (`<biblioteca>`).
- **Declaración**: la primera línea, opcional, con la versión y la codificación.

Un XML es **bien formado** si cumple las reglas: un único elemento raíz, toda etiqueta cerrada, anidamiento correcto (lo que se abre dentro se cierra dentro) y valores de atributos entre comillas. Si no lo es, ningún programa podrá leerlo.

## El árbol DOM

**DOM** (*Document Object Model*) representa el documento como un **árbol de nodos**:

```text
Document
└── biblioteca                 (Element)
    ├── libro  id=1            (Element con atributos)
    │   ├── titulo  → "Dune"   (Element con un nodo Text dentro)
    │   ├── autor   → "Frank Herbert"
    │   └── paginas → "612"
    └── libro  id=2
        └── ...
```

Las clases están en `org.w3c.dom` (`Document`, `Element`, `Node`, `NodeList`) y en `javax.xml.parsers`, que contiene el **analizador** (*parser*) que lee el texto y construye el árbol.

## Leer un documento

En estos ejemplos el XML está en un `String` para no depender de ficheros; en la unidad de ficheros cambiarás el texto por un `File` y lo demás será igual.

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
                <biblioteca>
                    <libro id="1" prestado="no">
                        <titulo>Dune</titulo>
                        <paginas>612</paginas>
                    </libro>
                    <libro id="2" prestado="si">
                        <titulo>Momo</titulo>
                        <paginas>304</paginas>
                    </libro>
                </biblioteca>
                """;

        // 1. Crear el analizador y construir el árbol
        DocumentBuilder builder = DocumentBuilderFactory.newInstance().newDocumentBuilder();
        Document doc = builder.parse(new InputSource(new StringReader(xml)));

        // 2. Elemento raíz
        Element raiz = doc.getDocumentElement();
        System.out.println("Raíz: " + raiz.getTagName());

        // 3. Todos los elementos <libro>
        NodeList libros = doc.getElementsByTagName("libro");
        for (int i = 0; i < libros.getLength(); i++) {
            Element libro = (Element) libros.item(i);

            String id = libro.getAttribute("id");
            String titulo = libro.getElementsByTagName("titulo").item(0).getTextContent();
            int paginas = Integer.parseInt(libro.getElementsByTagName("paginas").item(0).getTextContent());

            System.out.println(id + ": " + titulo + " (" + paginas + " páginas)");
        }
    }
}
```

El texto entre `"""` es un **bloque de texto** (Java 15+): un `String` de varias líneas sin tener que escapar las comillas.

Los métodos que más usarás:

| Método | Qué devuelve |
| --- | --- |
| `doc.getDocumentElement()` | El elemento raíz |
| `elemento.getElementsByTagName("x")` | Todos los descendientes `<x>`, en orden, como `NodeList` |
| `lista.getLength()`, `lista.item(i)` | Recorrer un `NodeList` (no es una colección: no admite for-each) |
| `elemento.getAttribute("a")` | El valor del atributo, o `""` si no existe |
| `nodo.getTextContent()` | Todo el texto que contiene el nodo |
| `elemento.getTagName()` | El nombre de la etiqueta |

`item(i)` devuelve un `Node`. Como sabes que es un elemento, se convierte a `Element` con un cast para poder usar `getAttribute` y `getElementsByTagName`.

## Nodos de texto y espacios

`getElementsByTagName` busca en **todos los niveles** por debajo del elemento. Si quieres solo los hijos directos, hay que recorrer `getChildNodes()`, y ahí aparece una sorpresa: los saltos de línea y espacios de sangría entre etiquetas también son nodos, de tipo texto. Por eso se filtran por tipo:

```java
NodeList hijos = raiz.getChildNodes();
for (int i = 0; i < hijos.getLength(); i++) {
    if (hijos.item(i).getNodeType() == Node.ELEMENT_NODE) {
        Element hijo = (Element) hijos.item(i);
        // ...
    }
}
```

## Crear un documento

El camino inverso: se crea un `Document` vacío, se fabrican los elementos con él y se cuelgan unos de otros con `appendChild`. Después, un **`Transformer`** convierte el árbol en texto:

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

        Element raiz = doc.createElement("grupo");
        raiz.setAttribute("ciclo", "DAM");
        doc.appendChild(raiz);

        String[] nombres = { "Ada", "Alan" };
        double[] notas = { 9.5, 7.0 };
        for (int i = 0; i < nombres.length; i++) {
            Element alumno = doc.createElement("alumno");
            alumno.setAttribute("nota", String.valueOf(notas[i]));
            alumno.setTextContent(nombres[i]);
            raiz.appendChild(alumno);
        }

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.INDENT, "yes");
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");

        StringWriter salida = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(salida));
        System.out.println(salida);
    }
}
```

| Método | Qué hace |
| --- | --- |
| `doc.createElement("x")` | Crea un elemento `<x>` (aún sin colgar en el árbol) |
| `padre.appendChild(hijo)` | Lo añade como último hijo |
| `elemento.setAttribute("a", "v")` | Pone o cambia un atributo |
| `elemento.setTextContent("t")` | Pone el texto del elemento |
| `padre.removeChild(hijo)` | Lo quita del árbol |

Para guardarlo en disco bastaría con cambiar el `StringWriter` por `new StreamResult(new File("grupo.xml"))`.

## Modificar un documento

Como el árbol está en memoria, modificarlo es leer y escribir a la vez: localizar los nodos, cambiar sus atributos o textos, y volver a transformarlo en texto. Por ejemplo, marcar todos los libros como devueltos:

```java
NodeList libros = doc.getElementsByTagName("libro");
for (int i = 0; i < libros.getLength(); i++) {
    ((Element) libros.item(i)).setAttribute("prestado", "no");
}
```

## DOM y otras opciones

DOM carga **todo el documento en memoria**: es cómodo porque permite ir adelante y atrás y modificarlo, pero con ficheros enormes consume mucha memoria. Para esos casos existen **SAX** y **StAX**, que leen el documento de forma secuencial, elemento a elemento, sin construir el árbol. Y en proyectos reales se usan a menudo librerías como JAXB o Jackson, que convierten directamente entre XML y objetos Java.

> **Ojo:** Las excepciones de los analizadores XML (`ParserConfigurationException`, `SAXException`, `IOException`) son **checked**. En estos ejemplos se declaran con `throws Exception` en el `main` para no distraer; en un programa real, captúralas y avisa de que el fichero no es válido.

> **Moka:** Un XML es un árbol. Si sabes recorrer el árbol (raíz, hijos, atributos, texto), sabes leer cualquier XML, por complicado que parezca.
