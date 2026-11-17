import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sobrescritura-1',
    type: 'code',
    title: 'Cada instrumento soa diferente',
    prompt:
      '`Violao` e `Tambor` herdam de `Instrumento`. **Sobrescreva** em cada um o método `tocar()` para que imprimam `Plim plim` e `Tum tum`, respectivamente. Use `@Override`.\n\n```text\n(silêncio)\nPlim plim\nTum tum\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        new Instrumento().tocar();
        new Violao().tocar();
        new Tambor().tocar();
    }
}

class Instrumento {
    void tocar() {
        System.out.println("(silêncio)");
    }
}

class Violao extends Instrumento {

}

class Tambor extends Instrumento {

}
`,
    hint: 'Dentro de `Violao`: `@Override void tocar() { System.out.println("Plim plim"); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        new Instrumento().tocar();
        new Violao().tocar();
        new Tambor().tocar();
    }
}

class Instrumento {
    void tocar() {
        System.out.println("(silêncio)");
    }
}

class Violao extends Instrumento {
    @Override
    void tocar() {
        System.out.println("Plim plim");
    }
}

class Tambor extends Instrumento {
    @Override
    void tocar() {
        System.out.println("Tum tum");
    }
}
`,
    require: [{ pattern: '@Override[\\s\\S]*@Override', message: 'Marque com `@Override` os dois métodos sobrescritos.' }],
    tests: [{ name: 'Cada um com seu som', expected: '(silêncio)\nPlim plim\nTum tum\n' }],
  },
  {
    id: 'sobrescritura-2',
    type: 'code',
    title: 'O salário do vendedor',
    prompt:
      'Um `Vendedor` é um `Funcionario` que, além do salário base, recebe uma **comissão**. Sobrescreva `salarioTotal()` em `Vendedor` para que devolva o salário do funcionário **mais** a comissão. Reutilize o método herdado com `super`.\n\nO `main` lê o salário base e a comissão.\n\nPara a entrada `1500 320,5`:\n\n```text\n1820,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Vendedor v = new Vendedor(teclado.nextDouble(), teclado.nextDouble());

        System.out.printf("%.2f%n", v.salarioTotal());
    }
}

class Funcionario {
    private double salarioBase;

    public Funcionario(double salarioBase) {
        this.salarioBase = salarioBase;
    }

    public double salarioTotal() {
        return salarioBase;
    }
}

class Vendedor extends Funcionario {
    private double comissao;

    public Vendedor(double salarioBase, double comissao) {
        super(salarioBase);
        this.comissao = comissao;
    }

    // Sobrescreva aqui salarioTotal

}
`,
    hint: '`@Override public double salarioTotal() { return super.salarioTotal() + comissao; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Vendedor v = new Vendedor(teclado.nextDouble(), teclado.nextDouble());

        System.out.printf("%.2f%n", v.salarioTotal());
    }
}

class Funcionario {
    private double salarioBase;

    public Funcionario(double salarioBase) {
        this.salarioBase = salarioBase;
    }

    public double salarioTotal() {
        return salarioBase;
    }
}

class Vendedor extends Funcionario {
    private double comissao;

    public Vendedor(double salarioBase, double comissao) {
        super(salarioBase);
        this.comissao = comissao;
    }

    @Override
    public double salarioTotal() {
        return super.salarioTotal() + comissao;
    }
}
`,
    require: [{ pattern: 'super\\s*\\.\\s*salarioTotal\\s*\\(', message: 'Reutilize o cálculo herdado com `super.salarioTotal()`.' }],
    tests: [
      { name: 'Com comissão', stdin: '1500 320,5\n', expected: '1820,50\n' },
      { name: 'Sem comissão', stdin: '1200 0\n', expected: '1200,00\n' },
      { name: 'Outra', stdin: '999,99 0,01\n', expected: '1000,00\n' },
    ],
  },
  {
    id: 'sobrescritura-3',
    type: 'code',
    title: 'toString em cadeia',
    prompt:
      'Sobrescreva `toString()` em `Aluno` para que devolva o que o de `Pessoa` devolve, seguido de uma vírgula, um espaço e o curso. Não repita o código de `Pessoa`: use `super.toString()`.\n\n```text\nAda (19 anos)\nAlan (23 anos), 2º DAM\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Pessoa p = new Pessoa("Ada", 19);
        Aluno a = new Aluno("Alan", 23, "2º DAM");

        System.out.println(p);
        System.out.println(a);
    }
}

