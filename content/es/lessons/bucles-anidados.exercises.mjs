import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'anidados-1',
    type: 'code',
    title: 'Un rectángulo',
    prompt:
      'Lee dos enteros, `filas` y `columnas`, y dibuja un rectángulo de almohadillas (`#`) con bucles anidados.\n\nPara la entrada `3 5`:\n\n```text\n#####\n#####\n#####\n```',
    starter,
    hint: 'El bucle exterior recorre las filas; el interior imprime `columnas` almohadillas con `print`; al acabar cada fila, un `println()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int filas = teclado.nextInt();
        int columnas = teclado.nextInt();
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                System.out.print("#");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', message: 'Usa dos bucles, uno dentro de otro.' }],
    forbid: [{ pattern: '"#{2,}"', message: 'Imprime las almohadillas de una en una con el bucle interior.' }],
    tests: [
      { name: '3 x 5', stdin: '3 5\n', expected: '#####\n#####\n#####\n' },
      { name: '2 x 2', stdin: '2 2\n', expected: '##\n##\n' },
      { name: '1 x 7', stdin: '1 7\n', expected: '#######\n' },
    ],
  },
  {
    id: 'anidados-2',
    type: 'code',
    title: 'La escalera de números',
    prompt:
      'Lee un entero `n` y dibuja una escalera de `n` filas: la fila `k` contiene los números del 1 al `k` separados por un espacio.\n\nPara la entrada `4`:\n\n```text\n1\n1 2\n1 2 3\n1 2 3 4\n```',
    starter,
    hint: 'El límite del bucle interior es la variable del exterior: `for (int i = 1; i <= fila; i++)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int fila = 1; fila <= n; fila++) {
            for (int i = 1; i <= fila; i++) {
                System.out.print(i + " ");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', message: 'Usa dos bucles, uno dentro de otro.' }],
    tests: [
      { name: 'Cuatro filas', stdin: '4\n', expected: '1\n1 2\n1 2 3\n1 2 3 4\n' },
      { name: 'Una fila', stdin: '1\n', expected: '1\n' },
      { name: 'Seis filas', stdin: '6\n', expected: '1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5\n1 2 3 4 5 6\n' },
    ],
  },
  {
    id: 'anidados-3',
    type: 'code',
    title: '¿Es primo?',
    prompt:
      'Un número es **primo** si solo es divisible entre 1 y él mismo. Lee un entero mayor que 1 e indica si es primo, buscando divisores con un bucle y saliendo con `break` en cuanto encuentres uno.\n\nPara la entrada `91` (que es 7 × 13):\n\n```text\n91 no es primo\n```\n\nPara un primo, por ejemplo `13`, imprime `13 es primo`.',
    starter,
    hint: 'Usa un `boolean esPrimo = true;`. Prueba los divisores desde 2 hasta `n - 1`; si alguno divide a `n`, pon `esPrimo = false` y haz `break`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        boolean esPrimo = true;
        for (int i = 2; i < n; i++) {
            if (n % i == 0) {
                esPrimo = false;
                break;
            }
        }
        System.out.println(n + (esPrimo ? " es primo" : " no es primo"));
    }
}
`,
    require: [
      { pattern: '\\b(for|while)\\b', message: 'Busca los divisores con un bucle.' },
      { pattern: '\\bbreak\\b', message: 'Sal del bucle con `break` en cuanto encuentres un divisor.' },
    ],
    tests: [
      { name: '91 = 7 x 13', stdin: '91\n', expected: '91 no es primo\n' },
      { name: '13', stdin: '13\n', expected: '13 es primo\n' },
      { name: '2, el primer primo', stdin: '2\n', expected: '2 es primo\n' },
      { name: '97', stdin: '97\n', expected: '97 es primo\n' },
      { name: '100', stdin: '100\n', expected: '100 no es primo\n' },
    ],
  },
  {
    id: 'anidados-4',
    type: 'code',
    title: 'Saltarse los múltiplos',
    prompt:
      'Lee un entero `n` e imprime, uno por línea, los números del 1 al `n` **saltándote los múltiplos de 4** con `continue`.\n\nPara la entrada `9`:\n\n```text\n1\n2\n3\n5\n6\n7\n9\n```',
    starter,
    hint: 'Al principio del cuerpo: `if (i % 4 == 0) { continue; }` y después el `println`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 1; i <= n; i++) {
            if (i % 4 == 0) {
                continue;
            }
            System.out.println(i);
        }
    }
}
`,
    require: [{ pattern: '\\bcontinue\\b', message: 'Usa `continue` para saltarte los múltiplos de 4.' }],
    tests: [
      { name: 'Hasta 9', stdin: '9\n', expected: '1\n2\n3\n5\n6\n7\n9\n' },
      { name: 'Hasta 4', stdin: '4\n', expected: '1\n2\n3\n' },
    ],
  },
  {
    id: 'anidados-5',
    type: 'quiz',
    title: 'Vueltas totales',
    prompt:
      '¿Cuántas veces se imprime `x`?\n\n```java\nfor (int i = 0; i < 4; i++) {\n    for (int j = 0; j < 3; j++) {\n        System.out.print("x");\n    }\n}\n```',
    options: ['7', '12', '16', '9'],
    answer: 1,
    explanation: 'Por cada una de las 4 vueltas del bucle exterior, el interior da sus 3 vueltas: 4 × 3 = 12.',
  },
];
