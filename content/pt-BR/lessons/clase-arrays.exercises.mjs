import { java } from '../../_helpers.mjs';

const lerArray = java`
import java.util.Arrays;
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

const cabecalho = `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
`;

export default [
  {
    id: 'clasearrays-1',
    type: 'code',
    title: 'Imprimir como se deve',
    prompt:
      'O programa já lê o array `dados`. Imprima-o com `Arrays.toString`, ordene-o com `Arrays.sort` e imprima-o de novo.\n\nPara a entrada:\n\n```text\n4\n8 3 5 1\n```\n\na saída é:\n\n```text\n[8, 3, 5, 1]\n[1, 3, 5, 8]\n```',
    starter: lerArray,
    hint: 'Três linhas: `System.out.println(Arrays.toString(dados));`, `Arrays.sort(dados);` e outra vez o `println`.',
    solution: `${cabecalho}        System.out.println(Arrays.toString(dados));
        Arrays.sort(dados);
        System.out.println(Arrays.toString(dados));
    }
}
`,
    require: [
      { pattern: 'Arrays\\s*\\.\\s*toString', message: 'Use `Arrays.toString`.' },
      { pattern: 'Arrays\\s*\\.\\s*sort', message: 'Use `Arrays.sort`.' },
    ],
    tests: [
      { name: 'Quatro números', stdin: '4\n8 3 5 1\n', expected: '[8, 3, 5, 1]\n[1, 3, 5, 8]\n' },
      { name: 'Um número', stdin: '1\n4\n', expected: '[4]\n[4]\n' },
    ],
  },
  {
    id: 'clasearrays-2',
    type: 'code',
    title: 'Ordenar sem perder o original',
    prompt:
      'O programa quer mostrar os dados **ordenados** e depois **do jeito que chegaram**, mas `ordenado = dados` não cria uma cópia e, ao ordenar, o original se estraga. Corrija-o com `Arrays.copyOf`.\n\nPara a entrada:\n\n```text\n4\n8 3 5 1\n```\n\na saída é:\n\n```text\nOrdenado: [1, 3, 5, 8]\nOriginal: [8, 3, 5, 1]\n```',
    starter: `${cabecalho}
        int[] ordenado = dados;
        Arrays.sort(ordenado);

        System.out.println("Ordenado: " + Arrays.toString(ordenado));
        System.out.println("Original: " + Arrays.toString(dados));
    }
}
`,
    hint: '`int[] ordenado = Arrays.copyOf(dados, dados.length);`',
    solution: `${cabecalho}
        int[] ordenado = Arrays.copyOf(dados, dados.length);
        Arrays.sort(ordenado);

        System.out.println("Ordenado: " + Arrays.toString(ordenado));
        System.out.println("Original: " + Arrays.toString(dados));
    }
}
`,
    require: [{ pattern: 'Arrays\\s*\\.\\s*copyOf|\\.\\s*clone\\s*\\(', message: 'Crie uma cópia com `Arrays.copyOf` (ou `clone`).' }],
    tests: [
      { name: 'O original é conservado', stdin: '4\n8 3 5 1\n', expected: 'Ordenado: [1, 3, 5, 8]\nOriginal: [8, 3, 5, 1]\n' },
      { name: 'Outro caso', stdin: '3\n2 9 4\n', expected: 'Ordenado: [2, 4, 9]\nOriginal: [2, 9, 4]\n' },
    ],
  },
  {
    id: 'clasearrays-3',
    type: 'code',
    title: 'Abrir espaço',
    prompt:
      'O programa lê o array `dados` e, depois, mais um número. Crie um array com **uma posição a mais** que contenha os dados anteriores e, no final, o número novo. Imprima-o.\n\nPara a entrada:\n\n```text\n3\n10 20 30\n40\n```\n\na saída é:\n\n```text\n[10, 20, 30, 40]\n```',
    starter: `${cabecalho}        int novo = teclado.nextInt();

    }
}
`,
    hint: '`dados = Arrays.copyOf(dados, dados.length + 1);` e depois guarde `novo` na última posição.',
    solution: `${cabecalho}        int novo = teclado.nextInt();
        dados = Arrays.copyOf(dados, dados.length + 1);
        dados[dados.length - 1] = novo;
        System.out.println(Arrays.toString(dados));
    }
}
`,
    tests: [
      { name: 'Acrescentar a três', stdin: '3\n10 20 30\n40\n', expected: '[10, 20, 30, 40]\n' },
      { name: 'Acrescentar a um', stdin: '1\n5\n6\n', expected: '[5, 6]\n' },
    ],
  },
  {
    id: 'clasearrays-4',
    type: 'code',
    title: 'São iguais?',
    prompt:
      'A entrada contém dois arrays, cada um precedido de seu tamanho. Indique se eles têm **o mesmo conteúdo**.\n\nPara a entrada:\n\n```text\n3\n1 2 3\n3\n1 2 3\n```\n\na saída é:\n\n```text\nIguais\n```\n\nCaso contrário, imprima `Diferentes`.',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] a = new int[teclado.nextInt()];
        for (int i = 0; i < a.length; i++) {
            a[i] = teclado.nextInt();
        }
        int[] b = new int[teclado.nextInt()];
        for (int i = 0; i < b.length; i++) {
            b[i] = teclado.nextInt();
        }

    }
}
`,
    hint: '`a == b` compara referências. Use `Arrays.equals(a, b)`.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] a = new int[teclado.nextInt()];
        for (int i = 0; i < a.length; i++) {
            a[i] = teclado.nextInt();
        }
        int[] b = new int[teclado.nextInt()];
        for (int i = 0; i < b.length; i++) {
            b[i] = teclado.nextInt();
        }
        System.out.println(Arrays.equals(a, b) ? "Iguais" : "Diferentes");
    }
}
`,
    tests: [
      { name: 'Mesmo conteúdo', stdin: '3\n1 2 3\n3\n1 2 3\n', expected: 'Iguais\n' },
      { name: 'Ordem diferente', stdin: '3\n1 2 3\n3\n3 2 1\n', expected: 'Diferentes\n' },
      { name: 'Tamanho diferente', stdin: '2\n1 2\n3\n1 2 3\n', expected: 'Diferentes\n' },
    ],
  },
  {
    id: 'clasearrays-5',
    type: 'quiz',
    title: 'Cópia ou alias',
    prompt: 'O que este código imprime?\n\n```java\nint[] a = {1, 2, 3};\nint[] b = Arrays.copyOf(a, a.length);\nb[0] = 50;\nSystem.out.println(a[0]);\n```',
    options: ['`50`', '`1`', '`0`', 'Lança uma exceção'],
    answer: 1,
    explanation: '`copyOf` cria um array novo e independente: modificar a cópia não afeta o original.',
  },
  {
    id: 'clasearrays-6',
    type: 'quiz',
    title: 'Ampliar com copyOf',
    prompt: 'O que `b` contém depois de `int[] b = Arrays.copyOf(new int[] {4, 5}, 4);`?',
    options: ['`[4, 5]`', '`[4, 5, 0, 0]`', '`[4, 5, 4, 5]`', 'Dá erro porque 4 é maior que o tamanho'],
    answer: 1,
    explanation: 'Se o tamanho pedido for maior, as posições novas são preenchidas com o valor padrão do tipo (0 para `int`).',
  },
];
