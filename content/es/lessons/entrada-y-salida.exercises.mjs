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
    id: 'entrada-salida-1',
    type: 'code',
    title: 'Saludo personalizado',
    prompt:
      'Lee un nombre (una línea) y saluda a esa persona. Si la entrada es `Grace Hopper`, la salida debe ser:\n\n```text\n¡Hola, Grace Hopper!\n```\n\nTu programa se probará con varios nombres distintos. No imprimas ningún otro texto.',
    starter,
    hint: 'Usa `teclado.nextLine()` para leer la línea completa (con `next()` solo leerías la primera palabra).',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();
        System.out.println("¡Hola, " + nombre + "!");
    }
}
`,
    tests: [
      { name: 'Grace Hopper', stdin: 'Grace Hopper\n', expected: '¡Hola, Grace Hopper!\n' },
      { name: 'Linus', stdin: 'Linus\n', expected: '¡Hola, Linus!\n' },
    ],
  },
  {
    id: 'entrada-salida-2',
    type: 'code',
    title: 'Calculadora mínima',
    prompt:
      'Lee dos números enteros e imprime su suma, su producto y el resto de dividir el primero entre el segundo. Para la entrada `17 5`:\n\n```text\nSuma: 22\nProducto: 85\nResto: 2\n```',
    starter,
    hint: 'Dos llamadas a `teclado.nextInt()`. Recuerda los paréntesis al concatenar una suma: `"Suma: " + (a + b)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        System.out.println("Suma: " + (a + b));
        System.out.println("Producto: " + a * b);
        System.out.println("Resto: " + a % b);
    }
}
`,
    tests: [
      { name: '17 y 5', stdin: '17 5\n', expected: 'Suma: 22\nProducto: 85\nResto: 2\n' },
      { name: '8 y 3 (en líneas distintas)', stdin: '8\n3\n', expected: 'Suma: 11\nProducto: 24\nResto: 2\n' },
    ],
  },
  {
    id: 'entrada-salida-3',
    type: 'code',
    title: 'De Celsius a Fahrenheit',
    prompt:
      'Lee una temperatura en grados Celsius (un `double`) y muéstrala en Fahrenheit con **un decimal** usando `printf`. La fórmula es `F = C × 9 / 5 + 32`.\n\nPara la entrada `36,6`:\n\n```text\n36,6 °C = 97,9 °F\n```',
    starter,
    hint: 'Lee con `nextDouble()` y usa dos especificadores `%.1f`: `printf("%.1f °C = %.1f °F%n", c, f)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double celsius = teclado.nextDouble();
        double fahrenheit = celsius * 9 / 5 + 32;
        System.out.printf("%.1f °C = %.1f °F%n", celsius, fahrenheit);
    }
}
`,
    require: [{ pattern: 'printf|String\\s*\\.\\s*format|formatted', message: 'Usa `printf` para dar formato a la salida.' }],
    tests: [
      { name: '36,6 °C', stdin: '36,6\n', expected: '36,6 °C = 97,9 °F\n' },
      { name: '0 °C', stdin: '0\n', expected: '0,0 °C = 32,0 °F\n' },
      { name: '-40 °C', stdin: '-40\n', expected: '-40,0 °C = -40,0 °F\n' },
    ],
  },
  {
    id: 'entrada-salida-4',
    type: 'code',
    title: 'La ficha del alumno',
    prompt:
      'Lee, **en este orden**: la edad (entero), el nombre completo (una línea) y la nota media (decimal). Después imprime la ficha con la nota a **dos decimales**.\n\nEntrada:\n\n```text\n19\nAda Lovelace\n8,756\n```\n\nSalida:\n\n```text\nAlumno: Ada Lovelace\nEdad: 19\nNota media: 8,76\n```',
    starter,
    hint: 'Después de `nextInt()` queda un salto de línea pendiente: consúmelo con un `nextLine()` extra antes de leer el nombre.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad = teclado.nextInt();
        teclado.nextLine();
        String nombre = teclado.nextLine();
        double nota = teclado.nextDouble();
        System.out.println("Alumno: " + nombre);
        System.out.println("Edad: " + edad);
        System.out.printf("Nota media: %.2f%n", nota);
    }
}
`,
    tests: [
      { name: 'Ada Lovelace', stdin: '19\nAda Lovelace\n8,756\n', expected: 'Alumno: Ada Lovelace\nEdad: 19\nNota media: 8,76\n' },
      { name: 'Alan Turing', stdin: '23\nAlan Mathison Turing\n10\n', expected: 'Alumno: Alan Mathison Turing\nEdad: 23\nNota media: 10,00\n' },
    ],
  },
  {
    id: 'entrada-salida-5',
    type: 'quiz',
    title: 'Especificadores',
    prompt: '¿Qué imprime `System.out.printf("%d de %d (%.1f%%)%n", 3, 4, 75.0);` con configuración regional española?',
    options: ['`3 de 4 (75.0%)`', '`3 de 4 (75,0%)`', '`3 de 4 (75,0%%)`', '`%d de %d (75,0)`'],
    answer: 1,
    explanation: '`%d` se sustituye por los enteros, `%.1f` por el decimal con una cifra (y coma, por la configuración regional) y `%%` escribe un único símbolo %.',
  },
];
