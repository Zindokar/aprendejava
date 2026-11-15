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
    id: 'for-1',
    type: 'code',
    title: 'La tabla de multiplicar',
    prompt:
      'Lee un número entero e imprime su tabla de multiplicar del 1 al 10 con un bucle `for`.\n\nPara la entrada `6`, las tres primeras líneas son:\n\n```text\n6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n```\n\ny así hasta `6 x 10 = 60`.',
    starter,
    hint: '`for (int i = 1; i <= 10; i++)` y dentro un `println` que concatene el número, `i` y el producto.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " x " + i + " = " + n * i);
        }
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Usa un bucle `for`.' }],
    tests: [
      {
        name: 'Tabla del 6',
        stdin: '6\n',
        expected: '6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60\n',
      },
      {
        name: 'Tabla del 1',
        stdin: '1\n',
        expected: '1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10\n',
      },
    ],
  },
  {
    id: 'for-2',
    type: 'code',
    title: 'Solo los pares',
    prompt:
      'Lee un número entero `n` e imprime, en una sola línea y separados por un espacio, todos los números **pares** desde 2 hasta `n` (incluido si es par).\n\nPara la entrada `11`:\n\n```text\n2 4 6 8 10\n```',
    starter,
    hint: 'Puedes avanzar de dos en dos: `for (int i = 2; i <= n; i += 2)`. Usa `print(i + " ")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 2; i <= n; i += 2) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Usa un bucle `for`.' }],
    tests: [
      { name: 'Hasta 11', stdin: '11\n', expected: '2 4 6 8 10\n' },
      { name: 'Hasta 6 (incluido)', stdin: '6\n', expected: '2 4 6\n' },
      { name: 'Hasta 2', stdin: '2\n', expected: '2\n' },
    ],
  },
  {
    id: 'for-3',
    type: 'code',
    title: 'Error por uno',
    prompt:
      'Este programa debería imprimir **exactamente cinco** asteriscos en una línea, pero imprime uno de más. Corrige el bucle (sin escribir los asteriscos a mano):\n\n```text\n*****\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i <= 5; i++) {
            System.out.print("*");
        }
        System.out.println();
    }
}
`,
    hint: 'Empezando en 0, la condición para dar cinco vueltas es `i < 5`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            System.out.print("*");
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Mantén el bucle `for`.' }],
    forbid: [{ pattern: '"\\*{2,}"', message: 'No escribas los asteriscos a mano: deja que los imprima el bucle.' }],
    tests: [{ name: 'Cinco asteriscos', expected: '*****\n' }],
  },
  {
    id: 'for-4',
    type: 'code',
    title: 'FizzBuzz',
    prompt:
      'El ejercicio más famoso de las entrevistas de trabajo. Lee un entero `n` y recorre los números del 1 al `n`, imprimiendo uno por línea:\n\n- `FizzBuzz` si es múltiplo de 3 **y** de 5,\n- `Fizz` si solo es múltiplo de 3,\n- `Buzz` si solo es múltiplo de 5,\n- el propio número en cualquier otro caso.\n\nPara la entrada `5`:\n\n```text\n1\n2\nFizz\n4\nBuzz\n```',
    starter,
    hint: 'Comprueba **primero** el caso de los dos múltiplos (`i % 15 == 0`); si no, nunca llegarás a él.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) {
                System.out.println("FizzBuzz");
            } else if (i % 3 == 0) {
                System.out.println("Fizz");
            } else if (i % 5 == 0) {
                System.out.println("Buzz");
            } else {
                System.out.println(i);
            }
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b', message: 'Recorre los números con un bucle.' }],
    tests: [
      { name: 'Hasta 5', stdin: '5\n', expected: '1\n2\nFizz\n4\nBuzz\n' },
      { name: 'Hasta 15', stdin: '15\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
    ],
  },
  {
    id: 'for-5',
    type: 'quiz',
    title: 'Contar vueltas',
    prompt: '¿Cuántas veces se ejecuta el cuerpo de este bucle?\n\n```java\nfor (int i = 3; i < 12; i += 3) {\n    System.out.println(i);\n}\n```',
    options: ['2', '3', '4', '9'],
    answer: 1,
    explanation: '`i` toma los valores 3, 6 y 9. Con 12 la condición `i < 12` ya es falsa.',
  },
];
