import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tipos-1',
    type: 'code',
    title: 'Cada dado na sua caixa',
    prompt:
      'Declare quatro variáveis com o **tipo mais adequado** e estes valores, e imprima-as nesta ordem (uma por linha):\n\n- `distanciaSolKm`: 149600000000 (não cabe em um `int`)\n- `pi`: 3.1416\n- `inicial`: a letra J\n- `matriculado`: verdadeiro\n\n```text\n149600000000\n3.1416\nJ\ntrue\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Declare as quatro variáveis


        System.out.println(distanciaSolKm);
        System.out.println(pi);
        System.out.println(inicial);
        System.out.println(matriculado);
    }
}
`,
    hint: 'Um inteiro que não cabe em `int` é um `long`, e o literal leva `L` no final. Um caractere vai entre aspas simples.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        long distanciaSolKm = 149_600_000_000L;
        double pi = 3.1416;
        char inicial = 'J';
        boolean matriculado = true;

        System.out.println(distanciaSolKm);
        System.out.println(pi);
        System.out.println(inicial);
        System.out.println(matriculado);
    }
}
`,
    require: [
      { pattern: 'long\\s+distanciaSolKm\\b', message: '`distanciaSolKm` deve ser do tipo `long`.' },
      { pattern: 'double\\s+pi\\b', message: '`pi` deve ser do tipo `double`.' },
      { pattern: 'char\\s+inicial\\b', message: '`inicial` deve ser do tipo `char`.' },
      { pattern: 'boolean\\s+matriculado\\b', message: '`matriculado` deve ser do tipo `boolean`.' },
    ],
    tests: [{ name: 'Imprime os quatro valores', expected: '149600000000\n3.1416\nJ\ntrue\n' }],
  },
  {
    id: 'tipos-2',
    type: 'code',
    title: 'Milissegundos de um ano',
    prompt:
      'Este programa calcula quantos milissegundos tem um ano de 365 dias, mas **imprime um resultado absurdo** por causa de um estouro. Corrija para que ele imprima:\n\n```text\n31536000000\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int milissegundos = 365 * 24 * 60 * 60 * 1000;
        System.out.println(milissegundos);
    }
}
`,
    hint: 'Não basta mudar o tipo da variável: a multiplicação continua sendo feita com `int`. Faça com que o primeiro número seja `long`: `365L`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        long milissegundos = 365L * 24 * 60 * 60 * 1000;
        System.out.println(milissegundos);
    }
}
`,
    forbid: [{ pattern: '31_?536_?000_?000', message: 'Não escreva o resultado à mão: deixe o programa calcular.' }],
    tests: [{ name: 'Calcula sem estourar', expected: '31536000000\n' }],
  },
  {
    id: 'tipos-3',
    type: 'code',
    title: 'Um cupom formatado',
    prompt:
      'Usando **uma única instrução** `println` e sequências de escape, imprima este cupom (entre o nome e o preço há uma **tabulação**):\n\n```text\nCafé\t1.20\nTorrada\t2.50\nTotal: "3.70"\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("");
    }
}
`,
    hint: '`\\n` quebra a linha, `\\t` é uma tabulação e `\\"` escreve aspas dentro do texto.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Café\t1.20\nTorrada\t2.50\nTotal: \"3.70\"");
    }
}
`,
    require: [{ pattern: '\\\\t', message: 'Use a sequência de escape `\\t` para a tabulação.' }],
    forbid: [{ pattern: 'println[\\s\\S]*println', message: 'Use uma única instrução `println`.' }],
    tests: [{ name: 'Imprime o cupom', expected: 'Café\t1.20\nTorrada\t2.50\nTotal: "3.70"\n' }],
  },
  {
    id: 'tipos-4',
    type: 'quiz',
    title: 'Decimais traiçoeiros',
    prompt: 'O que `System.out.println(0.1 + 0.2 == 0.3);` imprime?',
    options: ['`true`', '`false`', '`0.3`', 'Um erro de compilação'],
    answer: 1,
    explanation: '0.1 + 0.2 dá 0.30000000000000004 por causa da representação binária dos decimais. Nunca compare `double` com `==`.',
  },
  {
    id: 'tipos-5',
    type: 'quiz',
    title: 'O tipo correto',
    prompt: 'Qual é a declaração correta?',
    options: ["`char letra = \"A\";`", '`float preco = 9.99;`', '`long grande = 5000000000L;`', '`boolean ativo = "true";`'],
    answer: 2,
    explanation: 'Um `char` vai com aspas simples, um literal `float` precisa do `f` e um `boolean` não leva aspas.',
  },
];
