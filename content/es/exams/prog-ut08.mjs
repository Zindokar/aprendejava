import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT8 · Control de excepciones',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué imprime este código?\n\n```java\ntry {\n    System.out.print("1");\n    Integer.parseInt("dos");\n    System.out.print("2");\n} catch (NumberFormatException e) {\n    System.out.print("3");\n}\nSystem.out.print("4");\n```',
      options: ['`1234`', '`134`', '`13`', '`124`'],
      answer: 1,
      explanation: 'Tras la excepción se salta el resto del `try`, se ejecuta el `catch` y el programa continúa.',
    },
    {
      id: 'q2',
      prompt: '¿Cuándo se ejecuta el bloque `finally`?',
      options: [
        'Solo si se produce una excepción',
        'Solo si no se produce ninguna excepción',
        'Siempre, tanto si hay excepción como si no, e incluso si hay un `return`',
        'Solo si la excepción no se captura',
      ],
      answer: 2,
      explanation: 'Por eso es el sitio para el código de limpieza.',
    },
    {
      id: 'q3',
      prompt: '¿Por qué no compila este código?\n\n```java\ntry {\n    int x = 10 / 0;\n} catch (RuntimeException e) {\n    System.out.println("A");\n} catch (ArithmeticException e) {\n    System.out.println("B");\n}\n```',
      options: [
        'Porque `10 / 0` no compila',
        'Porque el segundo `catch` es inalcanzable: `ArithmeticException` ya la captura el primero',
        'Porque no se pueden poner dos `catch` seguidos',
        'Porque falta un `finally`',
      ],
      answer: 1,
      explanation: 'Los tipos más concretos deben ir antes que sus superclases.',
    },
    {
      id: 'q4',
      prompt: '¿Cuál de estas excepciones es **unchecked**?',
      options: ['`IOException`', '`InterruptedException`', '`IllegalArgumentException`', '`FileNotFoundException`'],
      answer: 2,
      explanation: '`IllegalArgumentException` hereda de `RuntimeException`.',
    },
    {
      id: 'q5',
      prompt: 'Un método llama a otro que puede lanzar una excepción **checked**. ¿Qué exige el compilador?',
      options: [
        'Nada',
        'Capturarla con `try-catch` o declararla con `throws`',
        'Capturarla siempre con `catch (Exception e)`',
        'Declarar el método como `static`',
      ],
      answer: 1,
      explanation: 'Con las checked hay que elegir: tratarla o pasarla a quien llama.',
    },
    {
      id: 'q6',
      prompt: '¿Qué diferencia hay entre `throw` y `throws`?',
      options: [
        'Ninguna, son sinónimos',
        '`throw` lanza una excepción; `throws` declara en la cabecera que un método puede lanzarla',
        '`throws` lanza una excepción; `throw` la captura',
        '`throw` es para unchecked y `throws` para checked',
      ],
      answer: 1,
      explanation: '`throw new X()` es una sentencia; `throws X` forma parte de la cabecera.',
    },
    {
      id: 'q7',
      prompt: 'En una traza, ¿qué indica la primera línea que empieza por `at`?',
      options: ['Dónde empezó el programa', 'El método y la línea donde se produjo la excepción', 'Dónde se capturó la excepción', 'El último método que terminó bien'],
      answer: 1,
      explanation: 'La traza se lee de arriba abajo: primero dónde se produjo, después la cadena de llamadas.',
    },
    {
      id: 'q8',
      prompt: '¿Qué debe hacer una clase para ser una excepción checked propia?',
      options: ['Heredar de `RuntimeException`', 'Heredar de `Exception` (y no de `RuntimeException`)', 'Implementar `AutoCloseable`', 'Heredar de `Error`'],
      answer: 1,
      explanation: 'Las subclases de `Exception` son checked, salvo las de la rama `RuntimeException`.',
    },
    {
      id: 'q9',
      prompt: '¿Qué ocurre con el recurso `r` si dentro de `try (Recurso r = new Recurso()) { ... }` se lanza una excepción?',
      options: ['Queda abierto', 'Se cierra automáticamente antes de pasar al `catch`', 'Se cierra solo si hay un `finally`', 'El programa no compila'],
      answer: 1,
      explanation: 'try-with-resources garantiza que `close()` se ejecuta siempre.',
    },
    {
      id: 'q10',
      prompt: '¿Qué es mejor hacer para evitar un `ArrayIndexOutOfBoundsException` cuando el índice lo calcula tu propio código?',
      options: [
        'Capturarla con `catch` y no hacer nada',
        'Comprobar el índice con un `if` (o corregir el cálculo)',
        'Declarar `throws ArrayIndexOutOfBoundsException`',
        'Usar un array más grande por si acaso',
      ],
      answer: 1,
      explanation: 'Las unchecked suelen ser errores de programación: se corrigen, no se esconden.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut08-p1',
      type: 'code',
      title: 'La calculadora robusta',
      prompt:
        'El programa lee operaciones con el formato `número operador número` (operador `+`, `-`, `*` o `/`), una por línea, y muestra el resultado entero de cada una. No debe detenerse nunca:\n\n- Si alguno de los números no es un entero, muestra `Error: número no válido`.\n- Si se divide entre 0, muestra `Error: división entre cero`.\n- Si el operador no es uno de los cuatro, el método `calcular` debe **lanzar** una `IllegalArgumentException` con el mensaje `operador desconocido`, y el `main` muestra `Error: ` seguido del mensaje.\n\nEl `main` lee cuántas operaciones hay.\n\nPara la entrada:\n\n```text\n4\n7 * 6\n8 / 0\nx + 1\n5 % 2\n```\n\nLa salida es:\n\n```text\n42\nError: división entre cero\nError: número no válido\nError: operador desconocido\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] partes = teclado.nextLine().trim().split(" ");
            // Completa: convierte, calcula y trata los errores
        }
    }

    static int calcular(int a, String op, int b) {
        // Completa
        return 0;
    }
}
`,
      hint: 'En `calcular`, un `switch` con un `default -> throw new IllegalArgumentException("operador desconocido");`. En `main`, un `try` con tres `catch`: `NumberFormatException`, `ArithmeticException` e `IllegalArgumentException` (en ese orden: `NumberFormatException` es subclase de `IllegalArgumentException`).',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] partes = teclado.nextLine().trim().split(" ");
            try {
                int a = Integer.parseInt(partes[0]);
                int b = Integer.parseInt(partes[2]);
                System.out.println(calcular(a, partes[1], b));
            } catch (NumberFormatException e) {
                System.out.println("Error: número no válido");
            } catch (ArithmeticException e) {
                System.out.println("Error: división entre cero");
            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }

    static int calcular(int a, String op, int b) {
        return switch (op) {
            case "+" -> a + b;
            case "-" -> a - b;
            case "*" -> a * b;
            case "/" -> a / b;
            default -> throw new IllegalArgumentException("operador desconocido");
        };
    }
}
`,
      require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException', message: '`calcular` debe lanzar `IllegalArgumentException` si el operador no es válido.' }],
      tests: [
        { name: 'Ejemplo', stdin: '4\n7 * 6\n8 / 0\nx + 1\n5 % 2\n', expected: '42\nError: división entre cero\nError: número no válido\nError: operador desconocido\n' },
        { name: 'Todo correcto', stdin: '3\n10 - 15\n9 / 2\n-3 + 3\n', expected: '-5\n4\n0\n' },
        { name: 'Segundo número mal', stdin: '2\n4 + 2.5\n1 ^ 1\n', expected: 'Error: número no válido\nError: operador desconocido\n' },
      ],
    },
    {
      id: 'exam-prog-ut08-p2',
      type: 'code',
      title: 'Matrícula con excepción propia',
      prompt:
        'Crea la excepción **checked** `PlazasAgotadasException`, que guarda el nombre del **curso** (con su getter `getCurso()`) y pasa a la superclase el mensaje `No quedan plazas en ` seguido del curso.\n\nDespués completa el método `matricular` de la clase `Curso`: si ya no quedan plazas, lanza la excepción; si quedan, resta una.\n\nEl `main` lee el nombre del curso, el número de plazas y cuántos alumnos intentan matricularse. Muestra cada matrícula y, cuando se agotan, el mensaje y el nombre del curso por separado, y deja de matricular.\n\nPara la entrada `DAM 2 4`:\n\n```text\nAlumno 1 matriculado\nAlumno 2 matriculado\nNo quedan plazas en DAM\nCurso completo: DAM\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Curso curso = new Curso(teclado.next(), teclado.nextInt());
        int alumnos = teclado.nextInt();

        try {
            for (int i = 1; i <= alumnos; i++) {
                curso.matricular();
                System.out.println("Alumno " + i + " matriculado");
            }
        } catch (PlazasAgotadasException e) {
            System.out.println(e.getMessage());
            System.out.println("Curso completo: " + e.getCurso());
        }
    }
}

