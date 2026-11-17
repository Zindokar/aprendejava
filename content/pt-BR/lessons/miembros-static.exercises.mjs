import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'static-1',
    type: 'code',
    title: 'Contar objetos',
    prompt:
      'Acrescente à classe `Ingresso` um atributo **estático** `vendidos` que conte quantos ingressos foram criados. O construtor deve incrementá-lo.\n\nO `main` lê um número *n* e cria *n* ingressos.\n\nPara a entrada `4`:\n\n```text\nVendidos: 4\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Ingresso e = new Ingresso("Show");
        }
        System.out.println("Vendidos: " + Ingresso.vendidos);
    }
}

class Ingresso {
    String evento;

    Ingresso(String evento) {
        this.evento = evento;
    }
}
`,
    hint: 'Declare `static int vendidos;` e coloque `vendidos++;` dentro do construtor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Ingresso e = new Ingresso("Show");
        }
        System.out.println("Vendidos: " + Ingresso.vendidos);
    }
}

class Ingresso {
    static int vendidos;
    String evento;

    Ingresso(String evento) {
        this.evento = evento;
        vendidos++;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+vendidos', message: 'Declare o atributo `static int vendidos`.' }],
    tests: [
      { name: 'Quatro ingressos', stdin: '4\n', expected: 'Vendidos: 4\n' },
      { name: 'Nenhum', stdin: '0\n', expected: 'Vendidos: 0\n' },
      { name: 'Muitos', stdin: '250\n', expected: 'Vendidos: 250\n' },
    ],
  },
  {
    id: 'static-2',
    type: 'code',
    title: 'Números de sócio',
    prompt:
      'Cada `Socio` deve receber automaticamente um **número único e consecutivo**, começando em **100**. Complete a classe com um contador estático privado e o getter `getNumero()`.\n\n```text\n100: Ada\n101: Alan\n102: Grace\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Socio a = new Socio("Ada");
        Socio b = new Socio("Alan");
        Socio c = new Socio("Grace");

        System.out.println(a.getNumero() + ": " + a.getNome());
        System.out.println(b.getNumero() + ": " + b.getNome());
        System.out.println(c.getNumero() + ": " + c.getNome());
    }
}

class Socio {
    private String nome;

    public Socio(String nome) {
        this.nome = nome;
    }

    public String getNome() {
        return nome;
    }
}
`,
    hint: '`private static int proximo = 100;` e `private int numero;`. No construtor: `numero = proximo; proximo++;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Socio a = new Socio("Ada");
        Socio b = new Socio("Alan");
        Socio c = new Socio("Grace");

        System.out.println(a.getNumero() + ": " + a.getNome());
        System.out.println(b.getNumero() + ": " + b.getNome());
        System.out.println(c.getNumero() + ": " + c.getNome());
    }
}

class Socio {
    private static int proximo = 100;

    private int numero;
    private String nome;

    public Socio(String nome) {
        this.nome = nome;
        this.numero = proximo;
        proximo++;
    }

    public int getNumero() {
        return numero;
    }

    public String getNome() {
        return nome;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+\\w+', message: 'Use um contador `static` para gerar os números.' }],
    tests: [{ name: 'Números consecutivos', expected: '100: Ada\n101: Alan\n102: Grace\n' }],
  },
  {
    id: 'static-3',
    type: 'code',
    title: 'Uma classe utilitária',
    prompt:
      'Escreva a classe `Geometria` com:\n\n- Uma constante `public static final double PI` com o valor `3.1416`.\n- Um método estático `double areaCirculo(double raio)`: PI · raio².\n- Um método estático `double areaRetangulo(double base, double altura)`.\n\nO `main` lê um raio, uma base e uma altura.\n\nPara a entrada `1 4 2,5`:\n\n```text\n3,14\n10,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double raio = teclado.nextDouble();
        double base = teclado.nextDouble();
        double altura = teclado.nextDouble();

        System.out.printf("%.2f%n", Geometria.areaCirculo(raio));
        System.out.printf("%.2f%n", Geometria.areaRetangulo(base, altura));
    }
}

