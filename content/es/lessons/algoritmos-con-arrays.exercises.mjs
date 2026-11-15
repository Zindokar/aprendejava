import { java } from '../../_helpers.mjs';

const leerArray = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }

    }
}
`;

export default [
  {
    id: 'algoritmos-1',
    type: 'code',
    title: 'Suma y media',
    prompt:
      'El programa ya lee el array `datos` (primero la cantidad y después los valores). Calcula e imprime su **suma** y su **media** con dos decimales.\n\nPara la entrada:\n\n```text\n4\n5 6 8 7\n```\n\nla salida es:\n\n```text\nSuma: 26\nMedia: 6,50\n```',
    starter: leerArray,
    hint: 'Un acumulador en un for-each y después `(double) suma / datos.length`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
        int suma = 0;
        for (int d : datos) {
            suma += d;
        }
        System.out.println("Suma: " + suma);
        System.out.printf("Media: %.2f%n", (double) suma / datos.length);
    }
}
`,
    tests: [
      { name: 'Cuatro valores', stdin: '4\n5 6 8 7\n', expected: 'Suma: 26\nMedia: 6,50\n' },
      { name: 'Un valor', stdin: '1\n9\n', expected: 'Suma: 9\nMedia: 9,00\n' },
      { name: 'Con negativos', stdin: '3\n-3 4 0\n', expected: 'Suma: 1\nMedia: 0,33\n' },
    ],
  },
  {
    id: 'algoritmos-2',
    type: 'code',
    title: 'El máximo y su posición',
    prompt:
      'El programa ya lee el array `datos`. Imprime el **valor máximo** y la **posición** (índice) en la que aparece por primera vez.\n\nPara la entrada:\n\n```text\n5\n4 9 2 9 7\n```\n\nla salida es:\n\n```text\nMáximo: 9\nPosición: 1\n```',
    starter: leerArray,
    hint: 'Guarda el índice del candidato, empezando en 0, y cámbialo solo cuando encuentres un valor **estrictamente mayor**.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
        int pos = 0;
        for (int i = 1; i < datos.length; i++) {
            if (datos[i] > datos[pos]) {
                pos = i;
            }
        }
        System.out.println("Máximo: " + datos[pos]);
        System.out.println("Posición: " + pos);
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.|\\.\\s*stream\\s*\\(', message: 'Resuélvelo con un bucle, sin la clase `Arrays` ni streams.' }],
    tests: [
      { name: 'Máximo repetido', stdin: '5\n4 9 2 9 7\n', expected: 'Máximo: 9\nPosición: 1\n' },
      { name: 'Todos negativos', stdin: '3\n-5 -2 -9\n', expected: 'Máximo: -2\nPosición: 1\n' },
      { name: 'Al final', stdin: '4\n1 2 3 10\n', expected: 'Máximo: 10\nPosición: 3\n' },
    ],
  },
  {
    id: 'algoritmos-3',
    type: 'code',
    title: 'Búsqueda lineal',
    prompt:
      'Define el método `static int buscar(int[] datos, int buscado)`, que devuelve el **índice** de la primera aparición de `buscado` en el array, o `-1` si no está. El `main` lee el array y después el valor buscado.\n\nPara la entrada:\n\n```text\n5\n104 250 87 311 42\n311\n```\n\nla salida es:\n\n```text\nPosición: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
        int buscado = teclado.nextInt();

        System.out.println("Posición: " + buscar(datos, buscado));
    }

    // Define aquí el método buscar

}
`,
    hint: 'Dentro del bucle, `return i;` en cuanto lo encuentres. El `return -1;` va **después** del bucle, no en un `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
        int buscado = teclado.nextInt();

        System.out.println("Posición: " + buscar(datos, buscado));
    }

    static int buscar(int[] datos, int buscado) {
        for (int i = 0; i < datos.length; i++) {
            if (datos[i] == buscado) {
                return i;
            }
        }
        return -1;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+buscar\\s*\\(\\s*int\\s*\\[\\s*\\]\\s*\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int buscar(int[] datos, int buscado)`.' }],
    tests: [
      { name: 'Está en el array', stdin: '5\n104 250 87 311 42\n311\n', expected: 'Posición: 3\n' },
      { name: 'No está', stdin: '5\n104 250 87 311 42\n999\n', expected: 'Posición: -1\n' },
      { name: 'Es el primero', stdin: '3\n7 8 9\n7\n', expected: 'Posición: 0\n' },
      { name: 'Repetido: la primera aparición', stdin: '4\n5 3 5 3\n3\n', expected: 'Posición: 1\n' },
    ],
  },
  {
    id: 'algoritmos-4',
    type: 'code',
    title: '¿Está ordenado?',
    prompt:
      'El programa ya lee el array `datos`. Indica si sus elementos están en orden **creciente** (cada uno mayor o igual que el anterior).\n\nPara la entrada:\n\n```text\n5\n1 3 3 8 12\n```\n\nla salida es:\n\n```text\nOrdenado\n```\n\nEn caso contrario imprime `Desordenado`.',
    starter: leerArray,
    hint: 'Es un «¿todos cumplen?»: empieza con `boolean ordenado = true;` y compara cada elemento con el anterior, desde `i = 1`. Si alguno es menor, ponlo a `false`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
        boolean ordenado = true;
        for (int i = 1; i < datos.length; i++) {
            if (datos[i] < datos[i - 1]) {
                ordenado = false;
                break;
            }
        }
        System.out.println(ordenado ? "Ordenado" : "Desordenado");
    }
}
`,
    tests: [
      { name: 'Creciente con repetidos', stdin: '5\n1 3 3 8 12\n', expected: 'Ordenado\n' },
      { name: 'Desordenado al final', stdin: '4\n1 2 3 0\n', expected: 'Desordenado\n' },
      { name: 'Un solo elemento', stdin: '1\n5\n', expected: 'Ordenado\n' },
      { name: 'Decreciente', stdin: '3\n9 5 1\n', expected: 'Desordenado\n' },
    ],
  },
  {
    id: 'algoritmos-5',
    type: 'quiz',
    title: 'Cuándo vale la binaria',
    prompt: '¿Qué condición necesita la búsqueda binaria para funcionar?',
    options: ['Que el array no tenga elementos repetidos', 'Que el array esté ordenado', 'Que el array tenga un número par de elementos', 'Que el array sea de enteros'],
    answer: 1,
    explanation: 'La búsqueda binaria descarta la mitad del array en cada paso porque sabe a qué lado tiene que estar el valor. Eso solo es cierto si está ordenado.',
  },
  {
    id: 'algoritmos-6',
    type: 'quiz',
    title: 'El return mal colocado',
    prompt:
      '¿Qué devuelve `buscar(new int[] {4, 7, 9}, 9)` con este método?\n\n```java\nstatic int buscar(int[] datos, int buscado) {\n    for (int i = 0; i < datos.length; i++) {\n        if (datos[i] == buscado) {\n            return i;\n        } else {\n            return -1;\n        }\n    }\n    return -1;\n}\n```',
    options: ['`2`', '`-1`', '`0`', 'Lanza una excepción'],
    answer: 1,
    explanation: 'El `else` hace que el método devuelva -1 en la primera vuelta si el primer elemento no coincide: nunca llega a mirar los demás.',
  },
];
