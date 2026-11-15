import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'enums-1',
    type: 'code',
    title: 'Los palos de la baraja',
    prompt:
      'Define, debajo de `Main`, un enumerado `Palo` con los valores `OROS`, `COPAS`, `ESPADAS` y `BASTOS`, en ese orden. El `main` los recorre.\n\n```text\nOROS\nCOPAS\nESPADAS\nBASTOS\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (Palo p : Palo.values()) {
            System.out.println(p);
        }
    }
}

// Define aquí el enum Palo
`,
    hint: '`enum Palo { OROS, COPAS, ESPADAS, BASTOS }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        for (Palo p : Palo.values()) {
            System.out.println(p);
        }
    }
}

enum Palo {
    OROS, COPAS, ESPADAS, BASTOS
}
`,
    require: [{ pattern: 'enum\\s+Palo\\b', message: 'Define `enum Palo`.' }],
    tests: [{ name: 'Los cuatro palos en orden', expected: 'OROS\nCOPAS\nESPADAS\nBASTOS\n' }],
  },
  {
    id: 'enums-2',
    type: 'code',
    title: '¿Hay clase?',
    prompt:
      'El `main` lee el nombre de un día (en mayúsculas y sin tilde) y lo convierte en un valor del enum `Dia`. Completa el método `esLaborable(Dia d)` con un `switch`: devuelve `false` para `SABADO` y `DOMINGO` y `true` para el resto.\n\nPara la entrada `MARTES`:\n\n```text\nMARTES: laborable\n```\n\nPara la entrada `DOMINGO`:\n\n```text\nDOMINGO: festivo\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Dia d = Dia.valueOf(teclado.next());

        if (esLaborable(d)) {
            System.out.println(d + ": laborable");
        } else {
            System.out.println(d + ": festivo");
        }
    }

    static boolean esLaborable(Dia d) {
        // Completa con un switch
        return true;
    }
}

enum Dia {
    LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO
}
`,
    hint: '`return switch (d) { case SABADO, DOMINGO -> false; default -> true; };`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Dia d = Dia.valueOf(teclado.next());

        if (esLaborable(d)) {
            System.out.println(d + ": laborable");
        } else {
            System.out.println(d + ": festivo");
        }
    }

    static boolean esLaborable(Dia d) {
        return switch (d) {
            case SABADO, DOMINGO -> false;
            default -> true;
        };
    }
}

enum Dia {
    LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO, DOMINGO
}
`,
    require: [{ pattern: 'switch\\s*\\(', message: 'Usa un `switch` sobre el día.' }],
    tests: [
      { name: 'Martes', stdin: 'MARTES\n', expected: 'MARTES: laborable\n' },
      { name: 'Domingo', stdin: 'DOMINGO\n', expected: 'DOMINGO: festivo\n' },
      { name: 'Sábado', stdin: 'SABADO\n', expected: 'SABADO: festivo\n' },
      { name: 'Viernes', stdin: 'VIERNES\n', expected: 'VIERNES: laborable\n' },
    ],
  },
  {
    id: 'enums-3',
    type: 'code',
    title: 'Monedas con valor',
    prompt:
      'Completa el enum `Moneda` para que cada valor lleve asociados sus **céntimos**: `CINCO` (5), `DIEZ` (10), `VEINTE` (20) y `CINCUENTA` (50). Añade el atributo, el constructor y el método `getCentimos()`.\n\nEl `main` lee cuántas monedas hay y el nombre de cada una, y suma su valor.\n\nPara la entrada `3 DIEZ CINCUENTA CINCO`:\n\n```text\n65 céntimos\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int total = 0;

        for (int i = 0; i < n; i++) {
            Moneda m = Moneda.valueOf(teclado.next());
            total += m.getCentimos();
        }
        System.out.println(total + " céntimos");
    }
}

