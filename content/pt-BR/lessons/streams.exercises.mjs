import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'streams-1',
    type: 'code',
    title: 'Do laço ao stream',
    prompt:
      'O método `aprovados` usa um laço para devolver as notas maiores ou iguais a 5. Reescreva-o **em uma única instrução** com um stream (`filter` e `toList`), sem laços.\n\nPara a entrada `7 4 9 5 2`:\n\n```text\n[7, 9, 5]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }
        System.out.println(aprovados(notas));
    }

    static List<Integer> aprovados(List<Integer> notas) {
        List<Integer> resultado = new ArrayList<>();
        for (int n : notas) {
            if (n >= 5) {
                resultado.add(n);
            }
        }
        return resultado;
    }
}
`,
    hint: '`return notas.stream().filter(n -> n >= 5).toList();`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }
        System.out.println(aprovados(notas));
    }

    static List<Integer> aprovados(List<Integer> notas) {
        return notas.stream().filter(n -> n >= 5).toList();
    }
}
`,
    require: [
      { pattern: '\\.\\s*stream\\s*\\(\\s*\\)', message: 'Use `notas.stream()`.' },
      { pattern: '\\.\\s*filter\\s*\\(', message: 'Filtre com `filter`.' },
    ],
    forbid: [{ pattern: 'resultado\\s*\\.\\s*add', message: 'Substitua o laço pelo stream.' }],
    tests: [
      { name: 'Exemplo', stdin: '7 4 9 5 2\n', expected: '[7, 9, 5]\n' },
      { name: 'Nenhum', stdin: '1 2\n', expected: '[]\n' },
      { name: 'Todos', stdin: '10 5\n', expected: '[10, 5]\n' },
    ],
  },
  {
    id: 'streams-2',
    type: 'code',
    title: 'Estatísticas em uma linha cada',
    prompt:
      'Leia números inteiros e calcule com streams (`mapToInt`, `sum`, `max`, `average`, `count`…):\n\n1. A soma.\n2. O máximo.\n3. A média, com duas casas decimais.\n4. Quantos são negativos.\n\nPara a entrada `4 -2 10 7 -5`:\n\n```text\nSoma: 14\nMáximo: 10\nMédia: 2,80\nNegativos: 2\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }

    }
}
`,
    hint: '`numeros.stream().mapToInt(n -> n).sum()`, `.max().getAsInt()`, `.average().orElse(0)` e `numeros.stream().filter(n -> n < 0).count()`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }

        int soma = numeros.stream().mapToInt(n -> n).sum();
        int maximo = numeros.stream().mapToInt(n -> n).max().getAsInt();
        double media = numeros.stream().mapToInt(n -> n).average().orElse(0);
        long negativos = numeros.stream().filter(n -> n < 0).count();

        System.out.println("Soma: " + soma);
        System.out.println("Máximo: " + maximo);
        System.out.printf("Média: %.2f%n", media);
        System.out.println("Negativos: " + negativos);
    }
}
`,
    require: [{ pattern: '\\.\\s*mapToInt\\s*\\(', message: 'Use `mapToInt` para obter um `IntStream`.' }],
    forbid: [{ pattern: '\\bfor\\s*\\([^)]*:\\s*numeros\\s*\\)', message: 'Calcule os resultados com streams, sem percorrer `numeros` com um laço.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 -2 10 7 -5\n', expected: 'Soma: 14\nMáximo: 10\nMédia: 2,80\nNegativos: 2\n' },
      { name: 'Um número', stdin: '-3\n', expected: 'Soma: -3\nMáximo: -3\nMédia: -3,00\nNegativos: 1\n' },
    ],
  },
  {
    id: 'streams-3',
    type: 'code',
    title: 'Nomes dos melhores',
    prompt:
      'Com a lista de produtos, use um único stream para obter os **nomes em maiúsculas** dos produtos com **preço maior que 20**, ordenados por **preço do maior para o menor**, e junte-os com `Collectors.joining(", ")`.\n\nPara a entrada `4 mouse 15 teclado 35 monitor 180 cabo 25`:\n\n```text\nMONITOR, TECLADO, CABO\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Produto> produtos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            produtos.add(new Produto(teclado.next(), teclado.nextDouble()));
        }

        String resultado = "";
        // Calcule o resultado com um stream

        System.out.println(resultado);
    }
}

