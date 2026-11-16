import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jar-1',
    type: 'code',
    title: 'Empaquetar con manifiesto',
    prompt:
      'Crea el fichero `app.jar` con un **manifiesto** cuya clase principal (`Main-Class`) sea la que se lee en la primera línea de la entrada, y con una entrada (fichero) por cada uno de los nombres de la segunda línea; el contenido de cada fichero es su propio nombre. El programa (ya escrito) abre el JAR y muestra lo que contiene.\n\nPara la entrada:\n\n```text\nes.aleprofe.Juego\nlogo.txt config.properties\n```\n\nLa salida es:\n\n```text\nMain-Class: es.aleprofe.Juego\nMETA-INF/MANIFEST.MF\nlogo.txt\nconfig.properties\n```',
    starter: java`
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String clasePrincipal = teclado.nextLine().trim();
        String[] ficheros = teclado.nextLine().trim().split(" ");

        // Crea app.jar

        try (JarFile jar = new JarFile("app.jar")) {
            System.out.println("Main-Class: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println(e.getName()));
        }
    }
}
`,
    hint: 'Crea un `Manifest`, pon `Attributes.Name.MANIFEST_VERSION` a `"1.0"` y `Attributes.Name.MAIN_CLASS` a la clase. Con `new JarOutputStream(new FileOutputStream("app.jar"), manifiesto)`, para cada fichero: `putNextEntry(new JarEntry(nombre))`, `write(...)` y `closeEntry()`.',
    solution: java`
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String clasePrincipal = teclado.nextLine().trim();
        String[] ficheros = teclado.nextLine().trim().split(" ");

        Manifest manifiesto = new Manifest();
        manifiesto.getMainAttributes().put(Attributes.Name.MANIFEST_VERSION, "1.0");
        manifiesto.getMainAttributes().put(Attributes.Name.MAIN_CLASS, clasePrincipal);
        try (JarOutputStream jar = new JarOutputStream(new FileOutputStream("app.jar"), manifiesto)) {
            for (String f : ficheros) {
                jar.putNextEntry(new JarEntry(f));
                jar.write(f.getBytes(StandardCharsets.UTF_8));
                jar.closeEntry();
            }
        }

        try (JarFile jar = new JarFile("app.jar")) {
            System.out.println("Main-Class: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println(e.getName()));
        }
    }
}
`,
    require: [{ pattern: 'MAIN_CLASS', message: 'Indica la clase principal en el manifiesto con `Attributes.Name.MAIN_CLASS`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'es.aleprofe.Juego\nlogo.txt config.properties\n', expected: 'Main-Class: es.aleprofe.Juego\nMETA-INF/MANIFEST.MF\nlogo.txt\nconfig.properties\n' },
      { name: 'Un fichero', stdin: 'Main\nleeme.md\n', expected: 'Main-Class: Main\nMETA-INF/MANIFEST.MF\nleeme.md\n' },
    ],
  },
  {
    id: 'jar-2',
    type: 'quiz',
    title: 'Qué es un JAR',
    prompt: '¿Qué es, técnicamente, un fichero `.jar`?',
    options: ['Un ejecutable nativo de Windows', 'Un fichero ZIP con clases, recursos y un manifiesto', 'Un fichero de texto con el código fuente', 'Una imagen de disco'],
    answer: 1,
    explanation: 'Por eso se puede abrir con cualquier descompresor.',
  },
  {
    id: 'jar-3',
    type: 'quiz',
    title: 'JAR ejecutable',
    prompt: 'Al ejecutar `java -jar agenda.jar` aparece `no main manifest attribute`. ¿Qué falta?',
    options: ['El JDK', 'La línea `Main-Class` en el manifiesto', 'Las dependencias', 'El código fuente dentro del JAR'],
    answer: 1,
    explanation: 'Sin `Main-Class`, la JVM no sabe qué clase ejecutar: el JAR es solo una biblioteca.',
  },
  {
    id: 'jar-4',
    type: 'quiz',
    title: 'Fat JAR',
    prompt: '¿Qué es un *fat JAR*?',
    options: [
      'Un JAR comprimido al máximo',
      'Un único JAR que incluye las clases de la aplicación y las de todas sus dependencias',
      'Un JAR con el código fuente',
      'Un JAR que solo funciona en servidores',
    ],
    answer: 1,
    explanation: 'Se distribuye un solo fichero que funciona sin tener que gestionar las bibliotecas aparte.',
  },
  {
    id: 'jar-5',
    type: 'quiz',
    title: 'Instaladores nativos',
    prompt: 'Quieres distribuir tu aplicación como un instalador `.msi` de Windows que no obligue al usuario a instalar Java. ¿Qué herramienta del JDK usas?',
    options: ['`javac`', '`javadoc`', '`jpackage`', '`jar`'],
    answer: 2,
    explanation: '`jpackage` genera instaladores nativos que incluyen su propio entorno de ejecución.',
  },
  {
    id: 'jar-6',
    type: 'quiz',
    title: 'Dependencias que faltan',
    prompt: 'El JAR arranca, pero al llegar a cierta parte falla con `NoClassDefFoundError: com/google/gson/Gson`. ¿Qué ocurre?',
    options: [
      'El código tiene un error de sintaxis',
      'Falta la biblioteca Gson en el classpath al ejecutar',
      'La versión de Java es demasiado nueva',
      'El manifiesto no tiene `Main-Class`',
    ],
    answer: 1,
    explanation: 'Compiló porque la biblioteca estaba disponible al compilar, pero no se ha incluido al distribuir.',
  },
];
