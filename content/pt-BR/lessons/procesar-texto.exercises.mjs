import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

    }
}
`;

export default [
  {
    id: 'texto-1',
    type: 'code',
    title: 'De trás para frente',
    prompt:
      'O programa lê uma linha em `texto`. Imprima-a **invertida**, usando um `StringBuilder`.\n\nPara a entrada `Oi Java`:\n\n```text\navaJ iO\n```',
    starter,
    hint: '`new StringBuilder(texto).reverse()` faz todo o trabalho.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println(new StringBuilder(texto).reverse());
    }
}
`,
    require: [{ pattern: 'StringBuilder', message: 'Use um `StringBuilder`.' }],
    tests: [
      { name: 'Oi Java', stdin: 'Oi Java\n', expected: 'avaJ iO\n' },
      { name: 'Uma letra', stdin: 'x\n', expected: 'x\n' },
      { name: 'Números', stdin: '12345\n', expected: '54321\n' },
    ],
  },
  {
    id: 'texto-2',
    type: 'code',
    title: 'Sem espaços',
    prompt:
      'O programa lê uma linha em `texto`. Construa com um `StringBuilder` uma versão **sem espaços** e imprima-a, junto com o número de espaços eliminados.\n\nPara a entrada `um dois  tres`:\n\n```text\numdoistres\nEspaços: 3\n```',
    starter,
    hint: 'Percorra o texto: se o caractere for `\' \'`, conte; senão, `append`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        StringBuilder sb = new StringBuilder();
        int espacos = 0;
        for (char c : texto.toCharArray()) {
            if (c == ' ') {
                espacos++;
            } else {
                sb.append(c);
            }
        }
        System.out.println(sb);
        System.out.println("Espaços: " + espacos);
    }
}
`,
    tests: [
      { name: 'Três espaços', stdin: 'um dois  tres\n', expected: 'umdoistres\nEspaços: 3\n' },
      { name: 'Sem espaços', stdin: 'Java\n', expected: 'Java\nEspaços: 0\n' },
    ],
  },
  {
    id: 'texto-3',
    type: 'code',
    title: 'Cifra de César',
    prompt:
      'A primeira linha da entrada é um deslocamento (entre 0 e 25) e a segunda, uma mensagem em **minúsculas**. Cifre a mensagem deslocando cada letra de `a` a `z` esse número de posições (depois do `z` volta-se ao `a`). Os demais caracteres não mudam.\n\nPara a entrada:\n\n```text\n3\noi zebra\n```\n\na saída é:\n\n```text\nrl cheud\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int deslocamento = teclado.nextInt();
        teclado.nextLine();
        String mensagem = teclado.nextLine();

    }
}
`,
    hint: 'Para cada letra: `(char) (\'a\' + (c - \'a\' + deslocamento) % 26)`. Acrescente o resultado a um `StringBuilder`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int deslocamento = teclado.nextInt();
        teclado.nextLine();
        String mensagem = teclado.nextLine();
        StringBuilder cifrado = new StringBuilder();
        for (char c : mensagem.toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                cifrado.append((char) ('a' + (c - 'a' + deslocamento) % 26));
            } else {
                cifrado.append(c);
            }
        }
        System.out.println(cifrado);
    }
}
`,
    tests: [
      { name: 'Deslocamento 3', stdin: '3\noi zebra\n', expected: 'rl cheud\n' },
      { name: 'Sem deslocamento', stdin: '0\nabc xyz\n', expected: 'abc xyz\n' },
      { name: 'Dá a volta', stdin: '1\nzz top, 99\n', expected: 'aa upq, 99\n' },
      { name: 'Deslocamento 25', stdin: '25\nb\n', expected: 'a\n' },
    ],
  },
  {
    id: 'texto-4',
    type: 'code',
    title: 'A palavra mais longa',
    prompt:
      'O programa lê uma frase cujas palavras estão separadas por um espaço. Imprima quantas palavras ela tem e qual é a **mais longa** (em caso de empate, a primeira).\n\nPara a entrada `o rapido morcego voa`:\n\n```text\nPalavras: 4\nMais longa: morcego\n```',
    starter,
    hint: '`String[] palavras = texto.split(" ");` e depois o algoritmo do máximo, comparando `length()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String[] palavras = texto.split(" ");
        String maisLonga = palavras[0];
        for (String p : palavras) {
            if (p.length() > maisLonga.length()) {
                maisLonga = p;
            }
        }
        System.out.println("Palavras: " + palavras.length);
        System.out.println("Mais longa: " + maisLonga);
    }
}
`,
    tests: [
      { name: 'Quatro palavras', stdin: 'o rapido morcego voa\n', expected: 'Palavras: 4\nMais longa: morcego\n' },
      { name: 'Empate: a primeira', stdin: 'sol mar rio\n', expected: 'Palavras: 3\nMais longa: sol\n' },
      { name: 'Uma palavra', stdin: 'Java\n', expected: 'Palavras: 1\nMais longa: Java\n' },
    ],
  },
  {
    id: 'texto-5',
    type: 'quiz',
    title: 'Aritmética de caracteres',
    prompt: 'O que `System.out.println((char) (\'a\' + 4));` imprime?',
    options: ['`a4`', '`e`', '`101`', '`d`'],
    answer: 1,
    explanation: 'Os códigos das letras são consecutivos: a, b, c, d, e. Quatro posições depois do `a` está o `e`; o casting converte o número em caractere.',
  },
  {
    id: 'texto-6',
    type: 'quiz',
    title: 'Por que StringBuilder',
    prompt: 'Por que é melhor usar `StringBuilder` do que `+=` para construir um texto dentro de um laço longo?',
    options: [
      'Porque `+=` não funciona com `String`',
      'Porque as `String` são imutáveis e cada `+=` cria um texto novo copiando tudo o que havia antes',
      'Porque `StringBuilder` ocupa menos caracteres',
      'Porque `StringBuilder` verifica a ortografia',
    ],
    answer: 1,
    explanation: 'Um `StringBuilder` modifica o mesmo objeto; com `String`, milhares de textos intermediários são criados e descartados.',
  },
];
