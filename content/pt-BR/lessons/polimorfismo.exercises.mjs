import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'polimorfismo-1',
    type: 'code',
    title: 'Um zoológico em um array',
    prompt:
      'Complete o `main`: crie um array do tipo `Animal[]` com, nesta ordem, um `Cachorro`, um `Gato` e uma `Vaca`, e percorra-o chamando `emitirSom()` sobre cada um.\n\n```text\nAu au!\nMiau!\nMuu!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Crie o array e percorra-o

    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }
}

class Cachorro extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Au au!");
    }
}

class Gato extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Miau!");
    }
}

class Vaca extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Muu!");
    }
}
`,
    hint: '`Animal[] zoo = { new Cachorro(), new Gato(), new Vaca() };` e `for (Animal a : zoo) { a.emitirSom(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Cachorro(), new Gato(), new Vaca() };
        for (Animal a : zoo) {
            a.emitirSom();
        }
    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }
}

class Cachorro extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Au au!");
    }
}

class Gato extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Miau!");
    }
}

class Vaca extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Muu!");
    }
}
`,
    require: [{ pattern: 'Animal\\s*\\[\\s*\\]', message: 'Use um array do tipo `Animal[]`.' }],
    tests: [{ name: 'Cada animal com seu som', expected: 'Au au!\nMiau!\nMuu!\n' }],
  },
  {
    id: 'polimorfismo-2',
    type: 'code',
    title: 'Acrescentar uma figura sem mexer no resto',
    prompt:
      'O programa soma a área de uma lista de figuras. Escreva a classe `Triangulo` (base e altura; área = base · altura / 2) que herde de `Figura`. **Não mude** o método `areaTotal`.\n\nO `main` lê quantas figuras há e, de cada uma, uma letra (`C` círculo, `R` retângulo, `T` triângulo) e suas medidas.\n\nPara a entrada `2 T 4 3 R 2 5`:\n\n```text\n16,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Figura[] figuras = new Figura[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("C")) {
                figuras[i] = new Circulo(teclado.nextDouble());
            } else if (tipo.equals("R")) {
                figuras[i] = new Retangulo(teclado.nextDouble(), teclado.nextDouble());
            } else {
                figuras[i] = new Triangulo(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", areaTotal(figuras));
    }

    static double areaTotal(Figura[] figuras) {
        double total = 0;
        for (Figura f : figuras) {
            total += f.area();
        }
        return total;
    }
}

class Figura {
    double area() {
        return 0;
    }
}

class Circulo extends Figura {
    private double raio;

    Circulo(double raio) {
        this.raio = raio;
    }

    @Override
    double area() {
        return Math.PI * raio * raio;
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

// Escreva aqui a classe Triangulo
`,
    hint: 'Copie a estrutura de `Retangulo` e mude a fórmula: `return base * altura / 2;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Figura[] figuras = new Figura[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("C")) {
                figuras[i] = new Circulo(teclado.nextDouble());
            } else if (tipo.equals("R")) {
                figuras[i] = new Retangulo(teclado.nextDouble(), teclado.nextDouble());
            } else {
                figuras[i] = new Triangulo(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", areaTotal(figuras));
    }

    static double areaTotal(Figura[] figuras) {
        double total = 0;
        for (Figura f : figuras) {
            total += f.area();
        }
        return total;
    }
}

class Figura {
    double area() {
        return 0;
    }
}

class Circulo extends Figura {
    private double raio;

    Circulo(double raio) {
        this.raio = raio;
    }

    @Override
    double area() {
        return Math.PI * raio * raio;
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

class Triangulo extends Figura {
    private double base;
    private double altura;

    Triangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura / 2;
    }
}
`,
    require: [{ pattern: 'class\\s+Triangulo\\s+extends\\s+Figura\\b', message: '`Triangulo` deve herdar de `Figura`.' }],
    forbid: [{ pattern: 'instanceof', message: 'Não pergunte pelo tipo: deixe cada figura calcular sua área.' }],
    tests: [
      { name: 'Triângulo e retângulo', stdin: '2 T 4 3 R 2 5\n', expected: '16,00\n' },
      { name: 'Só triângulos', stdin: '3 T 1 1 T 2 2 T 3 3\n', expected: '7,00\n' },
      { name: 'As três figuras', stdin: '3 C 1 R 1 1 T 10 1\n', expected: '9,14\n' },
    ],
  },
  {
    id: 'polimorfismo-3',
    type: 'code',
    title: 'Folha de pagamento de todo tipo',
    prompt:
      'Escreva o método estático `double totalFolha(Funcionario[] equipe)`, que devolve a soma de `salario()` de todos os funcionários. Cada subclasse calcula o salário à sua maneira: não pergunte pelo tipo.\n\nO `main` lê os funcionários: `F` fixo (salário mensal), `H` por hora (horas e preço por hora) e `V` vendedor (base e vendas; recebe a base mais 10 % das vendas).\n\nPara a entrada `3 F 1500 H 20 12,5 V 1000 3000`:\n\n```text\n3050,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Funcionario[] equipe = new Funcionario[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("F")) {
                equipe[i] = new Fixo(teclado.nextDouble());
            } else if (tipo.equals("H")) {
                equipe[i] = new PorHora(teclado.nextInt(), teclado.nextDouble());
            } else {
                equipe[i] = new Vendedor(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalFolha(equipe));
    }

    // Escreva aqui totalFolha

}

class Funcionario {
    double salario() {
        return 0;
    }
}

class Fixo extends Funcionario {
    private double mensal;

    Fixo(double mensal) {
        this.mensal = mensal;
    }

    @Override
    double salario() {
        return mensal;
    }
}

class PorHora extends Funcionario {
    private int horas;
    private double precoHora;

    PorHora(int horas, double precoHora) {
        this.horas = horas;
        this.precoHora = precoHora;
    }

    @Override
    double salario() {
        return horas * precoHora;
    }
}

class Vendedor extends Funcionario {
    private double base;
    private double vendas;

    Vendedor(double base, double vendas) {
        this.base = base;
        this.vendas = vendas;
    }

    @Override
    double salario() {
        return base + vendas * 0.10;
    }
}
`,
    hint: 'Percorra o array com `for (Funcionario f : equipe)` e acumule `f.salario()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Funcionario[] equipe = new Funcionario[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("F")) {
                equipe[i] = new Fixo(teclado.nextDouble());
            } else if (tipo.equals("H")) {
                equipe[i] = new PorHora(teclado.nextInt(), teclado.nextDouble());
            } else {
                equipe[i] = new Vendedor(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalFolha(equipe));
    }

    static double totalFolha(Funcionario[] equipe) {
        double total = 0;
        for (Funcionario f : equipe) {
            total += f.salario();
        }
        return total;
    }
}

class Funcionario {
    double salario() {
        return 0;
    }
}

class Fixo extends Funcionario {
    private double mensal;

