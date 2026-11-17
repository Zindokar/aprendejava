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
    id: 'acumuladores-1',
    type: 'code',
    title: 'Soma até n',
    prompt:
      'Leia um inteiro positivo `n` e calcule a soma de todos os números de 1 a `n` com um laço e um acumulador.\n\nPara a entrada `100`:\n\n```text\n5050\n```',
    starter,
    hint: '`int soma = 0;` antes do laço e `soma += i;` dentro.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int soma = 0;
        for (int i = 1; i <= n; i++) {
            soma += i;
        }
        System.out.println(soma);
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b', message: 'Calcule a soma com um laço.' }],
    tests: [
      { name: 'Até 100', stdin: '100\n', expected: '5050\n' },
      { name: 'Até 1', stdin: '1\n', expected: '1\n' },
      { name: 'Até 10', stdin: '10\n', expected: '55\n' },
    ],
  },
  {
    id: 'acumuladores-2',
    type: 'code',
    title: 'Fatorial',
    prompt:
      'O **fatorial** de `n` é o produto de todos os inteiros de 1 a `n` (por exemplo, 5! = 1 × 2 × 3 × 4 × 5 = 120). Leia um inteiro `n` entre 0 e 20 e imprima seu fatorial. O fatorial de 0 é 1.\n\nPara a entrada `5`:\n\n```text\n120\n```\n\nO fatorial cresce muito rápido: use uma variável `long` para o resultado.',
    starter,
    hint: 'Um acumulador de produtos começa em 1: `long fatorial = 1;` e dentro do laço `fatorial *= i;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        long fatorial = 1;
        for (int i = 2; i <= n; i++) {
            fatorial *= i;
        }
        System.out.println(fatorial);
    }
}
`,
    require: [{ pattern: '\\blong\\b', message: 'Use uma variável `long` para o fatorial.' }],
    tests: [
      { name: '5!', stdin: '5\n', expected: '120\n' },
      { name: '0!', stdin: '0\n', expected: '1\n' },
      { name: '1!', stdin: '1\n', expected: '1\n' },
      { name: '20! (não cabe em um int)', stdin: '20\n', expected: '2432902008176640000\n' },
    ],
  },
  {
    id: 'acumuladores-3',
    type: 'code',
    title: 'Máxima e mínima',
    prompt:
      'A primeira linha da entrada é a quantidade de temperaturas (pelo menos uma) e a segunda, as temperaturas (inteiros, podem ser negativos). Imprima a mais alta e a mais baixa.\n\nPara a entrada:\n\n```text\n5\n-8 -3 -12 -5 -9\n```\n\na saída é:\n\n```text\nMáxima: -3\nMínima: -12\n```',
    starter,
    hint: 'Inicialize `maxima` e `minima` com a **primeira** temperatura, não com 0, e percorra as demais.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();
        int maxima = teclado.nextInt();
        int minima = maxima;
        for (int i = 1; i < quantidade; i++) {
            int t = teclado.nextInt();
            if (t > maxima) {
                maxima = t;
            }
            if (t < minima) {
                minima = t;
            }
        }
        System.out.println("Máxima: " + maxima);
        System.out.println("Mínima: " + minima);
    }
}
`,
    forbid: [{ pattern: 'Math\\s*\\.\\s*(max|min)', message: 'Resolva com `if`, sem `Math.max` nem `Math.min`.' }],
    tests: [
      { name: 'Todas negativas', stdin: '5\n-8 -3 -12 -5 -9\n', expected: 'Máxima: -3\nMínima: -12\n' },
      { name: 'Todas positivas', stdin: '4\n21 35 18 27\n', expected: 'Máxima: 35\nMínima: 18\n' },
      { name: 'Uma só', stdin: '1\n7\n', expected: 'Máxima: 7\nMínima: 7\n' },
    ],
  },
  {
    id: 'acumuladores-4',
    type: 'code',
    title: 'Média até a sentinela',
    prompt:
      'Leia notas inteiras até chegar um `-1` (a sentinela, que **não** é uma nota). Imprima quantas notas foram lidas e sua média com **duas casas decimais**. Se não houver nenhuma nota, imprima `Sem notas`.\n\nPara a entrada `7 8 10 -1`:\n\n```text\nNotas: 3\nMédia: 8,33\n```',
    starter,
    hint: 'Leitura antecipada: leia uma nota antes do `while (nota != -1)` e outra no final de cada volta. Dentro, some e conte. Converta para `double` ao dividir.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int soma = 0;
        int quantidade = 0;
        int nota = teclado.nextInt();
        while (nota != -1) {
            soma += nota;
            quantidade++;
            nota = teclado.nextInt();
        }
        if (quantidade == 0) {
            System.out.println("Sem notas");
        } else {
            System.out.println("Notas: " + quantidade);
            System.out.printf("Média: %.2f%n", (double) soma / quantidade);
        }
    }
}
`,
    tests: [
      { name: 'Três notas', stdin: '7 8 10 -1\n', expected: 'Notas: 3\nMédia: 8,33\n' },
      { name: 'Nenhuma nota', stdin: '-1\n', expected: 'Sem notas\n' },
      { name: 'Uma nota', stdin: '6 -1\n', expected: 'Notas: 1\nMédia: 6,00\n' },
      { name: 'Com zeros', stdin: '0 0 5 5 -1\n', expected: 'Notas: 4\nMédia: 2,50\n' },
    ],
  },
  {
    id: 'acumuladores-5',
    type: 'code',
    title: 'Senha numérica',
    prompt:
      'Um caixa eletrônico aceita como PIN um número entre 1000 e 9999. Leia tentativas até chegar uma válida; para **cada tentativa incorreta** imprima `PIN inválido`. No final, imprima o PIN aceito e quantas tentativas foram necessárias no total.\n\nPara a entrada `12 99999 4321`:\n\n```text\nPIN inválido\nPIN inválido\nPIN aceito: 4321\nTentativas: 3\n```',
    starter,
    hint: 'Leia o primeiro PIN antes do laço com `tentativas = 1`. Enquanto estiver fora do intervalo: avise, leia outro e some uma tentativa.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int pin = teclado.nextInt();
        int tentativas = 1;
        while (pin < 1000 || pin > 9999) {
            System.out.println("PIN inválido");
            pin = teclado.nextInt();
            tentativas++;
        }
        System.out.println("PIN aceito: " + pin);
        System.out.println("Tentativas: " + tentativas);
    }
}
`,
    require: [{ pattern: '\\b(while|for)\\b', message: 'Repita a leitura com um laço.' }],
    tests: [
      { name: 'Duas falhas', stdin: '12 99999 4321\n', expected: 'PIN inválido\nPIN inválido\nPIN aceito: 4321\nTentativas: 3\n' },
      { name: 'De primeira', stdin: '1000\n', expected: 'PIN aceito: 1000\nTentativas: 1\n' },
      { name: 'Limites', stdin: '999 10000 9999\n', expected: 'PIN inválido\nPIN inválido\nPIN aceito: 9999\nTentativas: 3\n' },
    ],
  },
  {
    id: 'acumuladores-6',
    type: 'quiz',
    title: 'O valor inicial',
    prompt: 'Você quer calcular o **produto** dos números que um laço lê. Com que valor o acumulador deve começar?',
    options: ['`0`', '`1`', 'Com o maior número possível', 'Não é preciso inicializá-lo'],
    answer: 1,
    explanation: 'O 1 é o elemento neutro da multiplicação. Se começasse em 0, todos os produtos dariam 0.',
  },
];
