import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'arraylist-1',
    type: 'code',
    title: 'Até dizer fim',
    prompt:
      'Leia palavras até encontrar `fim` e guarde-as em um `ArrayList<String>`. Depois mostre a lista e quantas palavras ela tem.\n\nPara a entrada `sol lua estrela fim`:\n\n```text\n[sol, lua, estrela]\n3 palavras\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: '`ArrayList<String> palavras = new ArrayList<>();`, um laço que lê com `next()` e `add`, e no final `palavras.size()`.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ArrayList<String> palavras = new ArrayList<>();

        String p = teclado.next();
        while (!p.equals("fim")) {
            palavras.add(p);
            p = teclado.next();
        }

        System.out.println(palavras);
        System.out.println(palavras.size() + " palavras");
    }
}
`,
    require: [{ pattern: 'ArrayList\\s*<\\s*String\\s*>', message: 'Use um `ArrayList<String>`.' }],
    tests: [
      { name: 'Três palavras', stdin: 'sol lua estrela fim\n', expected: '[sol, lua, estrela]\n3 palavras\n' },
      { name: 'Nenhuma', stdin: 'fim\n', expected: '[]\n0 palavras\n' },
      { name: 'Repetidas', stdin: 'a a b fim\n', expected: '[a, a, b]\n3 palavras\n' },
    ],
  },
  {
    id: 'arraylist-2',
    type: 'code',
    title: 'Acima da média',
    prompt:
      'Leia números inteiros até o `0` (que não conta) e guarde-os em um `ArrayList<Integer>`. Mostre a média com duas casas decimais e, depois, os números que estão **acima** da média, separados por espaços. Haverá pelo menos um número.\n\nPara a entrada `4 8 6 2 10 0`:\n\n```text\nMédia: 6,00\n8 10 \n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: 'Primeiro preencha a lista e some; depois calcule a média com `(double) soma / lista.size()`; por último, percorra a lista de novo imprimindo os maiores.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ArrayList<Integer> numeros = new ArrayList<>();
        int soma = 0;

        int n = teclado.nextInt();
        while (n != 0) {
            numeros.add(n);
            soma += n;
            n = teclado.nextInt();
        }

        double media = (double) soma / numeros.size();
        System.out.printf("Média: %.2f%n", media);
        for (int x : numeros) {
            if (x > media) {
                System.out.print(x + " ");
            }
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: 'ArrayList\\s*<\\s*Integer\\s*>', message: 'Use um `ArrayList<Integer>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 8 6 2 10 0\n', expected: 'Média: 6,00\n8 10 \n' },
      { name: 'Todos iguais', stdin: '5 5 5 0\n', expected: 'Média: 5,00\n\n' },
      { name: 'Com negativos', stdin: '-3 1 3 0\n', expected: 'Média: 0,33\n1 3 \n' },
    ],
  },
  {
    id: 'arraylist-3',
    type: 'code',
    title: 'A lista de tarefas',
    prompt:
      'Gerencie uma lista de tarefas com ordens, uma por linha:\n\n- `+ texto`: acrescenta a tarefa no final.\n- `- n`: apaga a tarefa da posição `n` (começando em 1). Se ela não existir, mostra `Não existe a tarefa n`.\n- `?`: mostra as tarefas numeradas a partir de 1, ou `Sem tarefas` se não houver nenhuma.\n\nO `main` lê quantas ordens há. As tarefas podem ter espaços.\n\nPara a entrada:\n\n```text\n5\n+ comprar pão\n+ estudar Java\n- 3\n- 1\n?\n```\n\nA saída é:\n\n```text\nNão existe a tarefa 3\n1. estudar Java\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        ArrayList<String> tarefas = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String linha = teclado.nextLine();
            // Complete
        }
    }
}
`,
    hint: 'Olhe o primeiro caractere com `linha.charAt(0)`. O resto da linha é `linha.substring(2)`. Para apagar a posição `p` (a partir de 1), verifique `p >= 1 && p <= tarefas.size()` e faça `tarefas.remove(p - 1)`.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        ArrayList<String> tarefas = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String linha = teclado.nextLine();
            char ordem = linha.charAt(0);
            if (ordem == '+') {
                tarefas.add(linha.substring(2));
            } else if (ordem == '-') {
                int p = Integer.parseInt(linha.substring(2).trim());
                if (p >= 1 && p <= tarefas.size()) {
                    tarefas.remove(p - 1);
                } else {
                    System.out.println("Não existe a tarefa " + p);
                }
            } else if (tarefas.isEmpty()) {
                System.out.println("Sem tarefas");
            } else {
                for (int j = 0; j < tarefas.size(); j++) {
                    System.out.println((j + 1) + ". " + tarefas.get(j));
                }
            }
        }
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '5\n+ comprar pão\n+ estudar Java\n- 3\n- 1\n?\n', expected: 'Não existe a tarefa 3\n1. estudar Java\n' },
      { name: 'Lista vazia', stdin: '2\n?\n- 1\n', expected: 'Sem tarefas\nNão existe a tarefa 1\n' },
      { name: 'Apagar no meio', stdin: '5\n+ a\n+ b\n+ c\n- 2\n?\n', expected: '1. a\n2. c\n' },
    ],
  },
  {
    id: 'arraylist-4',
    type: 'code',
    title: 'Tirar as notas baixas',
    prompt:
      'O `main` preenche uma lista com notas. Use **`removeIf`** com uma lambda para eliminar as notas **menores que 5** e mostre a lista resultante.\n\nPara a entrada `6 3 7,5 4,9 5 10 2`:\n\n```text\n[7.5, 5.0, 10.0]\n```\n\n(O primeiro número indica quantas notas há.)',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        ArrayList<Double> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(teclado.nextDouble());
        }

        // Elimine as notas menores que 5

        System.out.println(notas);
    }
}
`,
    hint: '`notas.removeIf(nota -> nota < 5);`',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        ArrayList<Double> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(teclado.nextDouble());
        }

        notas.removeIf(nota -> nota < 5);

        System.out.println(notas);
    }
}
`,
    require: [{ pattern: '\\.\\s*removeIf\\s*\\(', message: 'Use `removeIf` com uma lambda.' }],
    tests: [
      { name: 'Exemplo', stdin: '6 3 7,5 4,9 5 10 2\n', expected: '[7.5, 5.0, 10.0]\n' },
      { name: 'Todas aprovadas', stdin: '2 5 6\n', expected: '[5.0, 6.0]\n' },
      { name: 'Todas reprovadas', stdin: '3 1 2 3\n', expected: '[]\n' },
    ],
  },
  {
    id: 'arraylist-5',
    type: 'quiz',
    title: 'Tipos primitivos',
    prompt: 'Qual destas declarações **não** compila?',
    options: ['`ArrayList<Integer> a = new ArrayList<>();`', '`ArrayList<int> a = new ArrayList<>();`', '`ArrayList<String> a = new ArrayList<>();`', '`List<Double> a = new ArrayList<>();`'],
    answer: 1,
    explanation: 'As coleções só guardam objetos: para números inteiros usa-se o wrapper `Integer`.',
  },
  {
    id: 'arraylist-6',
    type: 'quiz',
    title: 'remove com inteiros',
    prompt: 'O que este código imprime?\n\n```java\nArrayList<Integer> a = new ArrayList<>();\na.add(10);\na.add(20);\na.add(30);\na.remove(1);\nSystem.out.println(a);\n```',
    options: ['`[20, 30]`', '`[10, 30]`', '`[10, 20, 30]`', 'Lança uma exceção'],
    answer: 1,
    explanation: 'Com um `int` como argumento, `remove` apaga por **posição**: a 1 é o 20. Para apagar o valor seria preciso passar um `Integer`.',
  },
];
