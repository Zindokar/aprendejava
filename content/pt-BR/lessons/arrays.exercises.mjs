import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();

    }
}
`;

export default [
  {
    id: 'arrays-1',
    type: 'code',
    title: 'Primeiro e último',
    prompt:
      'Dado o array `temperaturas`, imprima seu **primeiro** elemento, o **último** e seu **tamanho**, sem escrever à mão o índice do último (use `length`).\n\n```text\nPrimeiro: 18\nÚltimo: 25\nTamanho: 6\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int[] temperaturas = {18, 21, 19, 23, 22, 25};

    }
}
`,
    hint: 'O último está em `temperaturas[temperaturas.length - 1]`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int[] temperaturas = {18, 21, 19, 23, 22, 25};
        System.out.println("Primeiro: " + temperaturas[0]);
        System.out.println("Último: " + temperaturas[temperaturas.length - 1]);
        System.out.println("Tamanho: " + temperaturas.length);
    }
}
`,
    require: [{ pattern: 'temperaturas\\s*\\.\\s*length\\s*-\\s*1', message: 'Calcule o índice do último com `temperaturas.length - 1`.' }],
    forbid: [{ pattern: 'temperaturas\\s*\\[\\s*5\\s*\\]', message: 'Não escreva o índice 5 à mão: use `length`.' }],
    tests: [{ name: 'Primeiro, último e tamanho', expected: 'Primeiro: 18\nÚltimo: 25\nTamanho: 6\n' }],
  },
  {
    id: 'arrays-2',
    type: 'code',
    title: 'Ler e mostrar ao contrário',
    prompt:
      'A entrada começa com a quantidade de números e continua com os números. Guarde-os em um array e imprima-os **em ordem inversa**, um por linha.\n\nPara a entrada:\n\n```text\n4\n10 20 30 40\n```\n\na saída é:\n\n```text\n40\n30\n20\n10\n```',
    starter,
    hint: 'Crie `new int[quantidade]`, preencha-o com um `for` e percorra-o com outro que vá de `length - 1` até `0`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();
        int[] numeros = new int[quantidade];
        for (int i = 0; i < numeros.length; i++) {
            numeros[i] = teclado.nextInt();
        }
        for (int i = numeros.length - 1; i >= 0; i--) {
            System.out.println(numeros[i]);
        }
    }
}
`,
    require: [{ pattern: 'new\\s+int\\s*\\[', message: 'Guarde os números em um array criado com `new int[...]`.' }],
    tests: [
      { name: 'Quatro números', stdin: '4\n10 20 30 40\n', expected: '40\n30\n20\n10\n' },
      { name: 'Um número', stdin: '1\n7\n', expected: '7\n' },
      { name: 'Com negativos', stdin: '3\n-1 0 5\n', expected: '5\n0\n-1\n' },
    ],
  },
  {
    id: 'arrays-3',
    type: 'code',
    title: 'Aumentar a nota de todos',
    prompt:
      'O programa tenta somar um ponto a todas as notas com um laço for-each, mas o array não muda. Corrija-o usando um `for` com índice.\n\n```text\n6 8 5 9\n```',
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
    hint: 'Em um for-each a variável é uma cópia. Para modificar o array: `for (int i = 0; i < notas.length; i++) { notas[i]++; }`',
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
    forbid: [{ pattern: '\\{\\s*6\\s*,\\s*8\\s*,\\s*5\\s*,\\s*9\\s*\\}', message: 'Não mude os valores iniciais: some um a eles com o laço.' }],
    tests: [{ name: 'Todas as notas sobem um ponto', expected: '6 8 5 9\n' }],
  },
  {
    id: 'arrays-4',
    type: 'code',
    title: 'Quantos são aprovados',
    prompt:
      'A entrada começa com a quantidade de notas e continua com as notas (inteiros). Guarde-as em um array e conte quantas são maiores ou iguais a 5, percorrendo-o com um laço **for-each**.\n\nPara a entrada:\n\n```text\n5\n7 3 5 9 2\n```\n\na saída é:\n\n```text\nAprovados: 3 de 5\n```',
    starter,
    hint: 'Preencha o array com um `for` normal e depois `for (int nota : notas) { if (nota >= 5) aprovados++; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();
        int[] notas = new int[quantidade];
        for (int i = 0; i < notas.length; i++) {
            notas[i] = teclado.nextInt();
        }
        int aprovados = 0;
        for (int nota : notas) {
            if (nota >= 5) {
                aprovados++;
            }
        }
        System.out.println("Aprovados: " + aprovados + " de " + notas.length);
    }
}
`,
    require: [{ pattern: 'for\\s*\\(\\s*int\\s+\\w+\\s*:', message: 'Percorra o array com um laço for-each.' }],
    tests: [
      { name: 'Três de cinco', stdin: '5\n7 3 5 9 2\n', expected: 'Aprovados: 3 de 5\n' },
      { name: 'Nenhum', stdin: '3\n1 2 4\n', expected: 'Aprovados: 0 de 3\n' },
      { name: 'Todos', stdin: '2\n5 10\n', expected: 'Aprovados: 2 de 2\n' },
    ],
  },
  {
    id: 'arrays-5',
    type: 'quiz',
    title: 'Índices válidos',
    prompt: 'Dado `int[] dados = new int[10];`, qual é o índice do último elemento?',
    options: ['`10`', '`9`', '`11`', '`dados.length`'],
    answer: 1,
    explanation: 'Os índices vão de 0 a `length - 1`. Com 10 elementos, o último é o 9; `dados[10]` lança uma exceção.',
  },
  {
    id: 'arrays-6',
    type: 'quiz',
    title: 'Valores padrão',
    prompt: 'O que este código imprime?\n\n```java\nString[] nomes = new String[3];\nSystem.out.println(nomes[1]);\n```',
    options: ['Uma linha vazia', '`null`', '`0`', 'Lança uma exceção'],
    answer: 1,
    explanation: 'Os elementos de um array de objetos são inicializados com `null`: o array existe, mas ainda não há nenhuma `String` dentro dele.',
  },
];
