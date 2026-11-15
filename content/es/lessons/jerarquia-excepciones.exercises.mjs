import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jerarquia-1',
    type: 'code',
    title: 'El orden importa',
    prompt:
      'Este programa no compila porque el `catch` general está antes que el concreto. Reordénalos para que compile y muestre un mensaje distinto según el caso.\n\nPara la entrada `x 0`:\n\n```text\nNo es un número\nOtro error: ArithmeticException\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        for (int i = 0; i < 2; i++) {
            String texto = teclado.next();
            try {
                System.out.println(100 / Integer.parseInt(texto));
            } catch (Exception e) {
                System.out.println("Otro error: " + e.getClass().getSimpleName());
            } catch (NumberFormatException e) {
                System.out.println("No es un número");
            }
        }
    }
}
`,
    hint: 'Pon primero `catch (NumberFormatException e)` y después `catch (Exception e)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        for (int i = 0; i < 2; i++) {
            String texto = teclado.next();
            try {
                System.out.println(100 / Integer.parseInt(texto));
            } catch (NumberFormatException e) {
                System.out.println("No es un número");
            } catch (Exception e) {
                System.out.println("Otro error: " + e.getClass().getSimpleName());
            }
        }
    }
}
`,
    tests: [
      { name: 'Formato y división', stdin: 'x 0\n', expected: 'No es un número\nOtro error: ArithmeticException\n' },
      { name: 'Todo bien', stdin: '4 -50\n', expected: '25\n-2\n' },
    ],
  },
  {
    id: 'jerarquia-2',
    type: 'code',
    title: 'Una excepción checked',
    prompt:
      'El método `esperar` usa `Thread.sleep`, que lanza la excepción **checked** `InterruptedException`, y por eso el programa no compila. Captúrala dentro de `esperar`; si se produce, imprime `Interrumpido`.\n\n```text\nPreparados\nListos\nYa\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Preparados");
        esperar(100);
        System.out.println("Listos");
        esperar(100);
        System.out.println("Ya");
    }

    static void esperar(int milisegundos) {
        Thread.sleep(milisegundos);
    }
}
`,
    hint: '`try { Thread.sleep(milisegundos); } catch (InterruptedException e) { System.out.println("Interrumpido"); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Preparados");
        esperar(100);
        System.out.println("Listos");
        esperar(100);
        System.out.println("Ya");
    }

    static void esperar(int milisegundos) {
        try {
            Thread.sleep(milisegundos);
        } catch (InterruptedException e) {
            System.out.println("Interrumpido");
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*InterruptedException\\b', message: 'Captura `InterruptedException`.' }],
    tests: [{ name: 'Compila y espera', expected: 'Preparados\nListos\nYa\n' }],
  },
  {
    id: 'jerarquia-3',
    type: 'code',
    title: 'Un catch para la familia',
    prompt:
      'El método `valorEn` puede fallar de dos formas: con `StringIndexOutOfBoundsException` (posición fuera del texto) o con `ArrayIndexOutOfBoundsException` (posición fuera del array). Las dos heredan de **`IndexOutOfBoundsException`**. Captúralas con **un solo `catch`** de esa superclase y devuelve `-1`.\n\nEl `main` lee un texto y una posición.\n\nPara la entrada `hola 7`:\n\n```text\n-1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        int posicion = teclado.nextInt();
        System.out.println(valorEn(texto, posicion));
    }

    static int valorEn(String texto, int posicion) {
        int[] pesos = { 1, 2, 3, 4, 5 };
        char c = texto.charAt(posicion);
        return pesos[posicion] * c;
    }
}
`,
    hint: 'Envuelve el cuerpo en `try { ... } catch (IndexOutOfBoundsException e) { return -1; }`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        int posicion = teclado.nextInt();
        System.out.println(valorEn(texto, posicion));
    }

    static int valorEn(String texto, int posicion) {
        int[] pesos = { 1, 2, 3, 4, 5 };
        try {
            char c = texto.charAt(posicion);
            return pesos[posicion] * c;
        } catch (IndexOutOfBoundsException e) {
            return -1;
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*IndexOutOfBoundsException\\b', message: 'Captura la superclase `IndexOutOfBoundsException`.' }],
    forbid: [{ pattern: 'catch\\s*\\([^)]*(String|Array)IndexOutOfBoundsException', message: 'Usa un único `catch` de la superclase, no las subclases.' }],
    tests: [
      { name: 'Fuera del texto', stdin: 'hola 7\n', expected: '-1\n' },
      { name: 'Fuera del array', stdin: 'abcdefgh 6\n', expected: '-1\n' },
      { name: 'Válida', stdin: 'abc 1\n', expected: '196\n' },
    ],
  },
  {
    id: 'jerarquia-4',
    type: 'quiz',
    title: 'Checked o unchecked',
    prompt: '¿Cuál de estas excepciones es **checked** (el compilador obliga a tratarla)?',
    options: ['`NullPointerException`', '`IOException`', '`ArithmeticException`', '`NumberFormatException`'],
    answer: 1,
    explanation: '`IOException` hereda de `Exception` pero no de `RuntimeException`. Las otras tres son subclases de `RuntimeException`.',
  },
  {
    id: 'jerarquia-5',
    type: 'quiz',
    title: 'Qué captura',
    prompt: '¿Cuál de estas excepciones **no** captura un `catch (RuntimeException e)`?',
    options: ['`ClassCastException`', '`IllegalArgumentException`', '`InterruptedException`', '`ArrayIndexOutOfBoundsException`'],
    answer: 2,
    explanation: '`InterruptedException` hereda directamente de `Exception`: es checked y no forma parte de la rama `RuntimeException`.',
  },
  {
    id: 'jerarquia-6',
    type: 'quiz',
    title: 'Para qué sirven las checked',
    prompt: '¿Por qué Java obliga a tratar las excepciones checked y no las unchecked?',
    options: [
      'Porque las checked son más graves que los `Error`',
      'Porque las checked representan problemas externos que pueden ocurrir aunque el código sea correcto',
      'Porque las unchecked no se pueden capturar',
      'Por compatibilidad con versiones antiguas, sin ningún motivo de diseño',
    ],
    answer: 1,
    explanation: 'Un fichero que no existe o una red caída no dependen de ti; un índice mal calculado sí, y lo que toca es corregirlo.',
  },
];
