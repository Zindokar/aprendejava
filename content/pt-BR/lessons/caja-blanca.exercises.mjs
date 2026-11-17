import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'cajablanca-1',
    type: 'code',
    title: 'Calcular a complexidade ciclomática',
    prompt:
      'Escreva um programa que calcule de forma aproximada a **complexidade ciclomática** de um trecho de código Java: **1 + número de decisões**, contando como decisão cada ocorrência das palavras `if`, `while`, `for` e `case`, e dos operadores `&&`, `||` e `?`.\n\nO código chega pela entrada padrão (várias linhas). As palavras devem aparecer como palavras completas: `ifSaldo` ou `formato` não contam. Mostre a complexidade e a sua interpretação: `simples` (até 10), `moderado` (11 a 20) ou `complexo` (mais de 20).\n\nPara a entrada:\n\n```text\nif (a > 0 && b > 0) {\n    for (int i = 0; i < a; i++) {\n        total += i;\n    }\n}\nreturn total > 10 ? "alto" : "baixo";\n```\n\nA saída é:\n\n```text\nV(G) = 5 (simples)\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String codigo = new Scanner(System.in).useDelimiter("\\A").next();

    }
}
`,
    hint: 'Com expressões regulares: `Pattern.compile("\\\\b(if|while|for|case)\\\\b|&&|\\\\|\\\\||\\\\?")` e um `Matcher` cujos `find()` você vai contando.',
    solution: java`
import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String codigo = new Scanner(System.in).useDelimiter("\\A").next();

        Matcher m = Pattern.compile("\\b(if|while|for|case)\\b|&&|\\|\\||\\?").matcher(codigo);
        int decisoes = 0;
        while (m.find()) {
            decisoes++;
        }
        int vg = decisoes + 1;
        String nivel = vg <= 10 ? "simples" : vg <= 20 ? "moderado" : "complexo";
        System.out.println("V(G) = " + vg + " (" + nivel + ")");
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'if (a > 0 && b > 0) {\n    for (int i = 0; i < a; i++) {\n        total += i;\n    }\n}\nreturn total > 10 ? "alto" : "baixo";\n', expected: 'V(G) = 5 (simples)\n' },
      { name: 'Sem decisões', stdin: 'int x = 1;\nString formato = "ok";\nifSaldo = 3;\n', expected: 'V(G) = 1 (simples)\n' },
      {
        name: 'Um switch longo',
        stdin: 'switch (d) {\ncase 1: case 2: case 3: case 4: case 5: case 6:\ncase 7: case 8: case 9: case 10: case 11: case 12:\n}\nwhile (a || b) { }\n',
        expected: 'V(G) = 15 (moderado)\n',
      },
    ],
  },
  {
    id: 'cajablanca-2',
    type: 'code',
    title: 'Cobrir todos os ramos',
    prompt:
      'O método `tarifa` tem **quatro ramos**, marcados com `registrar("A")`… `registrar("D")`. O programa executa os testes que você escrever no array `testes` (pares idade, é estudante?) e mostra a cobertura. Escolha o **mínimo** de testes (quatro) para alcançar **100 %** de cobertura de ramos, na ordem A, B, C, D.\n\nA saída deve ser:\n\n```text\nA B C D\nCobertura: 4/4\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;

public class Main {
    static List<String> ramos = new ArrayList<>();

    public static void main(String[] args) {
        // Cada teste: { idade, ehEstudante (1 = sim, 0 = não) }
        int[][] testes = {
            { 30, 0 },
        };

        for (int[] t : testes) {
            tarifa(t[0], t[1] == 1);
        }
        System.out.println(String.join(" ", ramos));
        System.out.println("Cobertura: " + ramos.stream().distinct().count() + "/4");
    }

    static void registrar(String ramo) {
        ramos.add(ramo);
    }

    static double tarifa(int idade, boolean estudante) {
        if (idade < 12) {
            registrar("A");
            return 0;
        } else if (idade >= 65) {
            registrar("B");
            return 3;
        } else if (estudante) {
            registrar("C");
            return 5;
        }
        registrar("D");
        return 9;
    }
}
`,
    hint: 'Você precisa de uma criança, uma pessoa idosa, um estudante adulto e um adulto que não seja estudante, nessa ordem.',
    solution: java`
import java.util.ArrayList;
import java.util.List;

public class Main {
    static List<String> ramos = new ArrayList<>();

    public static void main(String[] args) {
        int[][] testes = {
            { 8, 0 },
            { 70, 0 },
            { 20, 1 },
            { 30, 0 },
        };

        for (int[] t : testes) {
            tarifa(t[0], t[1] == 1);
        }
        System.out.println(String.join(" ", ramos));
        System.out.println("Cobertura: " + ramos.stream().distinct().count() + "/4");
    }

    static void registrar(String ramo) {
        ramos.add(ramo);
    }

    static double tarifa(int idade, boolean estudante) {
        if (idade < 12) {
            registrar("A");
            return 0;
        } else if (idade >= 65) {
            registrar("B");
            return 3;
        } else if (estudante) {
            registrar("C");
            return 5;
        }
        registrar("D");
        return 9;
    }
}
`,
    tests: [{ name: 'Cobertura completa com quatro testes', expected: 'A B C D\nCobertura: 4/4\n' }],
  },
  {
    id: 'cajablanca-3',
    type: 'quiz',
    title: 'Contar decisões',
    prompt: 'Qual é a complexidade ciclomática deste método?\n\n```java\nint f(int a, int b) {\n    int r = 0;\n    if (a > 0) {\n        r = a;\n    }\n    while (b > 0) {\n        r += b;\n        b--;\n    }\n    return r;\n}\n```',
    options: ['1', '2', '3', '4'],
    answer: 2,
    explanation: 'Há duas decisões (`if` e `while`): V(G) = 2 + 1 = 3.',
  },
  {
    id: 'cajablanca-4',
    type: 'quiz',
    title: 'Com a fórmula do grafo',
    prompt: 'Um grafo de fluxo tem 9 arestas e 7 nós. Qual é a sua complexidade ciclomática?',
    options: ['2', '4', '16', '18'],
    answer: 1,
    explanation: 'V(G) = arestas − nós + 2 = 9 − 7 + 2 = 4.',
  },
  {
    id: 'cajablanca-5',
    type: 'quiz',
    title: 'O que V(G) indica',
    prompt: 'Além da complexidade do código, o que a complexidade ciclomática indica?',
    options: [
      'O tempo que ele demora para ser executado',
      'O número mínimo de casos de teste para percorrer todos os caminhos independentes',
      'O número de linhas do método',
      'O número de erros que ele tem',
    ],
    answer: 1,
    explanation: 'Cada caminho independente precisa de pelo menos um caso de teste.',
  },
  {
    id: 'cajablanca-6',
    type: 'quiz',
    title: 'Cobertura completa',
    prompt: 'Os testes de um método alcançam 100 % de cobertura de comandos. O que você pode afirmar?',
    options: [
      'Que o método não tem erros',
      'Que todas as suas linhas foram executadas pelo menos uma vez',
      'Que todos os caminhos possíveis foram testados',
      'Que o método cumpre a especificação',
    ],
    answer: 1,
    explanation: 'Executar uma linha não é verificar se ela está correta para todos os valores.',
  },
];
