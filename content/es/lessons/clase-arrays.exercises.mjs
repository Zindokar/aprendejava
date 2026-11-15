import { java } from '../../_helpers.mjs';

const leerArray = java`
import java.util.Arrays;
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

const cabecera = `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] datos = new int[teclado.nextInt()];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = teclado.nextInt();
        }
`;

export default [
  {
    id: 'clasearrays-1',
    type: 'code',
    title: 'Imprimir como es debido',
    prompt:
      'El programa ya lee el array `datos`. Imprímelo con `Arrays.toString`, ordénalo con `Arrays.sort` y vuelve a imprimirlo.\n\nPara la entrada:\n\n```text\n4\n8 3 5 1\n```\n\nla salida es:\n\n```text\n[8, 3, 5, 1]\n[1, 3, 5, 8]\n```',
    starter: leerArray,
    hint: 'Tres líneas: `System.out.println(Arrays.toString(datos));`, `Arrays.sort(datos);` y otra vez el `println`.',
    solution: `${cabecera}        System.out.println(Arrays.toString(datos));
        Arrays.sort(datos);
        System.out.println(Arrays.toString(datos));
    }
}
`,
    require: [
      { pattern: 'Arrays\\s*\\.\\s*toString', message: 'Usa `Arrays.toString`.' },
      { pattern: 'Arrays\\s*\\.\\s*sort', message: 'Usa `Arrays.sort`.' },
    ],
    tests: [
      { name: 'Cuatro números', stdin: '4\n8 3 5 1\n', expected: '[8, 3, 5, 1]\n[1, 3, 5, 8]\n' },
      { name: 'Un número', stdin: '1\n4\n', expected: '[4]\n[4]\n' },
    ],
  },
  {
    id: 'clasearrays-2',
    type: 'code',
    title: 'Ordenar sin perder el original',
    prompt:
      'El programa quiere mostrar los datos **ordenados** y después **tal como llegaron**, pero `ordenado = datos` no crea una copia y al ordenar se estropea el original. Arréglalo con `Arrays.copyOf`.\n\nPara la entrada:\n\n```text\n4\n8 3 5 1\n```\n\nla salida es:\n\n```text\nOrdenado: [1, 3, 5, 8]\nOriginal: [8, 3, 5, 1]\n```',
    starter: `${cabecera}
        int[] ordenado = datos;
        Arrays.sort(ordenado);

        System.out.println("Ordenado: " + Arrays.toString(ordenado));
        System.out.println("Original: " + Arrays.toString(datos));
    }
}
`,
    hint: '`int[] ordenado = Arrays.copyOf(datos, datos.length);`',
    solution: `${cabecera}
        int[] ordenado = Arrays.copyOf(datos, datos.length);
        Arrays.sort(ordenado);

        System.out.println("Ordenado: " + Arrays.toString(ordenado));
        System.out.println("Original: " + Arrays.toString(datos));
    }
}
`,
    require: [{ pattern: 'Arrays\\s*\\.\\s*copyOf|\\.\\s*clone\\s*\\(', message: 'Crea una copia con `Arrays.copyOf` (o `clone`).' }],
    tests: [
      { name: 'El original se conserva', stdin: '4\n8 3 5 1\n', expected: 'Ordenado: [1, 3, 5, 8]\nOriginal: [8, 3, 5, 1]\n' },
      { name: 'Otro caso', stdin: '3\n2 9 4\n', expected: 'Ordenado: [2, 4, 9]\nOriginal: [2, 9, 4]\n' },
    ],
  },
  {
    id: 'clasearrays-3',
    type: 'code',
    title: 'Hacer sitio',
    prompt:
      'El programa lee el array `datos` y, después, un número más. Crea un array con **una posición más** que contenga los datos anteriores y, al final, el número nuevo. Imprímelo.\n\nPara la entrada:\n\n```text\n3\n10 20 30\n40\n```\n\nla salida es:\n\n```text\n[10, 20, 30, 40]\n```',
    starter: `${cabecera}        int nuevo = teclado.nextInt();

    }
}
`,
    hint: '`datos = Arrays.copyOf(datos, datos.length + 1);` y después guarda `nuevo` en la última posición.',
    solution: `${cabecera}        int nuevo = teclado.nextInt();
        datos = Arrays.copyOf(datos, datos.length + 1);
        datos[datos.length - 1] = nuevo;
        System.out.println(Arrays.toString(datos));
    }
}
`,
    tests: [
      { name: 'Añadir a tres', stdin: '3\n10 20 30\n40\n', expected: '[10, 20, 30, 40]\n' },
      { name: 'Añadir a uno', stdin: '1\n5\n6\n', expected: '[5, 6]\n' },
    ],
  },
  {
    id: 'clasearrays-4',
    type: 'code',
    title: '¿Son iguales?',
    prompt:
      'La entrada contiene dos arrays, cada uno precedido de su tamaño. Indica si tienen **el mismo contenido**.\n\nPara la entrada:\n\n```text\n3\n1 2 3\n3\n1 2 3\n```\n\nla salida es:\n\n```text\nIguales\n```\n\nEn caso contrario imprime `Distintos`.',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] a = new int[teclado.nextInt()];
        for (int i = 0; i < a.length; i++) {
            a[i] = teclado.nextInt();
        }
        int[] b = new int[teclado.nextInt()];
        for (int i = 0; i < b.length; i++) {
            b[i] = teclado.nextInt();
        }

    }
}
`,
    hint: '`a == b` compara referencias. Usa `Arrays.equals(a, b)`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] a = new int[teclado.nextInt()];
        for (int i = 0; i < a.length; i++) {
            a[i] = teclado.nextInt();
        }
        int[] b = new int[teclado.nextInt()];
        for (int i = 0; i < b.length; i++) {
            b[i] = teclado.nextInt();
        }
        System.out.println(Arrays.equals(a, b) ? "Iguales" : "Distintos");
    }
}
`,
    tests: [
      { name: 'Mismo contenido', stdin: '3\n1 2 3\n3\n1 2 3\n', expected: 'Iguales\n' },
      { name: 'Distinto orden', stdin: '3\n1 2 3\n3\n3 2 1\n', expected: 'Distintos\n' },
      { name: 'Distinto tamaño', stdin: '2\n1 2\n3\n1 2 3\n', expected: 'Distintos\n' },
    ],
  },
  {
    id: 'clasearrays-5',
    type: 'quiz',
    title: 'Copia o alias',
    prompt: '¿Qué imprime este código?\n\n```java\nint[] a = {1, 2, 3};\nint[] b = Arrays.copyOf(a, a.length);\nb[0] = 50;\nSystem.out.println(a[0]);\n```',
    options: ['`50`', '`1`', '`0`', 'Lanza una excepción'],
    answer: 1,
    explanation: '`copyOf` crea un array nuevo e independiente: modificar la copia no afecta al original.',
  },
  {
    id: 'clasearrays-6',
    type: 'quiz',
    title: 'Ampliar con copyOf',
    prompt: '¿Qué contiene `b` tras `int[] b = Arrays.copyOf(new int[] {4, 5}, 4);`?',
    options: ['`[4, 5]`', '`[4, 5, 0, 0]`', '`[4, 5, 4, 5]`', 'Da error porque 4 es mayor que el tamaño'],
    answer: 1,
    explanation: 'Si el tamaño pedido es mayor, las posiciones nuevas se rellenan con el valor por defecto del tipo (0 para `int`).',
  },
];
