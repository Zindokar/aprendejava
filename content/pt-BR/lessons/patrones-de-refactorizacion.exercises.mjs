import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'patrones-1',
    type: 'code',
    title: 'Cláusulas de guarda',
    prompt:
      'Refatore o método `frete` substituindo os `if` aninhados por **cláusulas de guarda** (um `if` com `return` para cada caso especial), sem mudar o resultado. Não deve sobrar nenhum `else`.\n\nRegras atuais: pedidos de R$ 0 ou menos → erro (`-1`); clientes premium → grátis; pedidos de R$ 50 ou mais → grátis; o resto → R$ 4,95.\n\nPara a entrada `3 30 false 60 false 10 true`:\n\n```text\n4,95\n0,00\n0,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.printf("%.2f%n", frete(teclado.nextDouble(), teclado.nextBoolean()));
        }
    }

    static double frete(double valor, boolean premium) {
        double custo;
        if (valor > 0) {
            if (premium) {
                custo = 0;
            } else {
                if (valor >= 50) {
                    custo = 0;
                } else {
                    custo = 4.95;
                }
            }
        } else {
            custo = -1;
        }
        return custo;
    }
}
`,
    hint: '`if (valor <= 0) return -1; if (premium) return 0; if (valor >= 50) return 0; return 4.95;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.printf("%.2f%n", frete(teclado.nextDouble(), teclado.nextBoolean()));
        }
    }

    static double frete(double valor, boolean premium) {
        if (valor <= 0) return -1;
        if (premium) return 0;
        if (valor >= 50) return 0;
        return 4.95;
    }
}
`,
    forbid: [{ pattern: '\\belse\\b', message: 'Com cláusulas de guarda não são necessários `else`.' }],
    tests: [
      { name: 'Exemplo', stdin: '3 30 false 60 false 10 true\n', expected: '4,95\n0,00\n0,00\n' },
      { name: 'Limites e erro', stdin: '3 50 false 0 true -5 false\n', expected: '0,00\n-1,00\n-1,00\n' },
    ],
  },
  {
    id: 'patrones-2',
    type: 'code',
    title: 'Substituir o switch por polimorfismo',
    prompt:
      'O método `salario` decide com um `switch` conforme o tipo de funcionário, e será preciso mexer nele cada vez que aparecer um tipo novo. Refatore com **polimorfismo**: torne `Funcionario` abstrata com um método abstrato `double salario()` e crie as subclasses `Fixo` (salário = base), `Comissionado` (base + 10 % das vendas) e `Estagiario` (base / 2). O `main` já cria os objetos com uma fábrica que você **não** deve mudar, exceto para construir as subclasses. Não deve sobrar nenhum `switch` nem `instanceof`.\n\nPara a entrada `3 F 1500 C 1000 3000 E 1200`:\n\n```text\n1500,00\n1300,00\n600,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            Funcionario f = criar(teclado);
            System.out.printf("%.2f%n", salario(f));
        }
    }

    static Funcionario criar(Scanner teclado) {
        String tipo = teclado.next();
        double base = teclado.nextDouble();
        double vendas = tipo.equals("C") ? teclado.nextDouble() : 0;
        return new Funcionario(tipo, base, vendas);
    }

    static double salario(Funcionario f) {
        switch (f.tipo) {
            case "F": return f.base;
            case "C": return f.base + f.vendas * 0.10;
            case "E": return f.base / 2;
            default: throw new IllegalArgumentException("Tipo desconhecido");
        }
    }
}

class Funcionario {
    String tipo;
    double base;
    double vendas;

    Funcionario(String tipo, double base, double vendas) {
        this.tipo = tipo;
        this.base = base;
        this.vendas = vendas;
    }
}
`,
    hint: 'Em `criar`, devolva `new Fixo(base)`, `new Comissionado(base, vendas)` ou `new Estagiario(base)` conforme o tipo (um `if` na fábrica está bem: é o único lugar que conhece os tipos). No `main`, `f.salario()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            Funcionario f = criar(teclado);
            System.out.printf("%.2f%n", f.salario());
        }
    }

    static Funcionario criar(Scanner teclado) {
        String tipo = teclado.next();
        double base = teclado.nextDouble();
        if (tipo.equals("C")) {
            return new Comissionado(base, teclado.nextDouble());
        }
        if (tipo.equals("E")) {
            return new Estagiario(base);
        }
        return new Fixo(base);
    }
}

