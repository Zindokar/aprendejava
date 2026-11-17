import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'pilas-1',
    type: 'code',
    title: 'Ao contrário com uma pilha',
    prompt:
      'Leia uma frase e mostre-a com as palavras em **ordem inversa**, usando uma pilha (`Deque` com `push` e `pop`).\n\nPara a entrada `um dois tres quatro`:\n\n```text\nquatro tres dois um\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");

    }
}
`,
    hint: 'Empilhe todas as palavras com `push`; depois, enquanto a pilha não estiver vazia, `pop`. Junte o resultado com `String.join(" ", ...)` ou com um `StringBuilder`.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");

        Deque<String> pilha = new ArrayDeque<>();
        for (String p : palavras) {
            pilha.push(p);
        }

        StringBuilder sb = new StringBuilder();
        while (!pilha.isEmpty()) {
            sb.append(pilha.pop());
            if (!pilha.isEmpty()) {
                sb.append(" ");
            }
        }
        System.out.println(sb);
    }
}
`,
    require: [
      { pattern: '\\.\\s*push\\s*\\(', message: 'Empilhe com `push`.' },
      { pattern: '\\.\\s*pop\\s*\\(', message: 'Desempilhe com `pop`.' },
    ],
    tests: [
      { name: 'Quatro palavras', stdin: 'um dois tres quatro\n', expected: 'quatro tres dois um\n' },
      { name: 'Uma', stdin: 'olá\n', expected: 'olá\n' },
    ],
  },
  {
    id: 'pilas-2',
    type: 'code',
    title: 'Parênteses equilibrados',
    prompt:
      'Escreva o método `boolean equilibrada(String texto)`, que verifica com uma pilha se os parênteses `(` `)` e colchetes `[` `]` estão bem emparelhados. Os demais caracteres são ignorados.\n\nO `main` lê várias linhas.\n\nPara a entrada:\n\n```text\n3\n(a[b]c)\n(a[b)c]\n((\n```\n\nA saída é:\n\n```text\nsim\nnão\nnão\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        for (int i = 0; i < n; i++) {
            System.out.println(equilibrada(teclado.nextLine()) ? "sim" : "não");
        }
    }

    static boolean equilibrada(String texto) {
        // Complete
        return true;
    }
}
`,
    hint: 'Empilhe os de abertura. Com um de fechamento: se a pilha estiver vazia ou o que você tirar não for o seu par, `false`. No final, a pilha deve estar vazia.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        for (int i = 0; i < n; i++) {
            System.out.println(equilibrada(teclado.nextLine()) ? "sim" : "não");
        }
    }

    static boolean equilibrada(String texto) {
        Deque<Character> pilha = new ArrayDeque<>();
        for (char c : texto.toCharArray()) {
            if (c == '(' || c == '[') {
                pilha.push(c);
            } else if (c == ')' || c == ']') {
                if (pilha.isEmpty()) {
                    return false;
                }
                char aberto = pilha.pop();
                if ((c == ')' && aberto != '(') || (c == ']' && aberto != '[')) {
                    return false;
                }
            }
        }
        return pilha.isEmpty();
    }
}
`,
    require: [{ pattern: 'Deque\\s*<\\s*Character\\s*>', message: 'Use uma pilha `Deque<Character>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '3\n(a[b]c)\n(a[b)c]\n((\n', expected: 'sim\nnão\nnão\n' },
      { name: 'Fechamento sem abertura', stdin: '2\n)(\nsem nada\n', expected: 'não\nsim\n' },
      { name: 'Aninhados', stdin: '1\n[([])()]\n', expected: 'sim\n' },
    ],
  },
  {
    id: 'pilas-3',
    type: 'code',
    title: 'A fila da padaria',
    prompt:
      'Simule uma fila com ordens, uma por linha:\n\n- `chega nome`: a pessoa entra no final da fila.\n- `atender`: atende-se a primeira; mostre `Atendido: nome`, ou `Ninguém na fila` se ela estiver vazia.\n\nAo terminar, mostre `Restam: n`. Use uma `Queue` com `offer` e `poll`.\n\nPara a entrada:\n\n```text\n5\nchega Ada\nchega Alan\natender\nchega Grace\natender\n```\n\nA saída é:\n\n```text\nAtendido: Ada\nAtendido: Alan\nRestam: 1\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Queue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Leia a ordem com `next()`. Se for `chega`, leia o nome e faça `offer`. Se for `atender`, `String p = fila.poll();` e verifique se é `null`.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Queue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Queue<String> fila = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            String ordem = teclado.next();
            if (ordem.equals("chega")) {
                fila.offer(teclado.next());
            } else {
                String p = fila.poll();
                if (p == null) {
                    System.out.println("Ninguém na fila");
                } else {
                    System.out.println("Atendido: " + p);
                }
            }
        }
        System.out.println("Restam: " + fila.size());
    }
}
`,
    require: [
      { pattern: '\\.\\s*offer\\s*\\(', message: 'Acrescente à fila com `offer`.' },
      { pattern: '\\.\\s*poll\\s*\\(', message: 'Tire da fila com `poll`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '5\nchega Ada\nchega Alan\natender\nchega Grace\natender\n', expected: 'Atendido: Ada\nAtendido: Alan\nRestam: 1\n' },
      { name: 'Fila vazia', stdin: '2\natender\nchega Linus\n', expected: 'Ninguém na fila\nRestam: 1\n' },
    ],
  },
  {
    id: 'pilas-4',
    type: 'code',
    title: 'Primeiro os mais urgentes',
    prompt:
      'Leia tarefas com a sua prioridade (um número: **quanto menor, mais urgente**) e mostre-as na ordem em que devem ser feitas usando uma **`PriorityQueue`**. Não haverá duas tarefas com a mesma prioridade.\n\nPara a entrada `4 lavar 3 pagar 1 comprar 2 ler 9`:\n\n```text\n1 pagar\n2 comprar\n3 lavar\n9 ler\n```',
    starter: java`
