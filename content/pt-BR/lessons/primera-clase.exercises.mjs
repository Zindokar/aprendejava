import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'clase-1',
    type: 'code',
    title: 'A classe Livro',
    prompt:
      'Defina, abaixo de `Main`, uma classe `Livro` com dois atributos: `String titulo` e `int paginas`. O `main` já está escrito e cria um livro.\n\n```text\nDom Casmurro (256 páginas)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Livro livro = new Livro();
        livro.titulo = "Dom Casmurro";
        livro.paginas = 256;

        System.out.println(livro.titulo + " (" + livro.paginas + " páginas)");
    }
}

// Defina aqui a classe Livro
`,
    hint: '`class Livro { String titulo; int paginas; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Livro livro = new Livro();
        livro.titulo = "Dom Casmurro";
        livro.paginas = 256;

        System.out.println(livro.titulo + " (" + livro.paginas + " páginas)");
    }
}

class Livro {
    String titulo;
    int paginas;
}
`,
    require: [{ pattern: 'class\\s+Livro\\b', message: 'Defina a classe `Livro`.' }],
    tests: [{ name: 'Cria e mostra o livro', expected: 'Dom Casmurro (256 páginas)\n' }],
  },
  {
    id: 'clase-2',
    type: 'code',
    title: 'Um círculo que sabe calcular',
    prompt:
      'Defina a classe `Circulo` com um atributo `double raio` e dois métodos:\n\n- `double area()`: devolve π · raio².\n- `double perimetro()`: devolve 2 · π · raio.\n\nUse `Math.PI`. O `main` lê o raio e mostra os resultados com duas casas decimais.\n\nPara a entrada `2`:\n\n```text\nÁrea: 12,57\nPerímetro: 12,57\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Circulo c = new Circulo();
        c.raio = teclado.nextDouble();

        System.out.printf("Área: %.2f%n", c.area());
        System.out.printf("Perímetro: %.2f%n", c.perimetro());
    }
}

// Defina aqui a classe Circulo
`,
    hint: 'Os métodos não levam `static` e usam o atributo diretamente: `return Math.PI * raio * raio;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Circulo c = new Circulo();
        c.raio = teclado.nextDouble();

        System.out.printf("Área: %.2f%n", c.area());
        System.out.printf("Perímetro: %.2f%n", c.perimetro());
    }
}

class Circulo {
    double raio;

    double area() {
        return Math.PI * raio * raio;
    }

    double perimetro() {
        return 2 * Math.PI * raio;
    }
}
`,
    require: [
      { pattern: 'class\\s+Circulo\\b', message: 'Defina a classe `Circulo`.' },
      { pattern: 'double\\s+area\\s*\\(\\s*\\)', message: 'Defina o método `double area()`.' },
      { pattern: 'double\\s+perimetro\\s*\\(\\s*\\)', message: 'Defina o método `double perimetro()`.' },
    ],
    tests: [
      { name: 'Raio 2', stdin: '2\n', expected: 'Área: 12,57\nPerímetro: 12,57\n' },
      { name: 'Raio 1', stdin: '1\n', expected: 'Área: 3,14\nPerímetro: 6,28\n' },
      { name: 'Raio 10', stdin: '10\n', expected: 'Área: 314,16\nPerímetro: 62,83\n' },
    ],
  },
  {
    id: 'clase-3',
    type: 'code',
    title: 'Um placar com memória',
    prompt:
      'Defina a classe `Placar` com um atributo `int pontos` e três métodos:\n\n- `void marcar(int quantidade)`: soma `quantidade` aos pontos.\n- `void zerar()`: põe os pontos em 0.\n- `boolean ganhou()`: devolve `true` se os pontos forem 21 ou mais.\n\nO `main` já está escrito.\n\n```text\n15\nfalse\n22\ntrue\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Placar p = new Placar();

        p.marcar(10);
        p.marcar(5);
        System.out.println(p.pontos);
        System.out.println(p.ganhou());

        p.marcar(7);
        System.out.println(p.pontos);
        System.out.println(p.ganhou());

        p.zerar();
        System.out.println(p.pontos);
    }
}

