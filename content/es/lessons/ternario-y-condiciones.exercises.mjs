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
    id: 'ternario-1',
    type: 'code',
    title: '¿Es una nota válida?',
    prompt:
      'Lee un número entero e indica si es una nota válida (entre 0 y 10, ambos incluidos) con **una sola condición** compuesta.\n\nPara la entrada `7`:\n\n```text\nNota válida\n```\n\nEn caso contrario imprime `Nota no válida`.',
    starter,
    hint: 'Un rango son dos comparaciones unidas por `&&`: `nota >= 0 && nota <= 10`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();
        if (nota >= 0 && nota <= 10) {
            System.out.println("Nota válida");
        } else {
            System.out.println("Nota no válida");
        }
    }
}
`,
    require: [{ pattern: '&&|\\|\\|', message: 'Usa una condición compuesta con `&&` o `||`.' }],
    tests: [
      { name: 'Dentro del rango', stdin: '7\n', expected: 'Nota válida\n' },
      { name: 'Límite inferior', stdin: '0\n', expected: 'Nota válida\n' },
      { name: 'Límite superior', stdin: '10\n', expected: 'Nota válida\n' },
      { name: 'Por encima', stdin: '11\n', expected: 'Nota no válida\n' },
      { name: 'Negativa', stdin: '-1\n', expected: 'Nota no válida\n' },
    ],
  },
  {
    id: 'ternario-2',
    type: 'code',
    title: 'Par o impar, en una línea',
    prompt:
      'Lee un número entero y, usando el **operador ternario** (sin `if`), imprime si es par o impar.\n\nPara la entrada `9`:\n\n```text\n9 es impar\n```',
    starter,
    hint: '`String tipo = n % 2 == 0 ? "par" : "impar";`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        String tipo = n % 2 == 0 ? "par" : "impar";
        System.out.println(n + " es " + tipo);
    }
}
`,
    require: [{ pattern: '\\?[^;]*:', message: 'Usa el operador ternario `condición ? a : b`.' }],
    forbid: [{ pattern: '\\bif\\b', message: 'Sin `if`: resuélvelo con el operador ternario.' }],
    tests: [
      { name: 'Impar', stdin: '9\n', expected: '9 es impar\n' },
      { name: 'Par', stdin: '24\n', expected: '24 es par\n' },
      { name: 'Cero', stdin: '0\n', expected: '0 es par\n' },
    ],
  },
  {
    id: 'ternario-3',
    type: 'code',
    title: 'Descuento en el museo',
    prompt:
      'Un museo aplica descuento a los menores de 12 años, a los mayores de 64 y a cualquier persona con carné de estudiante. Lee la edad (entero) y si tiene carné (`true` o `false`) e imprime si tiene descuento.\n\nPara la entrada `30 true`:\n\n```text\nCon descuento\n```\n\nEn caso contrario imprime `Sin descuento`.',
    starter,
    hint: 'Tres motivos unidos por `||`: `edad < 12 || edad > 64 || tieneCarne`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad = teclado.nextInt();
        boolean tieneCarne = teclado.nextBoolean();
        boolean descuento = edad < 12 || edad > 64 || tieneCarne;
        System.out.println(descuento ? "Con descuento" : "Sin descuento");
    }
}
`,
    require: [{ pattern: '\\|\\|', message: 'Combina los motivos con `||`.' }],
    tests: [
      { name: 'Adulto con carné', stdin: '30 true\n', expected: 'Con descuento\n' },
      { name: 'Adulto sin carné', stdin: '30 false\n', expected: 'Sin descuento\n' },
      { name: 'Niño', stdin: '8 false\n', expected: 'Con descuento\n' },
      { name: 'Mayor de 64', stdin: '70 false\n', expected: 'Con descuento\n' },
      { name: 'Justo 12 años', stdin: '12 false\n', expected: 'Sin descuento\n' },
      { name: 'Justo 64 años', stdin: '64 false\n', expected: 'Sin descuento\n' },
    ],
  },
  {
    id: 'ternario-4',
    type: 'code',
    title: 'División protegida',
    prompt:
      'Lee dos enteros: los puntos totales y el número de partidas. Si se ha jugado alguna partida **y** la media entera de puntos por partida es al menos 50, imprime `Buen jugador`; en caso contrario, `Sigue practicando`.\n\nEl programa **no debe fallar** cuando las partidas son 0.\n\nPara la entrada `300 5`:\n\n```text\nBuen jugador\n```',
    starter,
    hint: 'Aprovecha el cortocircuito: comprueba primero `partidas != 0` y después la división, unidas por `&&`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int puntos = teclado.nextInt();
        int partidas = teclado.nextInt();
        if (partidas != 0 && puntos / partidas >= 50) {
            System.out.println("Buen jugador");
        } else {
            System.out.println("Sigue practicando");
        }
    }
}
`,
    tests: [
      { name: 'Media de 60', stdin: '300 5\n', expected: 'Buen jugador\n' },
      { name: 'Media de 40', stdin: '200 5\n', expected: 'Sigue practicando\n' },
      { name: 'Sin partidas', stdin: '0 0\n', expected: 'Sigue practicando\n' },
      { name: 'Media justa de 50', stdin: '100 2\n', expected: 'Buen jugador\n' },
    ],
  },
  {
    id: 'ternario-5',
    type: 'quiz',
    title: 'De Morgan',
    prompt: '¿Cuál es la negación correcta de `edad >= 18 && tieneCarne`?',
    options: ['`edad < 18 && !tieneCarne`', '`edad < 18 || !tieneCarne`', '`edad <= 18 || !tieneCarne`', '`edad > 18 || tieneCarne`'],
    answer: 1,
    explanation: 'Se niega cada parte y se cambia `&&` por `||`. Lo contrario de `>=` es `<`.',
  },
];
