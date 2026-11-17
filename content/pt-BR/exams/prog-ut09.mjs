import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT9 · Coleções e genéricos',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Que coleção você escolheria para guardar os CPFs dos alunos matriculados, sem repetidos e sem importar a ordem, com buscas muito rápidas?',
      options: ['`ArrayList<String>`', '`HashSet<String>`', '`TreeMap<String, String>`', '`ArrayDeque<String>`'],
      answer: 1,
      explanation: 'Um `HashSet` não aceita repetidos e verifica se um elemento está nele de forma quase imediata.',
    },
    {
      id: 'q2',
      prompt: 'O que este código imprime?\n\n```java\nList<String> l = new ArrayList<>();\nl.add("a");\nl.add("b");\nl.add(0, "c");\nl.remove("a");\nSystem.out.println(l);\n```',
      options: ['`[b, c]`', '`[c, b]`', '`[c, a, b]`', '`[a, b]`'],
      answer: 1,
      explanation: 'Depois dos `add`: `[c, a, b]`. Ao apagar «a», fica `[c, b]`.',
    },
    {
      id: 'q3',
      prompt: 'Por que `List<int> numeros = new ArrayList<>();` não compila?',
      options: [
        'Porque falta o tamanho inicial',
        'Porque os genéricos só aceitam classes: é preciso usar `Integer`',
        'Porque `List` é uma interface',
        'Porque o diamante `<>` está vazio',
      ],
      answer: 1,
      explanation: 'As coleções guardam objetos; os primitivos são envolvidos no seu wrapper.',
    },
    {
      id: 'q4',
      prompt: 'O que acontece se você apagar elementos de um `ArrayList` com `lista.remove(x)` dentro de um for-each que a percorre?',
      options: [
        'Funciona sem problemas',
        'É lançada `ConcurrentModificationException`',
        'Todos os elementos são apagados',
        'Não compila',
      ],
      answer: 1,
      explanation: 'É preciso usar o `remove()` de um `Iterator` explícito ou `removeIf`.',
    },
    {
      id: 'q5',
      prompt: 'O que `mapa.get(chave)` devolve se a chave não existir em um `HashMap`?',
      options: ['Uma exceção', '`0`', '`null`', 'Uma string vazia'],
      answer: 2,
      explanation: 'Para obter um valor padrão usa-se `getOrDefault`.',
    },
    {
      id: 'q6',
      prompt: 'O que este código imprime?\n\n```java\nMap<String, Integer> m = new TreeMap<>();\nm.put("pera", 3);\nm.put("kiwi", 5);\nm.put("pera", 1);\nSystem.out.println(m);\n```',
      options: ['`{pera=3, kiwi=5, pera=1}`', '`{kiwi=5, pera=1}`', '`{pera=1, kiwi=5}`', '`{kiwi=5, pera=3}`'],
      answer: 1,
      explanation: 'A chave repetida substitui o valor, e o `TreeMap` ordena as chaves alfabeticamente.',
    },
    {
      id: 'q7',
      prompt: 'Para guardar objetos de uma classe sua em um `HashSet` sem que se repitam os que têm os mesmos dados, o que a classe deve redefinir?',
      options: ['Só `toString`', '`equals` e `hashCode`', 'Só `compareTo`', 'Nada: o conjunto detecta sozinho'],
      answer: 1,
      explanation: '`HashSet` usa `hashCode` para localizar e `equals` para comparar.',
    },
    {
      id: 'q8',
      prompt: 'Uma classe implementa `Comparable<Aluno>` e o seu `compareTo` compara por nome. O que `Collections.sort(lista)` faz?',
      options: [
        'Nada: é preciso um `Comparator`',
        'Ordena os alunos por nome',
        'Ordena os alunos pela ordem em que foram criados',
        'Lança uma exceção',
      ],
      answer: 1,
      explanation: 'Sem `Comparator`, `sort` usa a ordem natural definida por `compareTo`.',
    },
    {
      id: 'q9',
      prompt: 'Empilham-se (com `push`) 1, 2 e 3 em um `ArrayDeque`. O que o primeiro `pop()` devolve?',
      options: ['1', '2', '3', '`null`'],
      answer: 2,
      explanation: 'Uma pilha é LIFO: sai primeiro o último que entrou.',
    },
    {
      id: 'q10',
      prompt: 'O que este código imprime?\n\n```java\nList<Integer> l = List.of(3, 8, 1, 6);\nSystem.out.println(l.stream()\n        .filter(n -> n > 2)\n        .map(n -> n * 10)\n        .toList());\n```',
      options: ['`[30, 80, 60]`', '`[3, 8, 6]`', '`[30, 80, 10, 60]`', '`3`'],
      answer: 0,
      explanation: 'Passam pelo filtro 3, 8 e 6, e cada um é multiplicado por 10.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut09-p1',
      type: 'code',
      title: 'O ranking de palavras',
      prompt:
        'Leia um texto (uma linha) e conte quantas vezes aparece cada palavra, **ignorando maiúsculas**. Mostre as **3 palavras mais frequentes** no formato `palavra: vezes`, da mais para a menos frequente; com o mesmo número de vezes, em ordem **alfabética**. Se houver menos de 3 palavras diferentes, mostre as que houver.\n\nPara a entrada `O sol e o mar e O céu e a lua`:\n\n```text\ne: 3\no: 3\na: 1\n```',
      starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().toLowerCase().split(" ");

    }
}
`,
      hint: 'Conte em um `Map<String, Integer>`. Passe `entrySet()` para uma lista e ordene-a com `Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey())`, ou com uma lambda que compare primeiro os valores e depois as chaves.',
      solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().toLowerCase().split(" ");

        Map<String, Integer> contagem = new HashMap<>();
        for (String p : palavras) {
            contagem.put(p, contagem.getOrDefault(p, 0) + 1);
        }

        List<Map.Entry<String, Integer>> entradas = new ArrayList<>(contagem.entrySet());
        entradas.sort((a, b) -> {
            if (!a.getValue().equals(b.getValue())) {
                return Integer.compare(b.getValue(), a.getValue());
            }
            return a.getKey().compareTo(b.getKey());
        });

        for (int i = 0; i < Math.min(3, entradas.size()); i++) {
            System.out.println(entradas.get(i).getKey() + ": " + entradas.get(i).getValue());
        }
    }
}
`,
      require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*Integer\\s*>', message: 'Conte as palavras em um `Map<String, Integer>`.' }],
      tests: [
        { name: 'Exemplo', stdin: 'O sol e o mar e O céu e a lua\n', expected: 'e: 3\no: 3\na: 1\n' },
        { name: 'Duas palavras diferentes', stdin: 'olá Olá tchau\n', expected: 'olá: 2\ntchau: 1\n' },
        { name: 'Todas diferentes', stdin: 'd c b a\n', expected: 'a: 1\nb: 1\nc: 1\n' },
      ],
    },
    {
      id: 'exam-prog-ut09-p2',
      type: 'code',
      title: 'Notas por disciplina',
      prompt:
        'Leia notas no formato `aluno disciplina nota` e, usando coleções (ou streams), mostre para cada **disciplina**, em ordem alfabética:\n\n`disciplina: média (n notas) melhor: aluno`\n\nonde a média tem duas casas decimais e `melhor` é o aluno com a nota mais alta dessa disciplina (se houver empate, o que aparece primeiro na entrada).\n\nO `main` lê quantas notas há.\n\nPara a entrada:\n\n```text\n5\nAda PROG 9\nAlan PROG 7,5\nAda ED 6\nGrace PROG 9\nAlan ED 8\n```\n\nA saída é:\n\n```text\nED: 7,00 (2 notas) melhor: Alan\nPROG: 8,50 (3 notas) melhor: Ada\n```',
      starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Nota> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(new Nota(teclado.next(), teclado.next(), teclado.nextDouble()));
        }

        // Complete

    }
}

