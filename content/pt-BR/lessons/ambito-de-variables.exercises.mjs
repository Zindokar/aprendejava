import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ambito-1',
    type: 'code',
    title: 'A variável que não se vê',
    prompt:
      'Este programa não compila porque `mostrarNota` tenta usar uma variável local de `main`. Corrija-o **passando a nota como parâmetro** (sem mover o `println` para `main`).\n\nPara a entrada `8`:\n\n```text\nSua nota é 8\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();
        mostrarNota();
    }

    static void mostrarNota() {
        System.out.println("Sua nota é " + nota);
    }
}
`,
    hint: 'Acrescente um parâmetro ao método, `mostrarNota(int nota)`, e passe o argumento na chamada: `mostrarNota(nota);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();
        mostrarNota(nota);
    }

    static void mostrarNota(int nota) {
        System.out.println("Sua nota é " + nota);
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+mostrarNota\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'O método `mostrarNota` deve receber a nota como parâmetro `int`.' }],
    tests: [
      { name: 'Nota 8', stdin: '8\n', expected: 'Sua nota é 8\n' },
      { name: 'Nota 3', stdin: '3\n', expected: 'Sua nota é 3\n' },
    ],
  },
  {
    id: 'ambito-2',
    type: 'code',
    title: 'Fora do laço',
    prompt:
      'O programa soma os números de 1 a `n`, mas não compila: a variável `soma` é declarada dentro do laço e não existe na hora de imprimir. Corrija-o.\n\nPara a entrada `4`:\n\n```text\nSoma: 10\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 1; i <= n; i++) {
            int soma = 0;
            soma += i;
        }

        System.out.println("Soma: " + soma);
    }
}
`,
    hint: 'Declare `int soma = 0;` antes do `for`: assim ela existe durante todo o laço e também depois.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        int soma = 0;
        for (int i = 1; i <= n; i++) {
            soma += i;
        }

        System.out.println("Soma: " + soma);
    }
}
`,
    tests: [
      { name: 'Até 4', stdin: '4\n', expected: 'Soma: 10\n' },
      { name: 'Até 100', stdin: '100\n', expected: 'Soma: 5050\n' },
    ],
  },
  {
    id: 'ambito-3',
    type: 'code',
    title: 'Uma constante para todos',
    prompt:
      'Os dois métodos deste programa usam o número `1.21` escrito à mão. Declare uma **constante de classe** `static final double FATOR_IMPOSTO = 1.21;` e use-a nos dois métodos no lugar do número. A saída não deve mudar:\n\n```text\n121,00\n242,00\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.printf("%.2f%n", precoFinal(100));
        System.out.printf("%.2f%n", precoFinalDeVarios(100, 2));
    }

    static double precoFinal(double preco) {
        return preco * 1.21;
    }

    static double precoFinalDeVarios(double preco, int unidades) {
        return preco * unidades * 1.21;
    }
}
`,
    hint: 'A constante é declarada dentro da classe, mas fora dos métodos, por exemplo logo antes de `main`.',
    solution: java`
public class Main {
    static final double FATOR_IMPOSTO = 1.21;

    public static void main(String[] args) {
        System.out.printf("%.2f%n", precoFinal(100));
        System.out.printf("%.2f%n", precoFinalDeVarios(100, 2));
    }

    static double precoFinal(double preco) {
        return preco * FATOR_IMPOSTO;
    }

    static double precoFinalDeVarios(double preco, int unidades) {
        return preco * unidades * FATOR_IMPOSTO;
    }
}
`,
    require: [
      { pattern: 'static\\s+final\\s+double\\s+FATOR_IMPOSTO\\s*=', message: 'Declare a constante de classe `static final double FATOR_IMPOSTO`.' },
      { pattern: '\\*\\s*FATOR_IMPOSTO[\\s\\S]*\\*\\s*FATOR_IMPOSTO', message: 'Use `FATOR_IMPOSTO` nos dois métodos.' },
    ],
    forbid: [{ pattern: '\\*\\s*1\\.21', message: 'Não deixe o número `1.21` escrito à mão nos cálculos.' }],
    tests: [{ name: 'Os preços não mudam', expected: '121,00\n242,00\n' }],
  },
  {
    id: 'ambito-4',
    type: 'quiz',
    title: 'Duas variáveis, um nome',
    prompt:
      'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int x = 10;\n        mudar();\n        System.out.println(x);\n    }\n\n    static void mudar() {\n        int x = 50;\n        x++;\n    }\n}\n```',
    options: ['`10`', '`50`', '`51`', 'Não compila'],
    answer: 0,
    explanation: 'A `x` de `mudar` é uma variável local diferente da `x` de `main`: ela nasce e morre dentro desse método.',
  },
  {
    id: 'ambito-5',
    type: 'quiz',
    title: 'Memória entre chamadas',
    prompt:
      'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        somar();\n        somar();\n        somar();\n    }\n\n    static void somar() {\n        int total = 10;\n        total += 5;\n        System.out.print(total + " ");\n    }\n}\n```',
    options: ['`15 20 25`', '`15 15 15`', '`10 15 20`', '`5 5 5`'],
    answer: 1,
    explanation: 'As variáveis locais são criadas de novo a cada chamada e destruídas ao terminar: elas não lembram o valor da chamada anterior.',
  },
];
