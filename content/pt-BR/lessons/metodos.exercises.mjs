import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'metodos-1',
    type: 'code',
    title: 'Seu primeiro método',
    prompt:
      'Defina um método `static void mostrarCabecalho()` que imprima as três linhas do cabeçalho, e chame-o a partir de `main` (o `main` já está escrito). A saída deve ser:\n\n```text\n*****************\n  APRENDA JAVA\n*****************\nLição 1\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        mostrarCabecalho();
        System.out.println("Lição 1");
    }

    // Defina aqui o método mostrarCabecalho

}
`,
    hint: 'O cabeçalho é `static void mostrarCabecalho() {` e dentro vão três `println`. A linha tem 17 asteriscos.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        mostrarCabecalho();
        System.out.println("Lição 1");
    }

    static void mostrarCabecalho() {
        System.out.println("*****************");
        System.out.println("  APRENDA JAVA");
        System.out.println("*****************");
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+mostrarCabecalho\\s*\\(\\s*\\)', message: 'Defina o método `static void mostrarCabecalho()`.' }],
    tests: [{ name: 'Mostra o cabeçalho e a lição', expected: '*****************\n  APRENDA JAVA\n*****************\nLição 1\n' }],
  },
  {
    id: 'metodos-2',
    type: 'code',
    title: 'Não se repita',
    prompt:
      'Este programa repete três vezes o mesmo bloco de código. Crie um método `static void desenharSeparador()` com esse bloco e substitua as três cópias por chamadas. A saída não deve mudar:\n\n```text\n-=-=-=-=-=\nEntradas\n-=-=-=-=-=\nSobremesas\n-=-=-=-=-=\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();

        System.out.println("Entradas");

        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();

        System.out.println("Sobremesas");

        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();
    }
}
`,
    hint: 'Mova o `for` e o `println()` para o novo método e deixe em `main` três chamadas `desenharSeparador();`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        desenharSeparador();
        System.out.println("Entradas");
        desenharSeparador();
        System.out.println("Sobremesas");
        desenharSeparador();
    }

    static void desenharSeparador() {
        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+desenharSeparador\\s*\\(\\s*\\)', message: 'Defina o método `static void desenharSeparador()`.' }],
    forbid: [{ pattern: '\\bfor\\b[\\s\\S]*\\bfor\\b', message: 'O laço deve aparecer uma única vez: dentro do método.' }],
    tests: [{ name: 'O cardápio não muda', expected: '-=-=-=-=-=\nEntradas\n-=-=-=-=-=\nSobremesas\n-=-=-=-=-=\n' }],
  },
  {
    id: 'metodos-3',
    type: 'code',
    title: 'Métodos que chamam métodos',
    prompt:
      'Complete o programa definindo **dois** métodos:\n\n- `static void linhaDeEstrelas()`: imprime `**********` (dez asteriscos) e pula linha.\n- `static void moldura()`: chama `linhaDeEstrelas()`, imprime `*  JAVA  *` e volta a chamar `linhaDeEstrelas()`.\n\nO `main` já está escrito. A saída deve ser:\n\n```text\n**********\n*  JAVA  *\n**********\n**********\n*  JAVA  *\n**********\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        moldura();
        moldura();
    }

}
`,
    hint: 'Defina primeiro `linhaDeEstrelas()` e depois `moldura()`, que a chama duas vezes. Os dois ficam fora de `main` e dentro da classe.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        moldura();
        moldura();
    }

    static void linhaDeEstrelas() {
        System.out.println("**********");
    }

    static void moldura() {
        linhaDeEstrelas();
        System.out.println("*  JAVA  *");
        linhaDeEstrelas();
    }
}
`,
    require: [
      { pattern: 'static\\s+void\\s+linhaDeEstrelas\\s*\\(\\s*\\)', message: 'Defina o método `static void linhaDeEstrelas()`.' },
      { pattern: 'static\\s+void\\s+moldura\\s*\\(\\s*\\)', message: 'Defina o método `static void moldura()`.' },
    ],
    tests: [{ name: 'Duas molduras', expected: '**********\n*  JAVA  *\n**********\n**********\n*  JAVA  *\n**********\n' }],
  },
  {
    id: 'metodos-4',
    type: 'quiz',
    title: 'Siga o fluxo',
    prompt:
      'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.print("A");\n        um();\n        System.out.print("B");\n    }\n\n    static void um() {\n        System.out.print("C");\n        dois();\n        System.out.print("D");\n    }\n\n    static void dois() {\n        System.out.print("E");\n    }\n}\n```',
    options: ['`ABCDE`', '`ACEDB`', '`ACDEB`', '`ACEBD`'],
    answer: 1,
    explanation: 'Cada chamada salta para o método, executa-o inteiro e volta: A, entra em `um` (C), entra em `dois` (E), volta para `um` (D) e volta para `main` (B).',
  },
  {
    id: 'metodos-5',
    type: 'quiz',
    title: 'Onde se define',
    prompt: 'Onde se escreve a definição de um método novo?',
    options: [
      'Dentro de `main`, antes de usá-lo',
      'Fora da classe, no final do arquivo',
      'Dentro da classe, mas fora dos outros métodos',
      'Em um arquivo diferente, obrigatoriamente',
    ],
    answer: 2,
    explanation: 'Os métodos são definidos dentro das chaves da classe e não podem ser aninhados uns dentro dos outros. A ordem entre eles não importa.',
  },
];
