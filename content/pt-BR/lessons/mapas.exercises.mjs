import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'mapas-1',
    type: 'code',
    title: 'A agenda',
    prompt:
      'Leia uma agenda: primeiro quantos contatos há e, de cada um, o nome e o telefone. Guarde-a em um `HashMap<String, String>`. Depois leia nomes até `fim` e mostre o telefone de cada um, ou `Desconhecido` se ele não estiver lá.\n\nPara a entrada:\n\n```text\n2\nAda 11911112222\nAlan 11933334444\nAlan Linus fim\n```\n\nA saída é:\n\n```text\n11933334444\nDesconhecido\n```',
    starter: java`
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: 'Para consultar: `agenda.getOrDefault(nome, "Desconhecido")`.',
    solution: java`
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Map<String, String> agenda = new HashMap<>();

        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            agenda.put(teclado.next(), teclado.next());
        }

        String nome = teclado.next();
        while (!nome.equals("fim")) {
            System.out.println(agenda.getOrDefault(nome, "Desconhecido"));
            nome = teclado.next();
        }
    }
}
`,
    require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*String\\s*>', message: 'Use um `Map<String, String>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '2\nAda 11911112222\nAlan 11933334444\nAlan Linus fim\n', expected: '11933334444\nDesconhecido\n' },
      { name: 'Contato atualizado', stdin: '2\nAda 1\nAda 2\nAda fim\n', expected: '2\n' },
      { name: 'Agenda vazia', stdin: '0\nAda fim\n', expected: 'Desconhecido\n' },
    ],
  },
  {
    id: 'mapas-2',
    type: 'code',
    title: 'Frequência de letras',
    prompt:
      'Leia uma palavra e conte quantas vezes cada letra aparece. Mostre-as em **ordem alfabética**, uma por linha, no formato `letra: vezes`. Use um `TreeMap<Character, Integer>`.\n\nPara a entrada `banana`:\n\n```text\na: 3\nb: 1\nn: 2\n```',
    starter: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String palavra = teclado.next();

    }
}
`,
    hint: 'Para cada `char c`: `contagem.put(c, contagem.getOrDefault(c, 0) + 1);`. Depois percorra `contagem.entrySet()`.',
    solution: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String palavra = teclado.next();

        Map<Character, Integer> contagem = new TreeMap<>();
        for (char c : palavra.toCharArray()) {
            contagem.put(c, contagem.getOrDefault(c, 0) + 1);
        }

        for (Map.Entry<Character, Integer> e : contagem.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
`,
    require: [{ pattern: 'TreeMap\\s*<', message: 'Use um `TreeMap`.' }],
    tests: [
      { name: 'banana', stdin: 'banana\n', expected: 'a: 3\nb: 1\nn: 2\n' },
      { name: 'Uma letra', stdin: 'zzz\n', expected: 'z: 3\n' },
      { name: 'Quase todas diferentes', stdin: 'java\n', expected: 'a: 2\nj: 1\nv: 1\n' },
    ],
  },
  {
    id: 'mapas-3',
    type: 'code',
    title: 'Vendas por produto',
    prompt:
      'Leia uma lista de vendas no formato `produto valor` e acumule o **total vendido de cada produto**. Mostre os produtos em ordem alfabética com seu total (duas casas decimais) e, no final, o produto que mais vendeu.\n\nO `main` lê quantas vendas há.\n\nPara a entrada:\n\n```text\n5\ncafé 1,5\ntorrada 2\ncafé 1,5\nsuco 3\ncafé 1,2\n```\n\nA saída é:\n\n```text\ncafé: 4,20\nsuco: 3,00\ntorrada: 2,00\nMais vendido: café\n```',
    starter: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Acumule com `vendas.put(p, vendas.getOrDefault(p, 0.0) + valor)`. Para o mais vendido, percorra `entrySet()` guardando a entrada com maior valor (com `>` estrito, ganha o primeiro em ordem alfabética).',
    solution: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Map<String, Double> vendas = new TreeMap<>();

        for (int i = 0; i < n; i++) {
            String produto = teclado.next();
            double valor = teclado.nextDouble();
            vendas.put(produto, vendas.getOrDefault(produto, 0.0) + valor);
        }

        String melhor = null;
        double maximo = -1;
        for (Map.Entry<String, Double> e : vendas.entrySet()) {
            System.out.printf("%s: %.2f%n", e.getKey(), e.getValue());
            if (e.getValue() > maximo) {
                maximo = e.getValue();
                melhor = e.getKey();
            }
        }
        System.out.println("Mais vendido: " + melhor);
    }
}
`,
    require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*Double\\s*>', message: 'Use um `Map<String, Double>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '5\ncafé 1,5\ntorrada 2\ncafé 1,5\nsuco 3\ncafé 1,2\n', expected: 'café: 4,20\nsuco: 3,00\ntorrada: 2,00\nMais vendido: café\n' },
      { name: 'Um produto', stdin: '1\nagua 0,8\n', expected: 'agua: 0,80\nMais vendido: agua\n' },
      { name: 'Empate', stdin: '2\nsuco 2\nbolo 2\n', expected: 'bolo: 2,00\nsuco: 2,00\nMais vendido: bolo\n' },
    ],
  },
  {
    id: 'mapas-4',
    type: 'code',
    title: 'Agrupar pela inicial',
    prompt:
      'Leia uma lista de nomes e agrupe-os pela **primeira letra** em um `TreeMap<Character, List<String>>`. Dentro de cada grupo, os nomes vão na ordem em que foram lidos. Use `computeIfAbsent`.\n\nPara a entrada `Ana Bruno Alba Carla Beatriz André`:\n\n```text\nA: [Ana, Alba, André]\nB: [Bruno, Beatriz]\nC: [Carla]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] nomes = teclado.nextLine().split(" ");

    }
}
`,
    hint: '`grupos.computeIfAbsent(nome.charAt(0), c -> new ArrayList<>()).add(nome);`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] nomes = teclado.nextLine().split(" ");

        Map<Character, List<String>> grupos = new TreeMap<>();
        for (String nome : nomes) {
            grupos.computeIfAbsent(nome.charAt(0), c -> new ArrayList<>()).add(nome);
        }

        for (Map.Entry<Character, List<String>> e : grupos.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*computeIfAbsent\\s*\\(', message: 'Use `computeIfAbsent`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'Ana Bruno Alba Carla Beatriz André\n', expected: 'A: [Ana, Alba, André]\nB: [Bruno, Beatriz]\nC: [Carla]\n' },
      { name: 'Um grupo', stdin: 'Zoe Zaida\n', expected: 'Z: [Zoe, Zaida]\n' },
    ],
  },
  {
    id: 'mapas-5',
    type: 'quiz',
    title: 'Chave repetida',
    prompt: 'O que este código imprime?\n\n```java\nMap<String, Integer> m = new HashMap<>();\nm.put("a", 1);\nm.put("b", 2);\nm.put("a", 3);\nSystem.out.println(m.size() + " " + m.get("a"));\n```',
    options: ['`3 1`', '`3 3`', '`2 3`', '`2 1`'],
    answer: 2,
    explanation: 'As chaves não se repetem: o segundo `put` com `"a"` substitui o valor. Restam dois pares.',
  },
  {
    id: 'mapas-6',
    type: 'quiz',
    title: 'Uma chave que não está lá',
    prompt: 'Com `Map<String, Integer> m = new HashMap<>();` vazio, o que acontece com `int x = m.get("z");`?',
    options: ['`x` vale 0', '`x` vale -1', 'Lança `NullPointerException`', 'Não compila'],
    answer: 2,
    explanation: '`get` devolve `null`, e ao converter esse `null` em `int` é lançada uma `NullPointerException`. `getOrDefault("z", 0)` evita isso.',
  },
];
