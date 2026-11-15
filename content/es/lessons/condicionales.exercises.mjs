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
    id: 'condicionales-1',
    type: 'code',
    title: 'Positivo, negativo o cero',
    prompt:
      'Lee un número entero e indica si es positivo, negativo o cero. Para la entrada `-4`:\n\n```text\nNegativo\n```\n\nLas otras dos salidas posibles son `Positivo` y `Cero`.',
    starter,
    hint: 'Tres casos: `if (n > 0)`, `else if (n < 0)` y `else`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        if (n > 0) {
            System.out.println("Positivo");
        } else if (n < 0) {
            System.out.println("Negativo");
        } else {
            System.out.println("Cero");
        }
    }
}
`,
    require: [{ pattern: '\\bif\\b', message: 'Usa la sentencia `if`.' }],
    tests: [
      { name: 'Un negativo', stdin: '-4\n', expected: 'Negativo\n' },
      { name: 'Un positivo', stdin: '12\n', expected: 'Positivo\n' },
      { name: 'El cero', stdin: '0\n', expected: 'Cero\n' },
    ],
  },
  {
    id: 'condicionales-2',
    type: 'code',
    title: 'El mayor de dos',
    prompt:
      'Lee dos números enteros e imprime el mayor. Si son iguales, imprime `Son iguales`.\n\nPara la entrada `8 15`:\n\n```text\n15\n```',
    starter,
    hint: 'Compara con `>`; el caso de la igualdad puedes dejarlo para el `else` final.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        if (a > b) {
            System.out.println(a);
        } else if (b > a) {
            System.out.println(b);
        } else {
            System.out.println("Son iguales");
        }
    }
}
`,
    forbid: [{ pattern: 'Math\\s*\\.\\s*max', message: 'Resuélvelo con `if`, sin `Math.max`.' }],
    tests: [
      { name: 'El segundo es mayor', stdin: '8 15\n', expected: '15\n' },
      { name: 'El primero es mayor', stdin: '20 3\n', expected: '20\n' },
      { name: 'Iguales', stdin: '7 7\n', expected: 'Son iguales\n' },
    ],
  },
  {
    id: 'condicionales-3',
    type: 'code',
    title: 'Precio de la entrada',
    prompt:
      'Un cine cobra según la edad: los menores de 5 años no pagan, de 5 a 12 años pagan 4 euros, de 13 a 64 pagan 8 euros y a partir de 65 pagan 5 euros. Lee la edad e imprime el precio.\n\nPara la entrada `10`:\n\n```text\nPrecio: 4 euros\n```',
    starter,
    hint: 'Encadena `else if` de menor a mayor: `edad < 5`, `edad <= 12`, `edad <= 64` y un `else` final.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad = teclado.nextInt();
        int precio;
        if (edad < 5) {
            precio = 0;
        } else if (edad <= 12) {
            precio = 4;
        } else if (edad <= 64) {
            precio = 8;
        } else {
            precio = 5;
        }
        System.out.println("Precio: " + precio + " euros");
    }
}
`,
    require: [{ pattern: 'else\\s+if', message: 'Usa una cadena `else if`.' }],
    tests: [
      { name: 'Infantil (10 años)', stdin: '10\n', expected: 'Precio: 4 euros\n' },
      { name: 'Bebé (3 años)', stdin: '3\n', expected: 'Precio: 0 euros\n' },
      { name: 'Límite (12 años)', stdin: '12\n', expected: 'Precio: 4 euros\n' },
      { name: 'Adulto (13 años)', stdin: '13\n', expected: 'Precio: 8 euros\n' },
      { name: 'Jubilado (65 años)', stdin: '65\n', expected: 'Precio: 5 euros\n' },
    ],
  },
  {
    id: 'condicionales-4',
    type: 'code',
    title: 'El ámbito perdido',
    prompt:
      'Este programa no compila porque la variable `resultado` se declara dentro de los bloques. Arréglalo (sin quitar el `if`) para que, con la entrada `6`, imprima:\n\n```text\nResultado: Aprobado\n```\n\nCon una nota menor que 5 debe imprimir `Resultado: Suspenso`.',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 5) {
            String resultado = "Aprobado";
        } else {
            String resultado = "Suspenso";
        }

        System.out.println("Resultado: " + resultado);
    }
}
`,
    hint: 'Declara `String resultado;` antes del `if` y, dentro de cada bloque, solo asígnale el valor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        String resultado;
        if (nota >= 5) {
            resultado = "Aprobado";
        } else {
            resultado = "Suspenso";
        }

        System.out.println("Resultado: " + resultado);
    }
}
`,
    require: [{ pattern: '\\bif\\b', message: 'No quites el `if`.' }],
    tests: [
      { name: 'Aprobado', stdin: '6\n', expected: 'Resultado: Aprobado\n' },
      { name: 'Suspenso', stdin: '4\n', expected: 'Resultado: Suspenso\n' },
    ],
  },
  {
    id: 'condicionales-5',
    type: 'quiz',
    title: 'El orden importa',
    prompt:
      '¿Qué imprime este código?\n\n```java\nint nota = 9;\nif (nota >= 5) {\n    System.out.println("Aprobado");\n} else if (nota >= 9) {\n    System.out.println("Sobresaliente");\n}\n```',
    options: ['`Sobresaliente`', '`Aprobado`', 'Las dos líneas', 'Nada'],
    answer: 1,
    explanation: 'Se ejecuta solo el bloque de la primera condición que se cumple. Como `9 >= 5` es cierto, el `else if` ni se evalúa.',
  },
];
