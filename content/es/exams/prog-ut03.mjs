import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT3 · Métodos y programación modular',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas tienes que definir los métodos que se piden: el `main` ya está escrito y se comprueba con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué significa `void` en la cabecera de un método?',
      options: ['Que no tiene parámetros', 'Que no devuelve ningún valor', 'Que no se puede llamar desde `main`', 'Que está vacío'],
      answer: 1,
      explanation: '`void` ocupa el lugar del tipo de retorno e indica que el método no devuelve nada.',
    },
    {
      id: 'q2',
      prompt: '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.print("1");\n        a();\n        System.out.print("2");\n    }\n\n    static void a() {\n        System.out.print("3");\n        b();\n    }\n\n    static void b() {\n        System.out.print("4");\n    }\n}\n```',
      options: ['`1234`', '`1342`', '`1324`', '`1432`'],
      answer: 1,
      explanation: 'Imprime 1, entra en `a` (3), que llama a `b` (4); al volver a `main`, imprime 2.',
    },
    {
      id: 'q3',
      prompt: 'En la llamada `calcular(3, x + 1)`, ¿cómo se llaman `3` y `x + 1`?',
      options: ['Parámetros', 'Argumentos', 'Firmas', 'Retornos'],
      answer: 1,
      explanation: 'Los valores que se pasan en la llamada son los argumentos; las variables declaradas en la cabecera son los parámetros.',
    },
    {
      id: 'q4',
      prompt: '¿Qué imprime `System.out.println(f(3) + f(4));`?\n\n```java\nstatic int f(int n) {\n    return n * n - 1;\n}\n```',
      options: ['`23`', '`25`', '`24`', '`815`'],
      answer: 0,
      explanation: '`f(3)` es 8 y `f(4)` es 15. Son enteros, así que el `+` suma: 23.',
    },
    {
      id: 'q5',
      prompt: '¿Qué le pasa a este método?\n\n```java\nstatic int signo(int n) {\n    if (n > 0) {\n        return 1;\n    }\n    if (n < 0) {\n        return -1;\n    }\n}\n```',
      options: ['Funciona y devuelve 0 cuando `n` es 0', 'No compila: falta un `return` para el caso en que `n` es 0', 'Lanza una excepción cuando `n` es 0', 'Devuelve siempre 1'],
      answer: 1,
      explanation: 'Si un método con tipo de retorno puede terminar sin pasar por un `return`, el compilador da el error *missing return statement*.',
    },
    {
      id: 'q6',
      prompt: '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int x = 3;\n        cambiar(x);\n        System.out.println(x);\n    }\n\n    static void cambiar(int x) {\n        x = x + 10;\n    }\n}\n```',
      options: ['`13`', '`3`', '`10`', 'No compila'],
      answer: 1,
      explanation: 'Java pasa los argumentos por valor: el método modifica su copia, no la variable de `main`.',
    },
    {
      id: 'q7',
      prompt: '¿Cuál de estas parejas es una **sobrecarga válida**?',
      options: [
        '`int area(int lado)` y `double area(int lado)`',
        '`int area(int lado)` y `int area(int base, int altura)`',
        '`int area(int lado)` y `int area(int ancho)`',
        '`void area()` y `int area()`',
      ],
      answer: 1,
      explanation: 'Los métodos sobrecargados deben diferenciarse en la lista de parámetros. El tipo de retorno o el nombre de los parámetros no bastan.',
    },
    {
      id: 'q8',
      prompt: 'Una variable declarada dentro de un método...',
      options: [
        'se puede usar desde cualquier método de la clase',
        'solo existe dentro de ese método y se crea de nuevo en cada llamada',
        'conserva su valor entre una llamada y la siguiente',
        'tiene que llamarse distinto de las variables de los demás métodos',
      ],
      answer: 1,
      explanation: 'Es una variable local: su ámbito es el método (o el bloque) donde se declara, y nace y muere con cada llamada.',
    },
    {
      id: 'q9',
      prompt: '¿Qué devuelve `r(5)`?\n\n```java\nstatic int r(int n) {\n    if (n == 0) {\n        return 0;\n    }\n    return 2 + r(n - 1);\n}\n```',
      options: ['`5`', '`10`', '`32`', 'Nunca termina'],
      answer: 1,
      explanation: 'Cada llamada suma 2 hasta llegar al caso base: cinco llamadas, 5 × 2 = 10.',
    },
    {
      id: 'q10',
      prompt: '¿Qué ocurre al ejecutar un método recursivo sin caso base?',
      options: [
        'Se convierte en un bucle infinito que no consume memoria',
        'El compilador lo detecta y no compila',
        'El programa se detiene con un `StackOverflowError`',
        'Devuelve 0',
      ],
      answer: 2,
      explanation: 'Cada llamada ocupa sitio en la pila de llamadas; sin caso base, la pila se desborda.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut03-p1',
      title: 'Problema 1 · Números perfectos',
      prompt:
        'Un número es **perfecto** si es igual a la suma de sus divisores propios (los menores que él). Por ejemplo, 6 = 1 + 2 + 3.\n\nDefine dos métodos:\n\n- `static int sumaDivisores(int n)`: devuelve la suma de los divisores de `n` menores que `n`.\n- `static boolean esPerfecto(int n)`: devuelve `true` si `n` es perfecto. Debe usar `sumaDivisores`.\n\nEl `main` lee un límite e imprime los números perfectos hasta él.\n\nPara la entrada `30`:\n\n```text\n6\n28\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (esPerfecto(i)) {
                System.out.println(i);
            }
        }
    }

    // Define aquí los métodos sumaDivisores y esPerfecto

}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int limite = teclado.nextInt();

        for (int i = 1; i <= limite; i++) {
            if (esPerfecto(i)) {
                System.out.println(i);
            }
        }
    }

    static int sumaDivisores(int n) {
        int suma = 0;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                suma += i;
            }
        }
        return suma;
    }

    static boolean esPerfecto(int n) {
        return n > 1 && sumaDivisores(n) == n;
    }
}
`,
      require: [
        { pattern: 'static\\s+int\\s+sumaDivisores\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int sumaDivisores(int n)`.' },
        { pattern: 'static\\s+boolean\\s+esPerfecto\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static boolean esPerfecto(int n)`.' },
      ],
      tests: [
        { name: 'Ejemplo del enunciado', stdin: '30\n', expected: '6\n28\n' },
        { name: 'Hasta 500', stdin: '500\n', expected: '6\n28\n496\n' },
        { name: 'Hasta 6', stdin: '6\n', expected: '6\n' },
      ],
    },
    {
      id: 'exam-prog-ut03-p2',
      title: 'Problema 2 · Máximo común divisor',
      prompt:
        'El **algoritmo de Euclides** calcula el máximo común divisor (MCD) de dos números de forma recursiva:\n\n- `mcd(a, 0)` es `a`.\n- `mcd(a, b)` es `mcd(b, a % b)`.\n\nDefine el método **recursivo** `static int mcd(int a, int b)`, sin bucles. El `main` lee dos enteros positivos e imprime su MCD.\n\nPara la entrada `48 36`:\n\n```text\nMCD: 12\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        System.out.println("MCD: " + mcd(a, b));
    }

    // Define aquí el método mcd

}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        System.out.println("MCD: " + mcd(a, b));
    }

    static int mcd(int a, int b) {
        if (b == 0) {
            return a;
        }
        return mcd(b, a % b);
    }
}
`,
      require: [{ pattern: 'mcd\\s*\\([\\s\\S]*mcd\\s*\\([\\s\\S]*mcd\\s*\\(', message: 'El método `mcd` debe llamarse a sí mismo.' }],
      forbid: [{ pattern: '\\b(for|while)\\b', message: 'Sin bucles: resuélvelo con recursividad.' }],
      tests: [
        { name: 'Ejemplo del enunciado', stdin: '48 36\n', expected: 'MCD: 12\n' },
        { name: 'Primos entre sí', stdin: '17 5\n', expected: 'MCD: 1\n' },
        { name: 'Uno múltiplo del otro', stdin: '100 25\n', expected: 'MCD: 25\n' },
        { name: 'Iguales', stdin: '9 9\n', expected: 'MCD: 9\n' },
      ],
    },
  ],
};
