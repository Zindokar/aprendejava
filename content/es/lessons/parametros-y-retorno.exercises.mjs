import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'parametros-1',
    type: 'code',
    title: 'Repetir un texto',
    prompt:
      'Define el método `static void repetir(String texto, int veces)`, que imprime `texto` tantas veces como indique `veces`, una por línea. El `main` ya está escrito.\n\nSalida esperada:\n\n```text\nJava\nJava\nJava\n¡Bien!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        repetir("Java", 3);
        repetir("¡Bien!", 1);
    }

    // Define aquí el método repetir

}
`,
    hint: 'Dentro del método, un `for` que dé `veces` vueltas e imprima `texto`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        repetir("Java", 3);
        repetir("¡Bien!", 1);
    }

    static void repetir(String texto, int veces) {
        for (int i = 0; i < veces; i++) {
            System.out.println(texto);
        }
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+repetir\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Define `static void repetir(String texto, int veces)`.' }],
    tests: [{ name: 'Repite los textos', expected: 'Java\nJava\nJava\n¡Bien!\n' }],
  },
  {
    id: 'parametros-2',
    type: 'code',
    title: 'El área del rectángulo',
    prompt:
      'Define el método `static int area(int base, int altura)`, que **devuelve** (no imprime) el área de un rectángulo. El `main` lee dos enteros y usa tu método.\n\nPara la entrada `6 4`:\n\n```text\nÁrea: 24\nEl doble: 48\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int altura = teclado.nextInt();

        System.out.println("Área: " + area(base, altura));
        System.out.println("El doble: " + area(base, altura) * 2);
    }

    // Define aquí el método area

}
`,
    hint: 'El tipo de retorno es `int` y el cuerpo es una sola línea: `return base * altura;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int base = teclado.nextInt();
        int altura = teclado.nextInt();

        System.out.println("Área: " + area(base, altura));
        System.out.println("El doble: " + area(base, altura) * 2);
    }

    static int area(int base, int altura) {
        return base * altura;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+area\\s*\\(', message: 'Define `static int area(int base, int altura)`.' },
      { pattern: '\\breturn\\b', message: 'El método debe devolver el resultado con `return`.' },
    ],
    tests: [
      { name: '6 x 4', stdin: '6 4\n', expected: 'Área: 24\nEl doble: 48\n' },
      { name: '10 x 10', stdin: '10 10\n', expected: 'Área: 100\nEl doble: 200\n' },
    ],
  },
  {
    id: 'parametros-3',
    type: 'code',
    title: 'El mayor de tres',
    prompt:
      'Define el método `static int mayor(int a, int b, int c)`, que devuelve el mayor de sus tres argumentos. El `main` ya lee los tres números.\n\nPara la entrada `4 9 2`:\n\n```text\nEl mayor es 9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int x = teclado.nextInt();
        int y = teclado.nextInt();
        int z = teclado.nextInt();

        System.out.println("El mayor es " + mayor(x, y, z));
    }

    // Define aquí el método mayor

}
`,
    hint: 'Guarda `a` como candidato; si `b` es mayor que el candidato, cámbialo; lo mismo con `c`. Al final, `return`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int x = teclado.nextInt();
        int y = teclado.nextInt();
        int z = teclado.nextInt();

        System.out.println("El mayor es " + mayor(x, y, z));
    }

    static int mayor(int a, int b, int c) {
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
    require: [{ pattern: 'static\\s+int\\s+mayor\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int mayor(int a, int b, int c)`.' }],
    forbid: [{ pattern: 'Math\\s*\\.\\s*max', message: 'Resuélvelo con `if`, sin `Math.max`.' }],
    tests: [
      { name: 'El del medio', stdin: '4 9 2\n', expected: 'El mayor es 9\n' },
      { name: 'El primero', stdin: '12 3 7\n', expected: 'El mayor es 12\n' },
      { name: 'El último', stdin: '-5 -9 -1\n', expected: 'El mayor es -1\n' },
      { name: 'Todos iguales', stdin: '6 6 6\n', expected: 'El mayor es 6\n' },
    ],
  },
  {
    id: 'parametros-4',
    type: 'code',
    title: '¿Es primo?',
    prompt:
      'Define el método `static boolean esPrimo(int n)`, que devuelve `true` si `n` es primo (mayor que 1 y sin más divisores que 1 y él mismo). El `main` lee un límite e imprime todos los primos hasta él usando tu método.\n\nPara la entrada `20`:\n\n```text\n2 3 5 7 11 13 17 19\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (esPrimo(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }

    // Define aquí el método esPrimo

}
`,
    hint: 'Si `n < 2`, `return false`. Recorre los divisores desde 2 hasta `n - 1`: si alguno divide a `n`, `return false` directamente. Si el bucle termina, `return true`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (esPrimo(i)) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }

    static boolean esPrimo(int n) {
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
    require: [{ pattern: 'static\\s+boolean\\s+esPrimo\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static boolean esPrimo(int n)`.' }],
    tests: [
      { name: 'Hasta 20', stdin: '20\n', expected: '2 3 5 7 11 13 17 19\n' },
      { name: 'Hasta 2', stdin: '2\n', expected: '2\n' },
      { name: 'Hasta 50', stdin: '50\n', expected: '2 3 5 7 11 13 17 19 23 29 31 37 41 43 47\n' },
    ],
  },
  {
    id: 'parametros-5',
    type: 'quiz',
    title: 'Imprimir o devolver',
    prompt:
      '¿Qué ocurre al compilar este programa?\n\n```java\nstatic void doble(int n) {\n    System.out.println(n * 2);\n}\n\npublic static void main(String[] args) {\n    int resultado = doble(5);\n}\n```',
    options: [
      'Imprime 10 y guarda 10 en `resultado`',
      'No compila: un método `void` no devuelve nada que se pueda guardar',
      'Compila, pero `resultado` vale 0',
      'Imprime 5',
    ],
    answer: 1,
    explanation: 'Imprimir no es devolver. Para poder guardar el resultado, el método debe tener tipo de retorno `int` y usar `return n * 2;`.',
  },
  {
    id: 'parametros-6',
    type: 'quiz',
    title: 'Código inalcanzable',
    prompt: '¿Qué imprime `System.out.println(signo(-8));`?\n\n```java\nstatic String signo(int n) {\n    if (n > 0) {\n        return "positivo";\n    }\n    if (n < 0) {\n        return "negativo";\n    }\n    return "cero";\n}\n```',
    options: ['`positivo`', '`negativo`', '`cero`', '`negativo` y después `cero`'],
    answer: 1,
    explanation: '`return` termina el método en el acto: al devolver "negativo" ya no se ejecuta nada más.',
  },
];