record Produto(String nome, double preco) { }
`,
    hint: '`.filter(p -> p.preco() > 20).sorted(Comparator.comparingDouble(Produto::preco).reversed()).map(p -> p.nome().toUpperCase()).collect(Collectors.joining(", "))`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Produto> produtos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            produtos.add(new Produto(teclado.next(), teclado.nextDouble()));
        }

        String resultado = produtos.stream()
                .filter(p -> p.preco() > 20)
                .sorted(Comparator.comparingDouble(Produto::preco).reversed())
                .map(p -> p.nome().toUpperCase())
                .collect(Collectors.joining(", "));

        System.out.println(resultado);
    }
}

record Produto(String nome, double preco) { }
`,
    require: [{ pattern: 'Collectors\\s*\\.\\s*joining\\s*\\(', message: 'Junte os nomes com `Collectors.joining`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 mouse 15 teclado 35 monitor 180 cabo 25\n', expected: 'MONITOR, TECLADO, CABO\n' },
      { name: 'Nenhum caro', stdin: '2 a 1 b 20\n', expected: '\n' },
      { name: 'Um', stdin: '1 cadeira 49,99\n', expected: 'CADEIRA\n' },
    ],
  },
  {
    id: 'streams-4',
    type: 'code',
    title: 'Contar por curso',
    prompt:
      'Leia alunos no formato `nome curso` e use `Collectors.groupingBy` com `Collectors.counting()` para contar **quantos alunos há em cada curso**. Mostre o mapa ordenado por curso (use `TreeMap::new`).\n\nPara a entrada `5 Ada DAM Alan ASIR Grace DAM Linus DAW Margaret DAM`:\n\n```text\n{ASIR=1, DAM=3, DAW=1}\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Aluno> alunos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            alunos.add(new Aluno(teclado.next(), teclado.next()));
        }

        // Agrupe e conte

    }
}

record Aluno(String nome, String curso) { }
`,
    hint: '`Map<String, Long> contagem = alunos.stream().collect(Collectors.groupingBy(Aluno::curso, TreeMap::new, Collectors.counting()));`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Aluno> alunos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            alunos.add(new Aluno(teclado.next(), teclado.next()));
        }

        Map<String, Long> contagem = alunos.stream()
                .collect(Collectors.groupingBy(Aluno::curso, TreeMap::new, Collectors.counting()));
        System.out.println(contagem);
    }
}

record Aluno(String nome, String curso) { }
`,
    require: [{ pattern: 'Collectors\\s*\\.\\s*groupingBy\\s*\\(', message: 'Use `Collectors.groupingBy`.' }],
    tests: [
      { name: 'Exemplo', stdin: '5 Ada DAM Alan ASIR Grace DAM Linus DAW Margaret DAM\n', expected: '{ASIR=1, DAM=3, DAW=1}\n' },
      { name: 'Um curso', stdin: '2 A DAM B DAM\n', expected: '{DAM=2}\n' },
    ],
  },
  {
    id: 'streams-5',
    type: 'quiz',
    title: 'Intermediária ou terminal',
    prompt: 'Qual destas operações é **terminal**?',
    options: ['`filter`', '`map`', '`sorted`', '`count`'],
    answer: 3,
    explanation: '`count` produz um resultado e fecha o stream. As outras devolvem outro stream e podem ser encadeadas.',
  },
  {
    id: 'streams-6',
    type: 'quiz',
    title: 'O que imprime',
    prompt: 'O que este código imprime?\n\n```java\nList<String> l = List.of("um", "dois", "três", "quatro");\nSystem.out.println(l.stream()\n        .filter(s -> s.length() > 3)\n        .map(String::length)\n        .toList());\n```',
    options: ['`[dois, três, quatro]`', '`[4, 4, 6]`', '`[2, 4, 4, 6]`', '`3`'],
    answer: 1,
    explanation: 'Passam pelo filtro «dois», «três» e «quatro», e `map` substitui cada palavra pelo seu comprimento.',
  },
];
