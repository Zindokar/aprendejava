import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();

    }
}
`;

export default [
  {
    id: 'arrays-1',
    type: 'code',
    title: 'Primero y último',
    prompt:
      'Dado el array `temperaturas`, imprime su **primer** elemento, el **último** y su **tamaño**, sin escribir a mano el índice del último (usa `length`).\n\n```text\nPrimero: 18\nÚltimo: 25\nTamaño: 6\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int[] temperaturas = {18, 21, 19, 23, 22, 25};

    }
}
`,
    hint: 'El último está en `temperaturas[temperaturas.length - 1]`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int[] temperaturas = {18, 21, 19, 23, 22, 25};
        System.out.println("Primero: " + temperaturas[0]);
        System.out.println("Último: " + temperaturas[temperaturas.length - 1]);
        System.out.println("Tamaño: " + temperaturas.length);
    }
}
`,
    require: [{ pattern: 'temperaturas\\s*\\.\\s*length\\s*-\\s*1', message: 'Calcula el índice del último con `temperaturas.length - 1`.' }],
    forbid: [{ pattern: 'temperaturas\\s*\\[\\s*5\\s*\\]', message: 'No escribas el índice 5 a mano: usa `length`.' }],
    tests: [{ name: 'Primero, último y tamaño', expected: 'Primero: 18\nÚltimo: 25\nTamaño: 6\n' }],
  },
  {
    id: 'arrays-2',
    type: 'code',
    title: 'Leer y mostrar al revés',
    prompt:
      'La entrada empieza con la cantidad de números y sigue con los números. Guárdalos en un array e imprímelos **en orden inverso**, uno por línea.\n\nPara la entrada:\n\n```text\n4\n10 20 30 40\n```\n\nla salida es:\n\n```text\n40\n30\n20\n10\n```',
    starter,
    hint: 'Crea `new int[cantidad]`, rellénalo con un `for` y recórrelo con otro que vaya de `length - 1` a `0`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        int[] numeros = new int[cantidad];
        for (int i = 0; i < numeros.length; i++) {
            numeros[i] = teclado.nextInt();
        }
        for (int i = numeros.length - 1; i >= 0; i--) {
            System.out.println(numeros[i]);
        }
    }
}
`,
    require: [{ pattern: 'new\\s+int\\s*\\[', message: 'Guarda los números en un array creado con `new int[...]`.' }],
    tests: [
      { name: 'Cuatro números', stdin: '4\n10 20 30 40\n', expected: '40\n30\n20\n10\n' },
      { name: 'Un número', stdin: '1\n7\n', expected: '7\n' },
      { name: 'Con negativos', stdin: '3\n-1 0 5\n', expected: '5\n0\n-1\n' },
    ],
  },
  {
    id: 'arrays-3',
    type: 'code',
    title: 'Subir la nota a todos',
    prompt:
      'El programa intenta sumar un punto a todas las notas con un bucle for-each, pero el array no cambia. Arréglalo usando un `for` con índice.\n\n```text\n6 8 5 9\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int[] notas = {5, 7, 4, 8};

        for (int nota : notas) {
            nota = nota + 1;
        }

        for (int nota : notas) {
            System.out.print(nota + " ");
        }
        System.out.println();
    }
}
`,
    hint: 'En un for-each la variable es una copia. Para modificar el array: `for (int i = 0; i < notas.length; i++) { notas[i]++; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int[] notas = {5, 7, 4, 8};

        for (int i = 0; i < notas.length; i++) {
            notas[i] = notas[i] + 1;
        }

        for (int nota : notas) {
            System.out.print(nota + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: '\\{\\s*6\\s*,\\s*8\\s*,\\s*5\\s*,\\s*9\\s*\\}', message: 'No cambies los valores iniciales: súmales uno con el bucle.' }],
    tests: [{ name: 'Todas las notas suben un punto', expected: '6 8 5 9\n' }],
  },
  {
    id: 'arrays-4',
    type: 'code',
    title: 'Cuántos aprueban',
    prompt:
      'La entrada empieza con la cantidad de notas y sigue con las notas (enteros). Guárdalas en un array y cuenta cuántas son mayores o iguales que 5, recorriéndolo con un bucle **for-each**.\n\nPara la entrada:\n\n```text\n5\n7 3 5 9 2\n```\n\nla salida es:\n\n```text\nAprobados: 3 de 5\n```',
    starter,
    hint: 'Rellena el array con un `for` normal y después `for (int nota : notas) { if (nota >= 5) aprobados++; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        int[] notas = new int[cantidad];
        for (int i = 0; i < notas.length; i++) {
            notas[i] = teclado.nextInt();
        }
        int aprobados = 0;
        for (int nota : notas) {
            if (nota >= 5) {
                aprobados++;
            }
        }
        System.out.println("Aprobados: " + aprobados + " de " + notas.length);
    }
}
`,
    require: [{ pattern: 'for\\s*\\(\\s*int\\s+\\w+\\s*:', message: 'Recorre el array con un bucle for-each.' }],
    tests: [
      { name: 'Tres de cinco', stdin: '5\n7 3 5 9 2\n', expected: 'Aprobados: 3 de 5\n' },
      { name: 'Ninguno', stdin: '3\n1 2 4\n', expected: 'Aprobados: 0 de 3\n' },
      { name: 'Todos', stdin: '2\n5 10\n', expected: 'Aprobados: 2 de 2\n' },
    ],
  },
  {
    id: 'arrays-5',
    type: 'quiz',
    title: 'Índices válidos',
    prompt: 'Dado `int[] datos = new int[10];`, ¿cuál es el índice del último elemento?',
    options: ['`10`', '`9`', '`11`', '`datos.length`'],
    answer: 1,
    explanation: 'Los índices van de 0 a `length - 1`. Con 10 elementos, el último es el 9; `datos[10]` lanza una excepción.',
  },
  {
    id: 'arrays-6',
    type: 'quiz',
    title: 'Valores por defecto',
    prompt: '¿Qué imprime este código?\n\n```java\nString[] nombres = new String[3];\nSystem.out.println(nombres[1]);\n```',
    options: ['Una línea vacía', '`null`', '`0`', 'Lanza una excepción'],
    answer: 1,
    explanation: 'Los elementos de un array de objetos se inicializan a `null`: el array existe, pero todavía no hay ningún `String` dentro.',
  },
];
