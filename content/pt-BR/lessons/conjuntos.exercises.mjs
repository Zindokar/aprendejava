import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'conjuntos-1',
    type: 'code',
    title: 'Palavras diferentes',
    prompt:
      'Leia uma frase e mostre quantas palavras **diferentes** ela tem e quais são, em ordem alfabética. Ignore maiúsculas e minúsculas (passe tudo para minúsculas). Use um `TreeSet`.\n\nPara a entrada `O cachorro e o gato e O papagaio`:\n\n```text\n5 palavras diferentes\n[cachorro, e, gato, o, papagaio]\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().toLowerCase().split(" ");

    }
}
`,
    hint: '`TreeSet<String> diferentes = new TreeSet<>();` e acrescente cada palavra com `add`. Depois `diferentes.size()`.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().toLowerCase().split(" ");

        TreeSet<String> diferentes = new TreeSet<>();
        for (String p : palavras) {
            diferentes.add(p);
        }
        System.out.println(diferentes.size() + " palavras diferentes");
        System.out.println(diferentes);
    }
}
`,
    require: [{ pattern: 'TreeSet\\s*<\\s*String\\s*>', message: 'Use um `TreeSet<String>`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'O cachorro e o gato e O papagaio\n', expected: '5 palavras diferentes\n[cachorro, e, gato, o, papagaio]\n' },
      { name: 'Sem repetidas', stdin: 'um dois tres\n', expected: '3 palavras diferentes\n[dois, tres, um]\n' },
      { name: 'Todas iguais', stdin: 'Sim sim SIM\n', expected: '1 palavras diferentes\n[sim]\n' },
    ],
  },
  {
    id: 'conjuntos-2',
    type: 'code',
    title: 'O primeiro repetido',
    prompt:
      'Leia números inteiros até o `0` e mostre o **primeiro que aparece pela segunda vez**. Se nenhum se repetir, mostre `Sem repetidos`. Use um `HashSet` e aproveite que `add` devolve `false` se o elemento já estava.\n\nPara a entrada `4 7 1 9 7 4 0`:\n\n```text\n7\n```',
    starter: java`
import java.util.HashSet;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: 'Percorra os números; se `!vistos.add(n)`, esse é o primeiro repetido: imprima-o e termine.',
    solution: java`
import java.util.HashSet;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Set<Integer> vistos = new HashSet<>();

        int n = teclado.nextInt();
        while (n != 0) {
            if (!vistos.add(n)) {
                System.out.println(n);
                return;
            }
            n = teclado.nextInt();
        }
        System.out.println("Sem repetidos");
    }
}
`,
    require: [{ pattern: 'HashSet\\s*<', message: 'Use um `HashSet`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 7 1 9 7 4 0\n', expected: '7\n' },
      { name: 'Sem repetidos', stdin: '1 2 3 0\n', expected: 'Sem repetidos\n' },
      { name: 'Seguidos', stdin: '5 5 0\n', expected: '5\n' },
      { name: 'Vazio', stdin: '0\n', expected: 'Sem repetidos\n' },
    ],
  },
  {
    id: 'conjuntos-3',
    type: 'code',
    title: 'Hobbies em comum',
    prompt:
      'Leia duas linhas com os hobbies de duas pessoas, separados por espaços. Mostre, em ordem alfabética:\n\n1. Os hobbies que elas têm **em comum**.\n2. Os que **só a primeira** tem.\n3. **Todos** os hobbies das duas.\n\nUse `TreeSet` e os métodos `retainAll`, `removeAll` e `addAll` sobre cópias.\n\nPara a entrada:\n\n```text\ncinema ler correr cozinhar\ncorrer nadar cinema\n```\n\nA saída é:\n\n```text\nEm comum: [cinema, correr]\nSó a primeira: [cozinhar, ler]\nTodos: [cinema, correr, cozinhar, ler, nadar]\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Set<String> a = new TreeSet<>(List.of(teclado.nextLine().split(" ")));
        Set<String> b = new TreeSet<>(List.of(teclado.nextLine().split(" ")));

    }
}
`,
    hint: '`Set<String> comum = new TreeSet<>(a); comum.retainAll(b);` e o mesmo com `removeAll` e `addAll`.',
    solution: java`
