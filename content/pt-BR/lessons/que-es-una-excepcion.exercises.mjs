import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'excepcion-1',
    type: 'code',
    title: 'Evitar a divisão por zero',
    prompt:
      'Este programa calcula a média de algumas notas, mas se o número de notas for 0 ele lança uma `ArithmeticException`. Corrija-o **sem capturar a exceção**: verifique o caso antes e, se não houver notas, imprima `Sem notas`.\n\nO `main` lê quantas notas há e as notas (inteiras).\n\nPara a entrada `3 6 8 10`:\n\n```text\nMédia: 8\n```\n\nPara a entrada `0`:\n\n```text\nSem notas\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int soma = 0;
        for (int i = 0; i < n; i++) {
            soma += teclado.nextInt();
        }
        System.out.println("Média: " + soma / n);
    }
}
`,
    hint: '`if (n == 0) { System.out.println("Sem notas"); } else { ... }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int soma = 0;
        for (int i = 0; i < n; i++) {
            soma += teclado.nextInt();
        }
        if (n == 0) {
            System.out.println("Sem notas");
        } else {
            System.out.println("Média: " + soma / n);
        }
    }
}
`,
    forbid: [{ pattern: '\\bcatch\\b', message: 'Não capture a exceção: evite que ela ocorra verificando o dado antes.' }],
    tests: [
      { name: 'Com notas', stdin: '3 6 8 10\n', expected: 'Média: 8\n' },
      { name: 'Sem notas', stdin: '0\n', expected: 'Sem notas\n' },
      { name: 'Uma nota', stdin: '1 5\n', expected: 'Média: 5\n' },
    ],
  },
  {
    id: 'excepcion-2',
    type: 'code',
    title: 'Um índice que sai do array',
    prompt:
      'O método `ultimo` deveria devolver o último elemento do array, mas lança `ArrayIndexOutOfBoundsException`. Encontre a falha e corrija-a. Se o array estiver vazio, ele deve devolver `-1`.\n\nO `main` lê quantos números há e os números.\n\nPara a entrada `4 7 3 9 2`:\n\n```text\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
        System.out.println(ultimo(dados));
    }

    static int ultimo(int[] dados) {
        return dados[dados.length];
    }
}
`,
    hint: 'O último índice válido é `dados.length - 1`. E se `length` for 0, não há nenhum.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] dados = new int[teclado.nextInt()];
        for (int i = 0; i < dados.length; i++) {
            dados[i] = teclado.nextInt();
        }
        System.out.println(ultimo(dados));
    }

    static int ultimo(int[] dados) {
        if (dados.length == 0) {
            return -1;
        }
        return dados[dados.length - 1];
    }
}
`,
    tests: [
      { name: 'Quatro números', stdin: '4 7 3 9 2\n', expected: '2\n' },
      { name: 'Um só', stdin: '1 42\n', expected: '42\n' },
      { name: 'Vazio', stdin: '0\n', expected: '-1\n' },
    ],
  },
  {
    id: 'excepcion-3',
    type: 'code',
    title: 'Prevenir a NullPointerException',
    prompt:
      'O método `comprimento` devolve quantos caracteres um texto tem, mas falha com uma `NullPointerException` quando o texto é `null`. Faça com que, nesse caso, ele devolva `0`.\n\n```text\n4\n0\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(comprimento("Java"));
        System.out.println(comprimento(""));
        System.out.println(comprimento(null));
    }

    static int comprimento(String texto) {
        return texto.length();
    }
}
`,
    hint: '`if (texto == null) { return 0; }` antes de chamar `length()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(comprimento("Java"));
        System.out.println(comprimento(""));
        System.out.println(comprimento(null));
    }

    static int comprimento(String texto) {
        if (texto == null) {
            return 0;
        }
        return texto.length();
    }
}
`,
    forbid: [{ pattern: '\\bcatch\\b', message: 'Não capture a exceção: verifique antes se o texto é `null`.' }],
    tests: [{ name: 'Com texto, vazio e null', expected: '4\n0\n0\n' }],
  },
  {
    id: 'excepcion-4',
    type: 'quiz',
    title: 'Ler o rastreamento',
    prompt: 'Uma exceção mostra este rastreamento. Em que método e linha ela ocorreu?\n\n```text\nException in thread "main" java.lang.NullPointerException\n\tat Main.formatar(Main.java:14)\n\tat Main.imprimir(Main.java:9)\n\tat Main.main(Main.java:4)\n```',
    options: ['Em `main`, linha 4', 'Em `imprimir`, linha 9', 'Em `formatar`, linha 14', 'Não é possível saber'],
    answer: 2,
    explanation: 'A primeira linha `at` é onde ela ocorreu; as seguintes indicam quem chamou quem.',
  },
  {
    id: 'excepcion-5',
    type: 'quiz',
    title: 'Compilação ou execução?',
    prompt: 'Qual destas falhas é uma **exceção** (e não um erro de compilação)?',
    options: ['`int x = "ola";`', 'Esquecer o `;` no final de uma instrução', '`Integer.parseInt("12a")`', 'Chamar um método que não existe'],
    answer: 2,
    explanation: 'O código compila perfeitamente; o problema aparece ao executar, quando o texto não pode ser convertido: `NumberFormatException`.',
  },
  {
    id: 'excepcion-6',
    type: 'quiz',
    title: 'Propagação',
    prompt: '`main` chama `a()`, `a()` chama `b()` e em `b()` ocorre uma exceção que ninguém controla. O que acontece?',
    options: [
      'Só `b()` é interrompido; `a()` continua com sua linha seguinte',
      '`b()`, `a()` e `main` terminam um depois do outro, e o programa acaba mostrando o rastreamento',
      'O programa é reiniciado a partir de `main`',
      'A exceção é ignorada se `b()` for `void`',
    ],
    answer: 1,
    explanation: 'A exceção sobe pela pilha de chamadas procurando quem a controle; se ninguém o fizer, o programa termina.',
  },
];