class Pessoa {
    private String nome;
    private int idade;

    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    @Override
    public String toString() {
        return nome + " (" + idade + " anos)";
    }
}

class Aluno extends Pessoa {
    private String curso;

    public Aluno(String nome, int idade, String curso) {
        super(nome, idade);
        this.curso = curso;
    }

    // Sobrescreva aqui toString

}
`,
    hint: '`return super.toString() + ", " + curso;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Pessoa p = new Pessoa("Ada", 19);
        Aluno a = new Aluno("Alan", 23, "2º DAM");

        System.out.println(p);
        System.out.println(a);
    }
}

class Pessoa {
    private String nome;
    private int idade;

    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    @Override
    public String toString() {
        return nome + " (" + idade + " anos)";
    }
}

class Aluno extends Pessoa {
    private String curso;

    public Aluno(String nome, int idade, String curso) {
        super(nome, idade);
        this.curso = curso;
    }

    @Override
    public String toString() {
        return super.toString() + ", " + curso;
    }
}
`,
    require: [{ pattern: 'super\\s*\\.\\s*toString\\s*\\(', message: 'Use `super.toString()`.' }],
    tests: [{ name: 'O aluno amplia o texto da pessoa', expected: 'Ada (19 anos)\nAlan (23 anos), 2º DAM\n' }],
  },
  {
    id: 'sobrescritura-4',
    type: 'code',
    title: 'O erro que não avisa',
    prompt:
      'Este programa deveria imprimir a área do quadrado, mas imprime `0.0`: o método de `Quadrado` não está sobrescrevendo o de `Figura`. Encontre a falha e corrija-a; acrescente `@Override` para que isso não aconteça de novo.\n\n```text\n16.0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Quadrado q = new Quadrado(4);
        System.out.println(q.area());
    }
}

class Figura {
    double area() {
        return 0;
    }
}

class Quadrado extends Figura {
    private double lado;

    Quadrado(double lado) {
        this.lado = lado;
    }

    double Area() {
        return lado * lado;
    }
}
`,
    hint: 'Java distingue maiúsculas: `Area()` e `area()` são dois métodos diferentes.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Quadrado q = new Quadrado(4);
        System.out.println(q.area());
    }
}

class Figura {
    double area() {
        return 0;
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
    require: [{ pattern: '@Override', message: 'Acrescente `@Override` ao método sobrescrito.' }],
    tests: [{ name: 'Usa-se a área do quadrado', expected: '16.0\n' }],
  },
  {
    id: 'sobrescritura-5',
    type: 'quiz',
    title: 'Sobrecarga ou sobrescrita',
    prompt: 'A classe `Animal` tem `void comer()`. A subclasse `Cachorro` declara `void comer(String comida)`. O que é isso?',
    options: [
      'Sobrescrita: substitui o método herdado',
      'Sobrecarga: `Cachorro` agora tem dois métodos `comer`',
      'Um erro de compilação',
      'Nenhuma das duas: o método herdado desaparece',
    ],
    answer: 1,
    explanation: 'Os parâmetros são diferentes, então é um método novo que convive com o herdado. Para sobrescrever, o cabeçalho deve ser idêntico.',
  },
  {
    id: 'sobrescritura-6',
    type: 'quiz',
    title: 'Que versão é executada',
    prompt: 'O que este código imprime?\n\n```java\nclass A {\n    String quem() { return "A"; }\n    String saudacao() { return "Sou " + quem(); }\n}\n\nclass B extends A {\n    @Override\n    String quem() { return "B"; }\n}\n\n// no main:\nSystem.out.println(new B().saudacao());\n```',
    options: ['`Sou A`', '`Sou B`', 'Não compila', '`Sou AB`'],
    answer: 1,
    explanation: '`saudacao()` é herdado de `A`, mas a chamada a `quem()` é resolvida conforme o objeto real, que é um `B`.',
  },
];
