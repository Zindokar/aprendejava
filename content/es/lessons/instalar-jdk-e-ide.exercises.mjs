import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'instalar-1',
    type: 'code',
    title: '¿Puede ejecutarse aquí?',
    prompt:
      'Cada versión de Java compila bytecode con un número de versión: Java 8 genera la 52, y cada versión siguiente suma uno (Java 9 → 53, …, Java 21 → 65). Una JVM puede ejecutar clases de **su misma versión o anteriores**.\n\nLee pares de números: la versión de Java con la que se **compiló** una clase y la de la JVM que la **ejecuta**. Muestra el número de versión del bytecode y si puede ejecutarse (`sí`) o se produciría un `UnsupportedClassVersionError` (`no`).\n\nPara la entrada `3 17 21 21 17 8 11`:\n\n```text\n61 sí\n65 no\n52 sí\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            int compilado = teclado.nextInt();
            int jvm = teclado.nextInt();

        }
    }
}
`,
    hint: 'El número de versión es `compilado + 44`. Puede ejecutarse si `compilado <= jvm`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            int compilado = teclado.nextInt();
            int jvm = teclado.nextInt();
            System.out.println((compilado + 44) + " " + (compilado <= jvm ? "sí" : "no"));
        }
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '3 17 21 21 17 8 11\n', expected: '61 sí\n65 no\n52 sí\n' },
      { name: 'Misma versión', stdin: '1 25 25\n', expected: '69 sí\n' },
    ],
  },
  {
    id: 'instalar-2',
    type: 'quiz',
    title: 'JAVA_HOME',
    prompt: '¿Para qué sirve la variable de entorno `JAVA_HOME`?',
    options: [
      'Para guardar los proyectos Java',
      'Para indicar la carpeta raíz del JDK a herramientas como Maven o Gradle',
      'Para definir la carpeta personal del usuario',
      'Para acelerar la JVM',
    ],
    answer: 1,
    explanation: 'Muchas herramientas buscan el JDK a través de `JAVA_HOME`; `PATH` es lo que permite escribir `java` en la terminal.',
  },
  {
    id: 'instalar-3',
    type: 'quiz',
    title: 'javac no encontrado',
    prompt: 'En la terminal, `java -version` funciona pero `javac -version` responde que la orden no existe. ¿Qué ocurre probablemente?',
    options: [
      'Que el IDE no está instalado',
      'Que solo hay un entorno de ejecución, o la carpeta `bin` del JDK no está en el `PATH`',
      'Que el código tiene errores',
      'Que hay que reiniciar Java',
    ],
    answer: 1,
    explanation: 'Para compilar hace falta el JDK, y su carpeta `bin` debe estar en el `PATH`.',
  },
  {
    id: 'instalar-4',
    type: 'quiz',
    title: 'Versiones LTS',
    prompt: '¿Por qué se recomienda instalar una versión LTS de Java?',
    options: [
      'Porque son las únicas gratuitas',
      'Porque reciben actualizaciones de seguridad y correcciones durante años',
      'Porque son más rápidas',
      'Porque incluyen un IDE',
    ],
    answer: 1,
    explanation: 'LTS significa *Long Term Support*: soporte prolongado, ideal para proyectos que deben durar.',
  },
  {
    id: 'instalar-5',
    type: 'quiz',
    title: 'UnsupportedClassVersionError',
    prompt: 'Compilas con Java 21 y un compañero intenta ejecutar tu `.class` con Java 17. ¿Qué pasa?',
    options: [
      'Funciona sin problemas',
      'Falla con `UnsupportedClassVersionError`',
      'Funciona, pero más lento',
      'Java 17 lo recompila automáticamente',
    ],
    answer: 1,
    explanation: 'Una JVM no puede ejecutar bytecode de una versión posterior a la suya.',
  },
  {
    id: 'instalar-6',
    type: 'quiz',
    title: 'Distribuciones',
    prompt: 'Eclipse Temurin, Amazon Corretto y Microsoft Build of OpenJDK son…',
    options: ['Tres lenguajes distintos', 'Tres IDE', 'Distribuciones del mismo JDK basadas en OpenJDK', 'Versiones de pago de Java'],
    answer: 2,
    explanation: 'Todas compilan y ejecutan el mismo Java; cambia quién las empaqueta y les da soporte.',
  },
];
