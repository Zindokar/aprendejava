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
    title: 'A tabuada',
    prompt:
      'Leia um número inteiro e imprima a tabuada dele de 1 a 10 com um laço `for`.\n\nPara a entrada `6`, as três primeiras linhas são:\n\n```text\n6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n```\n\ne assim até `6 x 10 = 60`.',
    starter,
    hint: '`for (int i = 1; i <= 10; i++)` e dentro um `println` que concatene o número, `i` e o produto.',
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
    require: [{ pattern: '\\bfor\\b', message: 'Use um laço `for`.' }],
    tests: [
      {
        name: 'Tabuada do 6',
        stdin: '6\n',
        expected: '6 x 1 = 6\n6 x 2 = 12\n6 x 3 = 18\n6 x 4 = 24\n6 x 5 = 30\n6 x 6 = 36\n6 x 7 = 42\n6 x 8 = 48\n6 x 9 = 54\n6 x 10 = 60\n',
      },
      {
        name: 'Tabuada do 1',
        stdin: '1\n',
        expected: '1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10\n',
      },
    ],
  },
  {
    id: 'for-2',
    type: 'code',
    title: 'Só os pares',
    prompt:
      'Leia um número inteiro `n` e imprima, em uma única linha e separados por um espaço, todos os números **pares** de 2 até `n` (incluído, se for par).\n\nPara a entrada `11`:\n\n```text\n2 4 6 8 10\n```',
    starter,
    hint: 'Você pode avançar de dois em dois: `for (int i = 2; i <= n; i += 2)`. Use `print(i + " ")`.',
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
    require: [{ pattern: '\\bfor\\b', message: 'Use um laço `for`.' }],
    tests: [
      { name: 'Até 11', stdin: '11\n', expected: '2 4 6 8 10\n' },
      { name: 'Até 6 (incluído)', stdin: '6\n', expected: '2 4 6\n' },
      { name: 'Até 2', stdin: '2\n', expected: '2\n' },
    ],
  },
  {
    id: 'for-3',
    type: 'code',
    title: 'Erro por um',
    prompt:
      'Este programa deveria imprimir **exatamente cinco** asteriscos em uma linha, mas imprime um a mais. Corrija o laço (sem escrever os asteriscos à mão):\n\n```text\n*****\n```',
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
    hint: 'Começando em 0, a condição para dar cinco voltas é `i < 5`.',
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
    require: [{ pattern: '\\bfor\\b', message: 'Mantenha o laço `for`.' }],
    forbid: [{ pattern: '"\\*{2,}"', message: 'Não escreva os asteriscos à mão: deixe o laço imprimi-los.' }],
    tests: [{ name: 'Cinco asteriscos', expected: '*****\n' }],
  },
  {
    id: 'for-4',
    type: 'code',
    title: 'FizzBuzz',
    prompt:
      'O exercício mais famoso das entrevistas de emprego. Leia um inteiro `n` e percorra os números de 1 a `n`, imprimindo um por linha:\n\n- `FizzBuzz` se for múltiplo de 3 **e** de 5,\n- `Fizz` se for múltiplo só de 3,\n- `Buzz` se for múltiplo só de 5,\n- o próprio número em qualquer outro caso.\n\nPara a entrada `5`:\n\n```text\n1\n2\nFizz\n4\nBuzz\n```',
    starter,
    hint: 'Verifique **primeiro** o caso dos dois múltiplos (`i % 15 == 0`); senão, você nunca chegará a ele.',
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
    require: [{ pattern: '\\b(for|while)\\b', message: 'Percorra os números com um laço.' }],
    tests: [
      { name: 'Até 5', stdin: '5\n', expected: '1\n2\nFizz\n4\nBuzz\n' },
      { name: 'Até 15', stdin: '15\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
    ],
  },
  {
    id: 'for-5',
    type: 'quiz',
    title: 'Contar voltas',
    prompt: 'Quantas vezes o corpo deste laço é executado?\n\n```java\nfor (int i = 3; i < 12; i += 3) {\n    System.out.println(i);\n}\n```',
    options: ['2', '3', '4', '9'],
    answer: 1,
    explanation: '`i` assume os valores 3, 6 e 9. Com 12, a condição `i < 12` já é falsa.',
  },
];
