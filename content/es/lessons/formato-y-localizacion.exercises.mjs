import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'formato-1',
    type: 'code',
    title: 'Una tabla alineada',
    prompt:
      'Lee productos con su precio y muéstralos en una tabla: el nombre alineado a la **izquierda** en 10 caracteres y el precio alineado a la **derecha** en 8, con dos decimales. Usa `printf` con anchos (`%-10s` y `%8.2f`).\n\nPara la entrada `3 pan 1,2 aceite 7,95 queso 12`:\n\n```text\npan           1,20\naceite        7,95\nqueso        12,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String nombre = teclado.next();
            double precio = teclado.nextDouble();
            System.out.println(nombre + " " + precio);
        }
    }
}
`,
    hint: '`System.out.printf("%-10s%8.2f%n", nombre, precio);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String nombre = teclado.next();
            double precio = teclado.nextDouble();
            System.out.printf("%-10s%8.2f%n", nombre, precio);
        }
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '3 pan 1,2 aceite 7,95 queso 12\n', expected: 'pan           1,20\naceite        7,95\nqueso        12,00\n' },
      { name: 'Precio grande', stdin: '1 portátil 1499,5\n', expected: 'portátil   1499,50\n' },
    ],
  },
  {
    id: 'formato-2',
    type: 'code',
    title: 'El precio en tres países',
    prompt:
      'Lee un importe y muéstralo como **moneda** con `NumberFormat.getCurrencyInstance` en tres configuraciones: España (`es-ES`), Estados Unidos (`Locale.US`) y Reino Unido (`Locale.UK`), una por línea, precedida del código del `Locale`.\n\nPara la entrada `1234,5`:\n\n```text\nes_ES: 1.234,50 €\nen_US: $1,234.50\nen_GB: £1,234.50\n```',
    starter: java`
import java.text.NumberFormat;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double importe = teclado.nextDouble();
        Locale[] paises = { Locale.of("es", "ES"), Locale.US, Locale.UK };

    }
}
`,
    hint: '`for (Locale l : paises) { System.out.println(l + ": " + NumberFormat.getCurrencyInstance(l).format(importe)); }`',
    solution: java`
import java.text.NumberFormat;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double importe = teclado.nextDouble();
        Locale[] paises = { Locale.of("es", "ES"), Locale.US, Locale.UK };

        for (Locale l : paises) {
            System.out.println(l + ": " + NumberFormat.getCurrencyInstance(l).format(importe));
        }
    }
}
`,
    require: [{ pattern: 'getCurrencyInstance\\s*\\(', message: 'Usa `NumberFormat.getCurrencyInstance`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '1234,5\n', expected: 'es_ES: 1.234,50 €\nen_US: $1,234.50\nen_GB: £1,234.50\n' },
      { name: 'Pequeño', stdin: '0,99\n', expected: 'es_ES: 0,99 €\nen_US: $0.99\nen_GB: £0.99\n' },
    ],
  },
  {
    id: 'formato-3',
    type: 'code',
    title: 'Cambiar el formato de una fecha',
    prompt:
      'Lee una fecha en formato `aaaa-mm-dd` (el estándar ISO, que `LocalDate.parse` entiende sin patrón) y muéstrala en dos formatos con `DateTimeFormatter.ofPattern`:\n\n1. `dd/MM/yyyy`\n2. El día de la semana, el día, el mes en letra y el año, en español: `EEEE d \'de\' MMMM \'de\' yyyy`.\n\nPara la entrada `2025-03-05`:\n\n```text\n05/03/2025\nmiércoles 5 de marzo de 2025\n```',
    starter: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate fecha = LocalDate.parse(teclado.next());

        System.out.println(fecha);
    }
}
`,
    hint: '`DateTimeFormatter.ofPattern("EEEE d \'de\' MMMM \'de\' yyyy", Locale.of("es", "ES"))` y `fecha.format(...)`.',
    solution: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate fecha = LocalDate.parse(teclado.next());

        System.out.println(fecha.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
        System.out.println(fecha.format(DateTimeFormatter.ofPattern("EEEE d 'de' MMMM 'de' yyyy", Locale.of("es", "ES"))));
    }
}
`,
    require: [{ pattern: 'DateTimeFormatter\\s*\\.\\s*ofPattern\\s*\\(', message: 'Usa `DateTimeFormatter.ofPattern`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '2025-03-05\n', expected: '05/03/2025\nmiércoles 5 de marzo de 2025\n' },
      { name: 'Fin de año', stdin: '2024-12-31\n', expected: '31/12/2024\nmartes 31 de diciembre de 2024\n' },
    ],
  },
  {
    id: 'formato-4',
    type: 'code',
    title: 'Guardar con punto, mostrar con coma',
    prompt:
      'El método `aTextoDeFichero(double x)` debe devolver el número con **dos decimales y punto decimal**, sea cual sea la configuración regional, para guardarlo en un fichero. Usa `String.format` con `Locale.ROOT`. El `main` muestra además el número con el formato local.\n\nPara la entrada `3,14159`:\n\n```text\nFichero: 3.14\nPantalla: 3,14\n```',
    starter: java`
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double x = teclado.nextDouble();

        System.out.println("Fichero: " + aTextoDeFichero(x));
        System.out.printf("Pantalla: %.2f%n", x);
    }

    static String aTextoDeFichero(double x) {
        return String.format("%.2f", x);
    }
}
`,
    hint: '`return String.format(Locale.ROOT, "%.2f", x);`',
    solution: java`
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double x = teclado.nextDouble();

        System.out.println("Fichero: " + aTextoDeFichero(x));
        System.out.printf("Pantalla: %.2f%n", x);
    }

    static String aTextoDeFichero(double x) {
        return String.format(Locale.ROOT, "%.2f", x);
    }
}
`,
    require: [{ pattern: 'Locale\\s*\\.\\s*ROOT', message: 'Usa `Locale.ROOT` para el formato del fichero.' }],
    tests: [
      { name: 'Ejemplo', stdin: '3,14159\n', expected: 'Fichero: 3.14\nPantalla: 3,14\n' },
      { name: 'Grande', stdin: '1234,5\n', expected: 'Fichero: 1234.50\nPantalla: 1234,50\n' },
    ],
  },
  {
    id: 'formato-5',
    type: 'quiz',
    title: 'Un especificador',
    prompt: '¿Qué imprime `System.out.printf("[%5d]", 42);`?',
    options: ['`[42]`', '`[   42]`', '`[42   ]`', '`[00042]`'],
    answer: 1,
    explanation: 'Ancho 5 alineado a la derecha: tres espacios y el número. Con `%-5d` iría a la izquierda y con `%05d`, relleno con ceros.',
  },
  {
    id: 'formato-6',
    type: 'quiz',
    title: 'Patrones de fecha',
    prompt: '¿Qué patrón de `DateTimeFormatter` produce `07/03/25` para el 7 de marzo de 2025?',
    options: ['`d/M/yy`', '`dd/MM/yy`', '`dd/mm/yy`', '`DD/MM/YY`'],
    answer: 1,
    explanation: '`dd` y `MM` rellenan con cero y `yy` da el año con dos cifras. Ojo: `mm` en minúscula son los **minutos**.',
  },
];
