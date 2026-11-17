import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'enums-1',
    type: 'code',
    title: 'Os naipes do baralho',
    prompt:
      'Defina, abaixo de `Main`, uma enumeração `Naipe` com os valores `OUROS`, `COPAS`, `ESPADAS` e `PAUS`, nessa ordem. O `main` os percorre.\n\n```text\nOUROS\nCOPAS\nESPADAS\nPAUS\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (Naipe n : Naipe.values()) {
            System.out.println(n);
        }
    }
}

// Defina aqui o enum Naipe
`,
    hint: '`enum Naipe { OUROS, COPAS, ESPADAS, PAUS }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        for (Naipe n : Naipe.values()) {
            System.out.println(n);
        }
    }
}

enum Naipe {
    OUROS, COPAS, ESPADAS, PAUS
}
`,
    require: [{ pattern: 'enum\\s+Naipe\\b', message: 'Defina `enum Naipe`.' }],
    tests: [{ name: 'Os quatro naipes em ordem', expected: 'OUROS\nCOPAS\nESPADAS\nPAUS\n' }],
  },
  {
    id: 'enums-2',
    type: 'code',
    title: 'Tem aula?',
    prompt:
      'O `main` lê o nome de um dia (em maiúsculas e sem acento) e o converte em um valor do enum `Dia`. Complete o método `ehDiaUtil(Dia d)` com um `switch`: devolva `false` para `SABADO` e `DOMINGO` e `true` para o resto.\n\nPara a entrada `TERCA`:\n\n```text\nTERCA: dia útil\n```\n\nPara a entrada `DOMINGO`:\n\n```text\nDOMINGO: fim de semana\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Dia d = Dia.valueOf(teclado.next());

        if (ehDiaUtil(d)) {
            System.out.println(d + ": dia útil");
        } else {
            System.out.println(d + ": fim de semana");
        }
    }

    static boolean ehDiaUtil(Dia d) {
        // Complete com um switch
        return true;
    }
}

enum Dia {
    SEGUNDA, TERCA, QUARTA, QUINTA, SEXTA, SABADO, DOMINGO
}
`,
    hint: '`return switch (d) { case SABADO, DOMINGO -> false; default -> true; };`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Dia d = Dia.valueOf(teclado.next());

        if (ehDiaUtil(d)) {
            System.out.println(d + ": dia útil");
        } else {
            System.out.println(d + ": fim de semana");
        }
    }

    static boolean ehDiaUtil(Dia d) {
        return switch (d) {
            case SABADO, DOMINGO -> false;
            default -> true;
        };
    }
}

enum Dia {
    SEGUNDA, TERCA, QUARTA, QUINTA, SEXTA, SABADO, DOMINGO
}
`,
    require: [{ pattern: 'switch\\s*\\(', message: 'Use um `switch` sobre o dia.' }],
    tests: [
      { name: 'Terça', stdin: 'TERCA\n', expected: 'TERCA: dia útil\n' },
      { name: 'Domingo', stdin: 'DOMINGO\n', expected: 'DOMINGO: fim de semana\n' },
      { name: 'Sábado', stdin: 'SABADO\n', expected: 'SABADO: fim de semana\n' },
      { name: 'Sexta', stdin: 'SEXTA\n', expected: 'SEXTA: dia útil\n' },
    ],
  },
  {
    id: 'enums-3',
    type: 'code',
    title: 'Moedas com valor',
    prompt:
      'Complete o enum `Moeda` para que cada valor leve associados seus **centavos**: `CINCO` (5), `DEZ` (10), `VINTE_CINCO` (25) e `CINQUENTA` (50). Acrescente o atributo, o construtor e o método `getCentavos()`.\n\nO `main` lê quantas moedas há e o nome de cada uma, e soma seu valor.\n\nPara a entrada `3 DEZ CINQUENTA CINCO`:\n\n```text\n65 centavos\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int total = 0;

        for (int i = 0; i < n; i++) {
            Moeda m = Moeda.valueOf(teclado.next());
            total += m.getCentavos();
        }
        System.out.println(total + " centavos");
    }
}

