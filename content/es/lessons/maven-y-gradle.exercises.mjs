import { java } from '../../_helpers.mjs';

const POM = `<project>
  <groupId>es.aleprofe</groupId>
  <artifactId>agenda</artifactId>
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
    title: 'Leer un pom.xml',
    prompt:
      'Usa lo que aprendiste de XML en la UT9 de Programación: el programa recibe un `pom.xml` por la entrada estándar. Muestra las coordenadas del proyecto (`groupId:artifactId:version`) y, después, cada dependencia con el mismo formato y su ámbito entre corchetes (`compile` si no tiene `<scope>`).\n\nOjo: las etiquetas `<groupId>` aparecen también dentro de las dependencias. Para las del proyecto, busca los **hijos directos** del elemento raíz.\n\nPara la entrada:\n\n```xml\n' + POM + '```\n\nLa salida es:\n\n```text\nProyecto: es.aleprofe:agenda:1.0.0\ncom.google.code.gson:gson:2.11.0 [compile]\norg.junit.jupiter:junit-jupiter:5.11.0 [test]\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        Element raiz = doc.getDocumentElement();

    }

    // Devuelve el texto del primer hijo DIRECTO de padre con ese nombre, o null
    static String hijo(Element padre, String nombre) {
        NodeList hijos = padre.getChildNodes();
        for (int i = 0; i < hijos.getLength(); i++) {
            Node n = hijos.item(i);
            if (n.getNodeType() == Node.ELEMENT_NODE && n.getNodeName().equals(nombre)) {
                return n.getTextContent().trim();
            }
        }
        return null;
    }
}
`,
    hint: 'El método `hijo` ya está hecho: úsalo con la raíz para las coordenadas del proyecto, y con cada elemento de `doc.getElementsByTagName("dependency")` para las dependencias.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        Element raiz = doc.getDocumentElement();

        System.out.println("Proyecto: " + hijo(raiz, "groupId") + ":" + hijo(raiz, "artifactId") + ":" + hijo(raiz, "version"));

        NodeList deps = doc.getElementsByTagName("dependency");
        for (int i = 0; i < deps.getLength(); i++) {
            Element d = (Element) deps.item(i);
            String scope = hijo(d, "scope");
            System.out.println(hijo(d, "groupId") + ":" + hijo(d, "artifactId") + ":" + hijo(d, "version")
                    + " [" + (scope == null ? "compile" : scope) + "]");
        }
    }

    static String hijo(Element padre, String nombre) {
        NodeList hijos = padre.getChildNodes();
        for (int i = 0; i < hijos.getLength(); i++) {
            Node n = hijos.item(i);
            if (n.getNodeType() == Node.ELEMENT_NODE && n.getNodeName().equals(nombre)) {
                return n.getTextContent().trim();
            }
        }
        return null;
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: POM, expected: 'Proyecto: es.aleprofe:agenda:1.0.0\ncom.google.code.gson:gson:2.11.0 [compile]\norg.junit.jupiter:junit-jupiter:5.11.0 [test]\n' },
      { name: 'Sin dependencias', stdin: '<project><groupId>a</groupId><artifactId>b</artifactId><version>0.1</version></project>\n', expected: 'Proyecto: a:b:0.1\n' },
    ],
  },
  {
    id: 'maven-2',
    type: 'quiz',
    title: 'Coordenadas',
    prompt: '¿Qué tres datos identifican una dependencia en Maven?',
    options: ['Nombre, autor y fecha', '`groupId`, `artifactId` y `version`', 'Paquete, clase y método', 'URL, usuario y contraseña'],
    answer: 1,
    explanation: 'Son las coordenadas con las que se localiza cualquier biblioteca en Maven Central.',
  },
  {
    id: 'maven-3',
    type: 'quiz',
    title: 'Fases',
    prompt: '¿Qué hace `mvn package`?',
    options: [
      'Solo compila',
      'Compila, ejecuta las pruebas y, si pasan, genera el JAR en `target`',
      'Sube el proyecto a Maven Central',
      'Borra la carpeta `target`',
    ],
    answer: 1,
    explanation: 'Al pedir una fase se ejecutan todas las anteriores del ciclo de vida: validar, compilar, probar y empaquetar.',
  },
  {
    id: 'maven-4',
    type: 'quiz',
    title: 'Ámbito test',
    prompt: 'Una dependencia tiene `<scope>test</scope>`. ¿Qué significa?',
    options: [
      'Que está en pruebas y puede tener errores',
      'Que solo se usa para compilar y ejecutar las pruebas, y no se incluye en la aplicación',
      'Que se descarga solo si falla la compilación',
      'Que hay que instalarla a mano',
    ],
    answer: 1,
    explanation: 'Es el caso de JUnit: el programa final no lo necesita.',
  },
  {
    id: 'maven-5',
    type: 'quiz',
    title: 'Dependencias transitivas',
    prompt: 'Tu proyecto usa la biblioteca A, que a su vez necesita la biblioteca B. ¿Qué hace Maven?',
    options: [
      'Da un error: hay que añadir B a mano',
      'Descarga también B automáticamente: es una dependencia transitiva',
      'Ignora B',
      'Copia el código de B dentro de A',
    ],
    answer: 1,
    explanation: 'Resolver las dependencias de las dependencias es una de las grandes ventajas de Maven y Gradle.',
  },
  {
    id: 'maven-6',
    type: 'quiz',
    title: 'El wrapper',
    prompt: '¿Para qué sirve el *wrapper* (`mvnw`, `gradlew`) incluido en un proyecto?',
    options: [
      'Para comprimir el proyecto',
      'Para usar la versión exacta de Maven o Gradle que necesita el proyecto, sin tenerla instalada',
      'Para ejecutar el programa sin JVM',
      'Para cifrar el código',
    ],
    answer: 1,
    explanation: 'Garantiza que todo el equipo y el servidor construyen con la misma versión de la herramienta.',
  },
];
