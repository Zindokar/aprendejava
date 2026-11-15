import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'trycatch-1',
    type: 'code',
    title: 'Convertir sin romperse',
    prompt:
      'El programa lee varias palabras y suma las que son números enteros. Ahora mismo, en cuanto encuentra una que no lo es, se interrumpe con un `NumberFormatException`. Captura la excepción para que **ignore** las palabras que no son números y siga sumando.\n\nPara la entrada `5 3 hola 10 x2`:\n\n```text\nIgnorada: hola\nIgnorada: x2\nSuma: 18\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");
        int suma = 0;

        for (String p : palabras) {
            suma += Integer.parseInt(p);
        }
        System.out.println("Suma: " + suma);
    }
}
`,
    hint: 'Mete `suma += Integer.parseInt(p);` en un `try` y, en `catch (NumberFormatException e)`, imprime `"Ignorada: " + p`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");
        int suma = 0;

        for (String p : palabras) {
            try {
                suma += Integer.parseInt(p);
            } catch (NumberFormatException e) {
                System.out.println("Ignorada: " + p);
            }
        }
        System.out.println("Suma: " + suma);
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*NumberFormatException\\b', message: 'Captura `NumberFormatException`.' }],
    tests: [
      { name: 'Con palabras no numéricas', stdin: '5 3 hola 10 x2\n', expected: 'Ignorada: hola\nIgnorada: x2\nSuma: 18\n' },
      { name: 'Todo números', stdin: '1 2 3\n', expected: 'Suma: 6\n' },
      { name: 'Nada numérico', stdin: 'a b\n', expected: 'Ignorada: a\nIgnorada: b\nSuma: 0\n' },
      { name: 'Negativos', stdin: '-4 10 3.5\n', expected: 'Ignorada: 3.5\nSuma: 6\n' },
    ],
  },
  {
    id: 'trycatch-2',
    type: 'code',
    title: 'Pedir hasta que sea un número',
    prompt:
      'Completa el método `leerEntero`: debe leer con `nextInt()` y, si el usuario escribe algo que no es un número, mostrar `No válido: ` seguido de lo que escribió y volver a intentarlo hasta conseguir un entero.\n\nPara la entrada `tres 3,5 3`:\n\n```text\nNo válido: tres\nNo válido: 3,5\nHas escrito 3\n```',
    starter: java`
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = leerEntero(teclado);
        System.out.println("Has escrito " + n);
    }

    static int leerEntero(Scanner teclado) {
        // Completa
        return teclado.nextInt();
    }
}
`,
    hint: 'Un bucle `while (true)` con un `try { return teclado.nextInt(); }` y un `catch (InputMismatchException e)` que haga `System.out.println("No válido: " + teclado.next());`',
    solution: java`
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = leerEntero(teclado);
        System.out.println("Has escrito " + n);
    }

    static int leerEntero(Scanner teclado) {
        while (true) {
            try {
                return teclado.nextInt();
            } catch (InputMismatchException e) {
                System.out.println("No válido: " + teclado.next());
            }
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*InputMismatchException\\b', message: 'Captura `InputMismatchException`.' }],
    tests: [
      { name: 'Dos intentos fallidos', stdin: 'tres 3,5 3\n', expected: 'No válido: tres\nNo válido: 3,5\nHas escrito 3\n' },
      { name: 'A la primera', stdin: '42\n', expected: 'Has escrito 42\n' },
      { name: 'Negativo tras error', stdin: 'menos -7\n', expected: 'No válido: menos\nHas escrito -7\n' },
    ],
  },
  {
    id: 'trycatch-3',
    type: 'code',
    title: 'Cada error, su mensaje',
    prompt:
      'El programa lee pares de valores: un texto con una **posición** y un texto con un **divisor**. Para cada par, muestra `tabla[posición] / divisor`. Añade los `catch` necesarios para mostrar:\n\n- `Formato incorrecto` si alguno no es un número.\n- `Posición inexistente` si la posición está fuera de la tabla.\n- `División entre cero` si el divisor es 0.\n\nEl `main` lee cuántos pares hay y los pares.\n\nPara la entrada `4 1 5 9 2 x 3 0 0`:\n\n```text\n4\nPosición inexistente\nFormato incorrecto\nDivisión entre cero\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] tabla = { 10, 20, 30 };
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            String pos = teclado.next();
            String div = teclado.next();
            int p = Integer.parseInt(pos);
            int d = Integer.parseInt(div);
            System.out.println(tabla[p] / d);
        }
    }
}
`,
    hint: 'Envuelve las tres líneas del cálculo en un `try` y añade tres `catch`: `NumberFormatException`, `ArrayIndexOutOfBoundsException` y `ArithmeticException`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] tabla = { 10, 20, 30 };
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            String pos = teclado.next();
            String div = teclado.next();
            try {
                int p = Integer.parseInt(pos);
                int d = Integer.parseInt(div);
                System.out.println(tabla[p] / d);
            } catch (NumberFormatException e) {
                System.out.println("Formato incorrecto");
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("Posición inexistente");
            } catch (ArithmeticException e) {
                System.out.println("División entre cero");
            }
        }
    }
}
`,
    require: [
      { pattern: 'catch\\s*\\([^)]*NumberFormatException', message: 'Captura `NumberFormatException`.' },
      { pattern: 'catch\\s*\\([^)]*ArrayIndexOutOfBoundsException', message: 'Captura `ArrayIndexOutOfBoundsException`.' },
      { pattern: 'catch\\s*\\([^)]*ArithmeticException', message: 'Captura `ArithmeticException`.' },
    ],
    tests: [
      { name: 'Un caso de cada', stdin: '4 1 5 9 2 x 3 0 0\n', expected: '4\nPosición inexistente\nFormato incorrecto\nDivisión entre cero\n' },
      { name: 'Todo bien', stdin: '2 0 10 2 -3\n', expected: '1\n-10\n' },
      { name: 'Posición negativa', stdin: '1 -1 1\n', expected: 'Posición inexistente\n' },
    ],
  },
  {
    id: 'trycatch-4',
    type: 'code',
    title: 'Pase lo que pase',
    prompt:
      'Añade un bloque **`finally`** al método `procesar` que imprima `Procesado: ` seguido del texto, tanto si la conversión funciona como si no.\n\nPara la entrada `8 ocho`:\n\n```text\n16\nProcesado: 8\nError: ocho\nProcesado: ocho\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        procesar(teclado.next());
        procesar(teclado.next());
    }

    static void procesar(String texto) {
        try {
            System.out.println(Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Error: " + texto);
        }
    }
}
`,
    hint: '`finally { System.out.println("Procesado: " + texto); }` justo después del `catch`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        procesar(teclado.next());
        procesar(teclado.next());
    }

    static void procesar(String texto) {
        try {
            System.out.println(Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Error: " + texto);
        } finally {
            System.out.println("Procesado: " + texto);
        }
    }
}
`,
    require: [{ pattern: '\\bfinally\\s*\\{', message: 'Añade un bloque `finally`.' }],
    tests: [
      { name: 'Uno bien y otro mal', stdin: '8 ocho\n', expected: '16\nProcesado: 8\nError: ocho\nProcesado: ocho\n' },
      { name: 'Los dos mal', stdin: 'a b\n', expected: 'Error: a\nProcesado: a\nError: b\nProcesado: b\n' },
    ],
  },
  {
    id: 'trycatch-5',
    type: 'quiz',
    title: 'Qué se imprime',
    prompt: '¿Qué imprime este código?\n\n```java\ntry {\n    System.out.print("A");\n    int x = 5 / 0;\n    System.out.print("B");\n} catch (ArithmeticException e) {\n    System.out.print("C");\n} finally {\n    System.out.print("D");\n}\nSystem.out.print("E");\n```',
    options: ['`ABCDE`', '`ACDE`', '`ACD`', '`ABDE`'],
    answer: 1,
    explanation: 'Se imprime A; la división lanza la excepción y B se salta; se ejecuta el catch (C), el finally (D) y el programa continúa (E).',
  },
  {
    id: 'trycatch-6',
    type: 'quiz',
    title: 'El catch vacío',
    prompt: '¿Por qué es mala práctica escribir `catch (Exception e) { }` sin nada dentro?',
    options: [
      'Porque no compila',
      'Porque hace el programa más lento',
      'Porque oculta el error: el programa sigue con datos incorrectos y nadie se entera',
      'Porque `Exception` no se puede capturar',
    ],
    answer: 2,
    explanation: 'Convierte un error visible en uno invisible. Si se captura una excepción, hay que hacer algo con ella.',
  },
];
