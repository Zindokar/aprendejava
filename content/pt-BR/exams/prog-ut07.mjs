import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT7 · Herança, interfaces e polimorfismo',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Que relação entre duas classes justifica usar herança?',
      options: ['«Tem um»', '«É um»', '«Usa um»', '«Cria um»'],
      answer: 1,
      explanation: 'A herança modela a relação «é um»; «tem um» é composição ou agregação.',
    },
    {
      id: 'q2',
      prompt: 'O que acontece se o construtor de uma subclasse não chama `super(...)` e a superclasse tem **só** o construtor `Pessoa(String nome)`?',
      options: [
        '`Pessoa(String)` é chamado com `null`',
        'Não compila: Java tenta chamar `super()` e ele não existe',
        'Compila, mas a parte de `Pessoa` fica sem inicializar',
        'Lança uma exceção ao criar o objeto',
      ],
      answer: 1,
      explanation: 'Se `super(...)` não for escrito, `super()` é chamado implicitamente, e aqui ele não existe.',
    },
    {
      id: 'q3',
      prompt: 'Um atributo `protected` da classe `Conta` é acessível a partir de…',
      options: ['Só a classe `Conta`', 'Só as subclasses de `Conta`', 'A própria classe, seu pacote e suas subclasses', 'Qualquer classe'],
      answer: 2,
      explanation: '`protected` amplia o acesso de pacote às subclasses, estejam onde estiverem.',
    },
    {
      id: 'q4',
      prompt: 'O que este código imprime?\n\n```java\nclass A {\n    String ola() { return "A"; }\n}\nclass B extends A {\n    @Override\n    String ola() { return "B" + super.ola(); }\n}\n\n// no main:\nA x = new B();\nSystem.out.println(x.ola());\n```',
      options: ['`A`', '`B`', '`BA`', '`AB`'],
      answer: 2,
      explanation: 'É executado o método do objeto real (`B`), que acrescenta o resultado da versão herdada.',
    },
    {
      id: 'q5',
      prompt: 'Qual destes métodos **sobrescreve** `void mover(int passos)` da superclasse?',
      options: ['`void mover(double passos)`', '`void mover(int passos, int velocidade)`', '`void mover(int metros)`', '`int mover(int passos)`'],
      answer: 2,
      explanation: 'Para sobrescrever importam o nome, os tipos dos parâmetros e o retorno; o nome do parâmetro não importa. Mudar o retorno para `int` não compila.',
    },
    {
      id: 'q6',
      prompt: 'Com `Animal a = new Cachorro();`, o que o tipo da variável (`Animal`) decide?',
      options: [
        'Que versão de um método sobrescrito é executada',
        'Que métodos podem ser chamados por meio de `a`',
        'De que classe é o objeto criado',
        'Nada: só importa o objeto',
      ],
      answer: 1,
      explanation: 'O compilador só permite chamar o que existe em `Animal`; que versão é executada quem decide é o objeto, ao executar.',
    },
    {
      id: 'q7',
      prompt: 'Qual destas afirmações sobre as classes abstratas é **falsa**?',
      options: [
        'Podem ter construtores',
        'Podem ter métodos com corpo',
        'Podem ser instanciadas com `new` se não tiverem métodos abstratos',
        'Podem ser usadas como tipo de variáveis e parâmetros',
      ],
      answer: 2,
      explanation: 'Uma classe declarada `abstract` nunca pode ser instanciada, tenha ou não métodos abstratos.',
    },
    {
      id: 'q8',
      prompt: 'Que diferença principal há entre uma classe abstrata e uma interface?',
      options: [
        'As interfaces podem ter construtores e as classes abstratas não',
        'Uma classe herda de uma única classe, mas pode implementar várias interfaces',
        'As interfaces não admitem polimorfismo',
        'As classes abstratas não podem ter atributos',
      ],
      answer: 1,
      explanation: 'Java não permite herança múltipla de classes, mas permite implementar quantas interfaces se quiser.',
    },
    {
      id: 'q9',
      prompt: 'O que acontece ao executar este código?\n\n```java\nObject o = "Olá";\nInteger n = (Integer) o;\n```',
      options: ['`n` vale `null`', 'Não compila', 'Lança `ClassCastException`', '`n` vale 3, o comprimento do texto'],
      answer: 2,
      explanation: 'O compilador aceita porque um `Object` poderia ser um `Integer`, mas o objeto real é uma `String`.',
    },
    {
      id: 'q10',
      prompt: 'Qual destas lambdas é válida para `interface Op { int aplicar(int a, int b); }`?',
      options: ['`a -> a * 2`', '`(a, b) -> a * b`', '`() -> 0`', '`(a, b) -> { a * b }`'],
      answer: 1,
      explanation: 'Ela deve receber dois parâmetros e devolver um `int`. Com chaves seria preciso `return`.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut07-p1',
      type: 'code',
      title: 'A frota',
      prompt:
        'Escreva a classe **abstrata** `Veiculo`, com um atributo privado `String placa` (com construtor e getter) e o método abstrato `double taxa()`. Depois, três subclasses:\n\n- `Carro`: recebe a potência em cv. Taxa: **R$ 2** por cv.\n- `Moto`: recebe a cilindrada. Taxa: **R$ 20** se for de 125 cc ou menos; **R$ 60** se for maior.\n- `Caminhao`: recebe os eixos. Taxa: **R$ 150** por eixo.\n\nO `main` lê quantos veículos há e, de cada um, uma letra (`C`, `M`, `K`), a placa e o dado numérico. Mostra a taxa de cada um e o total.\n\nPara a entrada `3 C ABC1D23 90 M DEF4G56 125 K XYZ9Z99 3`:\n\n```text\nABC1D23: 180,00\nDEF4G56: 20,00\nXYZ9Z99: 450,00\nTotal: 650,00\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Veiculo[] frota = new Veiculo[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            String placa = teclado.next();
            int dado = teclado.nextInt();
            if (tipo.equals("C")) {
                frota[i] = new Carro(placa, dado);
            } else if (tipo.equals("M")) {
                frota[i] = new Moto(placa, dado);
            } else {
                frota[i] = new Caminhao(placa, dado);
            }
        }

        double total = 0;
        for (Veiculo v : frota) {
            System.out.printf("%s: %.2f%n", v.getPlaca(), v.taxa());
            total += v.taxa();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

// Escreva aqui Veiculo, Carro, Moto e Caminhao
`,
      hint: 'Cada subclasse chama `super(placa)` no seu construtor e sobrescreve `taxa()`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Veiculo[] frota = new Veiculo[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            String placa = teclado.next();
            int dado = teclado.nextInt();
            if (tipo.equals("C")) {
                frota[i] = new Carro(placa, dado);
            } else if (tipo.equals("M")) {
                frota[i] = new Moto(placa, dado);
            } else {
                frota[i] = new Caminhao(placa, dado);
            }
        }

        double total = 0;
        for (Veiculo v : frota) {
            System.out.printf("%s: %.2f%n", v.getPlaca(), v.taxa());
            total += v.taxa();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

abstract class Veiculo {
    private String placa;

    protected Veiculo(String placa) {
        this.placa = placa;
    }

    public String getPlaca() {
        return placa;
    }

    public abstract double taxa();
}

class Carro extends Veiculo {
    private int potencia;

    public Carro(String placa, int potencia) {
        super(placa);
        this.potencia = potencia;
    }

    @Override
    public double taxa() {
        return potencia * 2;
    }
}

class Moto extends Veiculo {
    private int cilindrada;

    public Moto(String placa, int cilindrada) {
        super(placa);
        this.cilindrada = cilindrada;
    }

    @Override
    public double taxa() {
        return cilindrada <= 125 ? 20 : 60;
    }
}

class Caminhao extends Veiculo {
    private int eixos;

    public Caminhao(String placa, int eixos) {
        super(placa);
        this.eixos = eixos;
    }

    @Override
    public double taxa() {
        return eixos * 150;
    }
}
`,
      require: [
        { pattern: 'abstract\\s+class\\s+Veiculo\\b', message: 'Declare `Veiculo` como classe abstrata.' },
        { pattern: 'abstract\\s+double\\s+taxa\\s*\\(\\s*\\)\\s*;', message: 'Declare o método abstrato `double taxa()`.' },
      ],
      forbid: [{ pattern: 'instanceof', message: 'Resolva com polimorfismo, sem `instanceof`.' }],
      tests: [
        { name: 'Exemplo', stdin: '3 C ABC1D23 90 M DEF4G56 125 K XYZ9Z99 3\n', expected: 'ABC1D23: 180,00\nDEF4G56: 20,00\nXYZ9Z99: 450,00\nTotal: 650,00\n' },
        { name: 'Moto grande', stdin: '1 M AAA1A11 600\n', expected: 'AAA1A11: 60,00\nTotal: 60,00\n' },
        { name: 'Moto de 126 cc', stdin: '2 M 1A 126 M 2B 49\n', expected: '1A: 60,00\n2B: 20,00\nTotal: 80,00\n' },
        { name: 'Sem veículos', stdin: '0\n', expected: 'Total: 0,00\n' },
      ],
    },
    {
      id: 'exam-prog-ut07-p2',
      type: 'code',
      title: 'Transformações de texto',
      prompt:
        'A interface funcional `Transformacao` tem o método `String aplicar(String s)`. Complete o array `passos` com **três lambdas**, nesta ordem:\n\n1. Tirar os espaços do começo e do final.\n2. Passar para maiúsculas.\n3. Substituir cada espaço por um sublinhado `_`.\n\nE escreva o método estático `String aplicarTodas(String texto, Transformacao[] passos)`, que aplica as transformações uma depois da outra, cada uma sobre o resultado da anterior.\n\nPara a entrada `  ola mundo java `:\n\n```text\n[OLA_MUNDO_JAVA]\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

        Transformacao[] passos = {
            // Escreva aqui as três lambdas
        };

        System.out.println("[" + aplicarTodas(texto, passos) + "]");
    }

    // Escreva aqui aplicarTodas

}

