import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'interfaces-1',
    type: 'code',
    title: 'Coisas que se ligam',
    prompt:
      'Escreva a interface `Ligavel` com os métodos `void ligar()` e `void desligar()`. Depois faça `Lampada` implementá-la: ao ligar imprime `Lâmpada acesa` e ao desligar `Lâmpada apagada`.\n\n```text\nLâmpada acesa\nLâmpada apagada\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Ligavel l = new Lampada();
        l.ligar();
        l.desligar();
    }
}

// Escreva aqui a interface Ligavel

class Lampada {

}
`,
    hint: '`interface Ligavel { void ligar(); void desligar(); }` e `class Lampada implements Ligavel`, com os métodos `public`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Ligavel l = new Lampada();
        l.ligar();
        l.desligar();
    }
}

interface Ligavel {
    void ligar();
    void desligar();
}

class Lampada implements Ligavel {
    @Override
    public void ligar() {
        System.out.println("Lâmpada acesa");
    }

    @Override
    public void desligar() {
        System.out.println("Lâmpada apagada");
    }
}
`,
    require: [
      { pattern: 'interface\\s+Ligavel\\b', message: 'Defina a interface `Ligavel`.' },
      { pattern: 'class\\s+Lampada\\s+implements\\s+Ligavel\\b', message: '`Lampada` deve implementar `Ligavel`.' },
    ],
    tests: [{ name: 'Liga e desliga', expected: 'Lâmpada acesa\nLâmpada apagada\n' }],
  },
  {
    id: 'interfaces-2',
    type: 'code',
    title: 'Tudo o que tem preço',
    prompt:
      'A interface `ComPreco` declara `double preco()`. `Livro` e `Ingresso` não têm nada em comum, mas os dois a implementam. Escreva o método estático `double total(ComPreco[] coisas)` que some os preços.\n\nO `main` lê o preço de um livro, o preço de um ingresso e quantos ingressos são comprados.\n\nPara a entrada `19,95 12 3`:\n\n```text\n55,95\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Livro livro = new Livro(teclado.nextDouble());
        double precoIngresso = teclado.nextDouble();
        int quantos = teclado.nextInt();

        ComPreco[] compra = new ComPreco[quantos + 1];
        compra[0] = livro;
        for (int i = 1; i <= quantos; i++) {
            compra[i] = new Ingresso(precoIngresso);
        }
        System.out.printf("%.2f%n", total(compra));
    }

    // Escreva aqui total

}

interface ComPreco {
    double preco();
}

class Livro implements ComPreco {
    private double valor;

    Livro(double valor) {
        this.valor = valor;
    }

    @Override
    public double preco() {
        return valor;
    }
}

class Ingresso implements ComPreco {
    private double valor;

    Ingresso(double valor) {
        this.valor = valor;
    }

    @Override
    public double preco() {
        return valor;
    }
}
`,
    hint: '`for (ComPreco c : coisas) { soma += c.preco(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Livro livro = new Livro(teclado.nextDouble());
        double precoIngresso = teclado.nextDouble();
        int quantos = teclado.nextInt();

        ComPreco[] compra = new ComPreco[quantos + 1];
        compra[0] = livro;
        for (int i = 1; i <= quantos; i++) {
            compra[i] = new Ingresso(precoIngresso);
        }
        System.out.printf("%.2f%n", total(compra));
    }

    static double total(ComPreco[] coisas) {
        double soma = 0;
        for (ComPreco c : coisas) {
            soma += c.preco();
        }
        return soma;
    }
}

interface ComPreco {
    double preco();
}

class Livro implements ComPreco {
    private double valor;

    Livro(double valor) {
        this.valor = valor;
    }

    @Override
    public double preco() {
        return valor;
    }
}

class Ingresso implements ComPreco {
    private double valor;

    Ingresso(double valor) {
        this.valor = valor;
    }

    @Override
    public double preco() {
        return valor;
    }
}
`,
    require: [{ pattern: 'double\\s+total\\s*\\(\\s*ComPreco\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Defina `static double total(ComPreco[] coisas)`.' }],
    tests: [
      { name: 'Livro e três ingressos', stdin: '19,95 12 3\n', expected: '55,95\n' },
      { name: 'Só o livro', stdin: '9,5 20 0\n', expected: '9,50\n' },
      { name: 'Muitos ingressos', stdin: '0 2,5 10\n', expected: '25,00\n' },
    ],
  },
  {
    id: 'interfaces-3',
    type: 'code',
    title: 'Um método default',
    prompt:
      'Acrescente à interface `Mensuravel` um método **`default`** chamado `boolean ehMaiorQue(Mensuravel outro)`, que devolva `true` se a medida deste objeto for maior que a do outro. Assim, todas as classes que implementam `Mensuravel` vão tê-lo sem escrevê-lo.\n\nO `main` lê o comprimento de uma corda e o lado de uma mesa quadrada (cuja medida é seu perímetro).\n\nPara a entrada `10 2`:\n\n```text\ntrue\nfalse\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Mensuravel corda = new Corda(teclado.nextDouble());
        Mensuravel mesa = new Mesa(teclado.nextDouble());

        System.out.println(corda.ehMaiorQue(mesa));
        System.out.println(mesa.ehMaiorQue(corda));
    }
}

