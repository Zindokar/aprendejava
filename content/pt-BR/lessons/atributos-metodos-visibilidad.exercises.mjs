import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'uml-atrib-1',
    type: 'code',
    title: 'Da UML ao Java',
    prompt:
      'Escreva um tradutor de atributos UML para declarações Java. Cada linha da entrada tem a forma `visibilidade nome : tipo`, e opcionalmente ` = valor` no final. Traduza a visibilidade (`+` public, `-` private, `#` protected, `~` sem modificador) e escreva a declaração Java terminada em `;`.\n\nPara a entrada:\n\n```text\n- nome : String\n+ MAXIMO : int = 30\n# saldo : double = 0\n~ ativo : boolean\n```\n\nA saída é:\n\n```text\nprivate String nome;\npublic int MAXIMO = 30;\nprotected double saldo = 0;\nboolean ativo;\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.isBlank()) continue;
            System.out.println(traduzir(linha.trim()));
        }
    }

    static String traduzir(String uml) {
        // Complete
        return uml;
    }
}
`,
    hint: 'O primeiro caractere é a visibilidade. Separe o resto por `=`: a parte esquerda tem `nome : tipo` (separe-a por `:` e faça `trim`) e a direita, se existir, o valor.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.isBlank()) continue;
            System.out.println(traduzir(linha.trim()));
        }
    }

    static String traduzir(String uml) {
        String modificador = switch (uml.charAt(0)) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
        String[] valor = uml.substring(1).split("=", 2);
        String[] nomeTipo = valor[0].split(":");
        String nome = nomeTipo[0].trim();
        String tipo = nomeTipo[1].trim();
        String inicial = valor.length > 1 ? " = " + valor[1].trim() : "";
        return modificador + tipo + " " + nome + inicial + ";";
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '- nome : String\n+ MAXIMO : int = 30\n# saldo : double = 0\n~ ativo : boolean\n', expected: 'private String nome;\npublic int MAXIMO = 30;\nprotected double saldo = 0;\nboolean ativo;\n' },
      { name: 'Sem espaços', stdin: '-notas:double[]\n+saudacao:String="oi"\n', expected: 'private double[] notas;\npublic String saudacao = "oi";\n' },
    ],
  },
  {
    id: 'uml-atrib-2',
    type: 'code',
    title: 'Implementar uma classe do diagrama',
    prompt:
      'Implemente em Java a classe `Produto` segundo este diagrama, escrito em PlantUML:\n\n```plantuml\nclass Produto {\n  - codigo : String {readOnly}\n  - preco : double\n  - {static} criados : int = 0\n  + Produto(codigo : String, preco : double)\n  + getCodigo() : String\n  + getPreco() : double\n  + aumentarPreco(porcentagem : double)\n  + {static} getCriados() : int\n}\n```\n\n`aumentarPreco(10)` aumenta 10 %. O `main` já está escrito.\n\nPara a entrada `A1 50 B2 20`:\n\n```text\nA1: 55,00\nCriados: 2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Produto a = new Produto(teclado.next(), teclado.nextDouble());
        Produto b = new Produto(teclado.next(), teclado.nextDouble());
        a.aumentarPreco(10);
        System.out.printf("%s: %.2f%n", a.getCodigo(), a.getPreco());
        System.out.println("Criados: " + Produto.getCriados());
    }
}

// Implemente aqui a classe Produto
`,
    hint: '`{readOnly}` é traduzido por `final`; o que está marcado como estático, por `static`. `aumentarPreco` não devolve nada: `void`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Produto a = new Produto(teclado.next(), teclado.nextDouble());
        Produto b = new Produto(teclado.next(), teclado.nextDouble());
        a.aumentarPreco(10);
        System.out.printf("%s: %.2f%n", a.getCodigo(), a.getPreco());
        System.out.println("Criados: " + Produto.getCriados());
    }
}

class Produto {
    private final String codigo;
    private double preco;
    private static int criados = 0;

    public Produto(String codigo, double preco) {
        this.codigo = codigo;
        this.preco = preco;
        criados++;
    }

    public String getCodigo() {
        return codigo;
    }

    public double getPreco() {
        return preco;
    }

    public void aumentarPreco(double porcentagem) {
        preco = preco * (1 + porcentagem / 100);
    }

    public static int getCriados() {
        return criados;
    }
}
`,
    require: [
      { pattern: 'private\\s+final\\s+String\\s+codigo', message: '`codigo` é privado e `{readOnly}`: `private final String codigo`.' },
      { pattern: 'private\\s+static\\s+int\\s+criados', message: '`criados` é privado e estático.' },
      { pattern: 'public\\s+void\\s+aumentarPreco\\s*\\(\\s*double\\s+porcentagem\\s*\\)', message: 'Declare `public void aumentarPreco(double porcentagem)`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: 'A1 50 B2 20\n', expected: 'A1: 55,00\nCriados: 2\n' },
      { name: 'Outro', stdin: 'X 200 Y 1\n', expected: 'X: 220,00\nCriados: 2\n' },
    ],
  },
  {
    id: 'uml-atrib-3',
    type: 'quiz',
    title: 'Visibilidade',
    prompt: 'Que símbolo UML corresponde a `protected`?',
    options: ['`+`', '`-`', '`#`', '`~`'],
    answer: 2,
    explanation: '`+` público, `-` privado, `#` protegido e `~` de pacote.',
  },
  {
    id: 'uml-atrib-4',
    type: 'quiz',
    title: 'Multiplicidade',
    prompt: 'Um atributo `telefones : String [1..3]`. O que ele indica?',
    options: ['Que o texto tem entre 1 e 3 caracteres', 'Que há entre um e três telefones', 'Que o atributo é opcional', 'Que há três atributos'],
    answer: 1,
    explanation: 'A multiplicidade indica quantos valores o atributo tem; em Java, uma coleção ou um array.',
  },
  {
    id: 'uml-atrib-5',
    type: 'quiz',
    title: 'Operações',
    prompt: 'Que cabeçalho Java corresponde a `+ calcular(base : int, altura : int) : double`?',
    options: [
      '`public calcular(int base, int altura) double`',
      '`public double calcular(int base, int altura)`',
      '`private double calcular(base int, altura int)`',
      '`public void calcular(int base, int altura)`',
    ],
    answer: 1,
    explanation: 'Em Java o tipo de retorno vem antes do nome e o tipo de cada parâmetro, antes do seu nome.',
  },
  {
    id: 'uml-atrib-6',
    type: 'quiz',
    title: 'Estáticos',
    prompt: 'Como se representa na UML um atributo ou uma operação estática?',
    options: ['Em itálico', 'Sublinhado', 'Entre colchetes', 'Com o símbolo `$`'],
    answer: 1,
    explanation: 'O sublinhado indica um membro de classe (`static`). O itálico indica abstrato.',
  },
];
