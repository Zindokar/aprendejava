import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'edicion-1',
    type: 'code',
    title: 'Lo que generaría el IDE',
    prompt:
      'Escribe a mano lo que generaría el IDE para la clase `Libro`, con los atributos `isbn` y `titulo`:\n\n- Un constructor con los dos atributos.\n- Los getters `getIsbn()` y `getTitulo()`.\n- `toString()` con el formato que usa IntelliJ: `Libro{isbn=\'...\', titulo=\'...\'}`.\n- `equals` y `hashCode` que usen **solo el ISBN** (dos libros con el mismo ISBN son el mismo libro).\n\nEl `main` lee dos libros (ISBN y título de una palabra).\n\nPara la entrada `978-84 Dune 978-84 Duna`:\n\n```text\nLibro{isbn=\'978-84\', titulo=\'Dune\'}\ntrue\ntrue\n```',
    starter: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Libro a = new Libro(teclado.next(), teclado.next());
        Libro b = new Libro(teclado.next(), teclado.next());

        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Libro {
    private String isbn;
    private String titulo;

    // Escribe aquí lo que generaría el IDE

}
`,
    hint: '`toString`: `return "Libro{isbn=\'" + isbn + "\', titulo=\'" + titulo + "\'}";`. En `equals`, compara solo `isbn`; en `hashCode`, `Objects.hash(isbn)`.',
    solution: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Libro a = new Libro(teclado.next(), teclado.next());
        Libro b = new Libro(teclado.next(), teclado.next());

        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Libro {
    private String isbn;
    private String titulo;

    public Libro(String isbn, String titulo) {
        this.isbn = isbn;
        this.titulo = titulo;
    }

    public String getIsbn() {
        return isbn;
    }

    public String getTitulo() {
        return titulo;
    }

    @Override
    public String toString() {
        return "Libro{isbn='" + isbn + "', titulo='" + titulo + "'}";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Libro libro = (Libro) o;
        return Objects.equals(isbn, libro.isbn);
    }

    @Override
    public int hashCode() {
        return Objects.hash(isbn);
    }
}
`,
    require: [
      { pattern: 'String\\s+getIsbn\\s*\\(', message: 'Añade el getter `getIsbn()`.' },
      { pattern: 'String\\s+getTitulo\\s*\\(', message: 'Añade el getter `getTitulo()`.' },
    ],
    tests: [
      { name: 'Mismo ISBN', stdin: '978-84 Dune 978-84 Duna\n', expected: "Libro{isbn='978-84', titulo='Dune'}\ntrue\ntrue\n" },
      { name: 'Distinto ISBN', stdin: '111 Momo 222 Momo\n', expected: "Libro{isbn='111', titulo='Momo'}\nfalse\nfalse\n" },
    ],
  },
  {
    id: 'edicion-2',
    type: 'code',
    title: 'Convenciones de nombres',
    prompt:
      'Escribe un programa que diga qué tipo de elemento sugiere un identificador según las **convenciones de Java**:\n\n- Todo en mayúsculas, dígitos y guiones bajos, con al menos una letra (`MAX_VALOR`) → `constante`.\n- Empieza por mayúscula y no tiene guiones bajos (`CuentaBancaria`) → `clase`.\n- Empieza por minúscula y no tiene guiones bajos (`calcularMedia`) → `variable o método`.\n- Cualquier otro caso → `no sigue las convenciones`.\n\nUsa expresiones regulares (`matches`).\n\nPara la entrada `4 MAX_VALOR CuentaBancaria calcularMedia mi_variable`:\n\n```text\nMAX_VALOR: constante\nCuentaBancaria: clase\ncalcularMedia: variable o método\nmi_variable: no sigue las convenciones\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String id = teclado.next();

        }
    }
}
`,
    hint: 'Constante: `id.matches("[A-Z0-9_]*[A-Z][A-Z0-9_]*")`. Clase: `id.matches("[A-Z][A-Za-z0-9]*")`. Variable: `id.matches("[a-z][A-Za-z0-9]*")`. Comprueba primero la constante: `MAX` también encaja como clase.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String id = teclado.next();
            String tipo;
            if (id.matches("[A-Z0-9_]*[A-Z][A-Z0-9_]*") && !Character.isDigit(id.charAt(0))) {
                tipo = "constante";
            } else if (id.matches("[A-Z][A-Za-z0-9]*")) {
                tipo = "clase";
            } else if (id.matches("[a-z][A-Za-z0-9]*")) {
                tipo = "variable o método";
            } else {
                tipo = "no sigue las convenciones";
            }
            System.out.println(id + ": " + tipo);
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Usa expresiones regulares con `matches`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 MAX_VALOR CuentaBancaria calcularMedia mi_variable\n', expected: 'MAX_VALOR: constante\nCuentaBancaria: clase\ncalcularMedia: variable o método\nmi_variable: no sigue las convenciones\n' },
      { name: 'Casos límite', stdin: '4 PI X total2 Mi_Clase\n', expected: 'PI: constante\nX: constante\ntotal2: variable o método\nMi_Clase: no sigue las convenciones\n' },
    ],
  },
  {
    id: 'edicion-3',
    type: 'quiz',
    title: 'Plantillas',
    prompt: 'En IntelliJ IDEA, ¿qué genera la plantilla `sout`?',
    options: ['`String out;`', '`System.out.println();`', '`public static void main(String[] args)`', 'Un bucle for'],
    answer: 1,
    explanation: 'Es una de las plantillas más usadas; `psvm` genera el `main` y `fori`, un bucle.',
  },
  {
    id: 'edicion-4',
    type: 'quiz',
    title: 'Navegar',
    prompt: 'Quieres ver todos los sitios del proyecto donde se llama al método `calcularNota`. ¿Qué función del IDE usas?',
    options: ['Ir a la declaración', 'Buscar usos', 'Reformatear el código', 'Generar código'],
    answer: 1,
    explanation: '«Buscar usos» (*Find usages*) lista todas las llamadas, entendiendo el código, no solo el texto.',
  },
  {
    id: 'edicion-5',
    type: 'quiz',
    title: 'Formato común',
    prompt: '¿Por qué conviene que todo el equipo use la misma configuración de formato del código?',
    options: [
      'Porque el programa se ejecuta más rápido',
      'Para que las diferencias en Git muestren solo cambios reales y no espacios o sangrías',
      'Porque si no, no compila',
      'Para ocupar menos espacio en disco',
    ],
    answer: 1,
    explanation: 'Un formato común hace el código uniforme y las revisiones de cambios mucho más claras.',
  },
  {
    id: 'edicion-6',
    type: 'quiz',
    title: 'Código generado',
    prompt: 'El IDE ha generado `equals` usando todos los atributos de `Persona`, incluida la dirección. ¿Qué debes hacer?',
    options: [
      'Nada: el código generado siempre es correcto',
      'Revisarlo y decidir qué atributos identifican de verdad a una persona (por ejemplo, solo el DNI)',
      'Borrarlo: `equals` no hace falta',
      'Convertir todos los atributos en `static`',
    ],
    answer: 1,
    explanation: 'El IDE escribe el código, pero la decisión de diseño es tuya.',
  },
];
