import { java } from '../../_helpers.mjs';

const starter = java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int anio = teclado.nextInt();
        int mes = teclado.nextInt();
        int dia = teclado.nextInt();

    }
}
`;

export default [
  {
    id: 'fechas-1',
    type: 'code',
    title: 'Dentro de cien días',
    prompt:
      'El programa lee un año, un mes y un día. Crea con ellos un `LocalDate` e imprime la fecha y la que será **100 días después**.\n\nPara la entrada `2025 1 1`:\n\n```text\n2025-01-01\n2025-04-11\n```',
    starter,
    hint: '`LocalDate fecha = LocalDate.of(anio, mes, dia);` y después `fecha.plusDays(100)`.',
    solution: java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int anio = teclado.nextInt();
        int mes = teclado.nextInt();
        int dia = teclado.nextInt();
        LocalDate fecha = LocalDate.of(anio, mes, dia);
        System.out.println(fecha);
        System.out.println(fecha.plusDays(100));
    }
}
`,
    require: [
      { pattern: 'LocalDate\\s*\\.\\s*of\\s*\\(', message: 'Crea la fecha con `LocalDate.of`.' },
      { pattern: '\\.\\s*plusDays\\s*\\(', message: 'Suma los días con `plusDays`.' },
    ],
    tests: [
      { name: 'Desde el 1 de enero', stdin: '2025 1 1\n', expected: '2025-01-01\n2025-04-11\n' },
      { name: 'Cambio de año', stdin: '2024 12 1\n', expected: '2024-12-01\n2025-03-11\n' },
      { name: 'Año bisiesto', stdin: '2024 1 1\n', expected: '2024-01-01\n2024-04-10\n' },
    ],
  },
  {
    id: 'fechas-2',
    type: 'code',
    title: 'Datos de una fecha',
    prompt:
      'Lee un año, un mes y un día e imprime el **día de la semana** (tal como lo devuelve `getDayOfWeek()`), el **número de día dentro del año** y si el año es **bisiesto**.\n\nPara la entrada `2024 2 29`:\n\n```text\nTHURSDAY\n60\ntrue\n```',
    starter,
    hint: 'Los métodos son `getDayOfWeek()`, `getDayOfYear()` e `isLeapYear()`.',
    solution: java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int anio = teclado.nextInt();
        int mes = teclado.nextInt();
        int dia = teclado.nextInt();
        LocalDate fecha = LocalDate.of(anio, mes, dia);
        System.out.println(fecha.getDayOfWeek());
        System.out.println(fecha.getDayOfYear());
        System.out.println(fecha.isLeapYear());
    }
}
`,
    require: [{ pattern: 'LocalDate\\s*\\.\\s*of\\s*\\(', message: 'Crea la fecha con `LocalDate.of`.' }],
    tests: [
      { name: '29 de febrero de 2024', stdin: '2024 2 29\n', expected: 'THURSDAY\n60\ntrue\n' },
      { name: '1 de enero de 2025', stdin: '2025 1 1\n', expected: 'WEDNESDAY\n1\nfalse\n' },
      { name: '31 de diciembre de 2023', stdin: '2023 12 31\n', expected: 'SUNDAY\n365\nfalse\n' },
    ],
  },
  {
    id: 'fechas-3',
    type: 'code',
    title: 'Días que faltan',
    prompt:
      'Lee dos fechas (año, mes y día de cada una): la de hoy y la de un examen. Si el examen es posterior, imprime cuántos días faltan; si es el mismo día, `El examen es hoy`; y si ya pasó, `El examen ya ha pasado`.\n\nPara la entrada `2025 5 1 2025 6 15`:\n\n```text\nFaltan 45 días\n```',
    starter: java`
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate hoy = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate examen = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

    }
}
`,
    hint: '`long dias = ChronoUnit.DAYS.between(hoy, examen);` da un número positivo, cero o negativo.',
    solution: java`
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate hoy = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate examen = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        long dias = ChronoUnit.DAYS.between(hoy, examen);
        if (dias > 0) {
            System.out.println("Faltan " + dias + " días");
        } else if (dias == 0) {
            System.out.println("El examen es hoy");
        } else {
            System.out.println("El examen ya ha pasado");
        }
    }
}
`,
    tests: [
      { name: 'Faltan 45 días', stdin: '2025 5 1 2025 6 15\n', expected: 'Faltan 45 días\n' },
      { name: 'Es hoy', stdin: '2025 6 15 2025 6 15\n', expected: 'El examen es hoy\n' },
      { name: 'Ya pasó', stdin: '2025 6 16 2025 6 15\n', expected: 'El examen ya ha pasado\n' },
      { name: 'De un año a otro', stdin: '2024 12 25 2025 1 1\n', expected: 'Faltan 7 días\n' },
    ],
  },
  {
    id: 'fechas-4',
    type: 'code',
    title: 'Fecha a la española',
    prompt:
      'Lee una fecha escrita como `día/mes/año` (por ejemplo `05/03/2025`), conviértela en un `LocalDate` con un `DateTimeFormatter` y muestra, en ese mismo formato, la fecha **una semana después**.\n\nPara la entrada `28/02/2025`:\n\n```text\n07/03/2025\n```',
    starter: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();

    }
}
`,
    hint: 'El patrón es `"dd/MM/yyyy"`. Lee con `LocalDate.parse(texto, formato)` y escribe con `fecha.plusWeeks(1).format(formato)`.',
    solution: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        DateTimeFormatter formato = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        LocalDate fecha = LocalDate.parse(texto, formato);
        System.out.println(fecha.plusWeeks(1).format(formato));
    }
}
`,
    require: [{ pattern: 'DateTimeFormatter\\s*\\.\\s*ofPattern', message: 'Usa `DateTimeFormatter.ofPattern`.' }],
    tests: [
      { name: 'Cambio de mes', stdin: '28/02/2025\n', expected: '07/03/2025\n' },
      { name: 'Cambio de año', stdin: '29/12/2025\n', expected: '05/01/2026\n' },
      { name: 'Dentro del mes', stdin: '01/06/2025\n', expected: '08/06/2025\n' },
    ],
  },
  {
    id: 'fechas-5',
    type: 'quiz',
    title: 'Fechas inmutables',
    prompt:
      '¿Qué imprime este código?\n\n```java\nLocalDate fecha = LocalDate.of(2025, 1, 10);\nfecha.plusDays(5);\nSystem.out.println(fecha);\n```',
    options: ['`2025-01-15`', '`2025-01-10`', '`2025-01-05`', 'No compila'],
    answer: 1,
    explanation: 'Los objetos de `java.time` son inmutables: `plusDays` devuelve una fecha nueva, que aquí no se guarda. `fecha` sigue igual.',
  },
  {
    id: 'fechas-6',
    type: 'quiz',
    title: 'Fin de mes',
    prompt: '¿Qué fecha devuelve `LocalDate.of(2025, 1, 31).plusMonths(1)`?',
    options: ['`2025-02-31`', '`2025-03-03`', '`2025-02-28`', 'Lanza una excepción'],
    answer: 2,
    explanation: 'Febrero de 2025 tiene 28 días. `plusMonths` ajusta al último día válido del mes en lugar de fallar o saltar a marzo.',
  },
];
