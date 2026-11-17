import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'depurar-1',
    type: 'code',
    title: 'A média dos aprovados',
    prompt:
      'O método `mediaAprovados` da lição dá um resultado errado. Encontre o defeito (acompanhe os valores de `soma` e `aprovados` em cada volta, com o depurador da sua IDE ou com rastros) e corrija-o. Se não houver nenhum aprovado, ele deve devolver `0`.\n\nPara a entrada `4 7 9 3 5`:\n\n```text\n7,00\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] notas = Arrays.stream(teclado.nextLine().trim().split(" ")).mapToInt(Integer::parseInt).toArray();
        System.out.printf("%.2f%n", mediaAprovados(notas));
    }

    static double mediaAprovados(int[] notas) {
        int soma = 0;
        int aprovados = 0;
        for (int i = 0; i < notas.length; i++) {
            if (notas[i] >= 5) {
                soma += notas[i];
            }
            aprovados++;
        }
        return (double) soma / aprovados;
    }
}
`,
    hint: '`aprovados++` deve ficar dentro do `if`. E antes de dividir, verifique se `aprovados` é 0.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] notas = Arrays.stream(teclado.nextLine().trim().split(" ")).mapToInt(Integer::parseInt).toArray();
        System.out.printf("%.2f%n", mediaAprovados(notas));
    }

    static double mediaAprovados(int[] notas) {
        int soma = 0;
        int aprovados = 0;
        for (int i = 0; i < notas.length; i++) {
            if (notas[i] >= 5) {
                soma += notas[i];
                aprovados++;
            }
        }
        if (aprovados == 0) {
            return 0;
        }
        return (double) soma / aprovados;
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '4 7 9 3 5\n', expected: '7,00\n' },
      { name: 'Nenhum aprovado', stdin: '1 2 3\n', expected: '0,00\n' },
      { name: 'Todos aprovados', stdin: '5 6\n', expected: '5,50\n' },
    ],
  },
  {
    id: 'depurar-2',
    type: 'code',
    title: 'Uma volta a mais',
    prompt:
      'O método `inverter` deveria devolver o texto ao contrário, mas lança uma exceção. Encontre o defeito e corrija-o.\n\nPara a entrada `depurar`:\n\n```text\nraruped\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.println(inverter(teclado.nextLine()));
    }

    static String inverter(String texto) {
        StringBuilder sb = new StringBuilder();
        for (int i = texto.length(); i >= 0; i--) {
            sb.append(texto.charAt(i));
        }
        return sb.toString();
    }
}
`,
    hint: 'O último índice válido de um texto é `length() - 1`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.println(inverter(teclado.nextLine()));
    }

    static String inverter(String texto) {
        StringBuilder sb = new StringBuilder();
        for (int i = texto.length() - 1; i >= 0; i--) {
            sb.append(texto.charAt(i));
        }
        return sb.toString();
    }
}
`,
    forbid: [{ pattern: '\\.\\s*reverse\\s*\\(', message: 'Corrija o laço em vez de usar `reverse()`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'depurar\n', expected: 'raruped\n' },
      { name: 'Uma letra', stdin: 'a\n', expected: 'a\n' },
      { name: 'Com espaços', stdin: 'ab cd\n', expected: 'dc ba\n' },
    ],
  },
  {
    id: 'depurar-3',
    type: 'code',
    title: 'Textos que não coincidem',
    prompt:
      'O programa conta quantas vezes a palavra procurada aparece em uma lista, mas sempre dá 0 com as palavras lidas do teclado. Encontre e corrija o defeito.\n\nA primeira linha é a palavra procurada e a segunda, a lista.\n\nPara a entrada:\n\n```text\nsol\nsol lua sol estrela\n```\n\nA saída é:\n\n```text\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String procurada = teclado.nextLine().trim();
        String[] lista = teclado.nextLine().split(" ");
        System.out.println(contar(lista, procurada));
    }

    static int contar(String[] lista, String procurada) {
        int n = 0;
        for (String p : lista) {
            if (p == procurada) {
                n++;
            }
        }
        return n;
    }
}
`,
    hint: 'Os textos são comparados pelo conteúdo com `equals`, não com `==`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String procurada = teclado.nextLine().trim();
        String[] lista = teclado.nextLine().split(" ");
        System.out.println(contar(lista, procurada));
    }

    static int contar(String[] lista, String procurada) {
        int n = 0;
        for (String p : lista) {
            if (p.equals(procurada)) {
                n++;
            }
        }
        return n;
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'sol\nsol lua sol estrela\n', expected: '2\n' },
      { name: 'Não aparece', stdin: 'mar\nsol lua\n', expected: '0\n' },
    ],
  },
  {
    id: 'depurar-4',
    type: 'quiz',
    title: 'Step into ou step over',
    prompt: 'O depurador está parado na linha `total = calcularImposto(preco);` e você quer ver o que acontece **dentro** de `calcularImposto`. Que ação você usa?',
    options: ['Step over', 'Step into', 'Step out', 'Resume'],
    answer: 1,
    explanation: '*Step into* entra no método chamado; *step over* o executa inteiro sem entrar.',
  },
  {
    id: 'depurar-5',
    type: 'quiz',
    title: 'Um laço de mil voltas',
    prompt: 'Uma falha só aparece na volta 750 de um laço. O que é mais eficaz?',
    options: [
      'Apertar *step over* 750 vezes',
      'Um ponto de interrupção condicional com a condição `i == 750`',
      'Acrescentar 750 `println`',
      'Reescrever o laço',
    ],
    answer: 1,
    explanation: 'O ponto de interrupção condicional para o programa só quando a condição é cumprida.',
  },
  {
    id: 'depurar-6',
    type: 'quiz',
    title: 'Primeiro passo',
    prompt: 'Qual é o primeiro passo para depurar uma falha?',
    options: [
      'Mudar o código até funcionar',
      'Reproduzi-la: encontrar uma entrada que sempre a provoque',
      'Reinstalar a IDE',
      'Apagar os testes que falham',
    ],
    answer: 1,
    explanation: 'Sem conseguir reproduzi-la não é possível localizá-la nem verificar que foi corrigida.',
  },
];
