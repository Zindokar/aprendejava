import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'herencia-uml-1',
    type: 'code',
    title: 'Interpretar PlantUML',
    prompt:
      'Escreva um programa que traduza relacionamentos escritos em **PlantUML** para frases. Cada linha tem a forma `A símbolo B` e os símbolos são:\n\n| Símbolo | Frase |\n| --- | --- |\n| `<\\|--` | `B herda de A` |\n| `<\\|..` | `B implementa A` |\n| `*--` | `A é composto de B` |\n| `o--` | `A agrega B` |\n| `..>` | `A depende de B` |\n| `-->` | `A está associado a B` |\n\nQualquer outro símbolo: `relacionamento desconhecido: símbolo`.\n\nPara a entrada:\n\n```text\nFuncionario <|-- Fixo\nPagavel <|.. Funcionario\nNotaFiscal *-- Item\nFolhaPagamento ..> Funcionario\n```\n\nA saída é:\n\n```text\nFixo herda de Funcionario\nFuncionario implementa Pagavel\nNotaFiscal é composto de Item\nFolhaPagamento depende de Funcionario\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String simbolo = teclado.next();
            String b = teclado.next();
            // Complete

        }
    }
}
`,
    hint: 'Um `switch` sobre `simbolo` que devolva a frase.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String simbolo = teclado.next();
            String b = teclado.next();
            String frase = switch (simbolo) {
                case "<|--" -> b + " herda de " + a;
                case "<|.." -> b + " implementa " + a;
                case "*--" -> a + " é composto de " + b;
                case "o--" -> a + " agrega " + b;
                case "..>" -> a + " depende de " + b;
                case "-->" -> a + " está associado a " + b;
                default -> "relacionamento desconhecido: " + simbolo;
            };
            System.out.println(frase);
        }
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'Funcionario <|-- Fixo\nPagavel <|.. Funcionario\nNotaFiscal *-- Item\nFolhaPagamento ..> Funcionario\n', expected: 'Fixo herda de Funcionario\nFuncionario implementa Pagavel\nNotaFiscal é composto de Item\nFolhaPagamento depende de Funcionario\n' },
      { name: 'O resto', stdin: 'Time o-- Jogador\nPedido --> Cliente\nA ==> B\n', expected: 'Time agrega Jogador\nPedido está associado a Cliente\nrelacionamento desconhecido: ==>\n' },
    ],
  },
  {
    id: 'herencia-uml-2',
    type: 'code',
    title: 'Implementar o diagrama',
    prompt:
      'Implemente em Java este diagrama:\n\n```plantuml\n@startuml\ninterface Mensuravel {\n  + medida() : double\n}\nabstract class Figura {\n  # nome : String\n  + Figura(nome : String)\n  + descrever() : String\n}\nMensuravel <|.. Figura\nFigura <|-- Circulo\nFigura <|-- Quadrado\nCirculo : - raio : double\nQuadrado : - lado : double\nclass Regua\nRegua ..> Mensuravel : usa\n@enduml\n```\n\n- `medida()` é a área: π·r² para o círculo e lado² para o quadrado.\n- `descrever()` devolve o nome, dois-pontos e a medida com duas casas decimais (use `String.format`).\n- `Regua` tem um método `Mensuravel maior(Mensuravel a, Mensuravel b)` que devolve o de maior medida (se empatarem, o primeiro).\n\nO `main` já está escrito.\n\nPara a entrada `1 2`:\n\n```text\nCírculo: 3,14\nQuadrado: 4,00\nMaior: Quadrado: 4,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Figura c = new Circulo(teclado.nextDouble());
        Figura q = new Quadrado(teclado.nextDouble());
        System.out.println(c.descrever());
        System.out.println(q.descrever());
        Mensuravel m = new Regua().maior(c, q);
        System.out.println("Maior: " + ((Figura) m).descrever());
    }
}

// Implemente aqui Mensuravel, Figura, Circulo, Quadrado e Regua
`,
    hint: '`abstract class Figura implements Mensuravel` com um construtor `protected Figura(String nome)`. As subclasses chamam `super("Círculo")` ou `super("Quadrado")`. `descrever()` pode ficar em `Figura` e usar `medida()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Figura c = new Circulo(teclado.nextDouble());
        Figura q = new Quadrado(teclado.nextDouble());
        System.out.println(c.descrever());
        System.out.println(q.descrever());
        Mensuravel m = new Regua().maior(c, q);
        System.out.println("Maior: " + ((Figura) m).descrever());
    }
}

