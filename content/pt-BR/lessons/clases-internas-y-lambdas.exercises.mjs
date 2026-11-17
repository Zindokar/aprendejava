import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'lambdas-1',
    type: 'code',
    title: 'De classe anônima a lambda',
    prompt:
      'O `main` usa uma classe anônima para implementar `Operacao`. Substitua-a por uma **expressão lambda** que faça o mesmo.\n\nPara a entrada `6 7`:\n\n```text\n42\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacao multiplicar = new Operacao() {
            @Override
            public int aplicar(int x, int y) {
                return x * y;
            }
        };

        System.out.println(multiplicar.aplicar(a, b));
    }
}

@FunctionalInterface
interface Operacao {
    int aplicar(int x, int y);
}
`,
    hint: '`Operacao multiplicar = (x, y) -> x * y;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacao multiplicar = (x, y) -> x * y;

        System.out.println(multiplicar.aplicar(a, b));
    }
}

@FunctionalInterface
interface Operacao {
    int aplicar(int x, int y);
}
`,
    require: [{ pattern: '->', message: 'Use uma expressão lambda (`->`).' }],
    forbid: [{ pattern: 'new\\s+Operacao\\s*\\(', message: 'Elimine a classe anônima: substitua-a pela lambda.' }],
    tests: [
      { name: '6 vezes 7', stdin: '6 7\n', expected: '42\n' },
      { name: 'Com negativos', stdin: '-3 5\n', expected: '-15\n' },
    ],
  },
  {
    id: 'lambdas-2',
    type: 'code',
    title: 'Uma calculadora de lambdas',
    prompt:
      'Complete o array `ops` com **quatro lambdas** do tipo `Operacao`, nesta ordem: soma, subtração, multiplicação e o **maior** dos dois números. O resto do programa já as usa.\n\nPara a entrada `9 4`:\n\n```text\n13\n5\n36\n9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacao[] ops = {
            // Escreva aqui as quatro lambdas, separadas por vírgulas
        };

        for (Operacao op : ops) {
            System.out.println(op.aplicar(a, b));
        }
    }
}

@FunctionalInterface
interface Operacao {
    int aplicar(int x, int y);
}
`,
    hint: '`(x, y) -> x + y`, `(x, y) -> x - y`… e para o maior, `(x, y) -> Math.max(x, y)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacao[] ops = {
            (x, y) -> x + y,
            (x, y) -> x - y,
            (x, y) -> x * y,
            (x, y) -> Math.max(x, y)
        };

        for (Operacao op : ops) {
            System.out.println(op.aplicar(a, b));
        }
    }
}

@FunctionalInterface
interface Operacao {
    int aplicar(int x, int y);
}
`,
    require: [{ pattern: '->[\\s\\S]*->[\\s\\S]*->[\\s\\S]*->', message: 'Escreva as quatro operações como lambdas.' }],
    tests: [
      { name: '9 e 4', stdin: '9 4\n', expected: '13\n5\n36\n9\n' },
      { name: '2 e 10', stdin: '2 10\n', expected: '12\n-8\n20\n10\n' },
    ],
  },
  {
    id: 'lambdas-3',
    type: 'code',
    title: 'Filtrar com um Predicate',
    prompt:
      'Escreva o método estático `int contar(String[] palavras, Predicate<String> condicao)`, que devolve quantas palavras cumprem a condição. O `main` o usa com duas lambdas.\n\nO `main` lê uma frase.\n\nPara a entrada `O gato come peixe azul`:\n\n```text\nLongas: 1\nCom a: 2\n```',
    starter: java`
import java.util.Scanner;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");

        System.out.println("Longas: " + contar(palavras, p -> p.length() > 4));
        System.out.println("Com a: " + contar(palavras, p -> p.contains("a")));
    }

    // Escreva aqui contar

}
`,
    hint: 'Percorra o array e some 1 cada vez que `condicao.test(p)` for `true`.',
    solution: java`
import java.util.Scanner;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");

        System.out.println("Longas: " + contar(palavras, p -> p.length() > 4));
        System.out.println("Com a: " + contar(palavras, p -> p.contains("a")));
    }

    static int contar(String[] palavras, Predicate<String> condicao) {
        int total = 0;
        for (String p : palavras) {
            if (condicao.test(p)) {
                total++;
            }
        }
        return total;
    }
}
`,
    require: [{ pattern: 'int\\s+contar\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*\\w+\\s*,\\s*Predicate\\s*<\\s*String\\s*>\\s*\\w+\\s*\\)', message: 'Defina `static int contar(String[] palavras, Predicate<String> condicao)`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'O gato come peixe azul\n', expected: 'Longas: 1\nCom a: 2\n' },
      { name: 'Nenhuma', stdin: 'eu tu ele\n', expected: 'Longas: 0\nCom a: 0\n' },
      { name: 'Todas', stdin: 'abacate banana laranja\n', expected: 'Longas: 3\nCom a: 3\n' },
    ],
  },
  {
    id: 'lambdas-4',
    type: 'code',
    title: 'Uma classe aninhada estática',
    prompt:
      'Dentro da classe `Agenda`, declare uma classe aninhada **estática** `Contato` com os atributos `nome` e `telefone`, um construtor e um `toString()` que devolva `nome: telefone`. O `main` a usa como `Agenda.Contato`.\n\n```text\nAda: 11912345678\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Agenda.Contato c = new Agenda.Contato("Ada", "11912345678");
        System.out.println(c);
    }
}

class Agenda {
    // Declare aqui a classe aninhada Contato

}
`,
    hint: '`static class Contato { private String nome; private String telefone; ... }` dentro das chaves de `Agenda`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Agenda.Contato c = new Agenda.Contato("Ada", "11912345678");
        System.out.println(c);
    }
}

class Agenda {
    static class Contato {
        private String nome;
        private String telefone;

        Contato(String nome, String telefone) {
            this.nome = nome;
            this.telefone = telefone;
        }

        @Override
        public String toString() {
            return nome + ": " + telefone;
        }
    }
}
`,
    require: [{ pattern: 'static\\s+class\\s+Contato\\b', message: 'Declare `static class Contato` dentro de `Agenda`.' }],
    tests: [{ name: 'O contato é mostrado', expected: 'Ada: 11912345678\n' }],
  },
  {
    id: 'lambdas-5',
    type: 'quiz',
    title: 'Interface funcional',
    prompt: 'Qual destas interfaces pode ser implementada com uma expressão lambda?',
    options: [
      '`interface A { void um(); void dois(); }`',
      '`interface B { int calcular(int x); }`',
      '`interface C { }`',
      '`interface D { int MAX = 5; }`',
    ],
    answer: 1,
    explanation: 'Uma lambda implementa uma interface funcional: exatamente um método abstrato.',
  },
  {
    id: 'lambdas-6',
    type: 'quiz',
    title: 'Ler uma lambda',
    prompt: 'Dado `Function<Integer, Integer> f = x -> x * x + 1;`, o que `f.apply(3)` devolve?',
    options: ['`7`', '`10`', '`16`', '`9`'],
    answer: 1,
    explanation: '3 · 3 + 1 = 10. Como o corpo é uma única expressão, seu valor é devolvido sem escrever `return`.',
  },
];
