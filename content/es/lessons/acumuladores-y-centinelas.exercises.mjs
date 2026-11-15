import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'acumuladores-1',
    type: 'code',
    title: 'Suma hasta n',
    prompt:
      'Lee un entero positivo `n` y calcula la suma de todos los números del 1 al `n` con un bucle y un acumulador.\n\nPara la entrada `100`:\n\n```text\n5050\n```',
    starter,
    hint: '`int suma = 0;` antes del bucle y `suma += i;` dentro.',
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
        System.out.println(suma);
    }
}
`,
    require: [{ pattern: '\\b(for|while)\\b', message: 'Calcula la suma con un bucle.' }],
    tests: [
      { name: 'Hasta 100', stdin: '100\n', expected: '5050\n' },
      { name: 'Hasta 1', stdin: '1\n', expected: '1\n' },
      { name: 'Hasta 10', stdin: '10\n', expected: '55\n' },
    ],
  },
  {
    id: 'acumuladores-2',
    type: 'code',
    title: 'Factorial',
    prompt:
      'El **factorial** de `n` es el producto de todos los enteros del 1 al `n` (por ejemplo, 5! = 1 × 2 × 3 × 4 × 5 = 120). Lee un entero `n` entre 0 y 20 e imprime su factorial. El factorial de 0 es 1.\n\nPara la entrada `5`:\n\n```text\n120\n```\n\nEl factorial crece muy rápido: usa una variable `long` para el resultado.',
    starter,
    hint: 'Un acumulador de productos empieza en 1: `long factorial = 1;` y dentro del bucle `factorial *= i;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        long factorial = 1;
        for (int i = 2; i <= n; i++) {
            factorial *= i;
        }
        System.out.println(factorial);
    }
}
`,
    require: [{ pattern: '\\blong\\b', message: 'Usa una variable `long` para el factorial.' }],
    tests: [
      { name: '5!', stdin: '5\n', expected: '120\n' },
      { name: '0!', stdin: '0\n', expected: '1\n' },
      { name: '1!', stdin: '1\n', expected: '1\n' },
      { name: '20! (no cabe en un int)', stdin: '20\n', expected: '2432902008176640000\n' },
    ],
  },
  {
    id: 'acumuladores-3',
    type: 'code',
    title: 'Máximo y mínimo',
    prompt:
      'La primera línea de la entrada es la cantidad de temperaturas (al menos una) y la segunda, las temperaturas (enteros, pueden ser negativos). Imprime la más alta y la más baja.\n\nPara la entrada:\n\n```text\n5\n-8 -3 -12 -5 -9\n```\n\nla salida es:\n\n```text\nMáxima: -3\nMínima: -12\n```',
    starter,
    hint: 'Inicializa `maxima` y `minima` con la **primera** temperatura, no con 0, y recorre las demás.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        int maxima = teclado.nextInt();
        int minima = maxima;
        for (int i = 1; i < cantidad; i++) {
            int t = teclado.nextInt();
            if (t > maxima) {
                maxima = t;
            }
            if (t < minima) {
                minima = t;
            }
        }
        System.out.println("Máxima: " + maxima);
        System.out.println("Mínima: " + minima);
    }
}
`,
    forbid: [{ pattern: 'Math\\s*\\.\\s*(max|min)', message: 'Resuélvelo con `if`, sin `Math.max` ni `Math.min`.' }],
    tests: [
      { name: 'Todas negativas', stdin: '5\n-8 -3 -12 -5 -9\n', expected: 'Máxima: -3\nMínima: -12\n' },
      { name: 'Todas positivas', stdin: '4\n21 35 18 27\n', expected: 'Máxima: 35\nMínima: 18\n' },
      { name: 'Una sola', stdin: '1\n7\n', expected: 'Máxima: 7\nMínima: 7\n' },
    ],
  },
  {
    id: 'acumuladores-4',
    type: 'code',
    title: 'Media hasta el centinela',
    prompt:
      'Lee notas enteras hasta que llegue un `-1` (el centinela, que **no** es una nota). Imprime cuántas notas se han leído y su media con **dos decimales**. Si no hay ninguna nota, imprime `Sin notas`.\n\nPara la entrada `7 8 10 -1`:\n\n```text\nNotas: 3\nMedia: 8,33\n```',
    starter,
    hint: 'Lectura adelantada: lee una nota antes del `while (nota != -1)` y otra al final de cada vuelta. Dentro, suma y cuenta. Convierte a `double` al dividir.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int suma = 0;
        int cantidad = 0;
        int nota = teclado.nextInt();
        while (nota != -1) {
            suma += nota;
            cantidad++;
            nota = teclado.nextInt();
        }
        if (cantidad == 0) {
            System.out.println("Sin notas");
        } else {
            System.out.println("Notas: " + cantidad);
            System.out.printf("Media: %.2f%n", (double) suma / cantidad);
        }
    }
}
`,
    tests: [
      { name: 'Tres notas', stdin: '7 8 10 -1\n', expected: 'Notas: 3\nMedia: 8,33\n' },
      { name: 'Ninguna nota', stdin: '-1\n', expected: 'Sin notas\n' },
      { name: 'Una nota', stdin: '6 -1\n', expected: 'Notas: 1\nMedia: 6,00\n' },
      { name: 'Con ceros', stdin: '0 0 5 5 -1\n', expected: 'Notas: 4\nMedia: 2,50\n' },
    ],
  },
  {
    id: 'acumuladores-5',
    type: 'code',
    title: 'Contraseña numérica',
    prompt:
      'Un cajero admite como PIN un número entre 1000 y 9999. Lee intentos hasta que llegue uno válido; por **cada intento incorrecto** imprime `PIN no válido`. Al final imprime el PIN aceptado y cuántos intentos han hecho falta en total.\n\nPara la entrada `12 99999 4321`:\n\n```text\nPIN no válido\nPIN no válido\nPIN aceptado: 4321\nIntentos: 3\n```',
    starter,
    hint: 'Lee el primer PIN antes del bucle con `intentos = 1`. Mientras esté fuera del rango: avisa, lee otro y suma un intento.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int pin = teclado.nextInt();
        int intentos = 1;
        while (pin < 1000 || pin > 9999) {
            System.out.println("PIN no válido");
            pin = teclado.nextInt();
            intentos++;
        }
        System.out.println("PIN aceptado: " + pin);
        System.out.println("Intentos: " + intentos);
    }
}
`,
    require: [{ pattern: '\\b(while|for)\\b', message: 'Repite la lectura con un bucle.' }],
    tests: [
      { name: 'Dos fallos', stdin: '12 99999 4321\n', expected: 'PIN no válido\nPIN no válido\nPIN aceptado: 4321\nIntentos: 3\n' },
      { name: 'A la primera', stdin: '1000\n', expected: 'PIN aceptado: 1000\nIntentos: 1\n' },
      { name: 'Límites', stdin: '999 10000 9999\n', expected: 'PIN no válido\nPIN no válido\nPIN aceptado: 9999\nIntentos: 3\n' },
    ],
  },
  {
    id: 'acumuladores-6',
    type: 'quiz',
    title: 'El valor inicial',
    prompt: 'Quieres calcular el **producto** de los números que lee un bucle. ¿Con qué valor debe empezar el acumulador?',
    options: ['`0`', '`1`', 'Con el número más grande posible', 'No hace falta inicializarlo'],
    answer: 1,
    explanation: 'El 1 es el elemento neutro de la multiplicación. Si empezara en 0, todos los productos darían 0.',
  },
];