// Escreva aqui a classe Geometria
`,
    hint: '`public static final double PI = 3.1416;` e `static double areaCirculo(double raio) { return PI * raio * raio; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double raio = teclado.nextDouble();
        double base = teclado.nextDouble();
        double altura = teclado.nextDouble();

        System.out.printf("%.2f%n", Geometria.areaCirculo(raio));
        System.out.printf("%.2f%n", Geometria.areaRetangulo(base, altura));
    }
}

class Geometria {
    public static final double PI = 3.1416;

    static double areaCirculo(double raio) {
        return PI * raio * raio;
    }

    static double areaRetangulo(double base, double altura) {
        return base * altura;
    }
}
`,
    require: [
      { pattern: 'class\\s+Geometria\\b', message: 'Defina a classe `Geometria`.' },
      { pattern: 'static\\s+final\\s+double\\s+PI|final\\s+static\\s+double\\s+PI', message: 'Declare a constante `static final double PI`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '1 4 2,5\n', expected: '3,14\n10,00\n' },
      { name: 'Raio 10', stdin: '10 3 3\n', expected: '314,16\n9,00\n' },
      { name: 'Zeros', stdin: '0 0 7\n', expected: '0,00\n0,00\n' },
    ],
  },
  {
    id: 'static-4',
    type: 'code',
    title: 'O erro do contexto estático',
    prompt:
      'Este programa não compila: `non-static method saudar() cannot be referenced from a static context`. Corrija-o **sem acrescentar `static`** a nada: crie um objeto e chame o método sobre ele.\n\n```text\nOlá, eu sou Moka\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Mascote.saudar();
    }
}

class Mascote {
    String nome = "Moka";

    void saudar() {
        System.out.println("Olá, eu sou " + nome);
    }
}
`,
    hint: '`Mascote m = new Mascote();` e depois `m.saudar();`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Mascote m = new Mascote();
        m.saudar();
    }
}

class Mascote {
    String nome = "Moka";

    void saudar() {
        System.out.println("Olá, eu sou " + nome);
    }
}
`,
    require: [{ pattern: 'new\\s+Mascote\\s*\\(', message: 'Crie um objeto `Mascote` com `new`.' }],
    forbid: [{ pattern: 'static\\s+(void\\s+saudar|String\\s+nome)', message: 'Não acrescente `static`: crie um objeto.' }],
    tests: [{ name: 'Cumprimenta', expected: 'Olá, eu sou Moka\n' }],
  },
  {
    id: 'static-5',
    type: 'quiz',
    title: 'Um para todos',
    prompt: 'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Caixa a = new Caixa();\n        Caixa b = new Caixa();\n        a.proprio = 5;\n        a.comum = 5;\n        b.proprio = 9;\n        b.comum = 9;\n        System.out.println(a.proprio + " " + a.comum);\n    }\n}\n\nclass Caixa {\n    int proprio;\n    static int comum;\n}\n```',
    options: ['`5 5`', '`5 9`', '`9 9`', '`9 5`'],
    answer: 1,
    explanation: '`proprio` é de cada objeto: o de `a` continua valendo 5. `comum` é único para a classe toda: `b.comum = 9` muda o mesmo dado que `a` vê.',
  },
  {
    id: 'static-6',
    type: 'quiz',
    title: 'O que um método static pode usar',
    prompt: 'Dentro de um método `static` de uma classe, o que pode ser usado diretamente?',
    options: [
      'Qualquer atributo da classe',
      '`this` e os atributos de instância',
      'Só seus parâmetros, suas variáveis locais e os membros `static`',
      'Nada: os métodos `static` não podem usar atributos',
    ],
    answer: 2,
    explanation: 'Um método estático não é executado sobre nenhum objeto: não há `this` nem atributos de instância, a não ser que ele receba ou crie um objeto.',
  },
];
