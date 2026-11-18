import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'arrays-basico-1',
    type: 'code',
    title: 'Inicializar un array con incremento',
    prompt:
      'Completa el método `init(n, ini, inc)`: tiene que devolver un array de `n` enteros en el que el primero vale `ini` y cada uno de los siguientes vale **el anterior más `inc`**.\n\nEl `main` lee `n`, `ini` e `inc` y escribe el array. Para la entrada `5 3 2`:\n\n```text\n[3, 5, 7, 9, 11]\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static int[] init(int n, int ini, int inc) {
        int[] aux = new int[n]; // n será la longitud del array

        // Tu código aquí

        return aux;
    }

    // No hace falta tocar el main: lee n, ini e inc y escribe el array.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int ini = teclado.nextInt();
        int inc = teclado.nextInt();
        System.out.println(Arrays.toString(init(n, ini, inc)));
    }
}
`,
    hint: 'Pon `ini` en la posición 0. Después recorre el array desde la posición 1: cada elemento es `aux[c - 1] + inc`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static int[] init(int n, int ini, int inc) {
        // Declaramos un array, el que vamos a devolver
        int[] aux = new int[n]; // n será la longitud del array

        aux[0] = ini; // El primer valor tendrá ini

        for (int c = 1; c < aux.length; c++) {
            // El resto tendrá el incremento de inc,
            // por lo tanto el anterior + incremento
            aux[c] = aux[c - 1] + inc;
        }

        return aux; // Devolvemos el array
    }

    // No hace falta tocar el main: lee n, ini e inc y escribe el array.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int ini = teclado.nextInt();
        int inc = teclado.nextInt();
        System.out.println(Arrays.toString(init(n, ini, inc)));
    }
}
`,
    require: [{ pattern: '\\bfor\\b|\\bwhile\\b', message: 'Rellena el array con un bucle.' }],
    tests: [
      { name: 'Cinco números de 2 en 2', stdin: '5 3 2\n', expected: '[3, 5, 7, 9, 11]\n' },
      { name: 'Incremento negativo', stdin: '4 10 -3\n', expected: '[10, 7, 4, 1]\n' },
      { name: 'Un solo elemento', stdin: '1 7 100\n', expected: '[7]\n' },
      { name: 'Incremento cero', stdin: '3 0 0\n', expected: '[0, 0, 0]\n' },
    ],
  },
  {
    id: 'arrays-basico-2',
    type: 'code',
    title: 'Sumar las columnas de una matriz',
    prompt:
      'Completa el método `sum(mat)`: recibe una matriz de `float` y devuelve un array con **la suma de cada columna** (la posición 0, la suma de la columna 0; la 1, la de la columna 1...).\n\nEl `main` lee el número de filas y de columnas, después los valores fila a fila, y escribe el array. Para la entrada:\n\n```text\n2 3\n1 2 3\n4 5 6\n```\n\nla salida es:\n\n```text\n[5.0, 7.0, 9.0]\n```\n\nLos decimales de la entrada se escriben con coma (`1,5`).',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static float[] sum(float[][] mat) {
        // Una posición por cada columna de mat
        float[] aux = new float[mat[0].length];

        // Tu código aquí

        return aux;
    }

    // No hace falta tocar el main: lee la matriz y escribe las sumas.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int filas = teclado.nextInt();
        int columnas = teclado.nextInt();
        float[][] mat = new float[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                mat[f][c] = teclado.nextFloat();
            }
        }
        System.out.println(Arrays.toString(sum(mat)));
    }
}
`,
    hint: 'Recorre la matriz con dos bucles anidados (filas y columnas) y acumula cada valor en la posición de su columna: `aux[col] += mat[fila][col]`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    /*
     * aux será el array de retorno, el tamaño será tantas columnas tenga mat.
     * Sumamos cada posición de aux según la posición de mat, así cada vez que
     * aux empieza de 0, sumamos el valor anterior al de la nueva columna de mat
     * tantas filas tenga mat.
     */
    public static float[] sum(float[][] mat) {
        float[] aux = new float[mat[0].length];

        for (int fila = 0; fila < mat.length; fila++) {
            for (int col = 0; col < mat[fila].length; col++) {
                aux[col] += mat[fila][col];
            }
        }

        return aux;
    }

    // No hace falta tocar el main: lee la matriz y escribe las sumas.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int filas = teclado.nextInt();
        int columnas = teclado.nextInt();
        float[][] mat = new float[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                mat[f][c] = teclado.nextFloat();
            }
        }
        System.out.println(Arrays.toString(sum(mat)));
    }
}
`,
    tests: [
      { name: 'Matriz de 2 x 3', stdin: '2 3\n1 2 3\n4 5 6\n', expected: '[5.0, 7.0, 9.0]\n' },
      { name: 'Con decimales y negativos', stdin: '3 2\n1,5 2\n-1 0,25\n4 4\n', expected: '[4.5, 6.25]\n' },
      { name: 'Una sola fila', stdin: '1 4\n7 0 -2 3\n', expected: '[7.0, 0.0, -2.0, 3.0]\n' },
    ],
  },
  {
    id: 'arrays-basico-3',
    type: 'code',
    title: 'La media de un array',
    prompt:
      'Completa el método `mean(v)`: devuelve la **media** de los valores del array (su suma dividida entre cuántos hay), como `float`.\n\nEl `main` lee cuántos números hay y después los números. Para la entrada:\n\n```text\n4\n1 2 3 4\n```\n\nla salida es:\n\n```text\n2.5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static float mean(int[] v) {
        float media = 0;

        // Tu código aquí

        return media;
    }

    // No hace falta tocar el main: lee los números y escribe su media.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = teclado.nextInt();
        }
        System.out.println(mean(v));
    }
}
`,
    hint: 'Suma todos los valores con un `for (int cada : v)` y, al terminar, divide entre `v.length`. Como `media` es `float`, la división no pierde los decimales.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static float mean(int[] v) {
        float media = 0;

        // Sumamos todos los valores de v
        for (int cada : v) {
            media += cada;
        }

        // Dividimos por la cantidad de valores sumados
        media /= v.length;

        return media; // Devolvemos la media
    }

    // No hace falta tocar el main: lee los números y escribe su media.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = teclado.nextInt();
        }
        System.out.println(mean(v));
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*stream|IntStream|\\.average\\s*\\(', message: 'Calcula la media tú, sumando con un bucle.' }],
    tests: [
      { name: 'Media con decimales', stdin: '4\n1 2 3 4\n', expected: '2.5\n' },
      { name: 'Un solo número', stdin: '1\n5\n', expected: '5.0\n' },
      { name: 'Con negativos', stdin: '3\n-2 2 7\n', expected: '2.3333333\n' },
      { name: 'Cinco números', stdin: '5\n10 20 30 40 50\n', expected: '30.0\n' },
    ],
  },
  {
    id: 'arrays-basico-4',
    type: 'code',
    title: 'Contar múltiplos en una matriz',
    prompt:
      'El programa lee una matriz de enteros y después un valor entero. Completa el `main` para que **cuente cuántos elementos de la matriz son múltiplos de ese valor** y lo muestre.\n\nLa entrada empieza con el número de filas y de columnas, sigue con los valores fila a fila y termina con el valor. Para la entrada:\n\n```text\n2 3\n1 2 3\n4 5 6\n2\n```\n\nla salida es:\n\n```text\nEl número de elementos del array múltiplos del valor leído es: 3\n```\n\nRecuerda que el 0 es múltiplo de cualquier número.',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        // Se lee un array bidimensional de elementos de tipo int
        int filas = input.nextInt();
        int columnas = input.nextInt();
        int[][] myArray = new int[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                myArray[f][c] = input.nextInt();
            }
        }

        // Se lee un valor de tipo int
        int value = input.nextInt();

        // Se calcula cuántos elementos del array son múltiplos del valor leído
        int count = 0;

        // Tu código aquí

        System.out.println("El número de elementos del array múltiplos del valor leído es: " + count);
    }
}
`,
    hint: 'Un número es múltiplo de `value` si el resto de dividirlo entre `value` es 0: `numero % value == 0`. Recorre cada fila y, dentro, cada valor de la fila.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        // Se lee un array bidimensional de elementos de tipo int
        int filas = input.nextInt();
        int columnas = input.nextInt();
        int[][] myArray = new int[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                myArray[f][c] = input.nextInt();
            }
        }

        // Se lee un valor de tipo int
        int value = input.nextInt();

        // Se calcula cuántos elementos del array son múltiplos del valor leído
        int count = 0;

        // Recorremos las filas del array
        for (int[] fila : myArray) {
            // Cada columna almacena los valores
            for (int columna : fila) {
                // Si es múltiplo del valor leído, incrementamos el contador
                if (columna % value == 0) {
                    count++;
                }
            }
        }

        System.out.println("El número de elementos del array múltiplos del valor leído es: " + count);
    }
}
`,
    require: [{ pattern: '%', message: 'Usa el operador `%` (el resto de la división) para saber si un número es múltiplo de otro.' }],
    tests: [
      { name: 'Múltiplos de 2', stdin: '2 3\n1 2 3\n4 5 6\n2\n', expected: 'El número de elementos del array múltiplos del valor leído es: 3\n' },
      { name: 'Con el 0 y negativos', stdin: '3 3\n3 0 -9\n7 12 5\n6 1 30\n3\n', expected: 'El número de elementos del array múltiplos del valor leído es: 6\n' },
      { name: 'Ninguno', stdin: '1 4\n1 2 3 4\n7\n', expected: 'El número de elementos del array múltiplos del valor leído es: 0\n' },
      { name: 'Todos (múltiplos de 1)', stdin: '2 2\n5 10\n15 20\n1\n', expected: 'El número de elementos del array múltiplos del valor leído es: 4\n' },
    ],
  },
];
