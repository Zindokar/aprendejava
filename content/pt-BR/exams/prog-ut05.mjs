import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT5 · Arrays e strings',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Dado `int[] a = new int[6];`, o que acontece ao executar `a[6] = 1;`?',
      options: ['Um 1 é guardado no último elemento', 'O array cresce automaticamente', 'É lançada uma `ArrayIndexOutOfBoundsException`', 'Não compila'],
      answer: 2,
      explanation: 'Os índices válidos vão de 0 a 5. O compilador não detecta; falha ao executar.',
    },
    {
      id: 'q2',
      prompt: 'O que este código imprime?\n\n```java\nint[] a = {3, 6, 9};\nint[] b = a;\nb[1] = 0;\nSystem.out.println(a[1]);\n```',
      options: ['`6`', '`0`', '`3`', '`9`'],
      answer: 1,
      explanation: '`b = a` copia a referência: `a` e `b` são o mesmo array.',
    },
    {
      id: 'q3',
      prompt: 'O que este código imprime?\n\n```java\nint[] dados = {4, 8, 15, 16};\nint total = 0;\nfor (int i = 0; i < dados.length; i += 2) {\n    total += dados[i];\n}\nSystem.out.println(total);\n```',
      options: ['`43`', '`19`', '`24`', '`12`'],
      answer: 1,
      explanation: 'O laço visita os índices 0 e 2: 4 + 15 = 19.',
    },
    {
      id: 'q4',
      prompt: 'Qual é a diferença entre `dados.length` (array) e `texto.length()` (String)?',
      options: [
        'Nenhuma: podem ser usados indistintamente',
        'Nos arrays `length` é um atributo, sem parênteses; em `String`, `length()` é um método',
        '`length` conta a partir de 0 e `length()` a partir de 1',
        '`length()` só existe nos arrays',
      ],
      answer: 1,
      explanation: 'É uma irregularidade da linguagem que é preciso lembrar: `array.length` e `texto.length()`.',
    },
    {
      id: 'q5',
      prompt: 'Na busca linear, o que se devolve por convenção quando o valor não está no array?',
      options: ['`0`', '`-1`', '`null`', 'O tamanho do array'],
      answer: 1,
      explanation: '`-1` não pode ser um índice válido, então serve para indicar «não encontrado». `0` seria ambíguo: é a primeira posição.',
    },
    {
      id: 'q6',
      prompt: 'Na ordenação por bolha do menor para o maior, o que fica garantido depois da **primeira passada**?',
      options: ['Que o array está ordenado', 'Que o menor elemento está no começo', 'Que o maior elemento está no final', 'Nada'],
      answer: 2,
      explanation: 'A cada passada, o maior dos que restam «flutua» até sua posição definitiva no final.',
    },
    {
      id: 'q7',
      prompt: 'Dada `int[][] m = new int[3][5];`, quantos elementos ela tem no total e qual é o último?',
      options: ['8 elementos; `m[3][5]`', '15 elementos; `m[2][4]`', '15 elementos; `m[3][5]`', '8 elementos; `m[2][4]`'],
      answer: 1,
      explanation: '3 linhas × 5 colunas = 15. Os índices vão até `linhas - 1` e `colunas - 1`.',
    },
    {
      id: 'q8',
      prompt: 'O que `int[] c = Arrays.copyOf(a, a.length);` faz?',
      options: [
        'Faz com que `c` e `a` sejam o mesmo array',
        'Cria um array novo, independente, com os mesmos valores de `a`',
        'Ordena `a` e o guarda em `c`',
        'Esvazia o array `a`',
      ],
      answer: 1,
      explanation: '`copyOf` cria uma cópia: modificar `c` não afeta `a`.',
    },
    {
      id: 'q9',
      prompt: 'O que `System.out.println((char) (\'A\' + 2));` imprime?',
      options: ['`A2`', '`67`', '`C`', '`B`'],
      answer: 2,
      explanation: 'O código de `A` mais 2 é o código de `C`; o casting para `char` o mostra como letra.',
    },
    {
      id: 'q10',
      prompt: 'Qual destes textos cumpre o padrão `\\d{2}-[a-z]+`?',
      options: ['`5-abc`', '`12-ABC`', '`12-`', '`12-xyz`'],
      answer: 3,
      explanation: 'São necessários exatamente dois dígitos, um hífen e uma ou mais letras minúsculas.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut05-p1',
      title: 'Problema 1 · Acima da média',
      prompt:
        'A entrada começa com a quantidade de notas (pelo menos uma) e continua com as notas, que são inteiros. Imprima a **média** com duas casas decimais e, na linha seguinte, as notas que estão **estritamente acima** da média, na mesma ordem em que chegaram e separadas por um espaço. Se não houver nenhuma, deixe essa linha vazia.\n\nPara a entrada:\n\n```text\n5\n4 9 6 3 8\n```\n\na saída é:\n\n```text\nMédia: 6,00\n9 8\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();
        int[] notas = new int[quantidade];
        int soma = 0;
        for (int i = 0; i < quantidade; i++) {
            notas[i] = teclado.nextInt();
            soma += notas[i];
        }
        double media = (double) soma / quantidade;
        System.out.printf("Média: %.2f%n", media);
        StringBuilder sb = new StringBuilder();
        for (int nota : notas) {
            if (nota > media) {
                sb.append(nota).append(" ");
            }
        }
        System.out.println(sb.toString().trim());
    }
}
`,
      tests: [
        { name: 'Exemplo do enunciado', stdin: '5\n4 9 6 3 8\n', expected: 'Média: 6,00\n9 8\n' },
        { name: 'Todas iguais', stdin: '3\n7 7 7\n', expected: 'Média: 7,00\n\n' },
        { name: 'Média com decimais', stdin: '4\n1 2 3 5\n', expected: 'Média: 2,75\n3 5\n' },
      ],
    },
    {
      id: 'exam-prog-ut05-p2',
      title: 'Problema 2 · Diagonais',
      prompt:
        'A entrada começa com um inteiro `n` e continua com os `n` × `n` valores de uma matriz quadrada, linha a linha. Imprima a soma da **diagonal principal** (do canto superior esquerdo ao inferior direito) e a da **diagonal secundária** (do canto superior direito ao inferior esquerdo).\n\nPara a entrada:\n\n```text\n3\n1 2 3\n4 5 6\n7 8 9\n```\n\na saída é:\n\n```text\nPrincipal: 15\nSecundária: 15\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int[][] m = new int[n][n];
        for (int l = 0; l < n; l++) {
            for (int c = 0; c < n; c++) {
                m[l][c] = teclado.nextInt();
            }
        }
        int principal = 0;
        int secundaria = 0;
        for (int i = 0; i < n; i++) {
            principal += m[i][i];
            secundaria += m[i][n - 1 - i];
        }
        System.out.println("Principal: " + principal);
        System.out.println("Secundária: " + secundaria);
    }
}
`,
      tests: [
        { name: 'Exemplo do enunciado', stdin: '3\n1 2 3\n4 5 6\n7 8 9\n', expected: 'Principal: 15\nSecundária: 15\n' },
        { name: 'Matriz 2 x 2', stdin: '2\n1 2\n3 4\n', expected: 'Principal: 5\nSecundária: 5\n' },
        { name: 'Diagonais diferentes', stdin: '3\n2 0 1\n0 3 0\n5 0 4\n', expected: 'Principal: 9\nSecundária: 9\n' },
        { name: 'Matriz 1 x 1', stdin: '1\n7\n', expected: 'Principal: 7\nSecundária: 7\n' },
        { name: 'Quatro por quatro', stdin: '4\n1 0 0 2\n0 1 2 0\n0 2 1 0\n3 0 0 1\n', expected: 'Principal: 4\nSecundária: 9\n' },
      ],
    },
  ],
};
