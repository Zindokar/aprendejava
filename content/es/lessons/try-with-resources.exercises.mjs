import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'recursos-1',
    type: 'code',
    title: 'Un recurso que se cierra solo',
    prompt:
      'Haz que la clase `Grifo` implemente **`AutoCloseable`**, con un método `close()` que imprima `Grifo cerrado`. Después cambia el `main` para usarlo con **try-with-resources**, de modo que se cierre sin llamar a `close()` a mano.\n\n```text\nGrifo abierto\nSale agua\nGrifo cerrado\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Grifo g = new Grifo();
        g.usar();
    }
}

class Grifo {
    Grifo() {
        System.out.println("Grifo abierto");
    }

    void usar() {
        System.out.println("Sale agua");
    }
}
`,
    hint: '`class Grifo implements AutoCloseable` con `@Override public void close() { ... }`, y en `main`: `try (Grifo g = new Grifo()) { g.usar(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        try (Grifo g = new Grifo()) {
            g.usar();
        }
    }
}

class Grifo implements AutoCloseable {
    Grifo() {
        System.out.println("Grifo abierto");
    }

    void usar() {
        System.out.println("Sale agua");
    }

    @Override
    public void close() {
        System.out.println("Grifo cerrado");
    }
}
`,
    require: [
      { pattern: 'implements\\s+AutoCloseable', message: '`Grifo` debe implementar `AutoCloseable`.' },
      { pattern: 'try\\s*\\(\\s*Grifo\\s+\\w+\\s*=', message: 'Usa try-with-resources: `try (Grifo g = new Grifo()) { ... }`.' },
    ],
    forbid: [{ pattern: '\\.\\s*close\\s*\\(', message: 'No llames a `close()` a mano: deja que lo haga try-with-resources.' }],
    tests: [{ name: 'Se cierra automáticamente', expected: 'Grifo abierto\nSale agua\nGrifo cerrado\n' }],
  },
  {
    id: 'recursos-2',
    type: 'code',
    title: 'Sumar desde un texto',
    prompt:
      'El `main` recibe una línea con números separados por espacios. Crea un **`Scanner` sobre ese texto** (no sobre el teclado) dentro de un try-with-resources y suma todos los números con `hasNextInt()` y `nextInt()`.\n\nPara la entrada `4 8 15 16 23 42`:\n\n```text\nSuma: 108\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linea = teclado.nextLine();
        int suma = 0;

        // Recorre "linea" con otro Scanner, en un try-with-resources

        System.out.println("Suma: " + suma);
    }
}
`,
    hint: '`try (Scanner sc = new Scanner(linea)) { while (sc.hasNextInt()) { suma += sc.nextInt(); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linea = teclado.nextLine();
        int suma = 0;

        try (Scanner sc = new Scanner(linea)) {
            while (sc.hasNextInt()) {
                suma += sc.nextInt();
            }
        }

        System.out.println("Suma: " + suma);
    }
}
`,
    require: [{ pattern: 'try\\s*\\(\\s*Scanner\\s+\\w+\\s*=\\s*new\\s+Scanner\\s*\\(\\s*linea\\s*\\)', message: 'Crea el `Scanner` sobre `linea` dentro de los paréntesis del `try`.' }],
    tests: [
      { name: 'Seis números', stdin: '4 8 15 16 23 42\n', expected: 'Suma: 108\n' },
      { name: 'Uno', stdin: '7\n', expected: 'Suma: 7\n' },
      { name: 'Con negativos', stdin: '10 -3 -7\n', expected: 'Suma: 0\n' },
    ],
  },
  {
    id: 'recursos-3',
    type: 'code',
    title: 'Cerrado antes del catch',
    prompt:
      'Completa el `main` para usar la `Impresora` con try-with-resources e imprimir cada palabra de la entrada. Si una palabra está vacía la impresora lanza `IllegalStateException`: captúrala e imprime `Atasco: ` seguido del mensaje. Fíjate en que la impresora debe aparecer apagada **antes** del mensaje de atasco.\n\nEl `main` lee una línea con palabras separadas por comas.\n\nPara la entrada `uno,,tres`:\n\n```text\nImpresora encendida\nuno\nImpresora apagada\nAtasco: hoja en blanco\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(",");

        // Usa la impresora con try-with-resources

    }
}

