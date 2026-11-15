import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tostring-1',
    type: 'code',
    title: 'Un libro que sabe presentarse',
    prompt:
      'Añade a `Libro` el método `toString()` para que devuelva el título, un espacio y el número de páginas entre paréntesis seguido de `p.`\n\n```text\nDune (612 p.)\nTengo: Momo (304 p.)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Libro a = new Libro("Dune", 612);
        Libro b = new Libro("Momo", 304);

        System.out.println(a);
        System.out.println("Tengo: " + b);
    }
}

class Libro {
    private String titulo;
    private int paginas;

    public Libro(String titulo, int paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }

    // Añade aquí toString

}
`,
    hint: '`@Override public String toString() { return titulo + " (" + paginas + " p.)"; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Libro a = new Libro("Dune", 612);
        Libro b = new Libro("Momo", 304);

        System.out.println(a);
        System.out.println("Tengo: " + b);
    }
}

class Libro {
    private String titulo;
    private int paginas;

    public Libro(String titulo, int paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }

    @Override
    public String toString() {
        return titulo + " (" + paginas + " p.)";
    }
}
`,
    require: [{ pattern: 'public\\s+String\\s+toString\\s*\\(\\s*\\)', message: 'Define `public String toString()`.' }],
    tests: [{ name: 'Se imprime con toString', expected: 'Dune (612 p.)\nTengo: Momo (304 p.)\n' }],
  },
  {
    id: 'tostring-2',
    type: 'code',
    title: 'La hora en su formato',
    prompt:
      'Escribe en la clase `Hora` un `toString()` que devuelva la hora con el formato `HH:MM`, siempre con **dos cifras** en cada parte. Usa `String.format`.\n\nEl `main` lee las horas y los minutos.\n\nPara la entrada `9 5`:\n\n```text\nSon las 09:05\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Hora h = new Hora(teclado.nextInt(), teclado.nextInt());

        System.out.println("Son las " + h);
    }
}

class Hora {
    private int horas;
    private int minutos;

    public Hora(int horas, int minutos) {
        this.horas = horas;
        this.minutos = minutos;
    }

    // Añade aquí toString

}
`,
    hint: '`return String.format("%02d:%02d", horas, minutos);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Hora h = new Hora(teclado.nextInt(), teclado.nextInt());

        System.out.println("Son las " + h);
    }
}

class Hora {
    private int horas;
    private int minutos;

    public Hora(int horas, int minutos) {
        this.horas = horas;
        this.minutos = minutos;
    }

    @Override
    public String toString() {
        return String.format("%02d:%02d", horas, minutos);
    }
}
`,
    require: [{ pattern: 'public\\s+String\\s+toString\\s*\\(\\s*\\)', message: 'Define `public String toString()`.' }],
    tests: [
      { name: 'Con ceros delante', stdin: '9 5\n', expected: 'Son las 09:05\n' },
      { name: 'Dos cifras', stdin: '23 59\n', expected: 'Son las 23:59\n' },
      { name: 'Medianoche', stdin: '0 0\n', expected: 'Son las 00:00\n' },
    ],
  },
  {
    id: 'tostring-3',
    type: 'code',
    title: 'Dos fechas iguales',
    prompt:
      'Redefine `equals` en la clase `Fecha`: dos fechas son iguales si coinciden su día, su mes y su año.\n\nEl `main` lee dos fechas (día, mes y año de cada una).\n\nPara la entrada `1 5 2025 1 5 2025`:\n\n```text\ntrue\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Fecha a = new Fecha(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        Fecha b = new Fecha(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

        System.out.println(a.equals(b));
    }
}

class Fecha {
    private int dia;
    private int mes;
    private int anio;

    public Fecha(int dia, int mes, int anio) {
        this.dia = dia;
        this.mes = mes;
        this.anio = anio;
    }

