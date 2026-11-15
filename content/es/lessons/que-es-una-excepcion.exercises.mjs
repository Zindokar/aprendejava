import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'excepcion-1',
    type: 'code',
    title: 'Evitar la división entre cero',
    prompt:
      'Este programa calcula la media de unas notas, pero si el número de notas es 0 lanza una `ArithmeticException`. Corrígelo **sin capturar la excepción**: comprueba antes el caso y, si no hay notas, imprime `Sin notas`.\n\nEl `main` lee cuántas notas hay y las notas (enteras).\n\nPara la entrada `3 6 8 10`:\n\n```text\nMedia: 8\n```\n\nPara la entrada `0`:\n\n```text\nSin notas\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int suma = 0;
        for (int i = 0; i < n; i++) {
            suma += teclado.nextInt();
        }
        System.out.println("Media: " + suma / n);
    }
}
`,
    hint: '`if (n == 0) { System.out.println("Sin notas"); } else { ... }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int suma = 0;
        for (int i = 0; i < n; i++) {
            suma += teclado.nextInt();
        }
        if (n == 0) {
            System.out.println("Sin notas");
        } else {
            System.out.println("Media: " + suma / n);
        }
    }
}
`,
    forbid: [{ pattern: '\\bcatch\\b', message: 'No captures la excepción: evita que se produzca comprobando antes el dato.' }],
    tests: [
      { name: 'Con notas', stdin: '3 6 8 10\n', expected: 'Media: 8\n' },
      { name: 'Sin notas', stdin: '0\n', expected: 'Sin notas\n' },
      { name: 'Una nota', stdin: '1 5\n', expected: 'Media: 5\n' },
    ],
  },
  {
    id: 'excepcion-2',
    type: 'code',
    title: 'Un índice que se sale',
    prompt:
      'El método `ultimo` debería devolver el último elemento del array, pero lanza `ArrayIndexOutOfBoundsException`. Encuentra el fallo y corrígelo. Si el array está vacío, debe devolver `-1`.\n\nEl `main` lee cuántos números hay y los números.\n\nPara la entrada `4 7 3 9 2`:\n\n```text\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
        System.out.println(ultimo(datos));
    }

    static int ultimo(int[] datos) {
        return datos[datos.length];
    }
}
`,
    hint: 'El último índice válido es `datos.length - 1`. Y si `length` es 0, no hay ninguno.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
        System.out.println(ultimo(datos));
    }

    static int ultimo(int[] datos) {
        if (datos.length == 0) {
            return -1;
        }
        return datos[datos.length - 1];
    }
}
`,
    tests: [
      { name: 'Cuatro números', stdin: '4 7 3 9 2\n', expected: '2\n' },
      { name: 'Uno solo', stdin: '1 42\n', expected: '42\n' },
      { name: 'Vacío', stdin: '0\n', expected: '-1\n' },
    ],
  },
  {
    id: 'excepcion-3',
    type: 'code',
    title: 'Prevenir el NullPointerException',
    prompt:
      'El método `longitud` devuelve cuántos caracteres tiene un texto, pero falla con un `NullPointerException` cuando el texto es `null`. Haz que en ese caso devuelva `0`.\n\n```text\n4\n0\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(longitud("Java"));
        System.out.println(longitud(""));
        System.out.println(longitud(null));
    }

    static int longitud(String texto) {
        return texto.length();
    }
}
`,
    hint: '`if (texto == null) { return 0; }` antes de llamar a `length()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(longitud("Java"));
        System.out.println(longitud(""));
        System.out.println(longitud(null));
    }

    static int longitud(String texto) {
        if (texto == null) {
            return 0;
        }
        return texto.length();
    }
}
`,
    forbid: [{ pattern: '\\bcatch\\b', message: 'No captures la excepción: comprueba antes si el texto es `null`.' }],
    tests: [{ name: 'Con texto, vacío y null', expected: '4\n0\n0\n' }],
  },
  {
    id: 'excepcion-4',
    type: 'quiz',
    title: 'Leer la traza',
    prompt: 'Una excepción muestra esta traza. ¿En qué método y línea se produjo?\n\n```text\nException in thread "main" java.lang.NullPointerException\n\tat Main.formatear(Main.java:14)\n\tat Main.imprimir(Main.java:9)\n\tat Main.main(Main.java:4)\n```',
    options: ['En `main`, línea 4', 'En `imprimir`, línea 9', 'En `formatear`, línea 14', 'No se puede saber'],
    answer: 2,
    explanation: 'La primera línea `at` es donde se produjo; las siguientes indican quién llamó a quién.',
  },
  {
    id: 'excepcion-5',
    type: 'quiz',
    title: '¿Compilación o ejecución?',
    prompt: '¿Cuál de estos fallos es una **excepción** (y no un error de compilación)?',
    options: ['`int x = "hola";`', 'Olvidar el `;` al final de una sentencia', '`Integer.parseInt("12a")`', 'Llamar a un método que no existe'],
    answer: 2,
    explanation: 'El código compila perfectamente; el problema aparece al ejecutar, cuando el texto no se puede convertir: `NumberFormatException`.',
  },
  {
    id: 'excepcion-6',
    type: 'quiz',
    title: 'Propagación',
    prompt: '`main` llama a `a()`, `a()` llama a `b()` y en `b()` se produce una excepción que nadie controla. ¿Qué ocurre?',
    options: [
      'Solo se interrumpe `b()`; `a()` sigue con su siguiente línea',
      '`b()`, `a()` y `main` terminan uno tras otro, y el programa acaba mostrando la traza',
      'El programa se reinicia desde `main`',
      'La excepción se ignora si `b()` es `void`',
    ],
    answer: 1,
    explanation: 'La excepción sube por la pila de llamadas buscando quien la controle; si nadie lo hace, termina el programa.',
  },
];