enum Moneda {
    CINCO, DIEZ, VEINTE, CINCUENTA
}
`,
    hint: '`CINCO(5), DIEZ(10), VEINTE(20), CINCUENTA(50);` y debajo `private final int centimos;`, el constructor `Moneda(int centimos)` y el getter.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int total = 0;

        for (int i = 0; i < n; i++) {
            Moneda m = Moneda.valueOf(teclado.next());
            total += m.getCentimos();
        }
        System.out.println(total + " céntimos");
    }
}

enum Moneda {
    CINCO(5), DIEZ(10), VEINTE(20), CINCUENTA(50);

    private final int centimos;

    Moneda(int centimos) {
        this.centimos = centimos;
    }

    public int getCentimos() {
        return centimos;
    }
}
`,
    require: [{ pattern: 'int\\s+getCentimos\\s*\\(\\s*\\)', message: 'Añade el método `getCentimos()`.' }],
    tests: [
      { name: 'Tres monedas', stdin: '3 DIEZ CINCUENTA CINCO\n', expected: '65 céntimos\n' },
      { name: 'Ninguna', stdin: '0\n', expected: '0 céntimos\n' },
      { name: 'Repetidas', stdin: '4 VEINTE VEINTE VEINTE VEINTE\n', expected: '80 céntimos\n' },
      { name: 'Una de cada', stdin: '4 CINCO DIEZ VEINTE CINCUENTA\n', expected: '85 céntimos\n' },
    ],
  },
  {
    id: 'enums-4',
    type: 'code',
    title: 'Un record con método',
    prompt:
      'Define un **record** `Rectangulo` con dos componentes `double base` y `double altura`, y un método `double area()`.\n\nEl `main` lee la base y la altura de dos rectángulos.\n\nPara la entrada `4 2,5 4 2,5`:\n\n```text\nRectangulo[base=4.0, altura=2.5]\n10,00\ntrue\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Rectangulo a = new Rectangulo(teclado.nextDouble(), teclado.nextDouble());
        Rectangulo b = new Rectangulo(teclado.nextDouble(), teclado.nextDouble());

        System.out.println(a);
        System.out.printf("%.2f%n", a.area());
        System.out.println(a.equals(b));
    }
}

// Define aquí el record Rectangulo
`,
    hint: '`record Rectangulo(double base, double altura) { double area() { return base * altura; } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Rectangulo a = new Rectangulo(teclado.nextDouble(), teclado.nextDouble());
        Rectangulo b = new Rectangulo(teclado.nextDouble(), teclado.nextDouble());

        System.out.println(a);
        System.out.printf("%.2f%n", a.area());
        System.out.println(a.equals(b));
    }
}

record Rectangulo(double base, double altura) {
    double area() {
        return base * altura;
    }
}
`,
    require: [{ pattern: 'record\\s+Rectangulo\\s*\\(', message: 'Define `record Rectangulo(...)`.' }],
    tests: [
      { name: 'Iguales', stdin: '4 2,5 4 2,5\n', expected: 'Rectangulo[base=4.0, altura=2.5]\n10,00\ntrue\n' },
      { name: 'Distintos', stdin: '3 3 3 4\n', expected: 'Rectangulo[base=3.0, altura=3.0]\n9,00\nfalse\n' },
    ],
  },
  {
    id: 'enums-5',
    type: 'quiz',
    title: 'Lo que genera un record',
    prompt: 'Dado `record Alumno(String nombre, int edad) { }` y `Alumno a = new Alumno("Ada", 19);`, ¿cómo se consulta el nombre?',
    options: ['`a.getNombre()`', '`a.nombre()`', '`a.nombre` (es público)', '`Alumno.nombre(a)`'],
    answer: 1,
    explanation: 'Los records generan un método de consulta con el mismo nombre que el componente, sin el prefijo `get`. El atributo es privado.',
  },
  {
    id: 'enums-6',
    type: 'quiz',
    title: 'Por qué un enum',
    prompt: '¿Cuál es la ventaja de representar el estado de un pedido con un `enum Estado` en lugar de con un `String`?',
    options: [
      'Ocupa menos espacio en disco',
      'Permite añadir estados nuevos mientras el programa se ejecuta',
      'El compilador rechaza cualquier valor que no esté en la lista',
      'Los `enum` se pueden comparar con `equals` y los `String` no',
    ],
    answer: 2,
    explanation: 'Un valor mal escrito deja de ser un fallo silencioso al ejecutar y pasa a ser un error de compilación.',
  },
];
