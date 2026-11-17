import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'abstractas-1',
    type: 'code',
    title: 'Uma figura que não pode ser criada',
    prompt:
      'Transforme `Figura` em uma classe **abstrata** e seu método `area()` em um método **abstrato** (sem corpo). As subclasses já o implementam.\n\n```text\n12.0\n9.0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = { new Retangulo(4, 3), new Quadrado(3) };
        for (Figura f : figuras) {
            System.out.println(f.area());
        }
    }
}

class Figura {
    double area() {
        return 0;
    }
}

class Retangulo extends Figura {
    private double base;
    private double altura;

    Retangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura;
    }
}

class Quadrado extends Figura {
    private double lado;

    Quadrado(double lado) {
        this.lado = lado;
    }

    @Override
    double area() {
        return lado * lado;
    }
}
`,
    hint: '`abstract class Figura { abstract double area(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = { new Retangulo(4, 3), new Quadrado(3) };
        for (Figura f : figuras) {
            System.out.println(f.area());
        }
    }
}

abstract class Figura {
    abstract double area();
}

class Retangulo extends Figura {
    private double base;
    private double altura;

    Retangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura;
    }
}

class Quadrado extends Figura {
    private double lado;

    Quadrado(double lado) {
        this.lado = lado;
    }

    @Override
    double area() {
        return lado * lado;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Figura\\b', message: 'Declare `Figura` como `abstract class`.' },
      { pattern: 'abstract\\s+double\\s+area\\s*\\(\\s*\\)\\s*;', message: 'Declare `area()` como método abstrato, terminado em `;` e sem corpo.' },
    ],
    tests: [{ name: 'As subclasses calculam a área', expected: '12.0\n9.0\n' }],
  },
  {
    id: 'abstractas-2',
    type: 'code',
    title: 'Cumprir o contrato',
    prompt:
      'A classe abstrata `Veiculo` declara `abstract int rodas()` e `abstract String tipo()`. Escreva as classes `Bicicleta` (2 rodas, tipo `bicicleta`) e `Caminhao` (6 rodas, tipo `caminhão`). O método `descrever()` já está pronto.\n\n```text\nUma bicicleta com 2 rodas\nUm caminhão com 6 rodas\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Veiculo[] garagem = { new Bicicleta(), new Caminhao() };
        for (Veiculo v : garagem) {
            System.out.println(v.descrever());
        }
    }
}

abstract class Veiculo {
    abstract int rodas();
    abstract String tipo();

    String descrever() {
        String artigo = tipo().endsWith("a") ? "Uma" : "Um";
        return artigo + " " + tipo() + " com " + rodas() + " rodas";
    }
}

// Escreva aqui Bicicleta e Caminhao
`,
    hint: '`class Bicicleta extends Veiculo { @Override int rodas() { return 2; } @Override String tipo() { return "bicicleta"; } }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Veiculo[] garagem = { new Bicicleta(), new Caminhao() };
        for (Veiculo v : garagem) {
            System.out.println(v.descrever());
        }
    }
}

abstract class Veiculo {
    abstract int rodas();
    abstract String tipo();

    String descrever() {
        String artigo = tipo().endsWith("a") ? "Uma" : "Um";
        return artigo + " " + tipo() + " com " + rodas() + " rodas";
    }
}

class Bicicleta extends Veiculo {
    @Override
    int rodas() {
        return 2;
    }

    @Override
    String tipo() {
        return "bicicleta";
    }
}

class Caminhao extends Veiculo {
    @Override
    int rodas() {
        return 6;
    }

    @Override
    String tipo() {
        return "caminhão";
    }
}
`,
    require: [
      { pattern: 'class\\s+Bicicleta\\s+extends\\s+Veiculo\\b', message: '`Bicicleta` deve herdar de `Veiculo`.' },
      { pattern: 'class\\s+Caminhao\\s+extends\\s+Veiculo\\b', message: '`Caminhao` deve herdar de `Veiculo`.' },
    ],
    tests: [{ name: 'Cada veículo se descreve', expected: 'Uma bicicleta com 2 rodas\nUm caminhão com 6 rodas\n' }],
  },
  {
    id: 'abstractas-3',
    type: 'code',
    title: 'Tarifas de estacionamento',
    prompt:
      'Escreva a classe abstrata `Tarifa` com:\n\n- Um atributo privado `int minutos`, um construtor que o receba e seu getter.\n- Um método abstrato `double preco()`.\n\nE duas subclasses:\n\n- `TarifaNormal`: **R$ 0,05** por minuto.\n- `TarifaMorador`: os primeiros **60 minutos grátis**; o resto, a **R$ 0,02** o minuto.\n\nO `main` lê uma letra (`N` ou `M`) e os minutos.\n\nPara a entrada `M 90`:\n\n```text\nR$ 0,60\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String tipo = teclado.next();
        int minutos = teclado.nextInt();

        Tarifa t;
        if (tipo.equals("N")) {
            t = new TarifaNormal(minutos);
        } else {
            t = new TarifaMorador(minutos);
        }
        System.out.printf("R$ %.2f%n", t.preco());
    }
}

