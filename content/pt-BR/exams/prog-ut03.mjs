import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT3 · Métodos e programação modular',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas você precisa definir os métodos pedidos: o `main` já está escrito e é verificado com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'O que `void` significa no cabeçalho de um método?',
      options: ['Que ele não tem parâmetros', 'Que ele não devolve nenhum valor', 'Que ele não pode ser chamado a partir de `main`', 'Que ele está vazio'],
      answer: 1,
      explanation: '`void` ocupa o lugar do tipo de retorno e indica que o método não devolve nada.',
    },
    {
      id: 'q2',
      prompt: 'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.print("1");\n        a();\n        System.out.print("2");\n    }\n\n    static void a() {\n        System.out.print("3");\n        b();\n    }\n\n    static void b() {\n        System.out.print("4");\n    }\n}\n```',
      options: ['`1234`', '`1342`', '`1324`', '`1432`'],
      answer: 1,
      explanation: 'Imprime 1, entra em `a` (3), que chama `b` (4); ao voltar para `main`, imprime 2.',
    },
    {
      id: 'q3',
      prompt: 'Na chamada `calcular(3, x + 1)`, como se chamam `3` e `x + 1`?',
      options: ['Parâmetros', 'Argumentos', 'Assinaturas', 'Retornos'],
      answer: 1,
      explanation: 'Os valores passados na chamada são os argumentos; as variáveis declaradas no cabeçalho são os parâmetros.',
    },
    {
      id: 'q4',
      prompt: 'O que `System.out.println(f(3) + f(4));` imprime?\n\n```java\nstatic int f(int n) {\n    return n * n - 1;\n}\n```',
      options: ['`23`', '`25`', '`24`', '`815`'],
      answer: 0,
      explanation: '`f(3)` é 8 e `f(4)` é 15. São inteiros, então o `+` soma: 23.',
    },
    {
      id: 'q5',
      prompt: 'Qual é o problema deste método?\n\n```java\nstatic int sinal(int n) {\n    if (n > 0) {\n        return 1;\n    }\n    if (n < 0) {\n        return -1;\n    }\n}\n```',
      options: ['Funciona e devolve 0 quando `n` é 0', 'Não compila: falta um `return` para o caso em que `n` é 0', 'Lança uma exceção quando `n` é 0', 'Devolve sempre 1'],
      answer: 1,
      explanation: 'Se um método com tipo de retorno pode terminar sem passar por um `return`, o compilador dá o erro *missing return statement*.',
    },
    {
      id: 'q6',
      prompt: 'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int x = 3;\n        mudar(x);\n        System.out.println(x);\n    }\n\n    static void mudar(int x) {\n        x = x + 10;\n    }\n}\n```',
      options: ['`13`', '`3`', '`10`', 'Não compila'],
      answer: 1,
      explanation: 'Java passa os argumentos por valor: o método modifica sua cópia, não a variável de `main`.',
    },
    {
      id: 'q7',
      prompt: 'Qual destes pares é uma **sobrecarga válida**?',
      options: [
        '`int area(int lado)` e `double area(int lado)`',
        '`int area(int lado)` e `int area(int base, int altura)`',
        '`int area(int lado)` e `int area(int largura)`',
        '`void area()` e `int area()`',
      ],
      answer: 1,
      explanation: 'Os métodos sobrecarregados devem diferir na lista de parâmetros. O tipo de retorno ou o nome dos parâmetros não bastam.',
    },
    {
      id: 'q8',
      prompt: 'Uma variável declarada dentro de um método...',
      options: [
        'pode ser usada a partir de qualquer método da classe',
        'só existe dentro desse método e é criada de novo a cada chamada',
        'conserva seu valor entre uma chamada e a seguinte',
        'precisa ter um nome diferente das variáveis dos outros métodos',
      ],
      answer: 1,
      explanation: 'É uma variável local: seu escopo é o método (ou o bloco) onde é declarada, e ela nasce e morre a cada chamada.',
    },
    {
      id: 'q9',
      prompt: 'O que `r(5)` devolve?\n\n```java\nstatic int r(int n) {\n    if (n == 0) {\n        return 0;\n    }\n    return 2 + r(n - 1);\n}\n```',
      options: ['`5`', '`10`', '`32`', 'Nunca termina'],
      answer: 1,
      explanation: 'Cada chamada soma 2 até chegar ao caso base: cinco chamadas, 5 × 2 = 10.',
    },
    {
      id: 'q10',
      prompt: 'O que acontece ao executar um método recursivo sem caso base?',
      options: [
        'Ele vira um laço infinito que não consome memória',
        'O compilador detecta e não compila',
        'O programa para com um `StackOverflowError`',
        'Devolve 0',
      ],
      answer: 2,
      explanation: 'Cada chamada ocupa espaço na pilha de chamadas; sem caso base, a pilha transborda.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut03-p1',
      title: 'Problema 1 · Números perfeitos',
      prompt:
        'Um número é **perfeito** se é igual à soma dos seus divisores próprios (os menores que ele). Por exemplo, 6 = 1 + 2 + 3.\n\nDefina dois métodos:\n\n- `static int somaDivisores(int n)`: devolve a soma dos divisores de `n` menores que `n`.\n- `static boolean ehPerfeito(int n)`: devolve `true` se `n` for perfeito. Deve usar `somaDivisores`.\n\nO `main` lê um limite e imprime os números perfeitos até ele.\n\nPara a entrada `30`:\n\n```text\n6\n28\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (ehPerfeito(i)) {
                System.out.println(i);
            }
        }
    }

    // Defina aqui os métodos somaDivisores e ehPerfeito

}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (ehPerfeito(i)) {
                System.out.println(i);
            }
        }
    }

    static int somaDivisores(int n) {
        int soma = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                soma += i;
            }
        }
        return soma;
    }

    static boolean ehPerfeito(int n) {
        return n > 1 && somaDivisores(n) == n;
    }
}
`,
      require: [
        { pattern: 'static\\s+int\\s+somaDivisores\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Defina `static int somaDivisores(int n)`.' },
        { pattern: 'static\\s+boolean\\s+ehPerfeito\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Defina `static boolean ehPerfeito(int n)`.' },
      ],
      tests: [
        { name: 'Exemplo do enunciado', stdin: '30\n', expected: '6\n28\n' },
        { name: 'Até 500', stdin: '500\n', expected: '6\n28\n496\n' },
        { name: 'Até 6', stdin: '6\n', expected: '6\n' },
      ],
    },
    {
      id: 'exam-prog-ut03-p2',
      title: 'Problema 2 · Máximo divisor comum',
      prompt:
        'O **algoritmo de Euclides** calcula o máximo divisor comum (MDC) de dois números de forma recursiva:\n\n- `mdc(a, 0)` é `a`.\n- `mdc(a, b)` é `mdc(b, a % b)`.\n\nDefina o método **recursivo** `static int mdc(int a, int b)`, sem laços. O `main` lê dois inteiros positivos e imprime seu MDC.\n\nPara a entrada `48 36`:\n\n```text\nMDC: 12\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        System.out.println("MDC: " + mdc(a, b));
    }

    // Defina aqui o método mdc

}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        System.out.println("MDC: " + mdc(a, b));
    }

    static int mdc(int a, int b) {
        if (b == 0) {
            return a;
        }
        return mdc(b, a % b);
    }
}
`,
      require: [{ pattern: 'mdc\\s*\\([\\s\\S]*mdc\\s*\\([\\s\\S]*mdc\\s*\\(', message: 'O método `mdc` deve chamar a si mesmo.' }],
      forbid: [{ pattern: '\\b(for|while)\\b', message: 'Sem laços: resolva com recursividade.' }],
      tests: [
        { name: 'Exemplo do enunciado', stdin: '48 36\n', expected: 'MDC: 12\n' },
        { name: 'Primos entre si', stdin: '17 5\n', expected: 'MDC: 1\n' },
        { name: 'Um múltiplo do outro', stdin: '100 25\n', expected: 'MDC: 25\n' },
        { name: 'Iguais', stdin: '9 9\n', expected: 'MDC: 9\n' },
      ],
    },
  ],
};
