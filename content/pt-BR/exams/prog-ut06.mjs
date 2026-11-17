import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT6 · Desenvolvimento de classes',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Que diferença há entre uma classe e um objeto?',
      options: [
        'Nenhuma: são dois nomes para a mesma coisa',
        'A classe é o molde que define atributos e métodos; o objeto é um exemplar concreto criado com `new`',
        'O objeto define os atributos e a classe guarda seus valores',
        'Uma classe só pode ter um objeto',
      ],
      answer: 1,
      explanation: 'De uma mesma classe é possível criar muitos objetos, cada um com seu próprio estado.',
    },
    {
      id: 'q2',
      prompt: 'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Caixa c = new Caixa(8);\n        System.out.println(c.valor);\n    }\n}\n\nclass Caixa {\n    int valor;\n\n    Caixa(int valor) {\n        valor = valor;\n    }\n}\n```',
      options: ['`8`', '`0`', 'Não compila', 'Lança uma exceção'],
      answer: 1,
      explanation: 'Sem `this`, `valor = valor` atribui o parâmetro a si mesmo. O atributo conserva seu valor padrão, 0.',
    },
    {
      id: 'q3',
      prompt: 'Uma classe declara só o construtor `Mesa(int pernas)`. O que acontece com `new Mesa()`?',
      options: ['Cria uma mesa com 0 pernas', 'Não compila: já não existe o construtor sem parâmetros', 'Chama `Mesa(int)` com o valor 0', 'Lança uma exceção ao executar'],
      answer: 1,
      explanation: 'O construtor padrão só existe enquanto a classe não declara nenhum.',
    },
    {
      id: 'q4',
      prompt: 'O que `this(lado, lado);` faz como primeira instrução de um construtor?',
      options: ['Cria um segundo objeto', 'Chama outro construtor da mesma classe', 'Atribui `lado` a dois atributos', 'Chama um método chamado `this`'],
      answer: 1,
      explanation: '`this(...)` reutiliza outro construtor da classe e deve ser a primeira instrução.',
    },
    {
      id: 'q5',
      prompt: 'Qual destes projetos encapsula corretamente a idade de uma pessoa?',
      options: [
        '`public int idade;`',
        '`private int idade;` sem nenhum método que a use',
        '`private int idade;` com `getIdade()` e um `setIdade(int)` que rejeita valores negativos',
        '`static int idade;`',
      ],
      answer: 2,
      explanation: 'O atributo fica oculto e todas as mudanças passam por um método que valida.',
    },
    {
      id: 'q6',
      prompt: 'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        new Ficha();\n        new Ficha();\n        Ficha f = new Ficha();\n        System.out.println(f.numero + " " + Ficha.criadas);\n    }\n}\n\nclass Ficha {\n    static int criadas;\n    int numero;\n\n    Ficha() {\n        criadas++;\n        numero++;\n    }\n}\n```',
      options: ['`3 3`', '`1 3`', '`1 1`', '`3 1`'],
      answer: 1,
      explanation: '`numero` é de cada objeto: em cada ficha passa de 0 para 1. `criadas` é único para a classe e é incrementado três vezes.',
    },
    {
      id: 'q7',
      prompt: 'Por que este método não compila?\n\n```java\nclass Aluno {\n    String nome;\n\n    static void saudar() {\n        System.out.println("Olá, " + nome);\n    }\n}\n```',
      options: [
        'Porque `nome` não está inicializado',
        'Porque um método `static` não pode acessar um atributo de instância sem um objeto',
        'Porque os métodos `static` não podem imprimir',
        'Porque falta `this.` antes de `nome`',
      ],
      answer: 1,
      explanation: 'Um método de classe não é executado sobre nenhum objeto: não há um `nome` ao qual se referir.',
    },
    {
      id: 'q8',
      prompt: 'Se uma classe não redefine `toString()`, o que `System.out.println(objeto)` mostra?',
      options: ['Os valores de todos os seus atributos', 'O nome da classe seguido de `@` e um número', '`null`', 'Não compila'],
      answer: 1,
      explanation: 'O `toString` herdado devolve algo como `Ponto@1b6d3586`.',
    },
    {
      id: 'q9',
      prompt: 'Ao redefinir `equals`, qual é o cabeçalho correto na classe `Ponto`?',
      options: ['`public boolean equals(Ponto outro)`', '`public boolean equals(Object outro)`', '`public static boolean equals(Ponto a, Ponto b)`', '`public int equals(Object outro)`'],
      answer: 1,
      explanation: 'O parâmetro deve ser `Object`. Com `Ponto` seria criado um método diferente em vez de redefinir o herdado.',
    },
    {
      id: 'q10',
      prompt: 'Qual destas afirmações sobre `enum` e `record` é correta?',
      options: [
        'Os valores de um `enum` são criados com `new`',
        'Os componentes de um `record` podem ser modificados com setters',
        'Um `record` gera automaticamente construtor, métodos de consulta, `toString`, `equals` e `hashCode`',
        'Um `enum` não pode ter atributos nem métodos',
      ],
      answer: 2,
      explanation: 'Os records são classes de dados imutáveis com todo esse código gerado. Os `enum` podem, sim, ter atributos e métodos, mas não são criados com `new`.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut06-p1',
      type: 'code',
      title: 'A classe Fracao',
      prompt:
        'Escreva a classe `Fracao`, com dois atributos **privados** inteiros (numerador e denominador):\n\n- Um construtor `Fracao(int numerador, int denominador)`.\n- `Fracao multiplicar(Fracao outra)`: devolve uma fração **nova**, produto das duas (numerador por numerador e denominador por denominador), sem simplificar.\n- `double valor()`: o resultado de dividir o numerador pelo denominador.\n- `toString()`: no formato `numerador/denominador`.\n- `equals(Object)`: duas frações são iguais se têm o mesmo numerador e o mesmo denominador.\n\nO `main` lê os quatro números de duas frações.\n\nPara a entrada `1 2 3 4`:\n\n```text\n1/2 * 3/4 = 3/8\n0,375\nfalse\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Fracao a = new Fracao(teclado.nextInt(), teclado.nextInt());
        Fracao b = new Fracao(teclado.nextInt(), teclado.nextInt());
        Fracao produto = a.multiplicar(b);

        System.out.println(a + " * " + b + " = " + produto);
        System.out.printf("%.3f%n", produto.valor());
        System.out.println(a.equals(b));
    }
}

