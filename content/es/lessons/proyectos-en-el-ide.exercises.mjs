import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'proyecto-1',
    type: 'code',
    title: 'De clase a ruta',
    prompt:
      'Dado el **nombre completo** de una clase (con su paquete), muestra la ruta de su fichero fuente dentro de un proyecto Maven (`src/main/java/...`), la de su fichero compilado (`target/classes/...`) y la línea `package` que debe tener. Las carpetas se separan con `/`. Si la clase no tiene paquete, no hay línea `package`: muestra `(sin paquete)`.\n\nPara la entrada `es.aleprofe.agenda.Contacto`:\n\n```text\nsrc/main/java/es/aleprofe/agenda/Contacto.java\ntarget/classes/es/aleprofe/agenda/Contacto.class\npackage es.aleprofe.agenda;\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombreCompleto = teclado.next();

    }
}
`,
    hint: 'Cambia los puntos por barras con `replace(\'.\', \'/\')`. El paquete es lo que hay antes del último punto: `lastIndexOf(\'.\')`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombreCompleto = teclado.next();

        String ruta = nombreCompleto.replace('.', '/');
        System.out.println("src/main/java/" + ruta + ".java");
        System.out.println("target/classes/" + ruta + ".class");

        int punto = nombreCompleto.lastIndexOf('.');
        if (punto == -1) {
            System.out.println("(sin paquete)");
        } else {
            System.out.println("package " + nombreCompleto.substring(0, punto) + ";");
        }
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'es.aleprofe.agenda.Contacto\n', expected: 'src/main/java/es/aleprofe/agenda/Contacto.java\ntarget/classes/es/aleprofe/agenda/Contacto.class\npackage es.aleprofe.agenda;\n' },
      { name: 'Sin paquete', stdin: 'Main\n', expected: 'src/main/java/Main.java\ntarget/classes/Main.class\n(sin paquete)\n' },
      { name: 'Un nivel', stdin: 'tienda.Producto\n', expected: 'src/main/java/tienda/Producto.java\ntarget/classes/tienda/Producto.class\npackage tienda;\n' },
    ],
  },
  {
    id: 'proyecto-2',
    type: 'quiz',
    title: 'Dónde van las pruebas',
    prompt: 'En un proyecto Maven, ¿dónde se guardan las clases de prueba?',
    options: ['`src/main/java`', '`src/test/java`', '`target/test`', 'En el mismo fichero que la clase probada'],
    answer: 1,
    explanation: 'El código de pruebas va separado del de la aplicación para no incluirlo en el programa que se entrega.',
  },
  {
    id: 'proyecto-3',
    type: 'quiz',
    title: 'El classpath',
    prompt: '¿Qué es el *classpath*?',
    options: [
      'La carpeta donde se instala el JDK',
      'La lista de carpetas y JAR donde la JVM busca las clases que necesita',
      'El nombre del paquete principal',
      'Una variable con la versión de Java',
    ],
    answer: 1,
    explanation: 'Se indica con `-cp`. El IDE lo construye solo con tus clases y las bibliotecas del proyecto.',
  },
  {
    id: 'proyecto-4',
    type: 'quiz',
    title: 'Ejecutar con paquetes',
    prompt: 'La clase `Main` está en el paquete `es.aleprofe.agenda` y compilada en `out`. ¿Qué orden la ejecuta?',
    options: ['`java out/Main`', '`java -cp out Main`', '`java -cp out es.aleprofe.agenda.Main`', '`java es/aleprofe/agenda/Main.java`'],
    answer: 2,
    explanation: 'Se indica dónde están las clases (`-cp out`) y el nombre completo de la clase, con su paquete.',
  },
  {
    id: 'proyecto-5',
    type: 'quiz',
    title: 'Avisos',
    prompt: 'El IDE marca en amarillo una variable local que nunca se usa. ¿Qué significa?',
    options: ['Que el programa no compila', 'Que compila, pero hay algo sospechoso que conviene revisar', 'Que la variable es `null`', 'Que hay que reiniciar el IDE'],
    answer: 1,
    explanation: 'Los avisos no impiden compilar, pero a menudo revelan errores o código sobrante.',
  },
  {
    id: 'proyecto-6',
    type: 'quiz',
    title: 'Qué no se versiona',
    prompt: '¿Cuál de estas carpetas **no** debe subirse al repositorio de Git?',
    options: ['`src/main/java`', '`src/test/java`', '`target`', '`src/main/resources`'],
    answer: 2,
    explanation: '`target` contiene lo que se genera al compilar; se reconstruye a partir del código fuente.',
  },
];
