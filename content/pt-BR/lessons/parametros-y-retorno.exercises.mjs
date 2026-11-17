import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'parametros-1',
    type: 'code',
    title: 'Repetir um texto',
    prompt:
      'Defina o método `static void repetir(String texto, int vezes)`, que imprime `texto` tantas vezes quanto indicar `vezes`, uma por linha. O `main` já está escrito.\n\nSaída esperada:\n\n```text\nJava\nJava\nJava\nMuito bem!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        repetir("Java", 3);
        repetir("Muito bem!", 1);
    }

    // Defina aqui o método repetir

}
`,
    hint: 'Dentro do método, um `for` que dê `vezes` voltas e imprima `texto`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        repetir("Java", 3);
        repetir("Muito bem!", 1);
    }

    static void repetir(String texto, int vezes) {
        for (int i = 0; i < vezes; i++) {
            System.out.println(texto);
        }
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+repetir\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Defina `static void repetir(String texto, int vezes)`.' }],
    tests: [{ name: 'Repete os textos', expected: 'Java\nJava\nJava\nMuito bem!\n' }],
  },
  {
    id: 'parametros-2',
    type: 'code',
    title: 'A área do retângulo',
    prompt:
      'Defina o método `static int area(int base, int altura)`, que **devolve** (não imprime) a área de um retângulo. O `main` lê dois inteiros e usa seu método.\n\nPara a entrada `6 4`:\n\n```text\nÁrea: 24\nO dobro: 48\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int altura = teclado.nextInt();

        System.out.println("Área: " + area(base, altura));
        System.out.println("O dobro: " + area(base, altura) * 2);
    }

    // Defina aqui o método area

}
`,
    hint: 'O tipo de retorno é `int` e o corpo é uma única linha: `return base * altura;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int altura = teclado.nextInt();

        System.out.println("Área: " + area(base, altura));
        System.out.println("O dobro: " + area(base, altura) * 2);
    }

    static int area(int base, int altura) {
        return base * altura;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+area\\s*\\(', message: 'Defina `static int area(int base, int altura)`.' },
      { pattern: '\\breturn\\b', message: 'O método deve devolver o resultado com `return`.' },
    ],
    tests: [
      { name: '6 x 4', stdin: '6 4\n', expected: 'Área: 24\nO dobro: 48\n' },
      { name: '10 x 10', stdin: '10 10\n', expected: 'Área: 100\nO dobro: 200\n' },
    ],
  },
  {
    id: 'parametros-3',
    type: 'code',
    title: 'O maior de três',
    prompt:
      'Defina o método `static int maior(int a, int b, int c)`, que devolve o maior dos seus três argumentos. O `main` já lê os três números.\n\nPara a entrada `4 9 2`:\n\n```text\nO maior é 9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int x = teclado.nextInt();
        int y = teclado.nextInt();
        int z = teclado.nextInt();

        System.out.println("O maior é " + maior(x, y, z));
    }

    // Defina aqui o método maior

}
`,
    hint: 'Guarde `a` como candidato; se `b` for maior que o candidato, troque-o; o mesmo com `c`. No final, `return`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int x = teclado.nextInt();
        int y = teclado.nextInt();
        int z = teclado.nextInt();

        System.out.println("O maior é " + maior(x, y, z));
    }

    static int maior(int a, int b, int c) {
        int resultado = a;
        if (b > resultado) {
            resultado = b;
        }
        if (c > resultado) {
            resultado = c;
        }
        return resultado;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+maior\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Defina `static int maior(int a, int b, int c)`.' }],
    forbid: [{ pattern: 'Math\\s*\\.\\s*max', message: 'Resolva com `if`, sem `Math.max`.' }],
    tests: [
      { name: 'O do meio', stdin: '4 9 2\n', expected: 'O maior é 9\n' },
      { name: 'O primeiro', stdin: '12 3 7\n', expected: 'O maior é 12\n' },
      { name: 'O último', stdin: '-5 -9 -1\n', expected: 'O maior é -1\n' },
      { name: 'Todos iguais', stdin: '6 6 6\n', expected: 'O maior é 6\n' },
    ],
  },
  {
    id: 'parametros-4',
    type: 'code',
    title: 'É primo?',
    prompt:
      'Defina o método `static boolean ehPrimo(int n)`, que devolve `true` se `n` for primo (maior que 1 e sem outros divisores além de 1 e ele mesmo). O `main` lê um limite e imprime todos os primos até ele usando seu método.\n\nPara a entrada `20`:\n\n```text\n2 3 5 7 11 13 17 19\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (ehPrimo(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }

    // Defina aqui o método ehPrimo

}
`,
    hint: 'Se `n < 2`, `return false`. Percorra os divisores de 2 até `n - 1`: se algum dividir `n`, `return false` diretamente. Se o laço terminar, `return true`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (ehPrimo(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }

    static boolean ehPrimo(int n) {
        if (n < 2) {
            return false;
        }
        for (int i = 2; i < n; i++) {
            if (n % i == 0) {
                return false;
            }
        }
        return true;
    }
}
`,
    require: [{ pattern: 'static\\s+boolean\\s+ehPrimo\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Defina `static boolean ehPrimo(int n)`.' }],
    tests: [
      { name: 'Até 20', stdin: '20\n', expected: '2 3 5 7 11 13 17 19\n' },
      { name: 'Até 2', stdin: '2\n', expected: '2\n' },
      { name: 'Até 50', stdin: '50\n', expected: '2 3 5 7 11 13 17 19 23 29 31 37 41 43 47\n' },
    ],
  },
  {
    id: 'parametros-5',
    type: 'quiz',
    title: 'Imprimir ou devolver',
    prompt:
      'O que acontece ao compilar este programa?\n\n```java\nstatic void dobro(int n) {\n    System.out.println(n * 2);\n}\n\npublic static void main(String[] args) {\n    int resultado = dobro(5);\n}\n```',
    options: [
      'Imprime 10 e guarda 10 em `resultado`',
      'Não compila: um método `void` não devolve nada que possa ser guardado',
      'Compila, mas `resultado` vale 0',
      'Imprime 5',
    ],
    answer: 1,
    explanation: 'Imprimir não é devolver. Para poder guardar o resultado, o método deve ter tipo de retorno `int` e usar `return n * 2;`.',
  },
  {
    id: 'parametros-6',
    type: 'quiz',
    title: 'Código inalcançável',
    prompt: 'O que `System.out.println(sinal(-8));` imprime?\n\n```java\nstatic String sinal(int n) {\n    if (n > 0) {\n        return "positivo";\n    }\n    if (n < 0) {\n        return "negativo";\n    }\n    return "zero";\n}\n```',
    options: ['`positivo`', '`negativo`', '`zero`', '`negativo` e depois `zero`'],
    answer: 1,
    explanation: '`return` termina o método na hora: ao devolver "negativo", nada mais é executado.',
  },
];
