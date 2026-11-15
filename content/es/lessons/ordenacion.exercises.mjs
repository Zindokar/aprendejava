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

        // Ordena aquí el array

        for (int d : datos) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`;

export default [
  {
    id: 'ordenacion-1',
    type: 'code',
    title: 'Intercambiar los extremos',
    prompt:
      'El programa lee un array. Intercambia su **primer** elemento con el **último** (sirve para cualquier tamaño) e imprime el resultado.\n\nPara la entrada:\n\n```text\n5\n1 2 3 4 5\n```\n\nla salida es:\n\n```text\n5 2 3 4 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }

        // Intercambia aquí el primero y el último

        for (int d : datos) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    hint: 'Tres pasos con una variable auxiliar: `int aux = datos[0];`, `datos[0] = datos[datos.length - 1];`, `datos[datos.length - 1] = aux;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }

        int aux = datos[0];
        datos[0] = datos[datos.length - 1];
        datos[datos.length - 1] = aux;

        for (int d : datos) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    tests: [
      { name: 'Cinco elementos', stdin: '5\n1 2 3 4 5\n', expected: '5 2 3 4 1\n' },
      { name: 'Dos elementos', stdin: '2\n7 9\n', expected: '9 7\n' },
      { name: 'Un elemento', stdin: '1\n4\n', expected: '4\n' },
    ],
  },
  {
    id: 'ordenacion-2',
    type: 'code',
    title: 'Tu propia burbuja',
    prompt:
      'Ordena el array de **menor a mayor** escribiendo tú el algoritmo (burbuja o selección), **sin usar** `Arrays.sort`.\n\nPara la entrada:\n\n```text\n6\n5 2 8 1 9 3\n```\n\nla salida es:\n\n```text\n1 2 3 5 8 9\n```',
    starter: leerArray,
    hint: 'Dos bucles anidados. En la burbuja, el interior va de 0 a `length - 1 - pasada` y compara `datos[i]` con `datos[i + 1]`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }

        for (int pasada = 0; pasada < datos.length - 1; pasada++) {
            for (int i = 0; i < datos.length - 1 - pasada; i++) {
                if (datos[i] > datos[i + 1]) {
                    int aux = datos[i];
                    datos[i] = datos[i + 1];
                    datos[i + 1] = aux;
                }
            }
        }

        for (int d : datos) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*(sort|parallelSort)|\\.\\s*sorted\\s*\\(|Collections', message: 'Escribe tú el algoritmo, sin `Arrays.sort`.' }],
    tests: [
      { name: 'Seis números', stdin: '6\n5 2 8 1 9 3\n', expected: '1 2 3 5 8 9\n' },
      { name: 'Ya ordenado', stdin: '4\n1 2 3 4\n', expected: '1 2 3 4\n' },
      { name: 'Al revés y con repetidos', stdin: '5\n9 7 7 3 -1\n', expected: '-1 3 7 7 9\n' },
      { name: 'Un elemento', stdin: '1\n5\n', expected: '5\n' },
    ],
  },
  {
    id: 'ordenacion-3',
    type: 'code',
    title: 'De mayor a menor',
    prompt:
      'Ordena el array de **mayor a menor**, también sin `Arrays.sort`.\n\nPara la entrada:\n\n```text\n5\n4 9 1 7 3\n```\n\nla salida es:\n\n```text\n9 7 4 3 1\n```',
    starter: leerArray,
    hint: 'Es el mismo algoritmo con la comparación invertida: intercambia cuando el de la izquierda sea **menor** que el de la derecha.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }

        for (int i = 0; i < datos.length - 1; i++) {
            int posMaximo = i;
            for (int j = i + 1; j < datos.length; j++) {
                if (datos[j] > datos[posMaximo]) {
                    posMaximo = j;
                }
            }
            int aux = datos[i];
            datos[i] = datos[posMaximo];
            datos[posMaximo] = aux;
        }

        for (int d : datos) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*(sort|parallelSort)|\\.\\s*sorted\\s*\\(|Collections', message: 'Escribe tú el algoritmo, sin `Arrays.sort`.' }],
    tests: [
      { name: 'Cinco números', stdin: '5\n4 9 1 7 3\n', expected: '9 7 4 3 1\n' },
      { name: 'Con repetidos', stdin: '4\n2 2 5 1\n', expected: '5 2 2 1\n' },
      { name: 'Ya en orden descendente', stdin: '3\n3 2 1\n', expected: '3 2 1\n' },
    ],
  },
  {
    id: 'ordenacion-4',
    type: 'code',
    title: 'El podio',
    prompt:
      'La entrada son las puntuaciones de una competición (al menos tres). Ordénalas con `Arrays.sort` e imprime las **tres mejores**, de mayor a menor.\n\nPara la entrada:\n\n```text\n6\n72 95 60 88 91 79\n```\n\nla salida es:\n\n```text\nOro: 95\nPlata: 91\nBronce: 88\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] puntos = new int[teclado.nextInt()];
        for (int i = 0; i < puntos.length; i++) {
            puntos[i] = teclado.nextInt();
        }

    }
}
`,
    hint: '`Arrays.sort(puntos)` ordena de menor a mayor: las tres mejores quedan en las tres **últimas** posiciones.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] puntos = new int[teclado.nextInt()];
        for (int i = 0; i < puntos.length; i++) {
            puntos[i] = teclado.nextInt();
        }
        Arrays.sort(puntos);
        int n = puntos.length;
        System.out.println("Oro: " + puntos[n - 1]);
        System.out.println("Plata: " + puntos[n - 2]);
        System.out.println("Bronce: " + puntos[n - 3]);
    }
}
`,
    require: [{ pattern: 'Arrays\\s*\\.\\s*sort', message: 'Ordena con `Arrays.sort`.' }],
    tests: [
      { name: 'Seis participantes', stdin: '6\n72 95 60 88 91 79\n', expected: 'Oro: 95\nPlata: 91\nBronce: 88\n' },
      { name: 'Solo tres', stdin: '3\n10 30 20\n', expected: 'Oro: 30\nPlata: 20\nBronce: 10\n' },
    ],
  },
  {
    id: 'ordenacion-5',
    type: 'quiz',
    title: 'Una pasada de burbuja',
    prompt: 'Tras **una sola pasada** completa de la burbuja (ordenando de menor a mayor) sobre `{4, 1, 3, 9, 2}`, ¿cómo queda el array?',
    options: ['`1 3 4 2 9`', '`1 2 3 4 9`', '`1 4 3 2 9`', '`4 1 3 2 9`'],
    answer: 0,
    explanation: 'Comparaciones: 4-1 (cambia) → 1 4 3 9 2; 4-3 (cambia) → 1 3 4 9 2; 4-9 (no); 9-2 (cambia) → 1 3 4 2 9. El mayor queda al final.',
  },
  {
    id: 'ordenacion-6',
    type: 'quiz',
    title: 'Arrays.sort',
    prompt: '¿Qué hace `Arrays.sort(datos);`?',
    options: [
      'Devuelve una copia ordenada y deja `datos` como estaba',
      'Ordena el propio array `datos`, de menor a mayor',
      'Ordena el array de mayor a menor',
      'Solo comprueba si el array está ordenado',
    ],
    answer: 1,
    explanation: 'Ordena *en el sitio*: modifica el array que recibe y no devuelve nada.',
  },
];
