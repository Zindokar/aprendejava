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
  title: 'Examen UT1 · Elementos de un programa Java',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Por qué método empieza siempre la ejecución de un programa Java?',
      options: ['`public void start()`', '`public static void main(String[] args)`', '`static int main()`', 'Por la primera línea del fichero'],
      answer: 1,
      explanation: 'La JVM busca el método `main` con esa firma exacta y empieza por él.',
    },
    {
      id: 'q2',
      prompt: '¿Qué contiene un fichero `.class`?',
      options: ['Código fuente Java', 'Código máquina del procesador', 'Bytecode para la máquina virtual de Java', 'La documentación del programa'],
      answer: 2,
      explanation: '`javac` traduce el código fuente a bytecode, que la JVM ejecuta en cualquier plataforma.',
    },
    {
      id: 'q3',
      prompt: '¿Cuál de estos identificadores **no** es válido en Java?',
      options: ['`_total`', '`precio2`', '`año`', '`2precio`'],
      answer: 3,
      explanation: 'Un identificador no puede empezar por un dígito. Las letras como la ñ sí están permitidas.',
    },
    {
      id: 'q4',
      prompt: '¿Qué tipo es el más adecuado para guardar el número de habitantes del planeta (unos 8 100 millones)?',
      options: ['`int`', '`long`', '`short`', '`char`'],
      answer: 1,
      explanation: 'Un `int` llega hasta unos 2 147 millones; hace falta un `long`.',
    },
    {
      id: 'q5',
      prompt: '¿Qué imprime `System.out.println(17 / 5 + 17 % 5);`?',
      options: ['`5`', '`5.4`', '`3.4`', '`6`'],
      answer: 0,
      explanation: '`17 / 5` es 3 (división entera) y `17 % 5` es 2. En total, 5.',
    },
    {
      id: 'q6',
      prompt: '¿Cuál es el valor de `x` al terminar?\n\n```java\nint x = 4;\nx += 3;\nx *= 2;\nx--;\n```',
      options: ['`9`', '`13`', '`14`', '`12`'],
      answer: 1,
      explanation: '4 + 3 = 7; 7 × 2 = 14; 14 − 1 = 13.',
    },
    {
      id: 'q7',
      prompt: '¿Qué ocurre con este código?\n\n```java\nfinal int MAX = 10;\nMAX = 20;\n```',
      options: ['`MAX` pasa a valer 20', 'Error de compilación', 'Error en tiempo de ejecución', '`MAX` sigue valiendo 10 sin dar error'],
      answer: 1,
      explanation: 'Una variable `final` no se puede volver a asignar; el compilador lo impide.',
    },
    {
      id: 'q8',
      prompt: '¿Qué imprime `System.out.println("Resultado: " + 4 + 2);`?',
      options: ['`Resultado: 6`', '`Resultado: 42`', '`Resultado: 4 2`', 'No compila'],
      answer: 1,
      explanation: 'Se evalúa de izquierda a derecha: en cuanto hay un `String`, el `+` concatena.',
    },
    {
      id: 'q9',
      prompt: '¿Cuál es el valor de `r`?\n\n```java\nboolean r = 5 > 3 && !(10 % 2 == 0) || 7 == 7;\n```',
      options: ['`true`', '`false`', 'No compila', 'Depende de la JVM'],
      answer: 0,
      explanation: '`5 > 3 && !(true)` es `false`, pero `false || 7 == 7` es `true`.',
    },
    {
      id: 'q10',
      prompt: 'Tras leer un entero con `nextInt()`, quieres leer una línea de texto con `nextLine()`. ¿Qué debes hacer?',
      options: [
        'Nada especial: funciona directamente',
        'Crear un segundo `Scanner`',
        'Llamar antes a un `nextLine()` adicional para consumir el salto de línea pendiente',
        'Usar `nextInt()` dos veces',
      ],
      answer: 2,
      explanation: '`nextInt()` no consume el salto de línea; el siguiente `nextLine()` devolvería una línea vacía.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut01-p1',
      title: 'Problema 1 · El reloj',
      prompt:
        'Lee un número entero de **segundos** y descomponlo en horas, minutos y segundos.\n\nPara la entrada `3725` la salida debe ser exactamente:\n\n```text\n1 h 2 min 5 s\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int total = teclado.nextInt();
        int horas = total / 3600;
        int minutos = total % 3600 / 60;
        int segundos = total % 60;
        System.out.println(horas + " h " + minutos + " min " + segundos + " s");
    }
}
`,
      tests: [
        { name: 'Ejemplo del enunciado', stdin: '3725\n', expected: '1 h 2 min 5 s\n' },
        { name: 'Menos de un minuto', stdin: '59\n', expected: '0 h 0 min 59 s\n' },
        { name: 'Casi un día', stdin: '86399\n', expected: '23 h 59 min 59 s\n' },
      ],
    },
    {
      id: 'exam-prog-ut01-p2',
      title: 'Problema 2 · La nota final',
      prompt:
        'Lee el nombre de un alumno (una línea) y después las notas **enteras** de sus tres exámenes. Muestra su nota media con **dos decimales**.\n\nEntrada:\n\n```text\nAda Lovelace\n7 8 10\n```\n\nSalida:\n\n```text\nAda Lovelace: 8,33\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        int c = teclado.nextInt();
        double media = (a + b + c) / 3.0;
        System.out.printf("%s: %.2f%n", nombre, media);
    }
}
`,
      tests: [
        { name: 'Ejemplo del enunciado', stdin: 'Ada Lovelace\n7 8 10\n', expected: 'Ada Lovelace: 8,33\n' },
        { name: 'Media exacta', stdin: 'Linus\n5 5 5\n', expected: 'Linus: 5,00\n' },
        { name: 'Notas en líneas distintas', stdin: 'Grace Hopper\n9\n10\n10\n', expected: 'Grace Hopper: 9,67\n' },
      ],
    },
  ],
};