    // Añade aquí equals

}
`,
    hint: 'Sigue los cuatro pasos: mismo objeto, `null` u otra clase, cast `(Fecha) otro` y comparar `dia`, `mes` y `anio`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Fecha a = new Fecha(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        Fecha b = new Fecha(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

        System.out.println(a.equals(b));
    }
}

class Fecha {
    private int dia;
    private int mes;
    private int anio;

    public Fecha(int dia, int mes, int anio) {
        this.dia = dia;
        this.mes = mes;
        this.anio = anio;
    }

    @Override
    public boolean equals(Object otro) {
        if (this == otro) {
            return true;
        }
        if (otro == null || getClass() != otro.getClass()) {
            return false;
        }
        Fecha f = (Fecha) otro;
        return dia == f.dia && mes == f.mes && anio == f.anio;
    }
}
`,
    require: [{ pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Define `public boolean equals(Object otro)`: el parámetro debe ser `Object`.' }],
    tests: [
      { name: 'Iguales', stdin: '1 5 2025 1 5 2025\n', expected: 'true\n' },
      { name: 'Distinto día', stdin: '1 5 2025 2 5 2025\n', expected: 'false\n' },
      { name: 'Distinto mes', stdin: '1 5 2025 1 6 2025\n', expected: 'false\n' },
      { name: 'Distinto año', stdin: '1 5 2025 1 5 2024\n', expected: 'false\n' },
    ],
  },
  {
    id: 'tostring-4',
    type: 'code',
    title: 'La misma persona',
    prompt:
      'En la clase `Persona`, redefine `equals` y `hashCode` de modo que dos personas sean iguales cuando tengan **el mismo DNI**, aunque el nombre sea distinto. Usa `Objects.hash` para el `hashCode`.\n\nEl `main` lee el DNI y el nombre de dos personas.\n\nPara la entrada `111A Ada 111A Augusta`:\n\n```text\ntrue\ntrue\n```',
    starter: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Persona a = new Persona(teclado.next(), teclado.next());
        Persona b = new Persona(teclado.next(), teclado.next());

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Persona {
    private String dni;
    private String nombre;

    public Persona(String dni, String nombre) {
        this.dni = dni;
        this.nombre = nombre;
    }

    // Añade aquí equals y hashCode

}
`,
    hint: 'En `equals`, tras el cast: `return dni.equals(p.dni);`. En `hashCode`: `return Objects.hash(dni);`',
    solution: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Persona a = new Persona(teclado.next(), teclado.next());
        Persona b = new Persona(teclado.next(), teclado.next());

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Persona {
    private String dni;
    private String nombre;

    public Persona(String dni, String nombre) {
        this.dni = dni;
        this.nombre = nombre;
    }

    @Override
    public boolean equals(Object otro) {
        if (this == otro) {
            return true;
        }
        if (otro == null || getClass() != otro.getClass()) {
            return false;
        }
        Persona p = (Persona) otro;
        return dni.equals(p.dni);
    }

    @Override
    public int hashCode() {
        return Objects.hash(dni);
    }
}
`,
    require: [
      { pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Define `public boolean equals(Object otro)`.' },
      { pattern: 'int\\s+hashCode\\s*\\(\\s*\\)', message: 'Define `public int hashCode()`.' },
    ],
    tests: [
      { name: 'Mismo DNI, distinto nombre', stdin: '111A Ada 111A Augusta\n', expected: 'true\ntrue\n' },
      { name: 'Distinto DNI, mismo nombre', stdin: '111A Ada 222B Ada\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'tostring-5',
    type: 'quiz',
    title: '== y equals',
    prompt: 'La clase `Moneda` **no** redefine `equals`. ¿Qué imprime este código?\n\n```java\nMoneda a = new Moneda(2);\nMoneda b = new Moneda(2);\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));\n```',
    options: ['`true` y `true`', '`false` y `true`', '`false` y `false`', 'No compila: `Moneda` no tiene `equals`'],
    answer: 2,
    explanation: 'Sin redefinirlo, `equals` hace lo mismo que `==`: compara referencias, y son dos objetos distintos.',
  },
  {
    id: 'tostring-6',
    type: 'quiz',
    title: 'Para qué sirve @Override',
    prompt: '¿Qué aporta escribir `@Override` encima de `toString()`?',
    options: [
      'Hace que el método se ejecute más rápido',
      'Es obligatorio: sin él, el método no sustituye al heredado',
      'El compilador comprueba que de verdad se redefine un método heredado, y avisa si no',
      'Convierte el método en `static`',
    ],
    answer: 2,
    explanation: 'Es una red de seguridad: si escribes `tostring()` o `equals(Punto p)`, con `@Override` el error aparece al compilar.',
  },
];
