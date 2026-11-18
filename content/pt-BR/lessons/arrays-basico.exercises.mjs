import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'arrays-basico-1',
    type: 'code',
    title: 'Inicializar um array com incremento',
    prompt:
      'Complete o método `init(n, ini, inc)`: ele deve devolver um array de `n` inteiros em que o primeiro vale `ini` e cada um dos seguintes vale **o anterior mais `inc`**.\n\nO `main` lê `n`, `ini` e `inc` e escreve o array. Para a entrada `5 3 2`:\n\n```text\n[3, 5, 7, 9, 11]\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static int[] init(int n, int ini, int inc) {
        int[] aux = new int[n]; // n será o tamanho do array

        // Seu código aqui

        return aux;
    }

    // Não é preciso mexer no main: ele lê n, ini e inc e escreve o array.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int ini = teclado.nextInt();
        int inc = teclado.nextInt();
        System.out.println(Arrays.toString(init(n, ini, inc)));
    }
}
`,
    hint: 'Coloque `ini` na posição 0. Depois percorra o array a partir da posição 1: cada elemento é `aux[c - 1] + inc`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static int[] init(int n, int ini, int inc) {
        // Declaramos um array, o que vamos devolver
        int[] aux = new int[n]; // n será o tamanho do array

        aux[0] = ini; // O primeiro valor será ini

        for (int c = 1; c < aux.length; c++) {
            // Os demais terão o incremento inc,
            // portanto o anterior + incremento
            aux[c] = aux[c - 1] + inc;
        }

        return aux; // Devolvemos o array
    }

    // Não é preciso mexer no main: ele lê n, ini e inc e escreve o array.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int ini = teclado.nextInt();
        int inc = teclado.nextInt();
        System.out.println(Arrays.toString(init(n, ini, inc)));
    }
}
`,
    require: [{ pattern: '\\bfor\\b|\\bwhile\\b', message: 'Preencha o array com um laço.' }],
    tests: [
      { name: 'Cinco números de 2 em 2', stdin: '5 3 2\n', expected: '[3, 5, 7, 9, 11]\n' },
      { name: 'Incremento negativo', stdin: '4 10 -3\n', expected: '[10, 7, 4, 1]\n' },
      { name: 'Um só elemento', stdin: '1 7 100\n', expected: '[7]\n' },
      { name: 'Incremento zero', stdin: '3 0 0\n', expected: '[0, 0, 0]\n' },
    ],
  },
  {
    id: 'arrays-basico-2',
    type: 'code',
    title: 'Somar as colunas de uma matriz',
    prompt:
      'Complete o método `sum(mat)`: ele recebe uma matriz de `float` e devolve um array com **a soma de cada coluna** (a posição 0, a soma da coluna 0; a 1, a da coluna 1...).\n\nO `main` lê o número de linhas e de colunas, depois os valores linha a linha, e escreve o array. Para a entrada:\n\n```text\n2 3\n1 2 3\n4 5 6\n```\n\na saída é:\n\n```text\n[5.0, 7.0, 9.0]\n```\n\nOs decimais da entrada são escritos com vírgula (`1,5`).',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static float[] sum(float[][] mat) {
        // Uma posição para cada coluna de mat
        float[] aux = new float[mat[0].length];

        // Seu código aqui

        return aux;
    }

    // Não é preciso mexer no main: ele lê a matriz e escreve as somas.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int linhas = teclado.nextInt();
        int colunas = teclado.nextInt();
        float[][] mat = new float[linhas][colunas];
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                mat[l][c] = teclado.nextFloat();
            }
        }
        System.out.println(Arrays.toString(sum(mat)));
    }
}
`,
    hint: 'Percorra a matriz com dois laços aninhados (linhas e colunas) e acumule cada valor na posição da sua coluna: `aux[col] += mat[linha][col]`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    /*
     * aux será o array de retorno; o tamanho será o número de colunas de mat.
     * Somamos cada posição de aux conforme a posição de mat: cada posição de aux
     * começa em 0 e vamos somando o valor dessa coluna de mat em cada uma das
     * linhas que mat tiver.
     */
    public static float[] sum(float[][] mat) {
        float[] aux = new float[mat[0].length];

        for (int linha = 0; linha < mat.length; linha++) {
            for (int col = 0; col < mat[linha].length; col++) {
                aux[col] += mat[linha][col];
            }
        }

        return aux;
    }

    // Não é preciso mexer no main: ele lê a matriz e escreve as somas.
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int linhas = teclado.nextInt();
        int colunas = teclado.nextInt();
        float[][] mat = new float[linhas][colunas];
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                mat[l][c] = teclado.nextFloat();
            }
        }
        System.out.println(Arrays.toString(sum(mat)));
    }
}
`,
    tests: [
      { name: 'Matriz de 2 x 3', stdin: '2 3\n1 2 3\n4 5 6\n', expected: '[5.0, 7.0, 9.0]\n' },
      { name: 'Com decimais e negativos', stdin: '3 2\n1,5 2\n-1 0,25\n4 4\n', expected: '[4.5, 6.25]\n' },
      { name: 'Uma só linha', stdin: '1 4\n7 0 -2 3\n', expected: '[7.0, 0.0, -2.0, 3.0]\n' },
    ],
  },
  {
    id: 'arrays-basico-3',
    type: 'code',
    title: 'A média de um array',
    prompt:
      'Complete o método `mean(v)`: ele devolve a **média** dos valores do array (a soma dividida pela quantidade de valores), como `float`.\n\nO `main` lê quantos números há e depois os números. Para a entrada:\n\n```text\n4\n1 2 3 4\n```\n\na saída é:\n\n```text\n2.5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static float mean(int[] v) {
        float media = 0;

        // Seu código aqui

        return media;
    }

    // Não é preciso mexer no main: ele lê os números e escreve a média.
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
    hint: 'Some todos os valores com um `for (int cada : v)` e, no final, divida por `v.length`. Como `media` é `float`, a divisão não perde os decimais.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static float mean(int[] v) {
        float media = 0;

        // Somamos todos os valores de v
        for (int cada : v) {
            media += cada;
        }

        // Dividimos pela quantidade de valores somados
        media /= v.length;

        return media; // Devolvemos a média
    }

    // Não é preciso mexer no main: ele lê os números e escreve a média.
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
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*stream|IntStream|\\.average\\s*\\(', message: 'Calcule a média você mesmo, somando com um laço.' }],
    tests: [
      { name: 'Média com decimais', stdin: '4\n1 2 3 4\n', expected: '2.5\n' },
      { name: 'Um só número', stdin: '1\n5\n', expected: '5.0\n' },
      { name: 'Com negativos', stdin: '3\n-2 2 7\n', expected: '2.3333333\n' },
      { name: 'Cinco números', stdin: '5\n10 20 30 40 50\n', expected: '30.0\n' },
    ],
  },
  {
    id: 'arrays-basico-4',
    type: 'code',
    title: 'Contar múltiplos em uma matriz',
    prompt:
      'O programa lê uma matriz de inteiros e depois um valor inteiro. Complete o `main` para que ele **conte quantos elementos da matriz são múltiplos desse valor** e mostre o resultado.\n\nA entrada começa com o número de linhas e de colunas, continua com os valores linha a linha e termina com o valor. Para a entrada:\n\n```text\n2 3\n1 2 3\n4 5 6\n2\n```\n\na saída é:\n\n```text\nO número de elementos do array múltiplos do valor lido é: 3\n```\n\nLembre-se de que o 0 é múltiplo de qualquer número.',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        // Lê-se um array bidimensional de elementos do tipo int
        int linhas = input.nextInt();
        int colunas = input.nextInt();
        int[][] myArray = new int[linhas][colunas];
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                myArray[l][c] = input.nextInt();
            }
        }

        // Lê-se um valor do tipo int
        int value = input.nextInt();

        // Calcula-se quantos elementos do array são múltiplos do valor lido
        int count = 0;

        // Seu código aqui

        System.out.println("O número de elementos do array múltiplos do valor lido é: " + count);
    }
}
`,
    hint: 'Um número é múltiplo de `value` se o resto da divisão por `value` é 0: `numero % value == 0`. Percorra cada linha e, dentro dela, cada valor da linha.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        // Lê-se um array bidimensional de elementos do tipo int
        int linhas = input.nextInt();
        int colunas = input.nextInt();
        int[][] myArray = new int[linhas][colunas];
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                myArray[l][c] = input.nextInt();
            }
        }

        // Lê-se um valor do tipo int
        int value = input.nextInt();

        // Calcula-se quantos elementos do array são múltiplos do valor lido
        int count = 0;

        // Percorremos as linhas do array
        for (int[] linha : myArray) {
            // Cada coluna guarda os valores
            for (int coluna : linha) {
                // Se for múltiplo do valor lido, incrementamos o contador
                if (coluna % value == 0) {
                    count++;
                }
            }
        }

        System.out.println("O número de elementos do array múltiplos do valor lido é: " + count);
    }
}
`,
    require: [{ pattern: '%', message: 'Use o operador `%` (o resto da divisão) para saber se um número é múltiplo de outro.' }],
    tests: [
      { name: 'Múltiplos de 2', stdin: '2 3\n1 2 3\n4 5 6\n2\n', expected: 'O número de elementos do array múltiplos do valor lido é: 3\n' },
      { name: 'Com o 0 e negativos', stdin: '3 3\n3 0 -9\n7 12 5\n6 1 30\n3\n', expected: 'O número de elementos do array múltiplos do valor lido é: 6\n' },
      { name: 'Nenhum', stdin: '1 4\n1 2 3 4\n7\n', expected: 'O número de elementos do array múltiplos do valor lido é: 0\n' },
      { name: 'Todos (múltiplos de 1)', stdin: '2 2\n5 10\n15 20\n1\n', expected: 'O número de elementos do array múltiplos do valor lido é: 4\n' },
    ],
  },
];