// Defina aqui a classe Placar
`,
    hint: '`marcar` faz `pontos += quantidade;`, `zerar` faz `pontos = 0;` e `ganhou` devolve `pontos >= 21`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Placar p = new Placar();

        p.marcar(10);
        p.marcar(5);
        System.out.println(p.pontos);
        System.out.println(p.ganhou());

        p.marcar(7);
        System.out.println(p.pontos);
        System.out.println(p.ganhou());

        p.zerar();
        System.out.println(p.pontos);
    }
}

class Placar {
    int pontos;

    void marcar(int quantidade) {
        pontos += quantidade;
    }

    void zerar() {
        pontos = 0;
    }

    boolean ganhou() {
        return pontos >= 21;
    }
}
`,
    require: [{ pattern: 'class\\s+Placar\\b', message: 'Defina a classe `Placar`.' }],
    tests: [{ name: 'O placar lembra os pontos', expected: '15\nfalse\n22\ntrue\n0\n' }],
  },
  {
    id: 'clase-4',
    type: 'code',
    title: 'Dois objetos, dois estados',
    prompt:
      'A classe `Cofrinho` já está definida. Complete o `main`: crie **dois** cofrinhos, `meu` e `seu`; guarde 20 e depois 5 reais em `meu`, e 50 em `seu`. Imprima o saldo de cada um.\n\n```text\nMeu: 25\nSeu: 50\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Crie os dois cofrinhos e use-os

    }
}

class Cofrinho {
    int saldo;

    void guardar(int reais) {
        saldo += reais;
    }
}
`,
    hint: '`Cofrinho meu = new Cofrinho();` e `meu.guardar(20);`. Cada `new` cria um cofrinho diferente.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Cofrinho meu = new Cofrinho();
        Cofrinho seu = new Cofrinho();
        meu.guardar(20);
        meu.guardar(5);
        seu.guardar(50);
        System.out.println("Meu: " + meu.saldo);
        System.out.println("Seu: " + seu.saldo);
    }
}

class Cofrinho {
    int saldo;

    void guardar(int reais) {
        saldo += reais;
    }
}
`,
    require: [
      { pattern: 'new\\s+Cofrinho[\\s\\S]*new\\s+Cofrinho', message: 'Crie dois objetos `Cofrinho`.' },
      { pattern: '\\.\\s*guardar\\s*\\(', message: 'Use o método `guardar`.' },
    ],
    tests: [{ name: 'Cada cofrinho tem seu saldo', expected: 'Meu: 25\nSeu: 50\n' }],
  },
  {
    id: 'clase-5',
    type: 'quiz',
    title: 'Valores padrão',
    prompt: 'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Ponto p = new Ponto();\n        System.out.println(p.x + " " + p.nome);\n    }\n}\n\nclass Ponto {\n    int x;\n    String nome;\n}\n```',
    options: ['Não compila: os atributos não têm valor', '`0 null`', '`0` e uma linha vazia', 'Lança uma `NullPointerException`'],
    answer: 1,
    explanation: 'Os atributos têm valor padrão: 0 os numéricos e `null` as referências. Concatenar um `null` com um texto não dá erro: escreve a palavra `null`.',
  },
  {
    id: 'clase-6',
    type: 'quiz',
    title: 'Atributos e objetos',
    prompt: 'Se uma classe `Carro` tem o atributo `String cor` e são criados três objetos `Carro`, quantos valores de `cor` há na memória?',
    options: ['Um, compartilhado pelos três', 'Três: cada objeto tem o seu', 'Nenhum até que um método seja chamado', 'Depende do construtor'],
    answer: 1,
    explanation: 'Os atributos são variáveis de instância: cada objeto guarda sua própria cópia.',
  },
];
