import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'secuencia-1',
    type: 'code',
    title: 'Implementar um diagrama de sequência',
    prompt:
      'Implemente os métodos para que o programa siga **exatamente** este diagrama de sequência (cada método imprime a mensagem que **envia**, no formato `Origem -> Destino: metodo`, logo antes de fazer a chamada):\n\n```plantuml\n@startuml\nparticipant Loja\nparticipant Estoque\nparticipant Pagamento\nLoja -> Estoque : temEstoque(produto)\nEstoque --> Loja : boolean\nalt tem estoque\n    Loja -> Pagamento : cobrar(valor)\n    Pagamento --> Loja : boolean\n    opt cobrança aceita\n        Loja -> Estoque : reservar(produto)\n    end\nend\n@enduml\n```\n\n`Loja.comprar` devolve `"comprado"`, `"sem estoque"` ou `"pagamento recusado"`. O estoque tem os produtos lidos na primeira linha; o pagamento aceita valores de até 100.\n\nPara a entrada:\n\n```text\nteclado mouse\nteclado 30\n```\n\nA saída é:\n\n```text\nLoja -> Estoque: temEstoque\nLoja -> Pagamento: cobrar\nLoja -> Estoque: reservar\ncomprado\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Estoque estoque = new Estoque(List.of(teclado.nextLine().trim().split(" ")));
        Loja loja = new Loja(estoque, new Pagamento());
        String produto = teclado.next();
        double valor = teclado.nextDouble();
        System.out.println(loja.comprar(produto, valor));
    }
}

class Loja {
    private final Estoque estoque;
    private final Pagamento pagamento;

    Loja(Estoque estoque, Pagamento pagamento) {
        this.estoque = estoque;
        this.pagamento = pagamento;
    }

    String comprar(String produto, double valor) {
        // Complete seguindo o diagrama
        return "";
    }
}

class Estoque {
    private final List<String> produtos;

    Estoque(List<String> produtos) {
        this.produtos = produtos;
    }

    boolean temEstoque(String produto) {
        return produtos.contains(produto);
    }

    void reservar(String produto) {
        // (aqui o produto seria marcado como reservado)
    }
}

class Pagamento {
    boolean cobrar(double valor) {
        return valor <= 100;
    }
}
`,
    hint: 'Primeiro `System.out.println("Loja -> Estoque: temEstoque");` e a chamada. Se não houver estoque, `return "sem estoque";`. Depois, o mesmo com `cobrar` e, se a cobrança for aceita, com `reservar`.',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Estoque estoque = new Estoque(List.of(teclado.nextLine().trim().split(" ")));
        Loja loja = new Loja(estoque, new Pagamento());
        String produto = teclado.next();
        double valor = teclado.nextDouble();
        System.out.println(loja.comprar(produto, valor));
    }
}

class Loja {
    private final Estoque estoque;
    private final Pagamento pagamento;

    Loja(Estoque estoque, Pagamento pagamento) {
        this.estoque = estoque;
        this.pagamento = pagamento;
    }

    String comprar(String produto, double valor) {
        System.out.println("Loja -> Estoque: temEstoque");
        if (!estoque.temEstoque(produto)) {
            return "sem estoque";
        }
        System.out.println("Loja -> Pagamento: cobrar");
        if (!pagamento.cobrar(valor)) {
            return "pagamento recusado";
        }
        System.out.println("Loja -> Estoque: reservar");
        estoque.reservar(produto);
        return "comprado";
    }
}

class Estoque {
    private final List<String> produtos;

    Estoque(List<String> produtos) {
        this.produtos = produtos;
    }

    boolean temEstoque(String produto) {
        return produtos.contains(produto);
    }

    void reservar(String produto) {
    }
}

class Pagamento {
    boolean cobrar(double valor) {
        return valor <= 100;
    }
}
`,
    require: [
      { pattern: 'estoque\\s*\\.\\s*temEstoque\\s*\\(', message: 'A loja deve enviar a mensagem `temEstoque` ao estoque.' },
      { pattern: 'pagamento\\s*\\.\\s*cobrar\\s*\\(', message: 'A loja deve enviar a mensagem `cobrar` ao pagamento.' },
      { pattern: 'estoque\\s*\\.\\s*reservar\\s*\\(', message: 'A loja deve enviar a mensagem `reservar` ao estoque.' },
    ],
    tests: [
      { name: 'Compra completa', stdin: 'teclado mouse\nteclado 30\n', expected: 'Loja -> Estoque: temEstoque\nLoja -> Pagamento: cobrar\nLoja -> Estoque: reservar\ncomprado\n' },
      { name: 'Sem estoque', stdin: 'teclado\nmonitor 30\n', expected: 'Loja -> Estoque: temEstoque\nsem estoque\n' },
      { name: 'Pagamento recusado', stdin: 'monitor\nmonitor 250\n', expected: 'Loja -> Estoque: temEstoque\nLoja -> Pagamento: cobrar\npagamento recusado\n' },
    ],
  },
  {
    id: 'secuencia-2',
    type: 'quiz',
    title: 'O eixo do tempo',
    prompt: 'Em um diagrama de sequência, como se representa a passagem do tempo?',
    options: ['Da esquerda para a direita', 'De cima para baixo', 'Com números nas setas', 'Não é representada'],
    answer: 1,
    explanation: 'As mensagens são lidas de cima para baixo na ordem em que acontecem. Os números são próprios do diagrama de comunicação.',
  },
  {
    id: 'secuencia-3',
    type: 'quiz',
    title: 'Síncrona',
    prompt: 'O que indica uma mensagem **síncrona**?',
    options: [
      'Que o emissor continua trabalhando sem esperar resposta',
      'Que o emissor espera o receptor terminar e responder, como em uma chamada normal a um método',
      'Que a mensagem é enviada a todos os objetos',
      'Que o objeto é destruído',
    ],
    answer: 1,
    explanation: 'É desenhada com seta de ponta cheia; a assíncrona, com ponta aberta.',
  },
  {
    id: 'secuencia-4',
    type: 'quiz',
    title: 'Fragmentos',
    prompt: 'Que fragmento combinado representa um laço?',
    options: ['`alt`', '`opt`', '`loop`', '`par`'],
    answer: 2,
    explanation: '`alt` é uma alternativa (if/else), `opt` um opcional (if) e `par`, execução em paralelo.',
  },
  {
    id: 'secuencia-5',
    type: 'quiz',
    title: 'Linha de vida',
    prompt: 'O que é a linha de vida em um diagrama de sequência?',
    options: [
      'A seta que une dois objetos',
      'A linha tracejada vertical que representa a existência de um participante durante a interação',
      'O tempo de execução do programa',
      'A linha que separa dois fragmentos',
    ],
    answer: 1,
    explanation: 'As mensagens saem de uma linha de vida e chegam a outra.',
  },
  {
    id: 'secuencia-6',
    type: 'quiz',
    title: 'Uma mensagem no código',
    prompt: 'No diagrama, `:Pedido` envia a mensagem `calcularTotal()` para `:Item`. O que isso significa no código?',
    options: [
      'Que `Item` herda de `Pedido`',
      'Que algum método de `Pedido` chama o método `calcularTotal()` de um objeto `Item`',
      'Que `Pedido` tem um atributo chamado `calcularTotal`',
      'Que `Item` chama `Pedido`',
    ],
    answer: 1,
    explanation: 'Cada mensagem síncrona é uma chamada a um método do objeto de destino.',
  },
];