interface Mensuravel {
    double medida();

    // Acrescente aqui o método default

}

class Corda implements Mensuravel {
    private double comprimento;

    Corda(double comprimento) {
        this.comprimento = comprimento;
    }

    @Override
    public double medida() {
        return comprimento;
    }
}

class Mesa implements Mensuravel {
    private double lado;

    Mesa(double lado) {
        this.lado = lado;
    }

    @Override
    public double medida() {
        return 4 * lado;
    }
}
`,
    hint: '`default boolean ehMaiorQue(Mensuravel outro) { return medida() > outro.medida(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Mensuravel corda = new Corda(teclado.nextDouble());
        Mensuravel mesa = new Mesa(teclado.nextDouble());

        System.out.println(corda.ehMaiorQue(mesa));
        System.out.println(mesa.ehMaiorQue(corda));
    }
}

interface Mensuravel {
    double medida();

    default boolean ehMaiorQue(Mensuravel outro) {
        return medida() > outro.medida();
    }
}

class Corda implements Mensuravel {
    private double comprimento;

    Corda(double comprimento) {
        this.comprimento = comprimento;
    }

    @Override
    public double medida() {
        return comprimento;
    }
}

class Mesa implements Mensuravel {
    private double lado;

    Mesa(double lado) {
        this.lado = lado;
    }

    @Override
    public double medida() {
        return 4 * lado;
    }
}
`,
    require: [{ pattern: 'default\\s+boolean\\s+ehMaiorQue\\s*\\(', message: 'Declare `ehMaiorQue` como método `default` da interface.' }],
    tests: [
      { name: 'A corda é maior', stdin: '10 2\n', expected: 'true\nfalse\n' },
      { name: 'A mesa é maior', stdin: '3 1\n', expected: 'false\ntrue\n' },
      { name: 'Iguais', stdin: '8 2\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'interfaces-4',
    type: 'code',
    title: 'Herança mais interface',
    prompt:
      'Escreva a classe `Smartphone`, que **herda** de `Dispositivo` e **implementa** as interfaces `Telefone` e `Camera`:\n\n- `ligarPara(String numero)` imprime `Ligando para ` seguido do número.\n- `tirarFoto()` imprime `Clique`.\n\n```text\nPixel ligado\nLigando para 11912345678\nClique\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Pixel");
        s.ligar();

        Telefone t = s;
        t.ligarPara("11912345678");

        Camera c = s;
        c.tirarFoto();
    }
}

class Dispositivo {
    private String modelo;

    Dispositivo(String modelo) {
        this.modelo = modelo;
    }

    void ligar() {
        System.out.println(modelo + " ligado");
    }
}

interface Telefone {
    void ligarPara(String numero);
}

interface Camera {
    void tirarFoto();
}

// Escreva aqui a classe Smartphone
`,
    hint: '`class Smartphone extends Dispositivo implements Telefone, Camera`, com um construtor que chame `super(modelo)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Pixel");
        s.ligar();

        Telefone t = s;
        t.ligarPara("11912345678");

        Camera c = s;
        c.tirarFoto();
    }
}

class Dispositivo {
    private String modelo;

    Dispositivo(String modelo) {
        this.modelo = modelo;
    }

    void ligar() {
        System.out.println(modelo + " ligado");
    }
}

interface Telefone {
    void ligarPara(String numero);
}

interface Camera {
    void tirarFoto();
}

class Smartphone extends Dispositivo implements Telefone, Camera {
    Smartphone(String modelo) {
        super(modelo);
    }

    @Override
    public void ligarPara(String numero) {
        System.out.println("Ligando para " + numero);
    }

    @Override
    public void tirarFoto() {
        System.out.println("Clique");
    }
}
`,
    require: [{ pattern: 'class\\s+Smartphone\\s+extends\\s+Dispositivo\\s+implements\\s+(Telefone\\s*,\\s*Camera|Camera\\s*,\\s*Telefone)\\b', message: '`Smartphone` deve herdar de `Dispositivo` e implementar `Telefone` e `Camera`.' }],
    tests: [{ name: 'Faz de tudo', expected: 'Pixel ligado\nLigando para 11912345678\nClique\n' }],
  },
  {
    id: 'interfaces-5',
    type: 'quiz',
    title: 'Herança múltipla',
    prompt: 'Qual destas declarações é válida em Java? (`A` e `B` são classes; `I` e `J`, interfaces.)',
    options: ['`class C extends A, B { }`', '`class C implements A { }`', '`class C extends A implements I, J { }`', '`class C implements I extends A { }`'],
    answer: 2,
    explanation: 'Uma classe herda de uma única classe e pode implementar várias interfaces; `extends` vem sempre antes de `implements`.',
  },
  {
    id: 'interfaces-6',
    type: 'quiz',
    title: 'Atributos de uma interface',
    prompt: 'Em `interface Config { int MAX = 10; }`, o que é `MAX`?',
    options: [
      'Um atributo que cada objeto que implementa a interface pode mudar',
      'Uma constante: `public static final`, mesmo que não esteja escrito',
      'Um erro: as interfaces não podem ter atributos',
      'Um atributo privado da interface',
    ],
    answer: 1,
    explanation: 'Os atributos de uma interface são sempre constantes públicas e estáticas.',
  },
];