abstract class Funcionario {
    protected final double base;

    Funcionario(double base) {
        this.base = base;
    }

    abstract double salario();
}

class Fixo extends Funcionario {
    Fixo(double base) {
        super(base);
    }

    @Override
    double salario() {
        return base;
    }
}

class Comissionado extends Funcionario {
    private final double vendas;

    Comissionado(double base, double vendas) {
        super(base);
        this.vendas = vendas;
    }

    @Override
    double salario() {
        return base + vendas * 0.10;
    }
}

class Estagiario extends Funcionario {
    Estagiario(double base) {
        super(base);
    }

    @Override
    double salario() {
        return base / 2;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Funcionario\\b', message: 'Torne `Funcionario` abstrata.' },
      { pattern: 'abstract\\s+double\\s+salario\\s*\\(\\s*\\)', message: 'Declare o método abstrato `double salario()`.' },
      { pattern: 'class\\s+Comissionado\\s+extends\\s+Funcionario', message: 'Crie a subclasse `Comissionado`.' },
    ],
    forbid: [
      { pattern: '\\bswitch\\b', message: 'Não deve sobrar nenhum `switch`.' },
      { pattern: '\\binstanceof\\b', message: 'Não use `instanceof`: deixe cada subclasse calcular o seu salário.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '3 F 1500 C 1000 3000 E 1200\n', expected: '1500,00\n1300,00\n600,00\n' },
      { name: 'Comissionado sem vendas', stdin: '1 C 900 0\n', expected: '900,00\n' },
    ],
  },
  {
    id: 'patrones-3',
    type: 'quiz',
    title: 'O nome da refatoração',
    prompt: 'Um método recebe `(String rua, int numero, String cidade, String cep)` e outros três métodos recebem os mesmos quatro dados. Que refatoração você aplicaria?',
    options: ['Renomear', 'Introduzir objeto parâmetro (uma classe `Endereco`)', 'Internalizar método', 'Substituir condicional por polimorfismo'],
    answer: 1,
    explanation: 'Os dados que viajam sempre juntos formam um conceito que merece a sua própria classe.',
  },
  {
    id: 'patrones-4',
    type: 'quiz',
    title: 'Inveja de funcionalidades',
    prompt: 'Um método de `Pedido` chama cinco getters de `Cliente` e nenhum de `Pedido`. Que refatoração isso sugere?',
    options: ['Mover o método para `Cliente`', 'Extrair variável', 'Renomear o método', 'Encapsular atributo'],
    answer: 0,
    explanation: 'O comportamento deve ficar junto dos dados que ele usa.',
  },
  {
    id: 'patrones-5',
    type: 'quiz',
    title: 'Comentários e métodos',
    prompt: 'Dentro de um método longo há um bloco de dez linhas precedido do comentário `// validar o CPF`. Que refatoração é a mais indicada?',
    options: ['Apagar o comentário', 'Extrair método, chamando-o de `validarCpf`', 'Mover atributo', 'Introduzir objeto parâmetro'],
    answer: 1,
    explanation: 'O comentário já dá o nome do método; depois de extraí-lo, o comentário sobra.',
  },
  {
    id: 'patrones-6',
    type: 'quiz',
    title: 'Passo a passo',
    prompt: 'Como as refatorações devem ser aplicadas?',
    options: [
      'Todas ao mesmo tempo, para terminar antes',
      'Uma de cada vez, executando os testes depois de cada uma',
      'Só no final do projeto',
      'Sem testes, porque não mudam o comportamento',
    ],
    answer: 1,
    explanation: 'Os passos pequenos permitem saber que mudança quebrou algo e desfazê-la.',
  },
];