    Fixo(double mensal) {
        this.mensal = mensal;
    }

    @Override
    double salario() {
        return mensal;
    }
}

class PorHora extends Funcionario {
    private int horas;
    private double precoHora;

    PorHora(int horas, double precoHora) {
        this.horas = horas;
        this.precoHora = precoHora;
    }

    @Override
    double salario() {
        return horas * precoHora;
    }
}

class Vendedor extends Funcionario {
    private double base;
    private double vendas;

    Vendedor(double base, double vendas) {
        this.base = base;
        this.vendas = vendas;
    }

    @Override
    double salario() {
        return base + vendas * 0.10;
    }
}
`,
    require: [{ pattern: 'double\\s+totalFolha\\s*\\(\\s*Funcionario\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Defina `static double totalFolha(Funcionario[] equipe)`.' }],
    forbid: [{ pattern: 'instanceof', message: 'Não pergunte pelo tipo: chame `salario()`.' }],
    tests: [
      { name: 'Um de cada', stdin: '3 F 1500 H 20 12,5 V 1000 3000\n', expected: '3050,00\n' },
      { name: 'Equipe vazia', stdin: '0\n', expected: '0,00\n' },
      { name: 'Só vendedores', stdin: '2 V 800 0 V 800 10000\n', expected: '2600,00\n' },
    ],
  },
  {
    id: 'polimorfismo-4',
    type: 'quiz',
    title: 'Compila?',
    prompt: '`Cachorro` herda de `Animal`. Qual destas linhas **não** compila?',
    options: ['`Animal a = new Cachorro();`', '`Animal a = new Animal();`', '`Cachorro c = new Animal();`', '`Object o = new Cachorro();`'],
    answer: 2,
    explanation: 'Um cachorro é um animal (e um objeto), mas um animal qualquer não precisa ser um cachorro.',
  },
  {
    id: 'polimorfismo-5',
    type: 'quiz',
    title: 'O que cada tipo decide',
    prompt: 'Em `Animal a = new Cachorro(); a.emitirSom();`, com `emitirSom` sobrescrito em `Cachorro`, o que acontece?',
    options: [
      'Executa-se o de `Animal`, porque a variável é do tipo `Animal`',
      'Executa-se o de `Cachorro`, porque o objeto real é um `Cachorro`',
      'Executam-se os dois, primeiro o de `Animal`',
      'Não compila: é preciso converter `a` para `Cachorro`',
    ],
    answer: 1,
    explanation: 'O tipo da variável diz o que pode ser chamado; o tipo do objeto, que versão é executada (ligação dinâmica).',
  },
  {
    id: 'polimorfismo-6',
    type: 'quiz',
    title: 'Métodos da subclasse',
    prompt: '`Cachorro` tem um método `buscarBola()` que não existe em `Animal`. Com `Animal a = new Cachorro();`, o que acontece com `a.buscarBola();`?',
    options: ['Funciona, porque o objeto é um cachorro', 'Não compila: o tipo `Animal` não tem esse método', 'Lança uma exceção ao executar', 'Chama um método vazio de `Animal`'],
    answer: 1,
    explanation: 'O compilador só olha o tipo da variável. Para usar métodos próprios de `Cachorro` é preciso fazer um cast, que você vai ver mais adiante nesta unidade.',
  },
];
