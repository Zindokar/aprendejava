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
    id: 'while-1',
    type: 'code',
    title: 'Cuenta atrás',
    prompt:
      'Lee un número entero positivo `n` y, con un bucle `while`, imprime la cuenta atrás desde `n` hasta 1 (un número por línea) y al final `¡Despegue!`.\n\nPara la entrada `3`:\n\n```text\n3\n2\n1\n¡Despegue!\n```',
    starter,
    hint: 'Mientras `n >= 1`: imprime `n` y después réstale 1 con `n--`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        while (n >= 1) {
            System.out.println(n);
            n--;
        }
        System.out.println("¡Despegue!");
    }
}
`,
    require: [{ pattern: '\\bwhile\\b', message: 'Usa un bucle `while`.' }],
    tests: [
      { name: 'Desde 3', stdin: '3\n', expected: '3\n2\n1\n¡Despegue!\n' },
      { name: 'Desde 5', stdin: '5\n', expected: '5\n4\n3\n2\n1\n¡Despegue!\n' },
      { name: 'Desde 1', stdin: '1\n', expected: '1\n¡Despegue!\n' },
    ],
  },
  {
    id: 'while-2',
    type: 'code',
    title: 'El bucle que no acaba',
    prompt:
      'Este programa debería imprimir las potencias de 2 menores que 100, pero se queda en un **bucle infinito**. Arréglalo para que imprima:\n\n```text\n1\n2\n4\n8\n16\n32\n64\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int potencia = 1;

        while (potencia < 100) {
            System.out.println(potencia);
        }
    }
}
`,
    hint: 'Falta la actualización: dentro del bucle, multiplica `potencia` por 2.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int potencia = 1;

        while (potencia < 100) {
            System.out.println(potencia);
            potencia *= 2;
        }
    }
}
`,
    require: [{ pattern: '\\bwhile\\b', message: 'Mantén el bucle `while`.' }],
    forbid: [{ pattern: 'println\\s*\\(\\s*(2|4|8|16|32|64)\\s*\\)', message: 'No imprimas los números a mano: deja que los calcule el bucle.' }],
    tests: [{ name: 'Potencias de 2 menores que 100', expected: '1\n2\n4\n8\n16\n32\n64\n' }],
  },
  {
    id: 'while-3',
    type: 'code',
    title: 'Suma de cifras',
    prompt:
      'Lee un número entero positivo y calcula la **suma de sus cifras** con un bucle.\n\nPara la entrada `4096` (4 + 0 + 9 + 6):\n\n```text\n19\n```',
    starter,
    hint: 'Mientras el número sea mayor que 0: suma `numero % 10` y después haz `numero /= 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        int suma = 0;
        while (numero > 0) {
            suma += numero % 10;
            numero /= 10;
        }
        System.out.println(suma);
    }
}
`,
    require: [{ pattern: '\\b(while|for)\\b', message: 'Usa un bucle para recorrer las cifras.' }],
    tests: [
      { name: '4096', stdin: '4096\n', expected: '19\n' },
      { name: 'Una sola cifra', stdin: '7\n', expected: '7\n' },
      { name: '99999', stdin: '99999\n', expected: '45\n' },
    ],
  },
  {
    id: 'while-4',
    type: 'code',
    title: 'Hasta que sea válido',
    prompt:
      'Lee números enteros hasta que llegue uno que esté **entre 1 y 12** (un mes válido). Los anteriores se ignoran. Al final imprime el mes aceptado. Usa un bucle `do-while`.\n\nPara la entrada `0 15 -3 7`:\n\n```text\nMes: 7\n```',
    starter,
    hint: 'Declara `int mes;` antes del `do`. La condición para **repetir** es que esté fuera del rango: `mes < 1 || mes > 12`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int mes;
        do {
            mes = teclado.nextInt();
        } while (mes < 1 || mes > 12);
        System.out.println("Mes: " + mes);
    }
}
`,
    require: [{ pattern: '\\bdo\\b[\\s\\S]*\\bwhile\\b', message: 'Usa un bucle `do-while`.' }],
    tests: [
      { name: 'Tres intentos fallidos', stdin: '0 15 -3 7\n', expected: 'Mes: 7\n' },
      { name: 'Válido a la primera', stdin: '12\n', expected: 'Mes: 12\n' },
      { name: 'Límite inferior', stdin: '13 1\n', expected: 'Mes: 1\n' },
    ],
  },
  {
    id: 'while-5',
    type: 'quiz',
    title: 'Cuántas vueltas',
    prompt: '¿Cuántas veces se imprime `Hola`?\n\n```java\nint i = 10;\ndo {\n    System.out.println("Hola");\n    i++;\n} while (i < 5);\n```',
    options: ['Ninguna', 'Una', 'Cinco', 'Infinitas'],
    answer: 1,
    explanation: '`do-while` comprueba la condición al final, así que el bloque se ejecuta una vez aunque `10 < 5` sea falso.',
  },
];