// Escreva aqui a classe Fracao
`,
      hint: 'Em `valor`, converta para `double` antes de dividir: `(double) numerador / denominador`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Fracao a = new Fracao(teclado.nextInt(), teclado.nextInt());
        Fracao b = new Fracao(teclado.nextInt(), teclado.nextInt());
        Fracao produto = a.multiplicar(b);

        System.out.println(a + " * " + b + " = " + produto);
        System.out.printf("%.3f%n", produto.valor());
        System.out.println(a.equals(b));
    }
}

class Fracao {
    private int numerador;
    private int denominador;

    public Fracao(int numerador, int denominador) {
        this.numerador = numerador;
        this.denominador = denominador;
    }

    public Fracao multiplicar(Fracao outra) {
        return new Fracao(numerador * outra.numerador, denominador * outra.denominador);
    }

    public double valor() {
        return (double) numerador / denominador;
    }

    @Override
    public String toString() {
        return numerador + "/" + denominador;
    }

    @Override
    public boolean equals(Object outro) {
        if (this == outro) {
            return true;
        }
        if (outro == null || getClass() != outro.getClass()) {
            return false;
        }
        Fracao f = (Fracao) outro;
        return numerador == f.numerador && denominador == f.denominador;
    }
}
`,
      require: [
        { pattern: 'class\\s+Fracao\\b', message: 'Defina a classe `Fracao`.' },
        { pattern: 'private\\s+int\\s+\\w+', message: 'Os atributos devem ser `private`.' },
        { pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Defina `public boolean equals(Object outro)`.' },
      ],
      tests: [
        { name: 'Exemplo', stdin: '1 2 3 4\n', expected: '1/2 * 3/4 = 3/8\n0,375\nfalse\n' },
        { name: 'Frações iguais', stdin: '2 5 2 5\n', expected: '2/5 * 2/5 = 4/25\n0,160\ntrue\n' },
        { name: 'Mesmo valor, fração diferente', stdin: '1 2 2 4\n', expected: '1/2 * 2/4 = 2/8\n0,250\nfalse\n' },
        { name: 'Com negativos', stdin: '-3 4 1 2\n', expected: '-3/4 * 1/2 = -3/8\n-0,375\nfalse\n' },
      ],
    },
    {
      id: 'exam-prog-ut06-p2',
      type: 'code',
      title: 'O estoque',
      prompt:
        'A classe `Artigo` já está escrita. Escreva a classe `Estoque`, que guarda artigos em um array **privado**:\n\n- Um construtor `Estoque(int capacidade)`.\n- `boolean adicionar(Artigo a)`: guarda-o e devolve `true`; se não couber, devolve `false`.\n- `int unidadesTotais()`: a soma das unidades de todos os artigos.\n- `double valorTotal()`: a soma de preço × unidades de todos os artigos.\n- `Artigo maisCaro()`: o artigo de maior **preço** (em caso de empate, o primeiro adicionado), ou `null` se o estoque estiver vazio.\n\nO `main` lê quantos artigos há e, de cada um, nome, preço e unidades. A capacidade do estoque é **4**.\n\nPara a entrada `2 Teclado 30 5 Monitor 150,5 2`:\n\n```text\nUnidades: 7\nValor: 451,00\nMais caro: Monitor\n```\n\nSe o estoque estiver vazio, a última linha é `Mais caro: nenhum`.',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Estoque estoque = new Estoque(4);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            estoque.adicionar(new Artigo(teclado.next(), teclado.nextDouble(), teclado.nextInt()));
        }

        System.out.println("Unidades: " + estoque.unidadesTotais());
        System.out.printf("Valor: %.2f%n", estoque.valorTotal());

        Artigo caro = estoque.maisCaro();
        if (caro == null) {
            System.out.println("Mais caro: nenhum");
        } else {
            System.out.println("Mais caro: " + caro.getNome());
        }
    }
}

