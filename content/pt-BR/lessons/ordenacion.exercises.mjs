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

        // Ordene aqui o array

        for (int d : dados) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`;

export default [
  {
    id: 'ordenacion-1',
    type: 'code',
    title: 'Trocar as pontas',
    prompt:
      'O programa lê um array. Troque seu **primeiro** elemento pelo **último** (deve servir para qualquer tamanho) e imprima o resultado.\n\nPara a entrada:\n\n```text\n5\n1 2 3 4 5\n```\n\na saída é:\n\n```text\n5 2 3 4 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }

        // Troque aqui o primeiro e o último

        for (int d : dados) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    hint: 'Três passos com uma variável auxiliar: `int aux = dados[0];`, `dados[0] = dados[dados.length - 1];`, `dados[dados.length - 1] = aux;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }

        int aux = dados[0];
        dados[0] = dados[dados.length - 1];
        dados[dados.length - 1] = aux;

        for (int d : dados) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    tests: [
      { name: 'Cinco elementos', stdin: '5\n1 2 3 4 5\n', expected: '5 2 3 4 1\n' },
      { name: 'Dois elementos', stdin: '2\n7 9\n', expected: '9 7\n' },
      { name: 'Um elemento', stdin: '1\n4\n', expected: '4\n' },
    ],
  },
  {
    id: 'ordenacion-2',
    type: 'code',
    title: 'Sua própria bolha',
    prompt:
      'Ordene o array do **menor para o maior** escrevendo você mesmo o algoritmo (bolha ou seleção), **sem usar** `Arrays.sort`.\n\nPara a entrada:\n\n```text\n6\n5 2 8 1 9 3\n```\n\na saída é:\n\n```text\n1 2 3 5 8 9\n```',
    starter: lerArray,
    hint: 'Dois laços aninhados. Na bolha, o interno vai de 0 até `length - 1 - passada` e compara `dados[i]` com `dados[i + 1]`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }

        for (int passada = 0; passada < dados.length - 1; passada++) {
            for (int i = 0; i < dados.length - 1 - passada; i++) {
                if (dados[i] > dados[i + 1]) {
                    int aux = dados[i];
                    dados[i] = dados[i + 1];
                    dados[i + 1] = aux;
                }
            }
        }

        for (int d : dados) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*(sort|parallelSort)|\\.\\s*sorted\\s*\\(|Collections', message: 'Escreva você mesmo o algoritmo, sem `Arrays.sort`.' }],
    tests: [
      { name: 'Seis números', stdin: '6\n5 2 8 1 9 3\n', expected: '1 2 3 5 8 9\n' },
      { name: 'Já ordenado', stdin: '4\n1 2 3 4\n', expected: '1 2 3 4\n' },
      { name: 'Ao contrário e com repetidos', stdin: '5\n9 7 7 3 -1\n', expected: '-1 3 7 7 9\n' },
      { name: 'Um elemento', stdin: '1\n5\n', expected: '5\n' },
    ],
  },
  {
    id: 'ordenacion-3',
    type: 'code',
    title: 'Do maior para o menor',
    prompt:
      'Ordene o array do **maior para o menor**, também sem `Arrays.sort`.\n\nPara a entrada:\n\n```text\n5\n4 9 1 7 3\n```\n\na saída é:\n\n```text\n9 7 4 3 1\n```',
    starter: lerArray,
    hint: 'É o mesmo algoritmo com a comparação invertida: troque quando o da esquerda for **menor** que o da direita.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }

        for (int i = 0; i < dados.length - 1; i++) {
            int posMaximo = i;
            for (int j = i + 1; j < dados.length; j++) {
                if (dados[j] > dados[posMaximo]) {
                    posMaximo = j;
                }
            }
            int aux = dados[i];
            dados[i] = dados[posMaximo];
            dados[posMaximo] = aux;
        }

        for (int d : dados) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
`,
    forbid: [{ pattern: 'Arrays\\s*\\.\\s*(sort|parallelSort)|\\.\\s*sorted\\s*\\(|Collections', message: 'Escreva você mesmo o algoritmo, sem `Arrays.sort`.' }],
    tests: [
      { name: 'Cinco números', stdin: '5\n4 9 1 7 3\n', expected: '9 7 4 3 1\n' },
      { name: 'Com repetidos', stdin: '4\n2 2 5 1\n', expected: '5 2 2 1\n' },
      { name: 'Já em ordem decrescente', stdin: '3\n3 2 1\n', expected: '3 2 1\n' },
    ],
  },
  {
    id: 'ordenacion-4',
    type: 'code',
    title: 'O pódio',
    prompt:
      'A entrada são as pontuações de uma competição (pelo menos três). Ordene-as com `Arrays.sort` e imprima as **três melhores**, da maior para a menor.\n\nPara a entrada:\n\n```text\n6\n72 95 60 88 91 79\n```\n\na saída é:\n\n```text\nOuro: 95\nPrata: 91\nBronze: 88\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] pontos = new int[teclado.nextInt()];
        for (int i = 0; i < pontos.length; i++) {
            pontos[i] = teclado.nextInt();
        }

    }
}
`,
    hint: '`Arrays.sort(pontos)` ordena do menor para o maior: as três melhores ficam nas três **últimas** posições.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] pontos = new int[teclado.nextInt()];
        for (int i = 0; i < pontos.length; i++) {
            pontos[i] = teclado.nextInt();
        }
        Arrays.sort(pontos);
        int n = pontos.length;
        System.out.println("Ouro: " + pontos[n - 1]);
        System.out.println("Prata: " + pontos[n - 2]);
        System.out.println("Bronze: " + pontos[n - 3]);
    }
}
`,
    require: [{ pattern: 'Arrays\\s*\\.\\s*sort', message: 'Ordene com `Arrays.sort`.' }],
    tests: [
      { name: 'Seis participantes', stdin: '6\n72 95 60 88 91 79\n', expected: 'Ouro: 95\nPrata: 91\nBronze: 88\n' },
      { name: 'Só três', stdin: '3\n10 30 20\n', expected: 'Ouro: 30\nPrata: 20\nBronze: 10\n' },
    ],
  },
  {
    id: 'ordenacion-5',
    type: 'quiz',
    title: 'Uma passada de bolha',
    prompt: 'Depois de **uma única passada** completa da bolha (ordenando do menor para o maior) sobre `{4, 1, 3, 9, 2}`, como fica o array?',
    options: ['`1 3 4 2 9`', '`1 2 3 4 9`', '`1 4 3 2 9`', '`4 1 3 2 9`'],
    answer: 0,
    explanation: 'Comparações: 4-1 (troca) → 1 4 3 9 2; 4-3 (troca) → 1 3 4 9 2; 4-9 (não); 9-2 (troca) → 1 3 4 2 9. O maior fica no final.',
  },
  {
    id: 'ordenacion-6',
    type: 'quiz',
    title: 'Arrays.sort',
    prompt: 'O que `Arrays.sort(dados);` faz?',
    options: [
      'Devolve uma cópia ordenada e deixa `dados` como estava',
      'Ordena o próprio array `dados`, do menor para o maior',
      'Ordena o array do maior para o menor',
      'Só verifica se o array está ordenado',
    ],
    answer: 1,
    explanation: 'Ordena *no lugar*: modifica o array que recebe e não devolve nada.',
  },
];
