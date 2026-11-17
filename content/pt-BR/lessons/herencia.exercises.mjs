import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'herencia-1',
    type: 'code',
    title: 'Um cachorro é um animal',
    prompt:
      'Defina a classe `Cachorro` de modo que ela **herde** de `Animal` e acrescente o método `void latir()`, que imprime `Au au!`. O `main` já está escrito.\n\n```text\nToby está comendo\nAu au!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Cachorro c = new Cachorro();
        c.nome = "Toby";

        c.comer();
        c.latir();
    }
}

class Animal {
    String nome;

    void comer() {
        System.out.println(nome + " está comendo");
    }
}

// Defina aqui a classe Cachorro
`,
    hint: '`class Cachorro extends Animal { void latir() { System.out.println("Au au!"); } }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Cachorro c = new Cachorro();
        c.nome = "Toby";

        c.comer();
        c.latir();
    }
}

class Animal {
    String nome;

    void comer() {
        System.out.println(nome + " está comendo");
    }
}

class Cachorro extends Animal {
    void latir() {
        System.out.println("Au au!");
    }
}
`,
    require: [{ pattern: 'class\\s+Cachorro\\s+extends\\s+Animal\\b', message: '`Cachorro` deve herdar de `Animal` com `extends`.' }],
    tests: [{ name: 'Herda comer e acrescenta latir', expected: 'Toby está comendo\nAu au!\n' }],
  },
  {
    id: 'herencia-2',
    type: 'code',
    title: 'O construtor da subclasse',
    prompt:
      'A classe `Funcionario` herda de `Pessoa`, mas falta o **construtor**: ele deve receber o nome e o salário, passar o nome à superclasse com `super(...)` e guardar o salário.\n\nO `main` lê o nome e o salário.\n\nPara a entrada `Ada 2100,5`:\n\n```text\nAda recebe 2100,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Funcionario f = new Funcionario(teclado.next(), teclado.nextDouble());

        System.out.printf("%s recebe %.2f%n", f.getNome(), f.getSalario());
    }
}

class Pessoa {
    private String nome;

    public Pessoa(String nome) {
        this.nome = nome;
    }

    public String getNome() {
        return nome;
    }
}

class Funcionario extends Pessoa {
    private double salario;

    // Acrescente aqui o construtor

    public double getSalario() {
        return salario;
    }
}
`,
    hint: '`public Funcionario(String nome, double salario) { super(nome); this.salario = salario; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Funcionario f = new Funcionario(teclado.next(), teclado.nextDouble());

        System.out.printf("%s recebe %.2f%n", f.getNome(), f.getSalario());
    }
}

class Pessoa {
    private String nome;

    public Pessoa(String nome) {
        this.nome = nome;
    }

    public String getNome() {
        return nome;
    }
}

class Funcionario extends Pessoa {
    private double salario;

    public Funcionario(String nome, double salario) {
        super(nome);
        this.salario = salario;
    }

    public double getSalario() {
        return salario;
    }
}
`,
    require: [{ pattern: 'super\\s*\\(', message: 'Chame o construtor de `Pessoa` com `super(...)`.' }],
    tests: [
      { name: 'Ada', stdin: 'Ada 2100,5\n', expected: 'Ada recebe 2100,50\n' },
      { name: 'Alan', stdin: 'Alan 1800\n', expected: 'Alan recebe 1800,00\n' },
    ],
  },
  {
    id: 'herencia-3',
    type: 'code',
    title: 'Uma conta com juros',
    prompt:
      'Escreva a classe `ContaPoupanca`, que herda de `Conta` e acrescenta:\n\n- Um atributo privado `double juros` (por exemplo `0.05` para 5 %).\n- Um construtor `ContaPoupanca(double saldo, double juros)`.\n- Um método `void aplicarJuros()`, que deposita na conta o saldo multiplicado pelos juros.\n\nO saldo é `private` em `Conta`: use seus métodos públicos.\n\nO `main` lê o saldo e os juros.\n\nPara a entrada `1000 0,05`:\n\n```text\n1050,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ContaPoupanca c = new ContaPoupanca(teclado.nextDouble(), teclado.nextDouble());

        c.aplicarJuros();
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

class Conta {
    private double saldo;

    public Conta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double quantia) {
        if (quantia > 0) {
            saldo += quantia;
        }
    }
}

// Escreva aqui a classe ContaPoupanca
`,
    hint: 'Em `aplicarJuros`: `depositar(getSaldo() * juros);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ContaPoupanca c = new ContaPoupanca(teclado.nextDouble(), teclado.nextDouble());

        c.aplicarJuros();
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