class Impresora implements AutoCloseable {
    Impresora() {
        System.out.println("Impresora encendida");
    }

    void imprimir(String texto) {
        if (texto.isEmpty()) {
            throw new IllegalStateException("hoja en blanco");
        }
        System.out.println(texto);
    }

    @Override
    public void close() {
        System.out.println("Impresora apagada");
    }
}
`,
    hint: '`try (Impresora imp = new Impresora()) { for (String p : palabras) { imp.imprimir(p); } } catch (IllegalStateException e) { ... }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(",");

        try (Impresora imp = new Impresora()) {
            for (String p : palabras) {
                imp.imprimir(p);
            }
        } catch (IllegalStateException e) {
            System.out.println("Atasco: " + e.getMessage());
        }
    }
}

class Impresora implements AutoCloseable {
    Impresora() {
        System.out.println("Impresora encendida");
    }

    void imprimir(String texto) {
        if (texto.isEmpty()) {
            throw new IllegalStateException("hoja en blanco");
        }
        System.out.println(texto);
    }

    @Override
    public void close() {
        System.out.println("Impresora apagada");
    }
}
`,
    require: [{ pattern: 'try\\s*\\(\\s*Impresora\\s+\\w+\\s*=', message: 'Usa try-with-resources con la `Impresora`.' }],
    forbid: [{ pattern: '\\.\\s*close\\s*\\(', message: 'No llames a `close()` a mano.' }],
    tests: [
      { name: 'Atasco en medio', stdin: 'uno,,tres\n', expected: 'Impresora encendida\nuno\nImpresora apagada\nAtasco: hoja en blanco\n' },
      { name: 'Sin atascos', stdin: 'a,b\n', expected: 'Impresora encendida\na\nb\nImpresora apagada\n' },
    ],
  },
  {
    id: 'recursos-4',
    type: 'quiz',
    title: 'Orden de cierre',
    prompt: '¿En qué orden se cierran los recursos?\n\n```java\ntry (Recurso a = new Recurso("A");\n     Recurso b = new Recurso("B");\n     Recurso c = new Recurso("C")) {\n    // ...\n}\n```',
    options: ['A, B, C', 'C, B, A', 'En cualquier orden', 'Solo se cierra C'],
    answer: 1,
    explanation: 'Se cierran en orden inverso a su apertura: el último abierto puede depender de los anteriores.',
  },
  {
    id: 'recursos-5',
    type: 'quiz',
    title: 'Qué necesita un recurso',
    prompt: '¿Qué debe cumplir una clase para poder declararse entre los paréntesis de un try-with-resources?',
    options: ['Heredar de `Exception`', 'Implementar `AutoCloseable` (o `Closeable`)', 'Tener un constructor sin parámetros', 'Ser `final`'],
    answer: 1,
    explanation: 'Java necesita saber que el objeto tiene un método `close()` al que llamar, y eso lo garantiza la interfaz.',
  },
  {
    id: 'recursos-6',
    type: 'quiz',
    title: 'Ventaja sobre finally',
    prompt: '¿Cuál es la principal ventaja de try-with-resources frente a cerrar el recurso en un `finally`?',
    options: [
      'Que el programa se ejecuta más rápido',
      'Que el recurso se cierra siempre, de forma automática y con menos código propenso a errores',
      'Que evita que se produzcan excepciones',
      'Que permite usar el recurso después del bloque',
    ],
    answer: 1,
    explanation: 'Hace lo mismo que un `finally` bien escrito, pero sin tener que escribirlo, y gestiona bien varios recursos y los fallos al cerrar.',
  },
];
