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
    id: 'while-1',
    type: 'code',
    title: 'Contagem regressiva',
    prompt:
      'Leia um número inteiro positivo `n` e, com um laço `while`, imprima a contagem regressiva de `n` até 1 (um número por linha) e no final `Decolar!`.\n\nPara a entrada `3`:\n\n```text\n3\n2\n1\nDecolar!\n```',
    starter,
    hint: 'Enquanto `n >= 1`: imprima `n` e depois subtraia 1 com `n--`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        while (n >= 1) {
            System.out.println(n);
            n--;
        }
        System.out.println("Decolar!");
    }
}
`,
    require: [{ pattern: '\\bwhile\\b', message: 'Use um laço `while`.' }],
    tests: [
      { name: 'A partir de 3', stdin: '3\n', expected: '3\n2\n1\nDecolar!\n' },
      { name: 'A partir de 5', stdin: '5\n', expected: '5\n4\n3\n2\n1\nDecolar!\n' },
      { name: 'A partir de 1', stdin: '1\n', expected: '1\nDecolar!\n' },
    ],
  },
  {
    id: 'while-2',
    type: 'code',
    title: 'O laço que não acaba',
    prompt:
      'Este programa deveria imprimir as potências de 2 menores que 100, mas fica em um **laço infinito**. Corrija-o para que imprima:\n\n```text\n1\n2\n4\n8\n16\n32\n64\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int potencia = 1;

        while (potencia < 100) {
            System.out.println(potencia);
        }
    }
}
`,
    hint: 'Falta a atualização: dentro do laço, multiplique `potencia` por 2.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int potencia = 1;

        while (potencia < 100) {
            System.out.println(potencia);
            potencia *= 2;
        }
    }
}
`,
    require: [{ pattern: '\\bwhile\\b', message: 'Mantenha o laço `while`.' }],
    forbid: [{ pattern: 'println\\s*\\(\\s*(2|4|8|16|32|64)\\s*\\)', message: 'Não imprima os números à mão: deixe o laço calculá-los.' }],
    tests: [{ name: 'Potências de 2 menores que 100', expected: '1\n2\n4\n8\n16\n32\n64\n' }],
  },
  {
    id: 'while-3',
    type: 'code',
    title: 'Soma dos algarismos',
    prompt:
      'Leia um número inteiro positivo e calcule a **soma dos seus algarismos** com um laço.\n\nPara a entrada `4096` (4 + 0 + 9 + 6):\n\n```text\n19\n```',
    starter,
    hint: 'Enquanto o número for maior que 0: some `numero % 10` e depois faça `numero /= 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        int soma = 0;
        while (numero > 0) {
            soma += numero % 10;
            numero /= 10;
        }
        System.out.println(soma);
    }
}
`,
    require: [{ pattern: '\\b(while|for)\\b', message: 'Use um laço para percorrer os algarismos.' }],
    tests: [
      { name: '4096', stdin: '4096\n', expected: '19\n' },
      { name: 'Um único algarismo', stdin: '7\n', expected: '7\n' },
      { name: '99999', stdin: '99999\n', expected: '45\n' },
    ],
  },
  {
    id: 'while-4',
    type: 'code',
    title: 'Até que seja válido',
    prompt:
      'Leia números inteiros até chegar um que esteja **entre 1 e 12** (um mês válido). Os anteriores são ignorados. No final, imprima o mês aceito. Use um laço `do-while`.\n\nPara a entrada `0 15 -3 7`:\n\n```text\nMês: 7\n```',
    starter,
    hint: 'Declare `int mes;` antes do `do`. A condição para **repetir** é que esteja fora do intervalo: `mes < 1 || mes > 12`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int mes;
        do {
            mes = teclado.nextInt();
        } while (mes < 1 || mes > 12);
        System.out.println("Mês: " + mes);
    }
}
`,
    require: [{ pattern: '\\bdo\\b[\\s\\S]*\\bwhile\\b', message: 'Use um laço `do-while`.' }],
    tests: [
      { name: 'Três tentativas erradas', stdin: '0 15 -3 7\n', expected: 'Mês: 7\n' },
      { name: 'Válido de primeira', stdin: '12\n', expected: 'Mês: 12\n' },
      { name: 'Limite inferior', stdin: '13 1\n', expected: 'Mês: 1\n' },
    ],
  },
  {
    id: 'while-5',
    type: 'quiz',
    title: 'Quantas voltas',
    prompt: 'Quantas vezes `Olá` é impresso?\n\n```java\nint i = 10;\ndo {\n    System.out.println("Olá");\n    i++;\n} while (i < 5);\n```',
    options: ['Nenhuma', 'Uma', 'Cinco', 'Infinitas'],
    answer: 1,
    explanation: '`do-while` verifica a condição no final, então o bloco é executado uma vez mesmo que `10 < 5` seja falso.',
  },
];
