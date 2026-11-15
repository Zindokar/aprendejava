import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'recursividad-1',
    type: 'code',
    title: 'Suma hasta n, sin bucles',
    prompt:
      'Define el método **recursivo** `static int sumaHasta(int n)`, que devuelve la suma `1 + 2 + ... + n`. No puedes usar bucles.\n\n- Caso base: `sumaHasta(0)` es 0.\n- Caso recursivo: `sumaHasta(n)` es `n + sumaHasta(n - 1)`.\n\nPara la entrada `100`:\n\n```text\n5050\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(sumaHasta(n));
    }

    // Define aquí el método sumaHasta

}
`,
    hint: '`if (n == 0) return 0;` y después `return n + sumaHasta(n - 1);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(sumaHasta(n));
    }

    static int sumaHasta(int n) {
        if (n == 0) {
            return 0;
        }
        return n + sumaHasta(n - 1);
    }
}
`,
    require: [{ pattern: 'sumaHasta\\s*\\([\\s\\S]*sumaHasta\\s*\\([\\s\\S]*sumaHasta\\s*\\(', message: 'El método `sumaHasta` debe llamarse a sí mismo.' }],
    forbid: [{ pattern: '\\b(for|while)\\b', message: 'Sin bucles: resuélvelo con recursividad.' }],
    tests: [
      { name: 'Hasta 100', stdin: '100\n', expected: '5050\n' },
      { name: 'Hasta 0', stdin: '0\n', expected: '0\n' },
      { name: 'Hasta 4', stdin: '4\n', expected: '10\n' },
    ],
  },
  {
    id: 'recursividad-2',
    type: 'code',
    title: 'Potencias',
    prompt:
      'Define el método **recursivo** `static long potencia(int base, int exponente)`, que calcula `base` elevado a `exponente` (un entero mayor o igual que 0), sin bucles y sin `Math.pow`.\n\nPista matemática: `b⁰ = 1` y `bⁿ = b × bⁿ⁻¹`.\n\nPara la entrada `2 10`:\n\n```text\n1024\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int exponente = teclado.nextInt();
        System.out.println(potencia(base, exponente));
    }

    // Define aquí el método potencia

}
`,
    hint: 'Caso base: si `exponente == 0`, devuelve 1. Caso recursivo: `base * potencia(base, exponente - 1)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int exponente = teclado.nextInt();
        System.out.println(potencia(base, exponente));
    }

    static long potencia(int base, int exponente) {
        if (exponente == 0) {
            return 1;
        }
        return base * potencia(base, exponente - 1);
    }
}
`,
    require: [{ pattern: 'potencia\\s*\\([\\s\\S]*potencia\\s*\\([\\s\\S]*potencia\\s*\\(', message: 'El método `potencia` debe llamarse a sí mismo.' }],
    forbid: [
      { pattern: '\\b(for|while)\\b', message: 'Sin bucles: resuélvelo con recursividad.' },
      { pattern: 'Math\\s*\\.\\s*pow', message: 'Sin `Math.pow`.' },
    ],
    tests: [
      { name: '2 elevado a 10', stdin: '2 10\n', expected: '1024\n' },
      { name: 'Exponente 0', stdin: '7 0\n', expected: '1\n' },
      { name: '3 elevado a 4', stdin: '3 4\n', expected: '81\n' },
      { name: '2 elevado a 40 (necesita long)', stdin: '2 40\n', expected: '1099511627776\n' },
    ],
  },
  {
    id: 'recursividad-3',
    type: 'code',
    title: 'Contar cifras',
    prompt:
      'Define el método **recursivo** `static int contarCifras(int n)`, que devuelve cuántas cifras tiene un entero no negativo. Sin bucles.\n\nPara la entrada `40960`:\n\n```text\n5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(contarCifras(n));
    }

    // Define aquí el método contarCifras

}
`,
    hint: 'Un número menor que 10 tiene una cifra (caso base). Si no, tiene una más que `n / 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(contarCifras(n));
    }

    static int contarCifras(int n) {
        if (n < 10) {
            return 1;
        }
        return 1 + contarCifras(n / 10);
    }
}
`,
    require: [{ pattern: 'contarCifras\\s*\\([\\s\\S]*contarCifras\\s*\\([\\s\\S]*contarCifras\\s*\\(', message: 'El método `contarCifras` debe llamarse a sí mismo.' }],
    forbid: [
      { pattern: '\\b(for|while)\\b', message: 'Sin bucles: resuélvelo con recursividad.' },
      { pattern: 'length\\s*\\(|valueOf|toString', message: 'No lo conviertas a texto: resuélvelo con aritmética.' },
    ],
    tests: [
      { name: 'Cinco cifras', stdin: '40960\n', expected: '5\n' },
      { name: 'Una cifra', stdin: '7\n', expected: '1\n' },
      { name: 'El cero', stdin: '0\n', expected: '1\n' },
      { name: 'Diez cifras', stdin: '2147483647\n', expected: '10\n' },
    ],
  },
  {
    id: 'recursividad-4',
    type: 'code',
    title: 'El caso base perdido',
    prompt:
      'Este método recursivo debería imprimir los números del 1 al `n` en orden creciente, pero termina con un `StackOverflowError`. Arréglalo **sin usar bucles**.\n\nPara la entrada `4`:\n\n```text\n1\n2\n3\n4\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        contar(n);
    }

    static void contar(int n) {
        contar(n - 1);
        System.out.println(n);
    }
}
`,
    hint: 'Falta el caso base: si `n` es 0, el método no debe hacer nada (`return;`). Fíjate en que el `println` va **después** de la llamada: por eso salen en orden creciente.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        contar(n);
    }

    static void contar(int n) {
        if (n == 0) {
            return;
        }
        contar(n - 1);
        System.out.println(n);
    }
}
`,
    forbid: [{ pattern: '\\b(for|while)\\b', message: 'Sin bucles: arregla la recursión.' }],
    tests: [
      { name: 'Hasta 4', stdin: '4\n', expected: '1\n2\n3\n4\n' },
      { name: 'Hasta 1', stdin: '1\n', expected: '1\n' },
    ],
  },
  {
    id: 'recursividad-5',
    type: 'quiz',
    title: 'Traza recursiva',
    prompt: '¿Qué devuelve `misterio(4)`?\n\n```java\nstatic int misterio(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n + misterio(n - 2);\n}\n```',
    options: ['`6`', '`7`', '`10`', '`4`'],
    answer: 1,
    explanation: '`misterio(4)` = 4 + `misterio(2)`; `misterio(2)` = 2 + `misterio(0)`; `misterio(0)` = 1. En total 4 + 2 + 1 = 7.',
  },
  {
    id: 'recursividad-6',
    type: 'quiz',
    title: 'Ida y vuelta',
    prompt: '¿Qué imprime `mostrar(3);`?\n\n```java\nstatic void mostrar(int n) {\n    if (n == 0) {\n        return;\n    }\n    System.out.print(n);\n    mostrar(n - 1);\n    System.out.print(n);\n}\n```',
    options: ['`321`', '`123321`', '`321123`', '`332211`'],
    answer: 2,
    explanation: 'Lo que está antes de la llamada se imprime a la ida (3, 2, 1) y lo que está después, a la vuelta, en orden inverso (1, 2, 3).',
  },
];