import java.util.List;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Set<String> a = new TreeSet<>(List.of(teclado.nextLine().split(" ")));
        Set<String> b = new TreeSet<>(List.of(teclado.nextLine().split(" ")));

        Set<String> comum = new TreeSet<>(a);
        comum.retainAll(b);
        Set<String> soA = new TreeSet<>(a);
        soA.removeAll(b);
        Set<String> todos = new TreeSet<>(a);
        todos.addAll(b);

        System.out.println("Em comum: " + comum);
        System.out.println("Só a primeira: " + soA);
        System.out.println("Todos: " + todos);
    }
}
`,
    require: [
      { pattern: '\\.\\s*retainAll\\s*\\(', message: 'Calcule a interseção com `retainAll`.' },
      { pattern: '\\.\\s*removeAll\\s*\\(', message: 'Calcule a diferença com `removeAll`.' },
      { pattern: '\\.\\s*addAll\\s*\\(', message: 'Calcule a união com `addAll`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: 'cinema ler correr cozinhar\ncorrer nadar cinema\n', expected: 'Em comum: [cinema, correr]\nSó a primeira: [cozinhar, ler]\nTodos: [cinema, correr, cozinhar, ler, nadar]\n' },
      { name: 'Nada em comum', stdin: 'a b\nc\n', expected: 'Em comum: []\nSó a primeira: [a, b]\nTodos: [a, b, c]\n' },
      { name: 'Iguais', stdin: 'x y\ny x\n', expected: 'Em comum: [x, y]\nSó a primeira: []\nTodos: [x, y]\n' },
    ],
  },
  {
    id: 'conjuntos-4',
    type: 'code',
    title: 'Sem repetir e sem desordenar',
    prompt:
      'Leia uma lista de cidades visitadas (com repetições) e mostre-as **sem repetidas e na ordem da primeira visita**. Use um `LinkedHashSet`.\n\nPara a entrada `Salvador Recife Salvador Natal Recife`:\n\n```text\n[Salvador, Recife, Natal]\n```',
    starter: java`
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> visitas = List.of(teclado.nextLine().split(" "));

    }
}
`,
    hint: '`Set<String> cidades = new LinkedHashSet<>(visitas);`',
    solution: java`
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> visitas = List.of(teclado.nextLine().split(" "));

        Set<String> cidades = new LinkedHashSet<>(visitas);
        System.out.println(cidades);
    }
}
`,
    require: [{ pattern: 'LinkedHashSet\\s*<', message: 'Use um `LinkedHashSet`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'Salvador Recife Salvador Natal Recife\n', expected: '[Salvador, Recife, Natal]\n' },
      { name: 'Ordem inversa à alfabética', stdin: 'Vitória Aracaju Vitória\n', expected: '[Vitória, Aracaju]\n' },
    ],
  },
  {
    id: 'conjuntos-5',
    type: 'quiz',
    title: 'Que implementação',
    prompt: 'Você precisa guardar números sem repetidos e obtê-los sempre ordenados do menor para o maior. O que você usa?',
    options: ['`ArrayList<Integer>`', '`HashSet<Integer>`', '`TreeSet<Integer>`', '`LinkedHashSet<Integer>`'],
    answer: 2,
    explanation: '`TreeSet` não aceita repetidos e mantém os elementos em sua ordem natural.',
  },
  {
    id: 'conjuntos-6',
    type: 'quiz',
    title: 'Objetos repetidos',
    prompt: 'A classe `Ponto` **não** redefine `equals` nem `hashCode`. Quantos elementos o conjunto tem?\n\n```java\nSet<Ponto> s = new HashSet<>();\ns.add(new Ponto(1, 2));\ns.add(new Ponto(1, 2));\ns.add(new Ponto(3, 4));\n```',
    options: ['1', '2', '3', 'Não compila'],
    answer: 2,
    explanation: 'Sem `equals` e `hashCode` próprios, cada objeto só é igual a si mesmo: os dois `Ponto(1, 2)` contam como diferentes.',
  },
];
