import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'constructores-1',
    type: 'code',
    title: 'Um livro que nasce completo',
    prompt:
      'Acrescente à classe `Livro` um **construtor** que receba o título e o número de páginas e os guarde nos atributos. O `main` já o usa.\n\n```text\nDuna (612 páginas)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Livro livro = new Livro("Duna", 612);
        System.out.println(livro.titulo + " (" + livro.paginas + " páginas)");
    }
}

class Livro {
    String titulo;
    int paginas;

    // Acrescente aqui o construtor

}
`,
    hint: '`Livro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Livro livro = new Livro("Duna", 612);
        System.out.println(livro.titulo + " (" + livro.paginas + " páginas)");
    }
}

class Livro {
    String titulo;
    int paginas;

    Livro(String titulo, int paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }
}
`,
    require: [{ pattern: '\\bLivro\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)\\s*\\{', message: 'Acrescente o construtor `Livro(String titulo, int paginas)`.' }],
    tests: [{ name: 'O livro é criado com seus dados', expected: 'Duna (612 páginas)\n' }],
  },
  {
    id: 'constructores-2',
    type: 'code',
    title: 'O this que falta',
    prompt:
      'O construtor de `Ponto` não funciona: os parâmetros escondem os atributos e as atribuições não fazem nada, então o ponto fica em `(0, 0)`. Corrija-o com `this`.\n\n```text\n(3, 7)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Ponto p = new Ponto(3, 7);
        System.out.println("(" + p.x + ", " + p.y + ")");
    }
}

class Ponto {
    int x;
    int y;

    Ponto(int x, int y) {
        x = x;
        y = y;
    }
}
`,
    hint: '`this.x = x;` e `this.y = y;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Ponto p = new Ponto(3, 7);
        System.out.println("(" + p.x + ", " + p.y + ")");
    }
}

class Ponto {
    int x;
    int y;

    Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
`,
    tests: [{ name: 'O ponto guarda suas coordenadas', expected: '(3, 7)\n' }],
  },
  {
    id: 'constructores-3',
    type: 'code',
    title: 'Duas formas de criar uma caixa',
    prompt:
      'A classe `Caixa` tem um construtor com largura e altura. Acrescente um **segundo construtor** com um único parâmetro (o lado), que crie uma caixa quadrada **chamando o outro construtor** com `this(...)`.\n\n```text\n4 x 2\n5 x 5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Caixa a = new Caixa(4, 2);
        Caixa b = new Caixa(5);

        System.out.println(a.largura + " x " + a.altura);
        System.out.println(b.largura + " x " + b.altura);
    }
}

class Caixa {
    int largura;
    int altura;

    Caixa(int largura, int altura) {
        this.largura = largura;
        this.altura = altura;
    }

    // Acrescente aqui o construtor com um único parâmetro

}
`,
    hint: '`Caixa(int lado) { this(lado, lado); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Caixa a = new Caixa(4, 2);
        Caixa b = new Caixa(5);

        System.out.println(a.largura + " x " + a.altura);
        System.out.println(b.largura + " x " + b.altura);
    }
}

class Caixa {
    int largura;
    int altura;

    Caixa(int largura, int altura) {
        this.largura = largura;
        this.altura = altura;
    }

    Caixa(int lado) {
        this(lado, lado);
    }
}
`,
    require: [{ pattern: 'this\\s*\\(', message: 'Chame o outro construtor com `this(...)`.' }],
    tests: [{ name: 'Retangular e quadrada', expected: '4 x 2\n5 x 5\n' }],
  },
  {
    id: 'constructores-4',
    type: 'code',
    title: 'Uma conta que não nasce no vermelho',
    prompt:
      'Escreva a classe `Conta` completa:\n\n- Atributos `String titular` e `double saldo`.\n- Um construtor `Conta(String titular, double saldoInicial)`. Se o saldo inicial for **negativo**, a conta deve ser criada com saldo `0`.\n- Um método `void depositar(double quantia)` que soma ao saldo.\n\nO `main` lê o titular e o saldo inicial.\n\nPara a entrada `Ada -50`:\n\n```text\nAda: 0,00\nAda: 100,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Conta c = new Conta(teclado.next(), teclado.nextDouble());

        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
        c.depositar(100);
        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
    }
}

// Escreva aqui a classe Conta
`,
    hint: 'No construtor: `if (saldoInicial < 0) { this.saldo = 0; } else { this.saldo = saldoInicial; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Conta c = new Conta(teclado.next(), teclado.nextDouble());

        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
        c.depositar(100);
        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
    }
}

class Conta {
    String titular;
    double saldo;

    Conta(String titular, double saldoInicial) {
        this.titular = titular;
        if (saldoInicial < 0) {
            this.saldo = 0;
        } else {
            this.saldo = saldoInicial;
        }
    }

    void depositar(double quantia) {
        saldo += quantia;
    }
}
`,
    require: [{ pattern: 'class\\s+Conta\\b', message: 'Defina a classe `Conta`.' }],
    tests: [
      { name: 'Saldo inicial negativo', stdin: 'Ada -50\n', expected: 'Ada: 0,00\nAda: 100,00\n' },
      { name: 'Saldo inicial positivo', stdin: 'Alan 250,5\n', expected: 'Alan: 250,50\nAlan: 350,50\n' },
      { name: 'Saldo inicial zero', stdin: 'Grace 0\n', expected: 'Grace: 0,00\nGrace: 100,00\n' },
    ],
  },
  {
    id: 'constructores-5',
    type: 'quiz',
    title: 'O construtor padrão',
    prompt: 'Uma classe `Carro` declara um único construtor: `Carro(String placa)`. O que acontece com `new Carro()`?',
    options: [
      'Funciona: Java sempre acrescenta um construtor sem parâmetros',
      'Não compila: ao declarar um construtor, o construtor padrão deixa de existir',
      'Cria um carro com a placa em `null`',
      'Lança uma exceção ao executar',
    ],
    answer: 1,
    explanation: 'Java só fornece o construtor padrão quando a classe não declara nenhum.',
  },
  {
    id: 'constructores-6',
    type: 'quiz',
    title: 'Como reconhecê-lo',
    prompt: 'Qual destes é o cabeçalho de um **construtor** da classe `Mesa`?',
    options: ['`void Mesa(int pernas)`', '`Mesa(int pernas)`', '`static Mesa criar(int pernas)`', '`new Mesa(int pernas)`'],
    answer: 1,
    explanation: 'Um construtor tem o nome da classe e não tem tipo de retorno. Com `void` na frente, seria um método normal.',
  },
];