@FunctionalInterface
interface Transformacao {
    String aplicar(String s);
}
`,
      hint: '`s -> s.trim()`, `s -> s.toUpperCase()`, `s -> s.replace(" ", "_")`. Em `aplicarTodas`, percorra os passos fazendo `texto = t.aplicar(texto);`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

        Transformacao[] passos = {
            s -> s.trim(),
            s -> s.toUpperCase(),
            s -> s.replace(" ", "_")
        };

        System.out.println("[" + aplicarTodas(texto, passos) + "]");
    }

    static String aplicarTodas(String texto, Transformacao[] passos) {
        String resultado = texto;
        for (Transformacao t : passos) {
            resultado = t.aplicar(resultado);
        }
        return resultado;
    }
}

@FunctionalInterface
interface Transformacao {
    String aplicar(String s);
}
`,
      require: [
        { pattern: '->[\\s\\S]*->[\\s\\S]*->', message: 'Escreva as três transformações como lambdas.' },
        { pattern: 'String\\s+aplicarTodas\\s*\\(\\s*String\\s+\\w+\\s*,\\s*Transformacao\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Defina `static String aplicarTodas(String texto, Transformacao[] passos)`.' },
      ],
      tests: [
        { name: 'Exemplo', stdin: '  ola mundo java \n', expected: '[OLA_MUNDO_JAVA]\n' },
        { name: 'Sem espaços', stdin: 'dam\n', expected: '[DAM]\n' },
        { name: 'Espaços duplos', stdin: 'a  b\n', expected: '[A__B]\n' },
        { name: 'Já em maiúsculas', stdin: ' JA ESTA \n', expected: '[JA_ESTA]\n' },
      ],
    },
  ],
};