// Escreva aqui Tarifa, TarifaNormal e TarifaMorador
`,
    hint: 'Em `TarifaMorador`: `int pagos = Math.max(0, getMinutos() - 60); return pagos * 0.02;`. Os construtores das subclasses chamam `super(minutos)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String tipo = teclado.next();
        int minutos = teclado.nextInt();

        Tarifa t;
        if (tipo.equals("N")) {
            t = new TarifaNormal(minutos);
        } else {
            t = new TarifaMorador(minutos);
        }
        System.out.printf("R$ %.2f%n", t.preco());
    }
}

abstract class Tarifa {
    private int minutos;

    protected Tarifa(int minutos) {
        this.minutos = minutos;
    }

    public int getMinutos() {
        return minutos;
    }

    public abstract double preco();
}

class TarifaNormal extends Tarifa {
    public TarifaNormal(int minutos) {
        super(minutos);
    }

    @Override
    public double preco() {
        return getMinutos() * 0.05;
    }
}

class TarifaMorador extends Tarifa {
    public TarifaMorador(int minutos) {
        super(minutos);
    }

    @Override
    public double preco() {
        int pagos = Math.max(0, getMinutos() - 60);
        return pagos * 0.02;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Tarifa\\b', message: 'Declare `Tarifa` como classe abstrata.' },
      { pattern: 'abstract\\s+double\\s+preco\\s*\\(\\s*\\)\\s*;', message: 'Declare o método abstrato `double preco()`.' },
    ],
    tests: [
      { name: 'Morador 90 min', stdin: 'M 90\n', expected: 'R$ 0,60\n' },
      { name: 'Morador 45 min', stdin: 'M 45\n', expected: 'R$ 0,00\n' },
      { name: 'Normal 90 min', stdin: 'N 90\n', expected: 'R$ 4,50\n' },
      { name: 'Morador exatamente 60', stdin: 'M 60\n', expected: 'R$ 0,00\n' },
      { name: 'Normal 0 min', stdin: 'N 0\n', expected: 'R$ 0,00\n' },
    ],
  },
  {
    id: 'abstractas-4',
    type: 'quiz',
    title: 'Instanciar uma classe abstrata',
    prompt: '`Animal` é uma classe abstrata e `Cachorro` uma subclasse concreta. Que linha **não** compila?',
    options: ['`Animal a = new Cachorro();`', '`Animal[] zoo = new Animal[10];`', '`Animal a = new Animal();`', '`void cuidar(Animal a) { }`'],
    answer: 2,
    explanation: 'Não é possível criar objetos de uma classe abstrata. É possível, sim, usar variáveis, arrays e parâmetros do seu tipo. Atenção: `new Animal[10]` cria um array vazio, não animais.',
  },
  {
    id: 'abstractas-5',
    type: 'quiz',
    title: 'Uma subclasse incompleta',
    prompt: 'Uma classe concreta herda de uma classe abstrata com dois métodos abstratos, mas só implementa um. O que acontece?',
    options: [
      'Compila; o método que falta devolve um valor padrão',
      'Compila, mas lança uma exceção ao chamar o método que falta',
      'Não compila, a não ser que a subclasse também seja declarada `abstract`',
      'Compila se o método que falta for `void`',
    ],
    answer: 2,
    explanation: 'Uma classe concreta deve implementar todos os métodos abstratos que herda. É a garantia que `abstract` oferece.',
  },
  {
    id: 'abstractas-6',
    type: 'quiz',
    title: 'O que ela pode ter',
    prompt: 'Qual destas coisas uma classe abstrata **não** pode ter?',
    options: ['Atributos privados', 'Construtores', 'Métodos com corpo', 'Objetos criados diretamente com `new`'],
    answer: 3,
    explanation: 'Uma classe abstrata pode ter de tudo, como qualquer outra; a única coisa que não se pode fazer é instanciá-la.',
  },
];