class Artigo {
    private String nome;
    private double preco;
    private int unidades;

    public Artigo(String nome, double preco, int unidades) {
        this.nome = nome;
        this.preco = preco;
        this.unidades = unidades;
    }

    public String getNome() {
        return nome;
    }

    public double getPreco() {
        return preco;
    }

    public int getUnidades() {
        return unidades;
    }
}

// Escreva aqui a classe Estoque
`,
      hint: 'Você precisa de um array `Artigo[]` e de um contador de posições ocupadas. Percorra sempre até o contador, não até `length`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Estoque estoque = new Estoque(4);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            estoque.adicionar(new Artigo(teclado.next(), teclado.nextDouble(), teclado.nextInt()));
        }

        System.out.println("Unidades: " + estoque.unidadesTotais());
        System.out.printf("Valor: %.2f%n", estoque.valorTotal());

        Artigo caro = estoque.maisCaro();
        if (caro == null) {
            System.out.println("Mais caro: nenhum");
        } else {
            System.out.println("Mais caro: " + caro.getNome());
        }
    }
}

class Artigo {
    private String nome;
    private double preco;
    private int unidades;

    public Artigo(String nome, double preco, int unidades) {
        this.nome = nome;
        this.preco = preco;
        this.unidades = unidades;
    }

    public String getNome() {
        return nome;
    }

    public double getPreco() {
        return preco;
    }

    public int getUnidades() {
        return unidades;
    }
}

class Estoque {
    private Artigo[] artigos;
    private int quantos;

    public Estoque(int capacidade) {
        artigos = new Artigo[capacidade];
    }

    public boolean adicionar(Artigo a) {
        if (quantos == artigos.length) {
            return false;
        }
        artigos[quantos] = a;
        quantos++;
        return true;
    }

    public int unidadesTotais() {
        int total = 0;
        for (int i = 0; i < quantos; i++) {
            total += artigos[i].getUnidades();
        }
        return total;
    }

    public double valorTotal() {
        double total = 0;
        for (int i = 0; i < quantos; i++) {
            total += artigos[i].getPreco() * artigos[i].getUnidades();
        }
        return total;
    }

    public Artigo maisCaro() {
        if (quantos == 0) {
            return null;
        }
        Artigo caro = artigos[0];
        for (int i = 1; i < quantos; i++) {
            if (artigos[i].getPreco() > caro.getPreco()) {
                caro = artigos[i];
            }
        }
        return caro;
    }
}
`,
      require: [
        { pattern: 'class\\s+Estoque\\b', message: 'Defina a classe `Estoque`.' },
        { pattern: 'private\\s+Artigo\\s*\\[\\s*\\]', message: 'Guarde os artigos em um array `private`.' },
      ],
      tests: [
        { name: 'Exemplo', stdin: '2 Teclado 30 5 Monitor 150,5 2\n', expected: 'Unidades: 7\nValor: 451,00\nMais caro: Monitor\n' },
        { name: 'Estoque vazio', stdin: '0\n', expected: 'Unidades: 0\nValor: 0,00\nMais caro: nenhum\n' },
        { name: 'O quinto não cabe', stdin: '5 A 1 1 B 2 1 C 3 1 D 4 1 E 100 10\n', expected: 'Unidades: 4\nValor: 10,00\nMais caro: D\n' },
        { name: 'Empate de preço', stdin: '3 Um 9,5 1 Dois 9,5 2 Tres 1 3\n', expected: 'Unidades: 6\nValor: 31,50\nMais caro: Um\n' },
      ],
    },
  ],
};