// Escribe aquí PlazasAgotadasException

class Curso {
    private String nombre;
    private int plazas;

    Curso(String nombre, int plazas) {
        this.nombre = nombre;
        this.plazas = plazas;
    }

    void matricular() throws PlazasAgotadasException {
        // Completa
    }
}
`,
      hint: 'La excepción: `class PlazasAgotadasException extends Exception` con un atributo `curso` y un constructor que llame a `super("No quedan plazas en " + curso)`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Curso curso = new Curso(teclado.next(), teclado.nextInt());
        int alumnos = teclado.nextInt();

        try {
            for (int i = 1; i <= alumnos; i++) {
                curso.matricular();
                System.out.println("Alumno " + i + " matriculado");
            }
        } catch (PlazasAgotadasException e) {
            System.out.println(e.getMessage());
            System.out.println("Curso completo: " + e.getCurso());
        }
    }
}

class PlazasAgotadasException extends Exception {
    private final String curso;

    PlazasAgotadasException(String curso) {
        super("No quedan plazas en " + curso);
        this.curso = curso;
    }

    String getCurso() {
        return curso;
    }
}

class Curso {
    private String nombre;
    private int plazas;

    Curso(String nombre, int plazas) {
        this.nombre = nombre;
        this.plazas = plazas;
    }

    void matricular() throws PlazasAgotadasException {
        if (plazas == 0) {
            throw new PlazasAgotadasException(nombre);
        }
        plazas--;
    }
}
`,
      require: [
        { pattern: 'class\\s+PlazasAgotadasException\\s+extends\\s+Exception\\b', message: '`PlazasAgotadasException` debe heredar de `Exception`.' },
        { pattern: 'throw\\s+new\\s+PlazasAgotadasException', message: 'Lanza `PlazasAgotadasException` en `matricular`.' },
      ],
      tests: [
        { name: 'Ejemplo', stdin: 'DAM 2 4\n', expected: 'Alumno 1 matriculado\nAlumno 2 matriculado\nNo quedan plazas en DAM\nCurso completo: DAM\n' },
        { name: 'Sobran plazas', stdin: 'DAW 30 2\n', expected: 'Alumno 1 matriculado\nAlumno 2 matriculado\n' },
        { name: 'Sin plazas', stdin: 'ASIR 0 1\n', expected: 'No quedan plazas en ASIR\nCurso completo: ASIR\n' },
      ],
    },
  ],
};
