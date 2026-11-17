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
    id: 'anidados-1',
    type: 'code',
    title: 'Um retângulo',
    prompt:
      'Leia dois inteiros, `linhas` e `colunas`, e desenhe um retângulo de cerquilhas (`#`) com laços aninhados.\n\nPara a entrada `3 5`:\n\n```text\n#####\n#####\n#####\n```',
    starter,
    hint: 'O laço externo percorre as linhas; o interno imprime `colunas` cerquilhas com `print`; ao terminar cada linha, um `println()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int linhas = teclado.nextInt();
        int colunas = teclado.nextInt();
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                System.out.print("#");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', message: 'Use dois laços, um dentro do outro.' }],
    forbid: [{ pattern: '"#{2,}"', message: 'Imprima as cerquilhas uma a uma com o laço interno.' }],
    tests: [
      { name: '3 x 5', stdin: '3 5\n', expected: '#####\n#####\n#####\n' },
      { name: '2 x 2', stdin: '2 2\n', expected: '##\n##\n' },
      { name: '1 x 7', stdin: '1 7\n', expected: '#######\n' },
    ],
  },
  {
    id: 'anidados-2',
    type: 'code',
    title: 'A escada de números',
    prompt:
      'Leia um inteiro `n` e desenhe uma escada de `n` linhas: a linha `k` contém os números de 1 a `k` separados por um espaço.\n\nPara a entrada `4`:\n\n```text\n1\n1 2\n1 2 3\n1 2 3 4\n```',
    starter,
    hint: 'O limite do laço interno é a variável do externo: `for (int i = 1; i <= linha; i++)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int linha = 1; linha <= n; linha++) {
            for (int i = 1; i <= linha; i++) {
                System.out.print(i + " ");
            }
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b[\\s\\S]*\\b(for|while)\\b', message: 'Use dois laços, um dentro do outro.' }],
    tests: [
      { name: 'Quatro linhas', stdin: '4\n', expected: '1\n1 2\n1 2 3\n1 2 3 4\n' },
      { name: 'Uma linha', stdin: '1\n', expected: '1\n' },
      { name: 'Seis linhas', stdin: '6\n', expected: '1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5\n1 2 3 4 5 6\n' },
    ],
  },
  {
    id: 'anidados-3',
    type: 'code',
    title: 'É primo?',
    prompt:
      'Um número é **primo** se só é divisível por 1 e por ele mesmo. Leia um inteiro maior que 1 e indique se ele é primo, procurando divisores com um laço e saindo com `break` assim que encontrar um.\n\nPara a entrada `91` (que é 7 × 13):\n\n```text\n91 não é primo\n```\n\nPara um primo, por exemplo `13`, imprima `13 é primo`.',
    starter,
    hint: 'Use um `boolean ehPrimo = true;`. Teste os divisores de 2 até `n - 1`; se algum dividir `n`, faça `ehPrimo = false` e `break`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        boolean ehPrimo = true;
        for (int i = 2; i < n; i++) {
            if (n % i == 0) {
                ehPrimo = false;
                break;
            }
        }
        System.out.println(n + (ehPrimo ? " é primo" : " não é primo"));
    }
}
`,
    require: [
      { pattern: '\\b(for|while)\\b', message: 'Procure os divisores com um laço.' },
      { pattern: '\\bbreak\\b', message: 'Saia do laço com `break` assim que encontrar um divisor.' },
    ],
    tests: [
      { name: '91 = 7 x 13', stdin: '91\n', expected: '91 não é primo\n' },
      { name: '13', stdin: '13\n', expected: '13 é primo\n' },
      { name: '2, o primeiro primo', stdin: '2\n', expected: '2 é primo\n' },
      { name: '97', stdin: '97\n', expected: '97 é primo\n' },
      { name: '100', stdin: '100\n', expected: '100 não é primo\n' },
    ],
  },
  {
    id: 'anidados-4',
    type: 'code',
    title: 'Pular os múltiplos',
    prompt:
      'Leia um inteiro `n` e imprima, um por linha, os números de 1 a `n` **pulando os múltiplos de 4** com `continue`.\n\nPara a entrada `9`:\n\n```text\n1\n2\n3\n5\n6\n7\n9\n```',
    starter,
    hint: 'No começo do corpo: `if (i % 4 == 0) { continue; }` e depois o `println`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 1; i <= n; i++) {
            if (i % 4 == 0) {
                continue;
            }
            System.out.println(i);
        }
    }
}
`,
    require: [{ pattern: '\\bcontinue\\b', message: 'Use `continue` para pular os múltiplos de 4.' }],
    tests: [
      { name: 'Até 9', stdin: '9\n', expected: '1\n2\n3\n5\n6\n7\n9\n' },
      { name: 'Até 4', stdin: '4\n', expected: '1\n2\n3\n' },
    ],
  },
  {
    id: 'anidados-5',
    type: 'quiz',
    title: 'Voltas totais',
    prompt:
      'Quantas vezes `x` é impresso?\n\n```java\nfor (int i = 0; i < 4; i++) {\n    for (int j = 0; j < 3; j++) {\n        System.out.print("x");\n    }\n}\n```',
    options: ['7', '12', '16', '9'],
    answer: 1,
    explanation: 'Para cada uma das 4 voltas do laço externo, o interno dá suas 3 voltas: 4 × 3 = 12.',
  },
];
