import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ambito-1',
    type: 'code',
    title: 'La variable que no se ve',
    prompt:
      'Este programa no compila porque `mostrarNota` intenta usar una variable local de `main`. Arréglalo **pasándole la nota como parámetro** (sin mover el `println` a `main`).\n\nPara la entrada `8`:\n\n```text\nTu nota es 8\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();
        mostrarNota();
    }

    static void mostrarNota() {
        System.out.println("Tu nota es " + nota);
    }
}
`,
    hint: 'Añade un parámetro al método, `mostrarNota(int nota)`, y pasa el argumento en la llamada: `mostrarNota(nota);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();
        mostrarNota(nota);
    }

    static void mostrarNota(int nota) {
        System.out.println("Tu nota es " + nota);
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+mostrarNota\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'El método `mostrarNota` debe recibir la nota como parámetro `int`.' }],
    tests: [
      { name: 'Nota 8', stdin: '8\n', expected: 'Tu nota es 8\n' },
      { name: 'Nota 3', stdin: '3\n', expected: 'Tu nota es 3\n' },
    ],
  },
  {
    id: 'ambito-2',
    type: 'code',
    title: 'Fuera del bucle',
    prompt:
      'El programa suma los números del 1 al `n`, pero no compila: la variable `suma` se declara dentro del bucle y no existe al imprimir. Corrígelo.\n\nPara la entrada `4`:\n\n```text\nSuma: 10\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 1; i <= n; i++) {
            int suma = 0;
            suma += i;
        }

        System.out.println("Suma: " + suma);
    }
}
`,
    hint: 'Declara `int suma = 0;` antes del `for`: así existe durante todo el bucle y también después.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        int suma = 0;
        for (int i = 1; i <= n; i++) {
            suma += i;
        }

        System.out.println("Suma: " + suma);
    }
}
`,
    tests: [
      { name: 'Hasta 4', stdin: '4\n', expected: 'Suma: 10\n' },
      { name: 'Hasta 100', stdin: '100\n', expected: 'Suma: 5050\n' },
    ],
  },
  {
    id: 'ambito-3',
    type: 'code',
    title: 'Una constante para todos',
    prompt:
      'Los dos métodos de este programa usan el número `1.21` escrito a mano. Declara una **constante de clase** `static final double FACTOR_IVA = 1.21;` y úsala en los dos métodos en lugar del número. La salida no debe cambiar:\n\n```text\n121,00\n242,00\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.printf("%.2f%n", precioFinal(100));
        System.out.printf("%.2f%n", precioFinalDeVarios(100, 2));
    }

    static double precioFinal(double precio) {
        return precio * 1.21;
    }

    static double precioFinalDeVarios(double precio, int unidades) {
        return precio * unidades * 1.21;
    }
}
`,
    hint: 'La constante se declara dentro de la clase pero fuera de los métodos, por ejemplo justo antes de `main`.',
    solution: java`
public class Main {
    static final double FACTOR_IVA = 1.21;

    public static void main(String[] args) {
        System.out.printf("%.2f%n", precioFinal(100));
        System.out.printf("%.2f%n", precioFinalDeVarios(100, 2));
    }

    static double precioFinal(double precio) {
        return precio * FACTOR_IVA;
    }

    static double precioFinalDeVarios(double precio, int unidades) {
        return precio * unidades * FACTOR_IVA;
    }
}
`,
    require: [
      { pattern: 'static\\s+final\\s+double\\s+FACTOR_IVA\\s*=', message: 'Declara la constante de clase `static final double FACTOR_IVA`.' },
      { pattern: '\\*\\s*FACTOR_IVA[\\s\\S]*\\*\\s*FACTOR_IVA', message: 'Usa `FACTOR_IVA` en los dos métodos.' },
    ],
    forbid: [{ pattern: '\\*\\s*1\\.21', message: 'No dejes el número `1.21` escrito a mano en los cálculos.' }],
    tests: [{ name: 'Los precios no cambian', expected: '121,00\n242,00\n' }],
  },
  {
    id: 'ambito-4',
    type: 'quiz',
    title: 'Dos variables, un nombre',
    prompt:
      '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int x = 10;\n        cambiar();\n        System.out.println(x);\n    }\n\n    static void cambiar() {\n        int x = 50;\n        x++;\n    }\n}\n```',
    options: ['`10`', '`50`', '`51`', 'No compila'],
    answer: 0,
    explanation: 'La `x` de `cambiar` es una variable local distinta de la `x` de `main`: nace y muere dentro de ese método.',
  },
  {
    id: 'ambito-5',
    type: 'quiz',
    title: 'Memoria entre llamadas',
    prompt:
      '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        sumar();\n        sumar();\n        sumar();\n    }\n\n    static void sumar() {\n        int total = 10;\n        total += 5;\n        System.out.print(total + " ");\n    }\n}\n```',
    options: ['`15 20 25`', '`15 15 15`', '`10 15 20`', '`5 5 5`'],
    answer: 1,
    explanation: 'Las variables locales se crean de nuevo en cada llamada y se destruyen al terminar: no recuerdan el valor de la llamada anterior.',
  },
];
