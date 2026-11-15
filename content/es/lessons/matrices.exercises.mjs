import { java } from '../../_helpers.mjs';

const leerMatriz = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int filas = teclado.nextInt();
        int columnas = teclado.nextInt();
        int[][] m = new int[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                m[f][c] = teclado.nextInt();
            }
        }

    }
}
`;

const leer = `
        Scanner teclado = new Scanner(System.in);
        int filas = teclado.nextInt();
        int columnas = teclado.nextInt();
        int[][] m = new int[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                m[f][c] = teclado.nextInt();
            }
        }
`;

export default [
  {
    id: 'matrices-1',
    type: 'code',
    title: 'La suma de todo',
    prompt:
      'El programa ya lee una matriz `m` (primero el número de filas y de columnas, después los valores). Calcula e imprime la **suma de todos** sus elementos.\n\nPara la entrada:\n\n```text\n2 3\n1 2 3\n4 5 6\n```\n\nla salida es:\n\n```text\nSuma: 21\n```',
    starter: leerMatriz,
    hint: 'Dos bucles anidados y un acumulador declarado **antes** de los dos.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${leer}
        int suma = 0;
        for (int f = 0; f < m.length; f++) {
            for (int c = 0; c < m[f].length; c++) {
                suma += m[f][c];
            }
        }
        System.out.println("Suma: " + suma);
    }
}
`,
    tests: [
      { name: 'Matriz 2 x 3', stdin: '2 3\n1 2 3\n4 5 6\n', expected: 'Suma: 21\n' },
      { name: 'Matriz 1 x 1', stdin: '1 1\n7\n', expected: 'Suma: 7\n' },
      { name: 'Con negativos', stdin: '2 2\n-1 -2\n3 4\n', expected: 'Suma: 4\n' },
    ],
  },
  {
    id: 'matrices-2',
    type: 'code',
    title: 'Suma de cada fila',
    prompt:
      'El programa ya lee la matriz `m`. Imprime la suma de **cada fila**, una por línea.\n\nPara la entrada:\n\n```text\n3 2\n1 2\n3 4\n5 6\n```\n\nla salida es:\n\n```text\nFila 0: 3\nFila 1: 7\nFila 2: 11\n```',
    starter: leerMatriz,
    hint: 'El acumulador se declara **dentro** del bucle de filas, para que empiece en 0 en cada una.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${leer}
        for (int f = 0; f < m.length; f++) {
            int suma = 0;
            for (int c = 0; c < m[f].length; c++) {
                suma += m[f][c];
            }
            System.out.println("Fila " + f + ": " + suma);
        }
    }
}
`,
    tests: [
      { name: 'Matriz 3 x 2', stdin: '3 2\n1 2\n3 4\n5 6\n', expected: 'Fila 0: 3\nFila 1: 7\nFila 2: 11\n' },
      { name: 'Una fila', stdin: '1 4\n5 5 5 5\n', expected: 'Fila 0: 20\n' },
    ],
  },
  {
    id: 'matrices-3',
    type: 'code',
    title: 'Suma de cada columna',
    prompt:
      'El programa ya lee la matriz `m`. Imprime la suma de **cada columna**, una por línea.\n\nPara la entrada:\n\n```text\n3 2\n1 2\n3 4\n5 6\n```\n\nla salida es:\n\n```text\nColumna 0: 9\nColumna 1: 12\n```',
    starter: leerMatriz,
    hint: 'Intercambia los bucles: el exterior recorre las columnas y el interior, las filas. El acceso sigue siendo `m[f][c]`.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${leer}
        for (int c = 0; c < columnas; c++) {
            int suma = 0;
            for (int f = 0; f < filas; f++) {
                suma += m[f][c];
            }
            System.out.println("Columna " + c + ": " + suma);
        }
    }
}
`,
    tests: [
      { name: 'Matriz 3 x 2', stdin: '3 2\n1 2\n3 4\n5 6\n', expected: 'Columna 0: 9\nColumna 1: 12\n' },
      { name: 'Una columna', stdin: '3 1\n4\n5\n6\n', expected: 'Columna 0: 15\n' },
      { name: 'Matriz 2 x 3', stdin: '2 3\n1 2 3\n4 5 6\n', expected: 'Columna 0: 5\nColumna 1: 7\nColumna 2: 9\n' },
    ],
  },
  {
    id: 'matrices-4',
    type: 'code',
    title: 'La matriz identidad',
    prompt:
      'Lee un entero `n`, crea una matriz de `n` × `n` con **unos en la diagonal principal** y ceros en el resto, e imprímela con los valores separados por un espacio.\n\nPara la entrada `3`:\n\n```text\n1 0 0\n0 1 0\n0 0 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Al crear `new int[n][n]` todo vale 0. Solo hay que poner `m[i][i] = 1;` con un bucle y después imprimir con dos bucles.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int[][] m = new int[n][n];
        for (int i = 0; i < n; i++) {
            m[i][i] = 1;
        }
        for (int f = 0; f < n; f++) {
            for (int c = 0; c < n; c++) {
                System.out.print(m[f][c] + " ");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: 'new\\s+int\\s*\\[[^\\]]*\\]\\s*\\[', message: 'Crea una matriz con `new int[n][n]`.' }],
    tests: [
      { name: '3 x 3', stdin: '3\n', expected: '1 0 0\n0 1 0\n0 0 1\n' },
      { name: '1 x 1', stdin: '1\n', expected: '1\n' },
      { name: '4 x 4', stdin: '4\n', expected: '1 0 0 0\n0 1 0 0\n0 0 1 0\n0 0 0 1\n' },
    ],
  },
  {
    id: 'matrices-5',
    type: 'quiz',
    title: 'Dos longitudes',
    prompt: 'Dada `int[][] m = new int[4][7];`, ¿cuánto valen `m.length` y `m[0].length`?',
    options: ['`7` y `4`', '`4` y `7`', '`28` y `7`', '`4` y `4`'],
    answer: 1,
    explanation: '`m.length` es el número de filas (4) y `m[0].length`, la longitud de la primera fila, es decir, el número de columnas (7).',
  },
  {
    id: 'matrices-6',
    type: 'quiz',
    title: 'Fila y columna',
    prompt: '¿Qué imprime este código?\n\n```java\nint[][] m = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\nSystem.out.println(m[1][0] + m[0][2]);\n```',
    options: ['`5`', '`7`', '`9`', '`6`'],
    answer: 1,
    explanation: '`m[1][0]` es la fila 1, columna 0 (el 4) y `m[0][2]` es la fila 0, columna 2 (el 3). Suman 7.',
  },
];
