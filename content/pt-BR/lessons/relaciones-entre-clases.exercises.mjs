import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'relaciones-1',
    type: 'code',
    title: 'Ler as multiplicidades',
    prompt:
      'Escreva um programa que leia relacionamentos UML no formato `ClasseA multA nome multB ClasseB` e os expresse em duas frases, uma em cada sentido, como se recomenda para revisar um diagrama:\n\n- «Cada ClasseA nome multB ClasseB.»\n- «Cada ClasseB se relaciona com multA ClasseA.»\n\nTraduza as multiplicidades: `1` → `exatamente 1`, `0..1` → `no máximo 1`, `*` e `0..*` → `0 ou mais`, `1..*` → `1 ou mais`; qualquer outra (`2..5`) é escrita como está, com `entre` na frente e `e` no lugar de `..` (`entre 2 e 5`).\n\nPara a entrada `Professor 1 ministra 0..* Disciplina`:\n\n```text\nCada Professor ministra 0 ou mais Disciplina.\nCada Disciplina se relaciona com exatamente 1 Professor.\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String multA = teclado.next();
            String nome = teclado.next();
            String multB = teclado.next();
            String b = teclado.next();
            // Complete

        }
    }

    static String texto(String multiplicidade) {
        // Complete
        return multiplicidade;
    }
}
`,
    hint: 'Use um `switch` sobre a multiplicidade para os casos fixos e, no `default`, `"entre " + m.replace("..", " e ")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String multA = teclado.next();
            String nome = teclado.next();
            String multB = teclado.next();
            String b = teclado.next();
            System.out.println("Cada " + a + " " + nome + " " + texto(multB) + " " + b + ".");
            System.out.println("Cada " + b + " se relaciona com " + texto(multA) + " " + a + ".");
        }
    }

    static String texto(String multiplicidade) {
        return switch (multiplicidade) {
            case "1" -> "exatamente 1";
            case "0..1" -> "no máximo 1";
            case "*", "0..*" -> "0 ou mais";
            case "1..*" -> "1 ou mais";
            default -> "entre " + multiplicidade.replace("..", " e ");
        };
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'Professor 1 ministra 0..* Disciplina\n', expected: 'Cada Professor ministra 0 ou mais Disciplina.\nCada Disciplina se relaciona com exatamente 1 Professor.\n' },
      {
        name: 'Vários relacionamentos',
        stdin: 'Time 0..1 tem 2..25 Jogador\nPedido * tem 1 Cliente\n',
        expected: 'Cada Time tem entre 2 e 25 Jogador.\nCada Jogador se relaciona com no máximo 1 Time.\nCada Pedido tem exatamente 1 Cliente.\nCada Cliente se relaciona com 0 ou mais Pedido.\n',
      },
    ],
  },
  {
    id: 'relaciones-2',
    type: 'code',
    title: 'Implementar uma composição',
    prompt:
      'Implemente este diagrama, em que um `Pedido` é **composto** por itens (`Pedido ◆── 1..* Item`) e **associado** a um `Cliente` (`Pedido 0..* ──► 1 Cliente`):\n\n- `Cliente` tem um nome (construtor e getter).\n- `Pedido` recebe o `Cliente` no construtor (multiplicidade 1: obrigatório) e **cria ele mesmo** os itens em `adicionarItem(String produto, int unidades, double preco)`. Tem `double total()` e `int numeroItens()`.\n- `Item` tem produto, unidades e preço, e `double valor()`.\n\nO `main` já está escrito.\n\nPara a entrada `Ada 2 teclado 2 30 cabo 4 2,5`:\n\n```text\nPedido de Ada: 2 itens, R$ 70,00\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cliente c = new Cliente(teclado.next());
        Pedido p = new Pedido(c);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            p.adicionarItem(teclado.next(), teclado.nextInt(), teclado.nextDouble());
        }
        System.out.printf("Pedido de %s: %d itens, R$ %.2f%n", p.getCliente().getNome(), p.numeroItens(), p.total());
    }
}

