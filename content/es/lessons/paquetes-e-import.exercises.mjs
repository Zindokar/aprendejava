import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'paquetes-1',
    type: 'code',
    title: 'Los import que faltan',
    prompt:
      'Este programa no compila: usa tres clases de la biblioteca sin importarlas. Añade los `import` necesarios (sin cambiar nada más).\n\nPara la entrada `2025 3 1`:\n\n```text\n2025-03-01\nSATURDAY\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate fecha = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        DayOfWeek dia = fecha.getDayOfWeek();

        System.out.println(fecha);
        System.out.println(dia);
    }
}
`,
    hint: '`Scanner` está en `java.util`; `LocalDate` y `DayOfWeek`, en `java.time`.',
    solution: java`
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate fecha = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        DayOfWeek dia = fecha.getDayOfWeek();

        System.out.println(fecha);
        System.out.println(dia);
    }
}
`,
    require: [{ pattern: '\\bimport\\s+java\\.', message: 'Añade las sentencias `import`.' }],
    tests: [
      { name: '1 de marzo de 2025', stdin: '2025 3 1\n', expected: '2025-03-01\nSATURDAY\n' },
      { name: '25 de diciembre de 2025', stdin: '2025 12 25\n', expected: '2025-12-25\nTHURSDAY\n' },
    ],
  },
  {
    id: 'paquetes-2',
    type: 'code',
    title: 'Leer la documentación',
    prompt:
      'Estas son tres líneas de la documentación de `String`:\n\n```text\nString   strip()                 Quita los espacios del principio y del final\nboolean  endsWith(String suffix) Comprueba si el texto termina con ese sufijo\nString   repeat(int count)       Devuelve el texto repetido count veces\n```\n\nEl programa lee una línea. Usando **esos tres métodos**, imprime el texto sin espacios en los extremos, si termina en `.java` y el texto (ya sin espacios) repetido dos veces.\n\nPara la entrada `  Main.java  `:\n\n```text\nMain.java\ntrue\nMain.javaMain.java\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

    }
}
`,
    hint: 'Guarda primero `String limpio = texto.strip();` y trabaja con `limpio`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String limpio = texto.strip();
        System.out.println(limpio);
        System.out.println(limpio.endsWith(".java"));
        System.out.println(limpio.repeat(2));
    }
}
`,
    require: [
      { pattern: '\\.\\s*strip\\s*\\(\\s*\\)', message: 'Usa el método `strip()`.' },
      { pattern: '\\.\\s*endsWith\\s*\\(', message: 'Usa el método `endsWith()`.' },
      { pattern: '\\.\\s*repeat\\s*\\(', message: 'Usa el método `repeat()`.' },
    ],
    tests: [
      { name: 'Un fichero Java', stdin: '  Main.java  \n', expected: 'Main.java\ntrue\nMain.javaMain.java\n' },
      { name: 'Otro fichero', stdin: 'notas.txt\n', expected: 'notas.txt\nfalse\nnotas.txtnotas.txt\n' },
    ],
  },
  {
    id: 'paquetes-3',
    type: 'quiz',
    title: 'El paquete automático',
    prompt: '¿Por qué se puede usar `String` o `Math` sin escribir ningún `import`?',
    options: [
      'Porque son tipos primitivos',
      'Porque están en `java.lang`, que se importa automáticamente',
      'Porque están en el mismo fichero',
      'Porque `import` solo hace falta para los métodos estáticos',
    ],
    answer: 1,
    explanation: '`java.lang` es el único paquete que Java importa en todos los ficheros sin que haya que pedirlo.',
  },
  {
    id: 'paquetes-4',
    type: 'quiz',
    title: 'El asterisco',
    prompt: '¿Qué clases quedan importadas con `import java.time.*;`?',
    options: [
      'Todas las del paquete `java.time` y las de sus subpaquetes, como `java.time.format`',
      'Solo las del paquete `java.time`, sin sus subpaquetes',
      'Todas las clases de Java',
      'Ninguna: el asterisco no es válido',
    ],
    answer: 1,
    explanation: 'El asterisco importa las clases de ese paquete, pero no las de los subpaquetes: `DateTimeFormatter` (de `java.time.format`) habría que importarla aparte.',
  },
  {
    id: 'paquetes-5',
    type: 'quiz',
    title: 'Leer una cabecera',
    prompt: 'En la documentación de `String` aparece esta línea. ¿Cómo se usa el método?\n\n```text\nstatic String   join(CharSequence delimiter, CharSequence... elements)\n```',
    options: ['`texto.join("-")`', '`String.join("-", "a", "b", "c")`', '`new String().join("-")`', '`join.String("-")`'],
    answer: 1,
    explanation: 'La palabra `static` indica que se llama sobre la clase, no sobre un objeto: `String.join(...)`. Devuelve un `String`.',
  },
  {
    id: 'paquetes-6',
    type: 'quiz',
    title: 'cannot find symbol',
    prompt: 'Al compilar aparece `error: cannot find symbol ... class Random`. ¿Cuál es la causa más probable?',
    options: [
      'La clase `Random` no existe en Java 21',
      'Falta `import java.util.Random;` al principio del fichero',
      'Hay que instalar una biblioteca adicional',
      'El nombre debería ir en minúsculas',
    ],
    answer: 1,
    explanation: 'El compilador no sabe a qué clase te refieres porque no está importada ni escrita con su nombre completo.',
  },
];
