import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT5 · Arrays y cadenas',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Dado `int[] a = new int[6];`, ¿qué ocurre al ejecutar `a[6] = 1;`?',
      options: ['Se guarda un 1 en el último elemento', 'El array crece automáticamente', 'Se lanza un `ArrayIndexOutOfBoundsException`', 'No compila'],
      answer: 2,
      explanation: 'Los índices válidos van de 0 a 5. El compilador no lo detecta; falla al ejecutar.',
    },
    {
      id: 'q2',
      prompt: '¿Qué imprime este código?\n\n```java\nint[] a = {3, 6, 9};\nint[] b = a;\nb[1] = 0;\nSystem.out.println(a[1]);\n```',
      options: ['`6`', '`0`', '`3`', '`9`'],
      answer: 1,
      explanation: '`b = a` copia la referencia: `a` y `b` son el mismo array.',
    },
    {
      id: 'q3',
      prompt: '¿Qué imprime este código?\n\n```java\nint[] datos = {4, 8, 15, 16};\nint total = 0;\nfor (int i = 0; i < datos.length; i += 2) {\n    total += datos[i];\n}\nSystem.out.println(total);\n```',
      options: ['`43`', '`19`', '`24`', '`12`'],
      answer: 1,
      explanation: 'El bucle visita los índices 0 y 2: 4 + 15 = 19.',
    },
    {
      id: 'q4',
      prompt: '¿Cuál es la diferencia entre `datos.length` (array) y `texto.length()` (String)?',
      options: [
        'Ninguna: se pueden usar indistintamente',
        'En los arrays `length` es un atributo, sin paréntesis; en `String`, `length()` es un método',
        '`length` cuenta desde 0 y `length()` desde 1',
        '`length()` solo existe en los arrays',
      ],
      answer: 1,
      explanation: 'Es una irregularidad del lenguaje que hay que recordar: `array.length` y `texto.length()`.',
    },
    {
      id: 'q5',
      prompt: 'En la búsqueda lineal, ¿qué se devuelve por convenio cuando el valor no está en el array?',
      options: ['`0`', '`-1`', '`null`', 'El tamaño del array'],
      answer: 1,
      explanation: '`-1` no puede ser un índice válido, así que sirve para indicar «no encontrado». `0` sería ambiguo: es la primera posición.',
    },
    {
      id: 'q6',
      prompt: 'En la ordenación por burbuja de menor a mayor, ¿qué queda garantizado tras la **primera pasada**?',
      options: ['Que el array está ordenado', 'Que el elemento menor está al principio', 'Que el elemento mayor está al final', 'Nada'],
      answer: 2,
      explanation: 'En cada pasada el mayor de los que quedan «flota» hasta su posición definitiva al final.',
    },
    {
      id: 'q7',
      prompt: 'Dada `int[][] m = new int[3][5];`, ¿cuántos elementos tiene en total y cuál es el último?',
      options: ['8 elementos; `m[3][5]`', '15 elementos; `m[2][4]`', '15 elementos; `m[3][5]`', '8 elementos; `m[2][4]`'],
      answer: 1,
      explanation: '3 filas × 5 columnas = 15. Los índices llegan hasta `filas - 1` y `columnas - 1`.',
    },
    {
      id: 'q8',
      prompt: '¿Qué hace `int[] c = Arrays.copyOf(a, a.length);`?',
      options: [
        'Hace que `c` y `a` sean el mismo array',
        'Crea un array nuevo, independiente, con los mismos valores que `a`',
        'Ordena `a` y lo guarda en `c`',
        'Vacía el array `a`',
      ],
      answer: 1,
      explanation: '`copyOf` crea una copia: modificar `c` no afecta a `a`.',
    },
    {
      id: 'q9',
      prompt: '¿Qué imprime `System.out.println((char) (\'A\' + 2));`?',
      options: ['`A2`', '`67`', '`C`', '`B`'],
      answer: 2,
      explanation: 'El código de `A` más 2 es el código de `C`; el casting a `char` lo muestra como letra.',
    },
    {
      id: 'q10',
      prompt: '¿Cuál de estos textos cumple el patrón `\\d{2}-[a-z]+`?',
      options: ['`5-abc`', '`12-ABC`', '`12-`', '`12-xyz`'],
      answer: 3,
      explanation: 'Hacen falta exactamente dos dígitos, un guion y una o más letras minúsculas.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut05-p1',
      title: 'Problema 1 · Por encima de la media',
      prompt:
        'La entrada empieza con la cantidad de notas (al menos una) y sigue con las notas, que son enteros. Imprime la **media** con dos decimales y, en la línea siguiente, las notas que están **estrictamente por encima** de la media, en el mismo orden en que llegaron y separadas por un espacio. Si no hay ninguna, deja esa línea vacía.\n\nPara la entrada:\n\n```text\n5\n4 9 6 3 8\n```\n\nla salida es:\n\n```text\nMedia: 6,00\n9 8\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        int[] notas = new int[cantidad];
        int suma = 0;
        for (int i = 0; i < cantidad; i++) {
            notas[i] = teclado.nextInt();
            suma += notas[i];
        }
        double media = (double) suma / cantidad;
        System.out.printf("Media: %.2f%n", media);
        StringBuilder sb = new StringBuilder();
        for (int nota : notas) {
            if (nota > media) {
                sb.append(nota).append(" ");
            }
        }
        System.out.println(sb.toString().trim());
    }
}
`,
      tests: [
        { name: 'Ejemplo del enunciado', stdin: '5\n4 9 6 3 8\n', expected: 'Media: 6,00\n9 8\n' },
        { name: 'Todas iguales', stdin: '3\n7 7 7\n', expected: 'Media: 7,00\n\n' },
        { name: 'Media con decimales', stdin: '4\n1 2 3 5\n', expected: 'Media: 2,75\n3 5\n' },
      ],
    },
    {
      id: 'exam-prog-ut05-p2',
      title: 'Problema 2 · Diagonales',
      prompt:
        'La entrada empieza con un entero `n` y sigue con los `n` × `n` valores de una matriz cuadrada, fila a fila. Imprime la suma de la **diagonal principal** (de arriba a la izquierda hasta abajo a la derecha) y la de la **diagonal secundaria** (de arriba a la derecha hasta abajo a la izquierda).\n\nPara la entrada:\n\n```text\n3\n1 2 3\n4 5 6\n7 8 9\n```\n\nla salida es:\n\n```text\nPrincipal: 15\nSecundaria: 15\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int[][] m = new int[n][n];
        for (int f = 0; f < n; f++) {
            for (int c = 0; c < n; c++) {
                m[f][c] = teclado.nextInt();
            }
        }
        int principal = 0;
        int secundaria = 0;
        for (int i = 0; i < n; i++) {
            principal += m[i][i];
            secundaria += m[i][n - 1 - i];
        }
        System.out.println("Principal: " + principal);
        System.out.println("Secundaria: " + secundaria);
    }
}
`,
      tests: [
        { name: 'Ejemplo del enunciado', stdin: '3\n1 2 3\n4 5 6\n7 8 9\n', expected: 'Principal: 15\nSecundaria: 15\n' },
        { name: 'Matriz 2 x 2', stdin: '2\n1 2\n3 4\n', expected: 'Principal: 5\nSecundaria: 5\n' },
        { name: 'Diagonales distintas', stdin: '3\n2 0 1\n0 3 0\n5 0 4\n', expected: 'Principal: 9\nSecundaria: 9\n' },
        { name: 'Matriz 1 x 1', stdin: '1\n7\n', expected: 'Principal: 7\nSecundaria: 7\n' },
        { name: 'Cuatro por cuatro', stdin: '4\n1 0 0 2\n0 1 2 0\n0 2 1 0\n3 0 0 1\n', expected: 'Principal: 4\nSecundaria: 9\n' },
      ],
    },
  ],
};
