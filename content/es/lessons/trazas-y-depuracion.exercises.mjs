import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'trazas-1',
    type: 'quiz',
    title: 'Traza de un bucle',
    prompt:
      'Haz la traza a mano. ¿Qué imprime este código?\n\n```java\nint x = 1;\nint y = 20;\nwhile (x < y) {\n    x *= 2;\n    y -= 3;\n}\nSystem.out.println(x + " " + y);\n```',
    options: ['`8 11`', '`16 8`', '`16 11`', '`32 5`'],
    answer: 1,
    explanation: 'Vueltas: (2, 17), (4, 14), (8, 11) y (16, 8). Con 16 y 8 la condición `x < y` ya es falsa.',
  },
  {
    id: 'trazas-2',
    type: 'code',
    title: 'La media que no sale',
    prompt:
      'Este programa lee una cantidad de notas y después las notas, y debería imprimir la media con dos decimales. Tiene **dos errores lógicos**. Encuéntralos con una traza y corrígelos.\n\nPara la entrada:\n\n```text\n4\n5 6 8 7\n```\n\nla salida correcta es:\n\n```text\nMedia: 6,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();

        for (int i = 0; i < cantidad; i++) {
            int suma = 0;
            suma += teclado.nextInt();
        }

        double media = suma / cantidad;
        System.out.printf("Media: %.2f%n", media);
    }
}
`,
    hint: 'El acumulador se declara dentro del bucle (se reinicia en cada vuelta y no existe fuera), y la media se calcula con una división entera.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();

        int suma = 0;
        for (int i = 0; i < cantidad; i++) {
            suma += teclado.nextInt();
        }

        double media = (double) suma / cantidad;
        System.out.printf("Media: %.2f%n", media);
    }
}
`,
    tests: [
      { name: 'Cuatro notas', stdin: '4\n5 6 8 7\n', expected: 'Media: 6,50\n' },
      { name: 'Media con decimales', stdin: '3\n7 8 10\n', expected: 'Media: 8,33\n' },
      { name: 'Una nota', stdin: '1\n9\n', expected: 'Media: 9,00\n' },
    ],
  },
  {
    id: 'trazas-3',
    type: 'code',
    title: 'Contar las vocales... digo, los pares',
    prompt:
      'El programa lee números hasta que llega un `0` y debería contar cuántos son **pares** (sin contar el cero final). Compila, pero el resultado está mal. Depúralo.\n\nPara la entrada `4 7 10 3 8 0`:\n\n```text\nPares: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int pares = 0;

        int numero = teclado.nextInt();
        while (numero != 0) {
            if (numero % 2 == 1) {
                pares++;
            }
            numero = teclado.nextInt();
        }

        System.out.println("Pares: " + pares + 1);
    }
}
`,
    hint: 'Hay dos fallos: la condición del `if` cuenta los impares, y en el `println` el `+ 1` se concatena como texto.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int pares = 0;

        int numero = teclado.nextInt();
        while (numero != 0) {
            if (numero % 2 == 0) {
                pares++;
            }
            numero = teclado.nextInt();
        }

        System.out.println("Pares: " + pares);
    }
}
`,
    tests: [
      { name: 'Tres pares', stdin: '4 7 10 3 8 0\n', expected: 'Pares: 3\n' },
      { name: 'Ninguno', stdin: '1 3 5 0\n', expected: 'Pares: 0\n' },
      { name: 'Sin datos', stdin: '0\n', expected: 'Pares: 0\n' },
      { name: 'Con negativos', stdin: '-4 -3 6 0\n', expected: 'Pares: 2\n' },
    ],
  },
  {
    id: 'trazas-4',
    type: 'code',
    title: 'El punto y coma traicionero',
    prompt:
      'Este programa debería imprimir los números del 1 al `n` y después `Fin`, pero imprime algo muy distinto. Encuentra el fallo (es **un solo carácter**) y corrígelo.\n\nPara la entrada `3`:\n\n```text\n1\n2\n3\nFin\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int i;

        for (i = 1; i <= n; i++); {
            System.out.println(i);
        }

        System.out.println("Fin");
    }
}
`,
    hint: 'Mira justo después del paréntesis del `for`: ese punto y coma es el cuerpo (vacío) del bucle.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int i;

        for (i = 1; i <= n; i++) {
            System.out.println(i);
        }

        System.out.println("Fin");
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Mantén el bucle `for`.' }],
    tests: [
      { name: 'Hasta 3', stdin: '3\n', expected: '1\n2\n3\nFin\n' },
      { name: 'Hasta 1', stdin: '1\n', expected: '1\nFin\n' },
    ],
  },
  {
    id: 'trazas-5',
    type: 'quiz',
    title: 'Qué tipo de error',
    prompt:
      'Un programa calcula el precio con IVA multiplicando por `0.21` en lugar de por `1.21`. Compila y se ejecuta sin excepciones, pero los precios salen mal. ¿Qué tipo de error es?',
    options: ['De compilación', 'De ejecución', 'Lógico', 'No es un error: el programa termina bien'],
    answer: 2,
    explanation: 'El compilador y la JVM no saben qué querías calcular: un resultado equivocado sin ningún aviso es un error lógico, y solo se detecta comprobando los resultados.',
  },
  {
    id: 'trazas-6',
    type: 'quiz',
    title: 'El depurador',
    prompt: '¿Para qué sirve un punto de ruptura (*breakpoint*) en un depurador?',
    options: [
      'Para borrar una línea que da error',
      'Para detener la ejecución en una línea y poder inspeccionar las variables',
      'Para que el programa se ejecute más rápido',
      'Para corregir automáticamente los errores lógicos',
    ],
    answer: 1,
    explanation: 'El depurador no corrige nada: detiene el programa donde le digas para que veas qué valores tienen las variables y avances paso a paso.',
  },
];
