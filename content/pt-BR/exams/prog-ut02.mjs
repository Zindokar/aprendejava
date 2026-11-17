import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default {
  title: 'Prova UT2 · Estruturas de controle',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'O que este código imprime?\n\n```java\nint n = 7;\nif (n > 5) {\n    System.out.print("A");\n} else if (n > 3) {\n    System.out.print("B");\n} else {\n    System.out.print("C");\n}\n```',
      options: ['`A`', '`AB`', '`B`', '`ABC`'],
      answer: 0,
      explanation: 'Em uma cadeia `else if` só é executado o bloco da primeira condição verdadeira.',
    },
    {
      id: 'q2',
      prompt: 'O que este código imprime?\n\n```java\nint x = 5;\nif (x > 10);\n{\n    System.out.println("Grande");\n}\n```',
      options: ['Nada', '`Grande`', 'Não compila', 'Depende da JVM'],
      answer: 1,
      explanation: 'O ponto e vírgula depois da condição é o corpo (vazio) do `if`. O bloco seguinte é independente e é executado sempre.',
    },
    {
      id: 'q3',
      prompt: 'Sobre qual destes tipos **não** é possível fazer um `switch`?',
      options: ['`int`', '`String`', '`char`', '`double`'],
      answer: 3,
      explanation: '`switch` compara com valores concretos e não aceita tipos decimais nem `boolean`.',
    },
    {
      id: 'q4',
      prompt: 'O que este código imprime?\n\n```java\nint n = 1;\nswitch (n) {\n    case 1: System.out.print("um ");\n    case 2: System.out.print("dois ");\n        break;\n    case 3: System.out.print("três ");\n}\n```',
      options: ['`um`', '`um dois`', '`um dois três`', '`dois`'],
      answer: 1,
      explanation: 'No `switch` clássico, sem `break` a execução cai no caso seguinte. Ela para no `break` do caso 2.',
    },
    {
      id: 'q5',
      prompt: 'Que valor é guardado em `r`?\n\n```java\nint a = 4;\nint b = 9;\nint r = a > b ? a - b : b - a;\n```',
      options: ['`-5`', '`5`', '`13`', '`4`'],
      answer: 1,
      explanation: 'Como `a > b` é falso, o ternário devolve o segundo valor: `b - a`, que é 5.',
    },
    {
      id: 'q6',
      prompt: 'Qual é a condição correta para verificar que `x` está **fora** do intervalo de 1 a 100?',
      options: ['`x < 1 && x > 100`', '`x < 1 || x > 100`', '`1 > x > 100`', '`!(x >= 1 || x <= 100)`'],
      answer: 1,
      explanation: 'Um número não pode ser ao mesmo tempo menor que 1 e maior que 100: é preciso `||`. É a negação (De Morgan) de `x >= 1 && x <= 100`.',
    },
    {
      id: 'q7',
      prompt: 'Quantas vezes `*` é impresso?\n\n```java\nfor (int i = 0; i <= 10; i += 2) {\n    System.out.print("*");\n}\n```',
      options: ['5', '6', '10', '11'],
      answer: 1,
      explanation: '`i` assume os valores 0, 2, 4, 6, 8 e 10: seis voltas.',
    },
    {
      id: 'q8',
      prompt: 'Qual é a diferença entre `while` e `do-while`?',
      options: [
        '`do-while` não precisa de condição',
        '`do-while` executa o bloco pelo menos uma vez, porque verifica a condição no final',
        '`while` é mais rápido',
        '`while` só serve para contar',
      ],
      answer: 1,
      explanation: '`while` verifica antes de cada volta (pode dar zero); `do-while` verifica depois (dá pelo menos uma).',
    },
    {
      id: 'q9',
      prompt: 'O que este código imprime?\n\n```java\nfor (int i = 1; i <= 5; i++) {\n    if (i == 2) {\n        continue;\n    }\n    if (i == 4) {\n        break;\n    }\n    System.out.print(i);\n}\n```',
      options: ['`13`', '`135`', '`1345`', '`123`'],
      answer: 0,
      explanation: 'Com 2 a volta é pulada (`continue`); com 4 o laço termina (`break`). Só são impressos o 1 e o 3.',
    },
    {
      id: 'q10',
      prompt: 'Que valor `soma` tem no final?\n\n```java\nint soma = 0;\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        soma += j;\n    }\n}\n```',
      options: ['`6`', '`9`', '`10`', '`18`'],
      answer: 2,
      explanation: 'Com i=1 soma 1; com i=2 soma 1+2; com i=3 soma 1+2+3. No total, 1 + 3 + 6 = 10.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut02-p1',
      title: 'Problema 1 · A pirâmide de números',
      prompt:
        'Leia um inteiro `n` (entre 1 e 9) e desenhe um triângulo de `n` linhas em que a linha `k` repete `k` vezes o número `k`, sem espaços.\n\nPara a entrada `4`:\n\n```text\n1\n22\n333\n4444\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int linha = 1; linha <= n; linha++) {
            for (int i = 0; i < linha; i++) {
                System.out.print(linha);
            }
            System.out.println();
        }
    }
}
`,
      tests: [
        { name: 'Exemplo do enunciado', stdin: '4\n', expected: '1\n22\n333\n4444\n' },
        { name: 'Uma linha', stdin: '1\n', expected: '1\n' },
        { name: 'Seis linhas', stdin: '6\n', expected: '1\n22\n333\n4444\n55555\n666666\n' },
      ],
    },
    {
      id: 'exam-prog-ut02-p2',
      title: 'Problema 2 · Estatísticas da turma',
      prompt:
        'Leia notas inteiras até chegar um `-1` (que não é uma nota). As notas fora do intervalo de 0 a 10 **são ignoradas**. No final, imprima quantas notas válidas há, quantos aprovados (nota maior ou igual a 5) e a nota mais alta. Se não houver nenhuma nota válida, imprima apenas `Sem notas`.\n\nPara a entrada `7 3 12 9 5 -1`:\n\n```text\nNotas: 4\nAprovados: 3\nMáxima: 9\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int notas = 0;
        int aprovados = 0;
        int maxima = -1;
        int nota = teclado.nextInt();
        while (nota != -1) {
            if (nota >= 0 && nota <= 10) {
                notas++;
                if (nota >= 5) {
                    aprovados++;
                }
                if (nota > maxima) {
                    maxima = nota;
                }
            }
            nota = teclado.nextInt();
        }
        if (notas == 0) {
            System.out.println("Sem notas");
        } else {
            System.out.println("Notas: " + notas);
            System.out.println("Aprovados: " + aprovados);
            System.out.println("Máxima: " + maxima);
        }
    }
}
`,
      tests: [
        { name: 'Exemplo do enunciado', stdin: '7 3 12 9 5 -1\n', expected: 'Notas: 4\nAprovados: 3\nMáxima: 9\n' },
        { name: 'Sem notas', stdin: '-1\n', expected: 'Sem notas\n' },
        { name: 'Só notas inválidas', stdin: '15 -7 11 -1\n', expected: 'Sem notas\n' },
        { name: 'Todos reprovados', stdin: '0 2 4 -1\n', expected: 'Notas: 3\nAprovados: 0\nMáxima: 4\n' },
      ],
    },
  ],
};
