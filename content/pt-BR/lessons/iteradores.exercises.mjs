import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'iteradores-1',
    type: 'code',
    title: 'Percorrer com um iterador',
    prompt:
      'Percorra a lista de nomes com um **`Iterator`** explícito (`hasNext` e `next`) e imprima cada nome em maiúsculas.\n\nPara a entrada `ada alan grace`:\n\n```text\nADA\nALAN\nGRACE\n```',
    starter: java`
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> nomes = List.of(teclado.nextLine().split(" "));

        // Percorra com um Iterator

    }
}
`,
    hint: '`Iterator<String> it = nomes.iterator(); while (it.hasNext()) { System.out.println(it.next().toUpperCase()); }`',
    solution: java`
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> nomes = List.of(teclado.nextLine().split(" "));

        Iterator<String> it = nomes.iterator();
        while (it.hasNext()) {
            System.out.println(it.next().toUpperCase());
        }
    }
}
`,
    require: [
      { pattern: 'Iterator\\s*<\\s*String\\s*>', message: 'Declare um `Iterator<String>`.' },
      { pattern: '\\.\\s*hasNext\\s*\\(', message: 'Use `hasNext()` para saber se restam elementos.' },
    ],
    tests: [
      { name: 'Três nomes', stdin: 'ada alan grace\n', expected: 'ADA\nALAN\nGRACE\n' },
      { name: 'Um', stdin: 'linus\n', expected: 'LINUS\n' },
    ],
  },
  {
    id: 'iteradores-2',
    type: 'code',
    title: 'Apagar sem exceções',
    prompt:
      'O programa tenta apagar as palavras curtas (de **3 letras ou menos**) dentro de um for-each, e falha com `ConcurrentModificationException`. Reescreva o laço com um **`Iterator`** e seu método `remove()`.\n\nPara a entrada `o sol da tarde é laranja`:\n\n```text\n[tarde, laranja]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palavras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        for (String p : palavras) {
            if (p.length() <= 3) {
                palavras.remove(p);
            }
        }
        System.out.println(palavras);
    }
}
`,
    hint: '`Iterator<String> it = palavras.iterator(); while (it.hasNext()) { if (it.next().length() <= 3) { it.remove(); } }`',
    solution: java`
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palavras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        Iterator<String> it = palavras.iterator();
        while (it.hasNext()) {
            if (it.next().length() <= 3) {
                it.remove();
            }
        }
        System.out.println(palavras);
    }
}
`,
    require: [{ pattern: '\\bit\\w*\\s*\\.\\s*remove\\s*\\(\\s*\\)|\\.\\s*remove\\s*\\(\\s*\\)', message: 'Apague com o `remove()` do iterador.' }],
    forbid: [{ pattern: 'removeIf', message: 'Desta vez faça com um `Iterator` explícito, sem `removeIf`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'o sol da tarde é laranja\n', expected: '[tarde, laranja]\n' },
      { name: 'Nenhuma curta', stdin: 'programar java\n', expected: '[programar, java]\n' },
      { name: 'Todas curtas', stdin: 'a bb ccc\n', expected: '[]\n' },
    ],
  },
  {
    id: 'iteradores-3',
    type: 'code',
    title: 'Para qualquer coleção',
    prompt:
      'Escreva o método estático `int somarPares(Collection<Integer> numeros)`, que devolve a soma dos números pares. Como recebe uma `Collection`, ele deve funcionar tanto com a lista quanto com o conjunto que o `main` passa.\n\nPara a entrada `2 3 4 4 7 10`:\n\n```text\nLista: 20\nConjunto: 16\n```\n\n(No conjunto, o 4 repetido conta uma única vez.)',
    starter: java`
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> lista = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            lista.add(Integer.parseInt(s));
        }
        Set<Integer> conjunto = new HashSet<>(lista);

        System.out.println("Lista: " + somarPares(lista));
        System.out.println("Conjunto: " + somarPares(conjunto));
    }

    // Escreva aqui somarPares

}
`,
    hint: '`static int somarPares(Collection<Integer> numeros) { int s = 0; for (int n : numeros) { if (n % 2 == 0) s += n; } return s; }`',
    solution: java`
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> lista = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            lista.add(Integer.parseInt(s));
        }
        Set<Integer> conjunto = new HashSet<>(lista);

        System.out.println("Lista: " + somarPares(lista));
        System.out.println("Conjunto: " + somarPares(conjunto));
    }

    static int somarPares(Collection<Integer> numeros) {
        int soma = 0;
        for (int n : numeros) {
            if (n % 2 == 0) {
                soma += n;
            }
        }
        return soma;
    }
}
`,
    require: [{ pattern: 'int\\s+somarPares\\s*\\(\\s*Collection\\s*<\\s*Integer\\s*>\\s*\\w+\\s*\\)', message: 'O parâmetro deve ser `Collection<Integer>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '2 3 4 4 7 10\n', expected: 'Lista: 20\nConjunto: 16\n' },
      { name: 'Sem pares', stdin: '1 3 5\n', expected: 'Lista: 0\nConjunto: 0\n' },
      { name: 'Tudo repetido', stdin: '6 6 6\n', expected: 'Lista: 18\nConjunto: 6\n' },
    ],
  },
  {
    id: 'iteradores-4',
    type: 'code',
    title: 'Corrigir no caminho',
    prompt:
      'Use um **`ListIterator`** para percorrer a lista de notas e substituir com `set` cada nota maior que 10 por `10` e cada nota negativa por `0`.\n\nPara a entrada `7 12 -1 5 10`:\n\n```text\n[7, 10, 0, 5, 10]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }

        // Corrija as notas com um ListIterator

        System.out.println(notas);
    }
}
`,
    hint: '`ListIterator<Integer> it = notas.listIterator(); while (it.hasNext()) { int n = it.next(); if (n > 10) it.set(10); else if (n < 0) it.set(0); }`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }

        ListIterator<Integer> it = notas.listIterator();
        while (it.hasNext()) {
            int n = it.next();
            if (n > 10) {
                it.set(10);
            } else if (n < 0) {
                it.set(0);
            }
        }

        System.out.println(notas);
    }
}
`,
    require: [
      { pattern: 'ListIterator\\s*<\\s*Integer\\s*>', message: 'Use um `ListIterator<Integer>`.' },
      { pattern: '\\.\\s*set\\s*\\(', message: 'Substitua os valores com `set`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '7 12 -1 5 10\n', expected: '[7, 10, 0, 5, 10]\n' },
      { name: 'Nada a corrigir', stdin: '0 10\n', expected: '[0, 10]\n' },
    ],
  },
  {
    id: 'iteradores-5',
    type: 'quiz',
    title: 'O que não é uma Collection',
    prompt: 'Qual destas interfaces **não** herda de `Collection`?',
    options: ['`List`', '`Set`', '`Queue`', '`Map`'],
    answer: 3,
    explanation: '`Map` guarda pares chave-valor e forma sua própria hierarquia; não pode ser percorrido diretamente com for-each.',
  },
  {
    id: 'iteradores-6',
    type: 'quiz',
    title: 'Duas vezes next',
    prompt: 'Com a lista `[1, 2, 3, 4]`, o que este código imprime?\n\n```java\nIterator<Integer> it = lista.iterator();\nwhile (it.hasNext()) {\n    if (it.next() % 2 == 1) {\n        System.out.print(it.next() + " ");\n    }\n}\n```',
    options: ['`1 3 `', '`2 4 `', '`1 2 3 4 `', 'Lança uma exceção'],
    answer: 1,
    explanation: 'Cada `next()` avança: o 1 é verificado e o 2 é impresso; o 3 é verificado e o 4 é impresso.',
  },
];