// Implemente aqui Cliente, Pedido e Item
`,
    hint: 'Em `Pedido`: `private final Cliente cliente;` e `private final List<Item> itens = new ArrayList<>();`. Em `adicionarItem`: `itens.add(new Item(produto, unidades, preco));`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cliente c = new Cliente(teclado.next());
        Pedido p = new Pedido(c);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            p.adicionarItem(teclado.next(), teclado.nextInt(), teclado.nextDouble());
        }
        System.out.printf("Pedido de %s: %d itens, R$ %.2f%n", p.getCliente().getNome(), p.numeroItens(), p.total());
    }
}

class Cliente {
    private final String nome;

    Cliente(String nome) {
        this.nome = nome;
    }

    String getNome() {
        return nome;
    }
}

class Pedido {
    private final Cliente cliente;
    private final List<Item> itens = new ArrayList<>();

    Pedido(Cliente cliente) {
        this.cliente = cliente;
    }

    Cliente getCliente() {
        return cliente;
    }

    void adicionarItem(String produto, int unidades, double preco) {
        itens.add(new Item(produto, unidades, preco));
    }

    int numeroItens() {
        return itens.size();
    }

    double total() {
        double soma = 0;
        for (Item i : itens) {
            soma += i.valor();
        }
        return soma;
    }
}

class Item {
    private final String produto;
    private final int unidades;
    private final double preco;

    Item(String produto, int unidades, double preco) {
        this.produto = produto;
        this.unidades = unidades;
        this.preco = preco;
    }

    double valor() {
        return unidades * preco;
    }
}
`,
    require: [
      { pattern: 'new\\s+Item\\s*\\(', message: 'Em uma composição, `Pedido` cria os seus itens: `new Item(...)` dentro de `adicionarItem`.' },
      { pattern: 'List\\s*<\\s*Item\\s*>', message: 'A multiplicidade `1..*` é implementada com uma lista de `Item`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: 'Ada 2 teclado 2 30 cabo 4 2,5\n', expected: 'Pedido de Ada: 2 itens, R$ 70,00\n' },
      { name: 'Um item', stdin: 'Alan 1 monitor 1 199,99\n', expected: 'Pedido de Alan: 1 itens, R$ 199,99\n' },
    ],
  },
  {
    id: 'relaciones-3',
    type: 'quiz',
    title: 'O losango preto',
    prompt: 'Que relacionamento um losango **preto** no extremo de uma linha representa?',
    options: ['Agregação', 'Composição', 'Herança', 'Dependência'],
    answer: 1,
    explanation: 'Losango preto: composição (as partes não existem sem o todo). Losango branco: agregação.',
  },
  {
    id: 'relaciones-4',
    type: 'quiz',
    title: 'Agregação ou composição',
    prompt: 'Uma `Biblioteca` contém `Livro`s; um livro pode ser doado a outra biblioteca e continua existindo se a biblioteca fechar. Que relacionamento é esse?',
    options: ['Composição', 'Agregação', 'Herança', 'Realização'],
    answer: 1,
    explanation: 'É um relacionamento todo-parte, mas a parte vive por conta própria e pode mudar de todo.',
  },
  {
    id: 'relaciones-5',
    type: 'quiz',
    title: 'Navegabilidade',
    prompt: 'No diagrama, `Pedido ──► Cliente` (seta para `Cliente`). O que isso significa no código?',
    options: [
      '`Cliente` tem um atributo do tipo `Pedido`',
      '`Pedido` tem um atributo do tipo `Cliente`',
      '`Pedido` herda de `Cliente`',
      'As duas classes estão no mesmo pacote',
    ],
    answer: 1,
    explanation: 'A seta indica que a partir de um pedido é possível chegar ao seu cliente, não o contrário.',
  },
  {
    id: 'relaciones-6',
    type: 'quiz',
    title: 'Classe de associação',
    prompt: 'Onde fica guardada a **nota** que um aluno tira em uma disciplina específica?',
    options: ['Na classe `Aluno`', 'Na classe `Disciplina`', 'Em uma classe de associação, como `Matricula`', 'Em uma variável estática'],
    answer: 2,
    explanation: 'A nota pertence ao relacionamento entre um aluno e uma disciplina, não a nenhum dos dois separadamente.',
  },
];