class Conta {
    private double saldo;

    public Conta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double quantia) {
        if (quantia > 0) {
            saldo += quantia;
        }
    }
}

class ContaPoupanca extends Conta {
    private double juros;

    public ContaPoupanca(double saldo, double juros) {
        super(saldo);
        this.juros = juros;
    }

    public void aplicarJuros() {
        depositar(getSaldo() * juros);
    }
}
`,
    require: [
      { pattern: 'class\\s+ContaPoupanca\\s+extends\\s+Conta\\b', message: '`ContaPoupanca` deve herdar de `Conta`.' },
      { pattern: 'private\\s+double\\s+saldo', message: 'Não mude `Conta`: `saldo` deve continuar sendo `private`.' },
    ],
    tests: [
      { name: '5 %', stdin: '1000 0,05\n', expected: '1050,00\n' },
      { name: '10 %', stdin: '250 0,1\n', expected: '275,00\n' },
      { name: 'Sem juros', stdin: '300 0\n', expected: '300,00\n' },
    ],
  },
  {
    id: 'herencia-4',
    type: 'code',
    title: 'Três níveis',
    prompt:
      'Complete a hierarquia `Veiculo` → `Carro` → `Taxi`:\n\n- `Carro` herda de `Veiculo` e acrescenta `int portas`, com o construtor `Carro(String placa, int portas)` e seu getter.\n- `Taxi` herda de `Carro` e acrescenta `int licenca`, com o construtor `Taxi(String placa, int portas, int licenca)` e seu getter.\n\n```text\nBRA2E19\n5\n77\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Taxi t = new Taxi("BRA2E19", 5, 77);

        System.out.println(t.getPlaca());
        System.out.println(t.getPortas());
        System.out.println(t.getLicenca());
    }
}

class Veiculo {
    private String placa;

    public Veiculo(String placa) {
        this.placa = placa;
    }

    public String getPlaca() {
        return placa;
    }
}

// Escreva aqui as classes Carro e Taxi
`,
    hint: 'O construtor de `Taxi` chama `super(placa, portas)`, que é o de `Carro`; e este, `super(placa)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Taxi t = new Taxi("BRA2E19", 5, 77);

        System.out.println(t.getPlaca());
        System.out.println(t.getPortas());
        System.out.println(t.getLicenca());
    }
}

class Veiculo {
    private String placa;

    public Veiculo(String placa) {
        this.placa = placa;
    }

    public String getPlaca() {
        return placa;
    }
}

class Carro extends Veiculo {
    private int portas;

    public Carro(String placa, int portas) {
        super(placa);
        this.portas = portas;
    }

    public int getPortas() {
        return portas;
    }
}

class Taxi extends Carro {
    private int licenca;

    public Taxi(String placa, int portas, int licenca) {
        super(placa, portas);
        this.licenca = licenca;
    }

    public int getLicenca() {
        return licenca;
    }
}
`,
    require: [
      { pattern: 'class\\s+Carro\\s+extends\\s+Veiculo\\b', message: '`Carro` deve herdar de `Veiculo`.' },
      { pattern: 'class\\s+Taxi\\s+extends\\s+Carro\\b', message: '`Taxi` deve herdar de `Carro`.' },
    ],
    tests: [{ name: 'O táxi herda tudo', expected: 'BRA2E19\n5\n77\n' }],
  },
  {
    id: 'herencia-5',
    type: 'quiz',
    title: 'Ordem de construção',
    prompt: 'O que `new C();` imprime?\n\n```java\nclass A { A() { System.out.print("A"); } }\nclass B extends A { B() { System.out.print("B"); } }\nclass C extends B { C() { System.out.print("C"); } }\n```',
    options: ['`C`', '`CBA`', '`ABC`', 'Não compila: falta `super()`'],
    answer: 2,
    explanation: 'Cada construtor começa chamando (mesmo que não esteja escrito) o da sua superclasse: constrói-se de cima para baixo.',
  },
  {
    id: 'herencia-6',
    type: 'quiz',
    title: 'Herança ou composição?',
    prompt: 'Em qual destes casos a herança é adequada?',
    options: [
      '`Carro` e `Roda`',
      '`Biblioteca` e `Livro`',
      '`Gato` e `Animal`',
      '`Pedido` e `Cliente`',
    ],
    answer: 2,
    explanation: 'Um gato **é um** animal. Nos outros casos a relação é «tem»: composição ou agregação.',
  },
];
