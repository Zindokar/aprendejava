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
    id: 'entrada-salida-1',
    type: 'code',
    title: 'Saudação personalizada',
    prompt:
      'Leia um nome (uma linha) e cumprimente essa pessoa. Se a entrada for `Grace Hopper`, a saída deve ser:\n\n```text\nOlá, Grace Hopper!\n```\n\nO seu programa será testado com vários nomes diferentes. Não imprima nenhum outro texto.',
    starter,
    hint: 'Use `teclado.nextLine()` para ler a linha completa (com `next()` você só leria a primeira palavra).',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nome = teclado.nextLine();
        System.out.println("Olá, " + nome + "!");
    }
}
`,
    tests: [
      { name: 'Grace Hopper', stdin: 'Grace Hopper\n', expected: 'Olá, Grace Hopper!\n' },
      { name: 'Linus', stdin: 'Linus\n', expected: 'Olá, Linus!\n' },
    ],
  },
  {
    id: 'entrada-salida-2',
    type: 'code',
    title: 'Calculadora mínima',
    prompt:
      'Leia dois números inteiros e imprima a soma, o produto e o resto da divisão do primeiro pelo segundo. Para a entrada `17 5`:\n\n```text\nSoma: 22\nProduto: 85\nResto: 2\n```',
    starter,
    hint: 'Duas chamadas a `teclado.nextInt()`. Lembre-se dos parênteses ao concatenar uma soma: `"Soma: " + (a + b)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        System.out.println("Soma: " + (a + b));
        System.out.println("Produto: " + a * b);
        System.out.println("Resto: " + a % b);
    }
}
`,
    tests: [
      { name: '17 e 5', stdin: '17 5\n', expected: 'Soma: 22\nProduto: 85\nResto: 2\n' },
      { name: '8 e 3 (em linhas diferentes)', stdin: '8\n3\n', expected: 'Soma: 11\nProduto: 24\nResto: 2\n' },
    ],
  },
  {
    id: 'entrada-salida-3',
    type: 'code',
    title: 'De Celsius para Fahrenheit',
    prompt:
      'Leia uma temperatura em graus Celsius (um `double`) e mostre-a em Fahrenheit com **uma casa decimal** usando `printf`. A fórmula é `F = C × 9 / 5 + 32`.\n\nPara a entrada `36,6`:\n\n```text\n36,6 °C = 97,9 °F\n```',
    starter,
    hint: 'Leia com `nextDouble()` e use dois especificadores `%.1f`: `printf("%.1f °C = %.1f °F%n", c, f)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double celsius = teclado.nextDouble();
        double fahrenheit = celsius * 9 / 5 + 32;
        System.out.printf("%.1f °C = %.1f °F%n", celsius, fahrenheit);
    }
}
`,
    require: [{ pattern: 'printf|String\\s*\\.\\s*format|formatted', message: 'Use `printf` para formatar a saída.' }],
    tests: [
      { name: '36,6 °C', stdin: '36,6\n', expected: '36,6 °C = 97,9 °F\n' },
      { name: '0 °C', stdin: '0\n', expected: '0,0 °C = 32,0 °F\n' },
      { name: '-40 °C', stdin: '-40\n', expected: '-40,0 °C = -40,0 °F\n' },
    ],
  },
  {
    id: 'entrada-salida-4',
    type: 'code',
    title: 'A ficha do aluno',
    prompt:
      'Leia, **nesta ordem**: a idade (inteiro), o nome completo (uma linha) e a nota média (decimal). Depois imprima a ficha com a nota com **duas casas decimais**.\n\nEntrada:\n\n```text\n19\nAda Lovelace\n8,756\n```\n\nSaída:\n\n```text\nAluno: Ada Lovelace\nIdade: 19\nNota média: 8,76\n```',
    starter,
    hint: 'Depois de `nextInt()` fica uma quebra de linha pendente: consuma-a com um `nextLine()` extra antes de ler o nome.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int idade = teclado.nextInt();
        teclado.nextLine();
        String nome = teclado.nextLine();
        double nota = teclado.nextDouble();
        System.out.println("Aluno: " + nome);
        System.out.println("Idade: " + idade);
        System.out.printf("Nota média: %.2f%n", nota);
    }
}
`,
    tests: [
      { name: 'Ada Lovelace', stdin: '19\nAda Lovelace\n8,756\n', expected: 'Aluno: Ada Lovelace\nIdade: 19\nNota média: 8,76\n' },
      { name: 'Alan Turing', stdin: '23\nAlan Mathison Turing\n10\n', expected: 'Aluno: Alan Mathison Turing\nIdade: 23\nNota média: 10,00\n' },
    ],
  },
  {
    id: 'entrada-salida-5',
    type: 'quiz',
    title: 'Especificadores',
    prompt: 'O que `System.out.printf("%d de %d (%.1f%%)%n", 3, 4, 75.0);` imprime com a configuração regional do Brasil?',
    options: ['`3 de 4 (75.0%)`', '`3 de 4 (75,0%)`', '`3 de 4 (75,0%%)`', '`%d de %d (75,0)`'],
    answer: 1,
    explanation: '`%d` é substituído pelos inteiros, `%.1f` pelo decimal com uma casa (e vírgula, por causa da configuração regional) e `%%` escreve um único símbolo %.',
  },
];
