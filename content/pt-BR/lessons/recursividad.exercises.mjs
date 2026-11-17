import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'recursividad-1',
    type: 'code',
    title: 'Soma até n, sem laços',
    prompt:
      'Defina o método **recursivo** `static int somaAte(int n)`, que devolve a soma `1 + 2 + ... + n`. Você não pode usar laços.\n\n- Caso base: `somaAte(0)` é 0.\n- Caso recursivo: `somaAte(n)` é `n + somaAte(n - 1)`.\n\nPara a entrada `100`:\n\n```text\n5050\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(somaAte(n));
    }

    // Defina aqui o método somaAte

}
`,
    hint: '`if (n == 0) return 0;` e depois `return n + somaAte(n - 1);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(somaAte(n));
    }

    static int somaAte(int n) {
        if (n == 0) {
            return 0;
        }
        return n + somaAte(n - 1);
    }
}
`,
    require: [{ pattern: 'somaAte\\s*\\([\\s\\S]*somaAte\\s*\\([\\s\\S]*somaAte\\s*\\(', message: 'O método `somaAte` deve chamar a si mesmo.' }],
    forbid: [{ pattern: '\\b(for|while)\\b', message: 'Sem laços: resolva com recursividade.' }],
    tests: [
      { name: 'Até 100', stdin: '100\n', expected: '5050\n' },
      { name: 'Até 0', stdin: '0\n', expected: '0\n' },
      { name: 'Até 4', stdin: '4\n', expected: '10\n' },
    ],
  },
  {
    id: 'recursividad-2',
    type: 'code',
    title: 'Potências',
    prompt:
      'Defina o método **recursivo** `static long potencia(int base, int expoente)`, que calcula `base` elevado a `expoente` (um inteiro maior ou igual a 0), sem laços e sem `Math.pow`.\n\nDica matemática: `b⁰ = 1` e `bⁿ = b × bⁿ⁻¹`.\n\nPara a entrada `2 10`:\n\n```text\n1024\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int expoente = teclado.nextInt();
        System.out.println(potencia(base, expoente));
    }

    // Defina aqui o método potencia

}
`,
    hint: 'Caso base: se `expoente == 0`, devolva 1. Caso recursivo: `base * potencia(base, expoente - 1)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int expoente = teclado.nextInt();
        System.out.println(potencia(base, expoente));
    }

    static long potencia(int base, int expoente) {
        if (expoente == 0) {
            return 1;
        }
        return base * potencia(base, expoente - 1);
    }
}
`,
    require: [{ pattern: 'potencia\\s*\\([\\s\\S]*potencia\\s*\\([\\s\\S]*potencia\\s*\\(', message: 'O método `potencia` deve chamar a si mesmo.' }],
    forbid: [
      { pattern: '\\b(for|while)\\b', message: 'Sem laços: resolva com recursividade.' },
      { pattern: 'Math\\s*\\.\\s*pow', message: 'Sem `Math.pow`.' },
    ],
    tests: [
      { name: '2 elevado a 10', stdin: '2 10\n', expected: '1024\n' },
      { name: 'Expoente 0', stdin: '7 0\n', expected: '1\n' },
      { name: '3 elevado a 4', stdin: '3 4\n', expected: '81\n' },
      { name: '2 elevado a 40 (precisa de long)', stdin: '2 40\n', expected: '1099511627776\n' },
    ],
  },
  {
    id: 'recursividad-3',
    type: 'code',
    title: 'Contar algarismos',
    prompt:
      'Defina o método **recursivo** `static int contarAlgarismos(int n)`, que devolve quantos algarismos tem um inteiro não negativo. Sem laços.\n\nPara a entrada `40960`:\n\n```text\n5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(contarAlgarismos(n));
    }

    // Defina aqui o método contarAlgarismos

}
`,
    hint: 'Um número menor que 10 tem um algarismo (caso base). Senão, tem um a mais que `n / 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        System.out.println(contarAlgarismos(n));
    }

    static int contarAlgarismos(int n) {
        if (n < 10) {
            return 1;
        }
        return 1 + contarAlgarismos(n / 10);
    }
}
`,
    require: [{ pattern: 'contarAlgarismos\\s*\\([\\s\\S]*contarAlgarismos\\s*\\([\\s\\S]*contarAlgarismos\\s*\\(', message: 'O método `contarAlgarismos` deve chamar a si mesmo.' }],
    forbid: [
      { pattern: '\\b(for|while)\\b', message: 'Sem laços: resolva com recursividade.' },
      { pattern: 'length\\s*\\(|valueOf|toString', message: 'Não converta para texto: resolva com aritmética.' },
    ],
    tests: [
      { name: 'Cinco algarismos', stdin: '40960\n', expected: '5\n' },
      { name: 'Um algarismo', stdin: '7\n', expected: '1\n' },
      { name: 'O zero', stdin: '0\n', expected: '1\n' },
      { name: 'Dez algarismos', stdin: '2147483647\n', expected: '10\n' },
    ],
  },
  {
    id: 'recursividad-4',
    type: 'code',
    title: 'O caso base perdido',
    prompt:
      'Este método recursivo deveria imprimir os números de 1 a `n` em ordem crescente, mas termina com um `StackOverflowError`. Corrija-o **sem usar laços**.\n\nPara a entrada `4`:\n\n```text\n1\n2\n3\n4\n```',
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
    hint: 'Falta o caso base: se `n` for 0, o método não deve fazer nada (`return;`). Repare que o `println` vem **depois** da chamada: é por isso que eles saem em ordem crescente.',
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
    forbid: [{ pattern: '\\b(for|while)\\b', message: 'Sem laços: corrija a recursão.' }],
    tests: [
      { name: 'Até 4', stdin: '4\n', expected: '1\n2\n3\n4\n' },
      { name: 'Até 1', stdin: '1\n', expected: '1\n' },
    ],
  },
  {
    id: 'recursividad-5',
    type: 'quiz',
    title: 'Teste de mesa recursivo',
    prompt: 'O que `misterio(4)` devolve?\n\n```java\nstatic int misterio(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n + misterio(n - 2);\n}\n```',
    options: ['`6`', '`7`', '`10`', '`4`'],
    answer: 1,
    explanation: '`misterio(4)` = 4 + `misterio(2)`; `misterio(2)` = 2 + `misterio(0)`; `misterio(0)` = 1. No total, 4 + 2 + 1 = 7.',
  },
  {
    id: 'recursividad-6',
    type: 'quiz',
    title: 'Ida e volta',
    prompt: 'O que `mostrar(3);` imprime?\n\n```java\nstatic void mostrar(int n) {\n    if (n == 0) {\n        return;\n    }\n    System.out.print(n);\n    mostrar(n - 1);\n    System.out.print(n);\n}\n```',
    options: ['`321`', '`123321`', '`321123`', '`332211`'],
    answer: 2,
    explanation: 'O que está antes da chamada é impresso na ida (3, 2, 1) e o que está depois, na volta, em ordem inversa (1, 2, 3).',
  },
];
