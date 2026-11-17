import { java } from '../../_helpers.mjs';

const lerArray = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }

    }
}
`;

export default [
  {
    id: 'algoritmos-1',
    type: 'code',
    title: 'Soma e média',
    prompt:
      'O programa já lê o array `dados` (primeiro a quantidade e depois os valores). Calcule e imprima sua **soma** e sua **média** com duas casas decimais.\n\nPara a entrada:\n\n```text\n4\n5 6 8 7\n```\n\na saída é:\n\n```text\nSoma: 26\nMédia: 6,50\n```',
    starter: lerArray,
    hint: 'Um acumulador em um for-each e depois `(double) soma / dados.length`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
        int soma = 0;
        for (int d : dados) {
            soma += d;
        }
        System.out.println("Soma: " + soma);
        System.out.printf("Média: %.2f%n", (double) soma / dados.length);
    }
}
`,
    tests: [
      { name: 'Quatro valores', stdin: '4\n5 6 8 7\n', expected: 'Soma: 26\nMédia: 6,50\n' },
      { name: 'Um valor', stdin: '1\n9\n', expected: 'Soma: 9\nMédia: 9,00\n' },
      { name: 'Com negativos', stdin: '3\n-3 4 0\n', expected: 'Soma: 1\nMédia: 0,33\n' },
    ],
  },
  {
    id: 'algoritmos-2',
    type: 'code',
    title: 'O máximo e sua posição',
    prompt:
      'O programa já lê o array `dados`. Imprima o **valor máximo** e a **posição** (índice) em que ele aparece pela primeira vez.\n\nPara a entrada:\n\n```text\n5\n4 9 2 9 7\n```\n\na saída é:\n\n```text\nMáximo: 9\nPosição: 1\n```',
    starter: lerArray,
    hint: 'Guarde o índice do candidato, começando em 0, e troque-o só quando encontrar um valor **estritamente maior**.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
        int pos = 0;
        for (int i = 1; i < dados.length; i++) {
            if (dados[i] > dados[pos]) {
                pos = i;
            }
        }
        System.out.println("Máximo: " + dados[pos]);
        System.out.println("Posição: " + pos);
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.|\\.\\s*stream\\s*\\(', message: 'Resolva com um laço, sem a classe `Arrays` nem streams.' }],
    tests: [
      { name: 'Máximo repetido', stdin: '5\n4 9 2 9 7\n', expected: 'Máximo: 9\nPosição: 1\n' },
      { name: 'Todos negativos', stdin: '3\n-5 -2 -9\n', expected: 'Máximo: -2\nPosição: 1\n' },
      { name: 'No final', stdin: '4\n1 2 3 10\n', expected: 'Máximo: 10\nPosição: 3\n' },
    ],
  },
  {
    id: 'algoritmos-3',
    type: 'code',
    title: 'Busca linear',
    prompt:
      'Defina o método `static int buscar(int[] dados, int procurado)`, que devolve o **índice** da primeira ocorrência de `procurado` no array, ou `-1` se ele não estiver. O `main` lê o array e depois o valor procurado.\n\nPara a entrada:\n\n```text\n5\n104 250 87 311 42\n311\n```\n\na saída é:\n\n```text\nPosição: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
        int procurado = teclado.nextInt();

        System.out.println("Posição: " + buscar(dados, procurado));
    }

    // Defina aqui o método buscar

}
`,
    hint: 'Dentro do laço, `return i;` assim que encontrá-lo. O `return -1;` vai **depois** do laço, não em um `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
        int procurado = teclado.nextInt();

        System.out.println("Posição: " + buscar(dados, procurado));
    }

    static int buscar(int[] dados, int procurado) {
        for (int i = 0; i < dados.length; i++) {
            if (dados[i] == procurado) {
                return i;
            }
        }
        return -1;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+buscar\\s*\\(\\s*int\\s*\\[\\s*\\]\\s*\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Defina `static int buscar(int[] dados, int procurado)`.' }],
    tests: [
      { name: 'Está no array', stdin: '5\n104 250 87 311 42\n311\n', expected: 'Posição: 3\n' },
      { name: 'Não está', stdin: '5\n104 250 87 311 42\n999\n', expected: 'Posição: -1\n' },
      { name: 'É o primeiro', stdin: '3\n7 8 9\n7\n', expected: 'Posição: 0\n' },
      { name: 'Repetido: a primeira ocorrência', stdin: '4\n5 3 5 3\n3\n', expected: 'Posição: 1\n' },
    ],
  },
  {
    id: 'algoritmos-4',
    type: 'code',
    title: 'Está ordenado?',
    prompt:
      'O programa já lê o array `dados`. Indique se seus elementos estão em ordem **crescente** (cada um maior ou igual ao anterior).\n\nPara a entrada:\n\n```text\n5\n1 3 3 8 12\n```\n\na saída é:\n\n```text\nOrdenado\n```\n\nCaso contrário, imprima `Desordenado`.',
    starter: lerArray,
    hint: 'É um «todos cumprem?»: comece com `boolean ordenado = true;` e compare cada elemento com o anterior, a partir de `i = 1`. Se algum for menor, ponha-o em `false`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
        boolean ordenado = true;
        for (int i = 1; i < dados.length; i++) {
            if (dados[i] < dados[i - 1]) {
                ordenado = false;
                break;
            }
        }
        System.out.println(ordenado ? "Ordenado" : "Desordenado");
    }
}
`,
    tests: [
      { name: 'Crescente com repetidos', stdin: '5\n1 3 3 8 12\n', expected: 'Ordenado\n' },
      { name: 'Desordenado no final', stdin: '4\n1 2 3 0\n', expected: 'Desordenado\n' },
      { name: 'Um único elemento', stdin: '1\n5\n', expected: 'Ordenado\n' },
      { name: 'Decrescente', stdin: '3\n9 5 1\n', expected: 'Desordenado\n' },
    ],
  },
  {
    id: 'algoritmos-5',
    type: 'quiz',
    title: 'Quando a binária serve',
    prompt: 'Que condição a busca binária precisa para funcionar?',
    options: ['Que o array não tenha elementos repetidos', 'Que o array esteja ordenado', 'Que o array tenha um número par de elementos', 'Que o array seja de inteiros'],
    answer: 1,
    explanation: 'A busca binária descarta metade do array a cada passo porque sabe de que lado o valor precisa estar. Isso só é verdade se ele estiver ordenado.',
  },
  {
    id: 'algoritmos-6',
    type: 'quiz',
    title: 'O return mal colocado',
    prompt:
      'O que `buscar(new int[] {4, 7, 9}, 9)` devolve com este método?\n\n```java\nstatic int buscar(int[] dados, int procurado) {\n    for (int i = 0; i < dados.length; i++) {\n        if (dados[i] == procurado) {\n            return i;\n        } else {\n            return -1;\n        }\n    }\n    return -1;\n}\n```',
    options: ['`2`', '`-1`', '`0`', 'Lança uma exceção'],
    answer: 1,
    explanation: 'O `else` faz o método devolver -1 na primeira volta se o primeiro elemento não coincidir: ele nunca chega a olhar os demais.',
  },
];
