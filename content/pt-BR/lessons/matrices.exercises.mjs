import { java } from '../../_helpers.mjs';

const lerMatriz = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int linhas = teclado.nextInt();
        int colunas = teclado.nextInt();
        int[][] m = new int[linhas][colunas];
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                m[l][c] = teclado.nextInt();
            }
        }

    }
}
`;

const ler = `
        Scanner teclado = new Scanner(System.in);
        int linhas = teclado.nextInt();
        int colunas = teclado.nextInt();
        int[][] m = new int[linhas][colunas];
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                m[l][c] = teclado.nextInt();
            }
        }
`;

export default [
  {
    id: 'matrices-1',
    type: 'code',
    title: 'A soma de tudo',
    prompt:
      'O programa já lê uma matriz `m` (primeiro o número de linhas e de colunas, depois os valores). Calcule e imprima a **soma de todos** os seus elementos.\n\nPara a entrada:\n\n```text\n2 3\n1 2 3\n4 5 6\n```\n\na saída é:\n\n```text\nSoma: 21\n```',
    starter: lerMatriz,
    hint: 'Dois laços aninhados e um acumulador declarado **antes** dos dois.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${ler}
        int soma = 0;
        for (int l = 0; l < m.length; l++) {
            for (int c = 0; c < m[l].length; c++) {
                soma += m[l][c];
            }
        }
        System.out.println("Soma: " + soma);
    }
}
`,
    tests: [
      { name: 'Matriz 2 x 3', stdin: '2 3\n1 2 3\n4 5 6\n', expected: 'Soma: 21\n' },
      { name: 'Matriz 1 x 1', stdin: '1 1\n7\n', expected: 'Soma: 7\n' },
      { name: 'Com negativos', stdin: '2 2\n-1 -2\n3 4\n', expected: 'Soma: 4\n' },
    ],
  },
  {
    id: 'matrices-2',
    type: 'code',
    title: 'Soma de cada linha',
    prompt:
      'O programa já lê a matriz `m`. Imprima a soma de **cada linha**, uma por linha.\n\nPara a entrada:\n\n```text\n3 2\n1 2\n3 4\n5 6\n```\n\na saída é:\n\n```text\nLinha 0: 3\nLinha 1: 7\nLinha 2: 11\n```',
    starter: lerMatriz,
    hint: 'O acumulador é declarado **dentro** do laço de linhas, para que comece em 0 em cada uma.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${ler}
        for (int l = 0; l < m.length; l++) {
            int soma = 0;
            for (int c = 0; c < m[l].length; c++) {
                soma += m[l][c];
            }
            System.out.println("Linha " + l + ": " + soma);
        }
    }
}
`,
    tests: [
      { name: 'Matriz 3 x 2', stdin: '3 2\n1 2\n3 4\n5 6\n', expected: 'Linha 0: 3\nLinha 1: 7\nLinha 2: 11\n' },
      { name: 'Uma linha', stdin: '1 4\n5 5 5 5\n', expected: 'Linha 0: 20\n' },
    ],
  },
  {
    id: 'matrices-3',
    type: 'code',
    title: 'Soma de cada coluna',
    prompt:
      'O programa já lê a matriz `m`. Imprima a soma de **cada coluna**, uma por linha.\n\nPara a entrada:\n\n```text\n3 2\n1 2\n3 4\n5 6\n```\n\na saída é:\n\n```text\nColuna 0: 9\nColuna 1: 12\n```',
    starter: lerMatriz,
    hint: 'Troque os laços: o externo percorre as colunas e o interno, as linhas. O acesso continua sendo `m[l][c]`.',
    solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {${ler}
        for (int c = 0; c < colunas; c++) {
            int soma = 0;
            for (int l = 0; l < linhas; l++) {
                soma += m[l][c];
            }
            System.out.println("Coluna " + c + ": " + soma);
        }
    }
}
`,
    tests: [
      { name: 'Matriz 3 x 2', stdin: '3 2\n1 2\n3 4\n5 6\n', expected: 'Coluna 0: 9\nColuna 1: 12\n' },
      { name: 'Uma coluna', stdin: '3 1\n4\n5\n6\n', expected: 'Coluna 0: 15\n' },
      { name: 'Matriz 2 x 3', stdin: '2 3\n1 2 3\n4 5 6\n', expected: 'Coluna 0: 5\nColuna 1: 7\nColuna 2: 9\n' },
    ],
  },
  {
    id: 'matrices-4',
    type: 'code',
    title: 'A matriz identidade',
    prompt:
      'Leia um inteiro `n`, crie uma matriz de `n` × `n` com **uns na diagonal principal** e zeros no resto, e imprima-a com os valores separados por um espaço.\n\nPara a entrada `3`:\n\n```text\n1 0 0\n0 1 0\n0 0 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Ao criar `new int[n][n]` tudo vale 0. Basta colocar `m[i][i] = 1;` com um laço e depois imprimir com dois laços.',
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
        for (int l = 0; l < n; l++) {
            for (int c = 0; c < n; c++) {
                System.out.print(m[l][c] + " ");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: 'new\\s+int\\s*\\[[^\\]]*\\]\\s*\\[', message: 'Crie uma matriz com `new int[n][n]`.' }],
    tests: [
      { name: '3 x 3', stdin: '3\n', expected: '1 0 0\n0 1 0\n0 0 1\n' },
      { name: '1 x 1', stdin: '1\n', expected: '1\n' },
      { name: '4 x 4', stdin: '4\n', expected: '1 0 0 0\n0 1 0 0\n0 0 1 0\n0 0 0 1\n' },
    ],
  },
  {
    id: 'matrices-5',
    type: 'quiz',
    title: 'Dois comprimentos',
    prompt: 'Dada `int[][] m = new int[4][7];`, quanto valem `m.length` e `m[0].length`?',
    options: ['`7` e `4`', '`4` e `7`', '`28` e `7`', '`4` e `4`'],
    answer: 1,
    explanation: '`m.length` é o número de linhas (4) e `m[0].length`, o comprimento da primeira linha, ou seja, o número de colunas (7).',
  },
  {
    id: 'matrices-6',
    type: 'quiz',
    title: 'Linha e coluna',
    prompt: 'O que este código imprime?\n\n```java\nint[][] m = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\nSystem.out.println(m[1][0] + m[0][2]);\n```',
    options: ['`5`', '`7`', '`9`', '`6`'],
    answer: 1,
    explanation: '`m[1][0]` é a linha 1, coluna 0 (o 4) e `m[0][2]` é a linha 0, coluna 2 (o 3). Somam 7.',
  },
];