interface Mensuravel {
    double medida();
}

abstract class Figura implements Mensuravel {
    protected String nome;

    public Figura(String nome) {
        this.nome = nome;
    }

    public String descrever() {
        return String.format("%s: %.2f", nome, medida());
    }
}

class Circulo extends Figura {
    private double raio;

    Circulo(double raio) {
        super("Círculo");
        this.raio = raio;
    }

    @Override
    public double medida() {
        return Math.PI * raio * raio;
    }
}

class Quadrado extends Figura {
    private double lado;

    Quadrado(double lado) {
        super("Quadrado");
        this.lado = lado;
    }

    @Override
    public double medida() {
        return lado * lado;
    }
}

class Regua {
    Mensuravel maior(Mensuravel a, Mensuravel b) {
        return b.medida() > a.medida() ? b : a;
    }
}
`,
    require: [
      { pattern: 'interface\\s+Mensuravel\\b', message: 'Declare a interface `Mensuravel`.' },
      { pattern: 'abstract\\s+class\\s+Figura\\s+implements\\s+Mensuravel', message: '`Figura` é abstrata e realiza `Mensuravel`.' },
      { pattern: 'class\\s+Circulo\\s+extends\\s+Figura', message: '`Circulo` herda de `Figura`.' },
      { pattern: 'class\\s+Quadrado\\s+extends\\s+Figura', message: '`Quadrado` herda de `Figura`.' },
      { pattern: 'Mensuravel\\s+maior\\s*\\(\\s*Mensuravel\\s+\\w+\\s*,\\s*Mensuravel\\s+\\w+\\s*\\)', message: '`Regua` depende de `Mensuravel`: `Mensuravel maior(Mensuravel a, Mensuravel b)`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '1 2\n', expected: 'Círculo: 3,14\nQuadrado: 4,00\nMaior: Quadrado: 4,00\n' },
      { name: 'O círculo ganha', stdin: '3 2\n', expected: 'Círculo: 28,27\nQuadrado: 4,00\nMaior: Círculo: 28,27\n' },
    ],
  },
  {
    id: 'herencia-uml-3',
    type: 'quiz',
    title: 'Triângulo vazado',
    prompt: 'Uma linha **tracejada** terminada em um **triângulo vazado** que aponta para `Comparable`. Que relacionamento é esse?',
    options: ['Herança', 'Realização: a classe implementa a interface', 'Dependência', 'Composição'],
    answer: 1,
    explanation: 'Com linha contínua seria herança; com linha tracejada, realização de uma interface.',
  },
  {
    id: 'herencia-uml-4',
    type: 'quiz',
    title: 'Dependência ou associação',
    prompt: 'A classe `Relatorio` recebe uma `Impressora` como parâmetro do seu método `imprimir`, mas não a guarda. Que relacionamento existe?',
    options: ['Associação', 'Composição', 'Dependência', 'Generalização'],
    answer: 2,
    explanation: 'Ela só a usa durante o método; se a guardasse em um atributo, seria uma associação.',
  },
  {
    id: 'herencia-uml-5',
    type: 'quiz',
    title: 'Para onde aponta',
    prompt: 'Em um relacionamento de herança entre `Animal` (superclasse) e `Cachorro`, para onde aponta o triângulo?',
    options: ['Para `Cachorro`', 'Para `Animal`', 'Para os dois', 'Não tem direção'],
    answer: 1,
    explanation: 'Sempre para a classe mais geral.',
  },
  {
    id: 'herencia-uml-6',
    type: 'quiz',
    title: 'O que se desenha na subclasse',
    prompt: 'Que atributos e métodos são desenhados em uma subclasse?',
    options: [
      'Todos, inclusive os herdados',
      'Só os próprios e os que ela sobrescreve',
      'Nenhum: eles aparecem na superclasse',
      'Só os públicos',
    ],
    answer: 1,
    explanation: 'Os herdados ficam subentendidos; repeti-los deixaria o diagrama confuso.',
  },
];
