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
    id: 'condicionales-1',
    type: 'code',
    title: 'Positivo, negativo ou zero',
    prompt:
      'Leia um número inteiro e indique se ele é positivo, negativo ou zero. Para a entrada `-4`:\n\n```text\nNegativo\n```\n\nAs outras duas saídas possíveis são `Positivo` e `Zero`.',
    starter,
    hint: 'Três casos: `if (n > 0)`, `else if (n < 0)` e `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        if (n > 0) {
            System.out.println("Positivo");
        } else if (n < 0) {
            System.out.println("Negativo");
        } else {
            System.out.println("Zero");
        }
    }
}
`,
    require: [{ pattern: '\\bif\\b', message: 'Use a instrução `if`.' }],
    tests: [
      { name: 'Um negativo', stdin: '-4\n', expected: 'Negativo\n' },
      { name: 'Um positivo', stdin: '12\n', expected: 'Positivo\n' },
      { name: 'O zero', stdin: '0\n', expected: 'Zero\n' },
    ],
  },
  {
    id: 'condicionales-2',
    type: 'code',
    title: 'O maior de dois',
    prompt:
      'Leia dois números inteiros e imprima o maior. Se forem iguais, imprima `São iguais`.\n\nPara a entrada `8 15`:\n\n```text\n15\n```',
    starter,
    hint: 'Compare com `>`; o caso da igualdade pode ficar para o `else` final.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        if (a > b) {
            System.out.println(a);
        } else if (b > a) {
            System.out.println(b);
        } else {
            System.out.println("São iguais");
        }
    }
}
`,
    forbid: [{ pattern: 'Math\\s*\\.\\s*max', message: 'Resolva com `if`, sem `Math.max`.' }],
    tests: [
      { name: 'O segundo é maior', stdin: '8 15\n', expected: '15\n' },
      { name: 'O primeiro é maior', stdin: '20 3\n', expected: '20\n' },
      { name: 'Iguais', stdin: '7 7\n', expected: 'São iguais\n' },
    ],
  },
  {
    id: 'condicionales-3',
    type: 'code',
    title: 'Preço do ingresso',
    prompt:
      'Um cinema cobra conforme a idade: menores de 5 anos não pagam, de 5 a 12 anos pagam 4 reais, de 13 a 64 pagam 8 reais e a partir de 65 pagam 5 reais. Leia a idade e imprima o preço.\n\nPara a entrada `10`:\n\n```text\nPreço: 4 reais\n```',
    starter,
    hint: 'Encadeie `else if` do menor para o maior: `idade < 5`, `idade <= 12`, `idade <= 64` e um `else` final.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int idade = teclado.nextInt();
        int preco;
        if (idade < 5) {
            preco = 0;
        } else if (idade <= 12) {
            preco = 4;
        } else if (idade <= 64) {
            preco = 8;
        } else {
            preco = 5;
        }
        System.out.println("Preço: " + preco + " reais");
    }
}
`,
    require: [{ pattern: 'else\\s+if', message: 'Use uma cadeia `else if`.' }],
    tests: [
      { name: 'Infantil (10 anos)', stdin: '10\n', expected: 'Preço: 4 reais\n' },
      { name: 'Bebê (3 anos)', stdin: '3\n', expected: 'Preço: 0 reais\n' },
      { name: 'Limite (12 anos)', stdin: '12\n', expected: 'Preço: 4 reais\n' },
      { name: 'Adulto (13 anos)', stdin: '13\n', expected: 'Preço: 8 reais\n' },
      { name: 'Aposentado (65 anos)', stdin: '65\n', expected: 'Preço: 5 reais\n' },
    ],
  },
  {
    id: 'condicionales-4',
    type: 'code',
    title: 'O escopo perdido',
    prompt:
      'Este programa não compila porque a variável `resultado` é declarada dentro dos blocos. Corrija-o (sem tirar o `if`) para que, com a entrada `6`, ele imprima:\n\n```text\nResultado: Aprovado\n```\n\nCom uma nota menor que 5, deve imprimir `Resultado: Reprovado`.',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 5) {
            String resultado = "Aprovado";
        } else {
            String resultado = "Reprovado";
        }

        System.out.println("Resultado: " + resultado);
    }
}
`,
    hint: 'Declare `String resultado;` antes do `if` e, dentro de cada bloco, apenas atribua o valor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        String resultado;
        if (nota >= 5) {
            resultado = "Aprovado";
        } else {
            resultado = "Reprovado";
        }

        System.out.println("Resultado: " + resultado);
    }
}
`,
    require: [{ pattern: '\\bif\\b', message: 'Não tire o `if`.' }],
    tests: [
      { name: 'Aprovado', stdin: '6\n', expected: 'Resultado: Aprovado\n' },
      { name: 'Reprovado', stdin: '4\n', expected: 'Resultado: Reprovado\n' },
    ],
  },
  {
    id: 'condicionales-5',
    type: 'quiz',
    title: 'A ordem importa',
    prompt:
      'O que este código imprime?\n\n```java\nint nota = 9;\nif (nota >= 5) {\n    System.out.println("Aprovado");\n} else if (nota >= 9) {\n    System.out.println("Excelente");\n}\n```',
    options: ['`Excelente`', '`Aprovado`', 'As duas linhas', 'Nada'],
    answer: 1,
    explanation: 'Só é executado o bloco da primeira condição verdadeira. Como `9 >= 5` é verdade, o `else if` nem é avaliado.',
  },
];