import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}

record Tarefa(String nome, int prioridade) { }
`,
    hint: '`PriorityQueue<Tarefa> fila = new PriorityQueue<>(Comparator.comparingInt(Tarefa::prioridade));` e tire com `poll()` enquanto não estiver vazia.',
    solution: java`
import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        PriorityQueue<Tarefa> fila = new PriorityQueue<>(Comparator.comparingInt(Tarefa::prioridade));

        for (int i = 0; i < n; i++) {
            fila.offer(new Tarefa(teclado.next(), teclado.nextInt()));
        }
        while (!fila.isEmpty()) {
            Tarefa t = fila.poll();
            System.out.println(t.prioridade() + " " + t.nome());
        }
    }
}

record Tarefa(String nome, int prioridade) { }
`,
    require: [{ pattern: 'PriorityQueue\\s*<\\s*Tarefa\\s*>', message: 'Use uma `PriorityQueue<Tarefa>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 lavar 3 pagar 1 comprar 2 ler 9\n', expected: '1 pagar\n2 comprar\n3 lavar\n9 ler\n' },
      { name: 'Em ordem inversa', stdin: '3 c 30 b 20 a 10\n', expected: '10 a\n20 b\n30 c\n' },
    ],
  },
  {
    id: 'pilas-5',
    type: 'quiz',
    title: 'LIFO e FIFO',
    prompt: 'Inserem-se 1, 2 e 3, nessa ordem, em uma pilha e em uma fila. O que sai primeiro de cada uma?',
    options: ['Pilha: 1; fila: 1', 'Pilha: 3; fila: 1', 'Pilha: 1; fila: 3', 'Pilha: 3; fila: 3'],
    answer: 1,
    explanation: 'A pilha é LIFO (sai o último a entrar); a fila é FIFO (sai o primeiro).',
  },
  {
    id: 'pilas-6',
    type: 'quiz',
    title: 'poll em uma fila vazia',
    prompt: 'O que acontece ao chamar `poll()` em uma `Queue` vazia?',
    options: ['Lança `NoSuchElementException`', 'Devolve `null`', 'Fica esperando chegar um elemento', 'Devolve 0'],
    answer: 1,
    explanation: '`poll` e `peek` devolvem `null` se ela estiver vazia; `remove` e `element` lançam uma exceção.',
  },
];
