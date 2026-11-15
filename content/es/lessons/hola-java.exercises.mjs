import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'hola-java-1',
    type: 'code',
    title: 'Saluda a Java',
    prompt: 'Completa el programa para que escriba en pantalla exactamente:\n\n```text\n¡Hola, Java!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Escribe aquí tu sentencia

    }
}
`,
    hint: 'Usa `System.out.println("...")` con el texto entre comillas dobles y termina con punto y coma.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("¡Hola, Java!");
    }
}
`,
    tests: [{ name: 'Imprime el saludo', expected: '¡Hola, Java!\n' }],
  },
  {
    id: 'hola-java-2',
    type: 'code',
    title: 'Tu ficha de alumno',
    prompt:
      'Escribe un programa que muestre esta ficha en **tres líneas**, usando tres sentencias `println`:\n\n```text\nNombre: Ada Lovelace\nCiclo: DAM\nCurso: 1\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: 'Las sentencias se ejecutan en orden. Cada `println` escribe una línea.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Nombre: Ada Lovelace");
        System.out.println("Ciclo: DAM");
        System.out.println("Curso: 1");
    }
}
`,
    tests: [{ name: 'Muestra las tres líneas', expected: 'Nombre: Ada Lovelace\nCiclo: DAM\nCurso: 1\n' }],
  },
  {
    id: 'hola-java-3',
    type: 'code',
    title: 'Caza los errores',
    prompt:
      'Este programa tiene **tres errores de compilación**. Ejecútalo, lee los mensajes del compilador y corrígelo hasta que imprima:\n\n```text\nCompila a la primera\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        system.out.Println("Compila a la primera)
    }
}
`,
    hint: 'Revisa las mayúsculas de `System` y `println`, las comillas de cierre y el punto y coma final.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Compila a la primera");
    }
}
`,
    tests: [{ name: 'Compila e imprime la frase', expected: 'Compila a la primera\n' }],
  },
  {
    id: 'hola-java-4',
    type: 'quiz',
    title: 'Del fuente al bytecode',
    prompt: '¿Qué genera el compilador `javac` a partir de `Main.java`?',
    options: [
      'Un ejecutable `Main.exe` específico de Windows',
      'Un fichero `Main.class` con bytecode que ejecuta la JVM',
      'Nada: Java es un lenguaje interpretado línea a línea',
      'Código máquina del procesador en el que se compila',
    ],
    answer: 1,
    explanation: 'El bytecode es independiente de la plataforma; cada sistema tiene su JVM, que es quien lo ejecuta.',
  },
];
