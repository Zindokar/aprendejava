import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default {
  title: 'Examen UT2 · Estructuras de control',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué imprime este código?\n\n```java\nint n = 7;\nif (n > 5) {\n    System.out.print("A");\n} else if (n > 3) {\n    System.out.print("B");\n} else {\n    System.out.print("C");\n}\n```',
      options: ['`A`', '`AB`', '`B`', '`ABC`'],
      answer: 0,
      explanation: 'En una cadena `else if` solo se ejecuta el bloque de la primera condición que se cumple.',
    },
    {
      id: 'q2',
      prompt: '¿Qué imprime este código?\n\n```java\nint x = 5;\nif (x > 10);\n{\n    System.out.println("Grande");\n}\n```',
      options: ['Nada', '`Grande`', 'No compila', 'Depende de la JVM'],
      answer: 1,
      explanation: 'El punto y coma tras la condición es el cuerpo (vacío) del `if`. El bloque de después es independiente y se ejecuta siempre.',
    },
    {
      id: 'q3',
      prompt: '¿Sobre cuál de estos tipos **no** se puede hacer un `switch`?',
      options: ['`int`', '`String`', '`char`', '`double`'],
      answer: 3,
      explanation: '`switch` compara con valores concretos y no admite tipos decimales ni `boolean`.',
    },
    {
      id: 'q4',
      prompt: '¿Qué imprime este código?\n\n```java\nint n = 1;\nswitch (n) {\n    case 1: System.out.print("uno ");\n    case 2: System.out.print("dos ");\n        break;\n    case 3: System.out.print("tres ");\n}\n```',
      options: ['`uno`', '`uno dos`', '`uno dos tres`', '`dos`'],
      answer: 1,
      explanation: 'En el `switch` clásico, sin `break` la ejecución cae al caso siguiente. Se detiene en el `break` del caso 2.',
    },
    {
      id: 'q5',
      prompt: '¿Qué valor se guarda en `r`?\n\n```java\nint a = 4;\nint b = 9;\nint r = a > b ? a - b : b - a;\n```',
      options: ['`-5`', '`5`', '`13`', '`4`'],
      answer: 1,
      explanation: 'Como `a > b` es falso, el ternario devuelve el segundo valor: `b - a`, que es 5.',
    },
    {
      id: 'q6',
      prompt: '¿Cuál es la condición correcta para comprobar que `x` está **fuera** del intervalo de 1 a 100?',
      options: ['`x < 1 && x > 100`', '`x < 1 || x > 100`', '`1 > x > 100`', '`!(x >= 1 || x <= 100)`'],
      answer: 1,
      explanation: 'Un número no puede ser a la vez menor que 1 y mayor que 100: hace falta `||`. Es la negación (De Morgan) de `x >= 1 && x <= 100`.',
    },
    {
      id: 'q7',
      prompt: '¿Cuántas veces se imprime `*`?\n\n```java\nfor (int i = 0; i <= 10; i += 2) {\n    System.out.print("*");\n}\n```',
      options: ['5', '6', '10', '11'],
      answer: 1,
      explanation: '`i` toma los valores 0, 2, 4, 6, 8 y 10: seis vueltas.',
    },
    {
      id: 'q8',
      prompt: '¿Cuál es la diferencia entre `while` y `do-while`?',
      options: [
        '`do-while` no necesita condición',
        '`do-while` ejecuta el bloque al menos una vez, porque comprueba la condición al final',
        '`while` es más rápido',
        '`while` solo sirve para contar',
      ],
      answer: 1,
      explanation: '`while` comprueba antes de cada vuelta (puede dar cero); `do-while` comprueba después (da al menos una).',
    },
    {
      id: 'q9',
      prompt: '¿Qué imprime este código?\n\n```java\nfor (int i = 1; i <= 5; i++) {\n    if (i == 2) {\n        continue;\n    }\n    if (i == 4) {\n        break;\n    }\n    System.out.print(i);\n}\n```',
      options: ['`13`', '`135`', '`1345`', '`123`'],
      answer: 0,
      explanation: 'Con 2 se salta la vuelta (`continue`); con 4 el bucle termina (`break`). Solo se imprimen el 1 y el 3.',
    },
    {
      id: 'q10',
      prompt: '¿Qué valor tiene `suma` al terminar?\n\n```java\nint suma = 0;\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        suma += j;\n    }\n}\n```',
      options: ['`6`', '`9`', '`10`', '`18`'],
      answer: 2,
      explanation: 'Con i=1 suma 1; con i=2 suma 1+2; con i=3 suma 1+2+3. En total 1 + 3 + 6 = 10.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut02-p1',
      title: 'Problema 1 · La pirámide de números',
      prompt:
        'Lee un entero `n` (entre 1 y 9) y dibuja un triángulo de `n` filas en el que la fila `k` repite `k` veces el número `k`, sin espacios.\n\nPara la entrada `4`:\n\n```text\n1\n22\n333\n4444\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int fila = 1; fila <= n; fila++) {
            for (int i = 0; i < fila; i++) {
                System.out.print(fila);
            }
            System.out.println();
        }
    }
}
`,
      tests: [
        { name: 'Ejemplo del enunciado', stdin: '4\n', expected: '1\n22\n333\n4444\n' },
        { name: 'Una fila', stdin: '1\n', expected: '1\n' },
        { name: 'Seis filas', stdin: '6\n', expected: '1\n22\n333\n4444\n55555\n666666\n' },
      ],
    },
    {
      id: 'exam-prog-ut02-p2',
      title: 'Problema 2 · Estadísticas de la clase',
      prompt:
        'Lee notas enteras hasta que llegue un `-1` (que no es una nota). Las notas fuera del rango de 0 a 10 **se ignoran**. Al final imprime cuántas notas válidas hay, cuántos aprobados (nota mayor o igual que 5) y la nota más alta. Si no hay ninguna nota válida, imprime solo `Sin notas`.\n\nPara la entrada `7 3 12 9 5 -1`:\n\n```text\nNotas: 4\nAprobados: 3\nMáxima: 9\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int notas = 0;
        int aprobados = 0;
        int maxima = -1;
        int nota = teclado.nextInt();
        while (nota != -1) {
            if (nota >= 0 && nota <= 10) {
                notas++;
                if (nota >= 5) {
                    aprobados++;
                }
                if (nota > maxima) {
                    maxima = nota;
                }
            }
            nota = teclado.nextInt();
        }
        if (notas == 0) {
            System.out.println("Sin notas");
        } else {
            System.out.println("Notas: " + notas);
            System.out.println("Aprobados: " + aprobados);
            System.out.println("Máxima: " + maxima);
        }
    }
}
`,
      tests: [
        { name: 'Ejemplo del enunciado', stdin: '7 3 12 9 5 -1\n', expected: 'Notas: 4\nAprobados: 3\nMáxima: 9\n' },
        { name: 'Sin notas', stdin: '-1\n', expected: 'Sin notas\n' },
        { name: 'Solo notas no válidas', stdin: '15 -7 11 -1\n', expected: 'Sin notas\n' },
        { name: 'Todos suspensos', stdin: '0 2 4 -1\n', expected: 'Notas: 3\nAprobados: 0\nMáxima: 4\n' },
      ],
    },
  ],
};