enum Moeda {
    CINCO, DEZ, VINTE_CINCO, CINQUENTA
}
`,
    hint: '`CINCO(5), DEZ(10), VINTE_CINCO(25), CINQUENTA(50);` e abaixo `private final int centavos;`, o construtor `Moeda(int centavos)` e o getter.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int total = 0;

        for (int i = 0; i < n; i++) {
            Moeda m = Moeda.valueOf(teclado.next());
            total += m.getCentavos();
        }
        System.out.println(total + " centavos");
    }
}

enum Moeda {
    CINCO(5), DEZ(10), VINTE_CINCO(25), CINQUENTA(50);

    private final int centavos;

    Moeda(int centavos) {
        this.centavos = centavos;
    }

    public int getCentavos() {
        return centavos;
    }
}
`,
    require: [{ pattern: 'int\\s+getCentavos\\s*\\(\\s*\\)', message: 'Acrescente o método `getCentavos()`.' }],
    tests: [
      { name: 'Três moedas', stdin: '3 DEZ CINQUENTA CINCO\n', expected: '65 centavos\n' },
      { name: 'Nenhuma', stdin: '0\n', expected: '0 centavos\n' },
      { name: 'Repetidas', stdin: '4 VINTE_CINCO VINTE_CINCO VINTE_CINCO VINTE_CINCO\n', expected: '100 centavos\n' },
      { name: 'Uma de cada', stdin: '4 CINCO DEZ VINTE_CINCO CINQUENTA\n', expected: '90 centavos\n' },
    ],
  },
  {
    id: 'enums-4',
    type: 'code',
    title: 'Um record com método',
    prompt:
      'Defina um **record** `Retangulo` com dois componentes `double base` e `double altura`, e um método `double area()`.\n\nO `main` lê a base e a altura de dois retângulos.\n\nPara a entrada `4 2,5 4 2,5`:\n\n```text\nRetangulo[base=4.0, altura=2.5]\n10,00\ntrue\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Retangulo a = new Retangulo(teclado.nextDouble(), teclado.nextDouble());
        Retangulo b = new Retangulo(teclado.nextDouble(), teclado.nextDouble());

        System.out.println(a);
        System.out.printf("%.2f%n", a.area());
        System.out.println(a.equals(b));
    }
}

// Defina aqui o record Retangulo
`,
    hint: '`record Retangulo(double base, double altura) { double area() { return base * altura; } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Retangulo a = new Retangulo(teclado.nextDouble(), teclado.nextDouble());
        Retangulo b = new Retangulo(teclado.nextDouble(), teclado.nextDouble());

        System.out.println(a);
        System.out.printf("%.2f%n", a.area());
        System.out.println(a.equals(b));
    }
}

record Retangulo(double base, double altura) {
    double area() {
        return base * altura;
    }
}
`,
    require: [{ pattern: 'record\\s+Retangulo\\s*\\(', message: 'Defina `record Retangulo(...)`.' }],
    tests: [
      { name: 'Iguais', stdin: '4 2,5 4 2,5\n', expected: 'Retangulo[base=4.0, altura=2.5]\n10,00\ntrue\n' },
      { name: 'Diferentes', stdin: '3 3 3 4\n', expected: 'Retangulo[base=3.0, altura=3.0]\n9,00\nfalse\n' },
    ],
  },
  {
    id: 'enums-5',
    type: 'quiz',
    title: 'O que um record gera',
    prompt: 'Dado `record Aluno(String nome, int idade) { }` e `Aluno a = new Aluno("Ada", 19);`, como se consulta o nome?',
    options: ['`a.getNome()`', '`a.nome()`', '`a.nome` (é público)', '`Aluno.nome(a)`'],
    answer: 1,
    explanation: 'Os records geram um método de consulta com o mesmo nome do componente, sem o prefixo `get`. O atributo é privado.',
  },
  {
    id: 'enums-6',
    type: 'quiz',
    title: 'Por que um enum',
    prompt: 'Qual é a vantagem de representar o estado de um pedido com um `enum Estado` em vez de com uma `String`?',
    options: [
      'Ocupa menos espaço em disco',
      'Permite acrescentar estados novos enquanto o programa é executado',
      'O compilador rejeita qualquer valor que não esteja na lista',
      'Os `enum` podem ser comparados com `equals` e as `String` não',
    ],
    answer: 2,
    explanation: 'Um valor mal escrito deixa de ser uma falha silenciosa na execução e passa a ser um erro de compilação.',
  },
];