record Nota(String aluno, String disciplina, double valor) { }
`,
      hint: 'Agrupe em um `TreeMap<String, List<Nota>>` com `computeIfAbsent`. Para cada disciplina, percorra a sua lista somando e procurando a nota máxima (com `>` estrito, ganha o primeiro).',
      solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Nota> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(new Nota(teclado.next(), teclado.next(), teclado.nextDouble()));
        }

        Map<String, List<Nota>> porDisciplina = new TreeMap<>();
        for (Nota nota : notas) {
            porDisciplina.computeIfAbsent(nota.disciplina(), d -> new ArrayList<>()).add(nota);
        }

        for (Map.Entry<String, List<Nota>> e : porDisciplina.entrySet()) {
            List<Nota> lista = e.getValue();
            double soma = 0;
            Nota melhor = lista.get(0);
            for (Nota nota : lista) {
                soma += nota.valor();
                if (nota.valor() > melhor.valor()) {
                    melhor = nota;
                }
            }
            System.out.printf("%s: %.2f (%d notas) melhor: %s%n",
                    e.getKey(), soma / lista.size(), lista.size(), melhor.aluno());
        }
    }
}

record Nota(String aluno, String disciplina, double valor) { }
`,
      tests: [
        { name: 'Exemplo', stdin: '5\nAda PROG 9\nAlan PROG 7,5\nAda ED 6\nGrace PROG 9\nAlan ED 8\n', expected: 'ED: 7,00 (2 notas) melhor: Alan\nPROG: 8,50 (3 notas) melhor: Ada\n' },
        { name: 'Uma disciplina', stdin: '1\nLinus BD 4,25\n', expected: 'BD: 4,25 (1 notas) melhor: Linus\n' },
        { name: 'Três disciplinas', stdin: '3\nA Z 1\nB M 2\nC A 3\n', expected: 'A: 3,00 (1 notas) melhor: C\nM: 2,00 (1 notas) melhor: B\nZ: 1,00 (1 notas) melhor: A\n' },
      ],
    },
  ],
};
