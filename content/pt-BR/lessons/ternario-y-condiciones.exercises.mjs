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
    id: 'ternario-1',
    type: 'code',
    title: 'É uma nota válida?',
    prompt:
      'Leia um número inteiro e indique se é uma nota válida (entre 0 e 10, ambos incluídos) com **uma única condição** composta.\n\nPara a entrada `7`:\n\n```text\nNota válida\n```\n\nCaso contrário, imprima `Nota inválida`.',
    starter,
    hint: 'Um intervalo são duas comparações unidas por `&&`: `nota >= 0 && nota <= 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();
        if (nota >= 0 && nota <= 10) {
            System.out.println("Nota válida");
        } else {
            System.out.println("Nota inválida");
        }
    }
}
`,
    require: [{ pattern: '&&|\\|\\|', message: 'Use uma condição composta com `&&` ou `||`.' }],
    tests: [
      { name: 'Dentro do intervalo', stdin: '7\n', expected: 'Nota válida\n' },
      { name: 'Limite inferior', stdin: '0\n', expected: 'Nota válida\n' },
      { name: 'Limite superior', stdin: '10\n', expected: 'Nota válida\n' },
      { name: 'Acima', stdin: '11\n', expected: 'Nota inválida\n' },
      { name: 'Negativa', stdin: '-1\n', expected: 'Nota inválida\n' },
    ],
  },
  {
    id: 'ternario-2',
    type: 'code',
    title: 'Par ou ímpar, em uma linha',
    prompt:
      'Leia um número inteiro e, usando o **operador ternário** (sem `if`), imprima se ele é par ou ímpar.\n\nPara a entrada `9`:\n\n```text\n9 é ímpar\n```',
    starter,
    hint: '`String tipo = n % 2 == 0 ? "par" : "ímpar";`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        String tipo = n % 2 == 0 ? "par" : "ímpar";
        System.out.println(n + " é " + tipo);
    }
}
`,
    require: [{ pattern: '\\?[^;]*:', message: 'Use o operador ternário `condição ? a : b`.' }],
    forbid: [{ pattern: '\\bif\\b', message: 'Sem `if`: resolva com o operador ternário.' }],
    tests: [
      { name: 'Ímpar', stdin: '9\n', expected: '9 é ímpar\n' },
      { name: 'Par', stdin: '24\n', expected: '24 é par\n' },
      { name: 'Zero', stdin: '0\n', expected: '0 é par\n' },
    ],
  },
  {
    id: 'ternario-3',
    type: 'code',
    title: 'Desconto no museu',
    prompt:
      'Um museu dá desconto aos menores de 12 anos, aos maiores de 64 e a qualquer pessoa com carteirinha de estudante. Leia a idade (inteiro) e se a pessoa tem carteirinha (`true` ou `false`) e imprima se ela tem desconto.\n\nPara a entrada `30 true`:\n\n```text\nCom desconto\n```\n\nCaso contrário, imprima `Sem desconto`.',
    starter,
    hint: 'Três motivos unidos por `||`: `idade < 12 || idade > 64 || temCarteirinha`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int idade = teclado.nextInt();
        boolean temCarteirinha = teclado.nextBoolean();
        boolean desconto = idade < 12 || idade > 64 || temCarteirinha;
        System.out.println(desconto ? "Com desconto" : "Sem desconto");
    }
}
`,
    require: [{ pattern: '\\|\\|', message: 'Combine os motivos com `||`.' }],
    tests: [
      { name: 'Adulto com carteirinha', stdin: '30 true\n', expected: 'Com desconto\n' },
      { name: 'Adulto sem carteirinha', stdin: '30 false\n', expected: 'Sem desconto\n' },
      { name: 'Criança', stdin: '8 false\n', expected: 'Com desconto\n' },
      { name: 'Maior de 64', stdin: '70 false\n', expected: 'Com desconto\n' },
      { name: 'Exatamente 12 anos', stdin: '12 false\n', expected: 'Sem desconto\n' },
      { name: 'Exatamente 64 anos', stdin: '64 false\n', expected: 'Sem desconto\n' },
    ],
  },
  {
    id: 'ternario-4',
    type: 'code',
    title: 'Divisão protegida',
    prompt:
      'Leia dois inteiros: os pontos totais e o número de partidas. Se alguma partida foi jogada **e** a média inteira de pontos por partida for pelo menos 50, imprima `Bom jogador`; caso contrário, `Continue praticando`.\n\nO programa **não deve falhar** quando as partidas forem 0.\n\nPara a entrada `300 5`:\n\n```text\nBom jogador\n```',
    starter,
    hint: 'Aproveite o curto-circuito: verifique primeiro `partidas != 0` e depois a divisão, unidas por `&&`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int pontos = teclado.nextInt();
        int partidas = teclado.nextInt();
        if (partidas != 0 && pontos / partidas >= 50) {
            System.out.println("Bom jogador");
        } else {
            System.out.println("Continue praticando");
        }
    }
}
`,
    tests: [
      { name: 'Média de 60', stdin: '300 5\n', expected: 'Bom jogador\n' },
      { name: 'Média de 40', stdin: '200 5\n', expected: 'Continue praticando\n' },
      { name: 'Sem partidas', stdin: '0 0\n', expected: 'Continue praticando\n' },
      { name: 'Média exata de 50', stdin: '100 2\n', expected: 'Bom jogador\n' },
    ],
  },
  {
    id: 'ternario-5',
    type: 'quiz',
    title: 'De Morgan',
    prompt: 'Qual é a negação correta de `idade >= 18 && temCarteirinha`?',
    options: ['`idade < 18 && !temCarteirinha`', '`idade < 18 || !temCarteirinha`', '`idade <= 18 || !temCarteirinha`', '`idade > 18 || temCarteirinha`'],
    answer: 1,
    explanation: 'Nega-se cada parte e troca-se `&&` por `||`. O contrário de `>=` é `<`.',
  },
];
