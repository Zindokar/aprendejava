import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'uml-atrib-1',
    type: 'code',
    title: 'De UML a Java',
    prompt:
      'Escribe un traductor de atributos UML a declaraciones Java. Cada línea de la entrada tiene la forma `visibilidad nombre : tipo`, y opcionalmente ` = valor` al final. Traduce la visibilidad (`+` public, `-` private, `#` protected, `~` sin modificador) y escribe la declaración Java terminada en `;`.\n\nPara la entrada:\n\n```text\n- nombre : String\n+ MAXIMO : int = 30\n# saldo : double = 0\n~ activo : boolean\n```\n\nLa salida es:\n\n```text\nprivate String nombre;\npublic int MAXIMO = 30;\nprotected double saldo = 0;\nboolean activo;\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.isBlank()) continue;
            System.out.println(traducir(linea.trim()));
        }
    }

    static String traducir(String uml) {
        // Completa
        return uml;
    }
}
`,
    hint: 'El primer carácter es la visibilidad. Separa el resto por `=`: la parte izquierda tiene `nombre : tipo` (sepárala por `:` y haz `trim`) y la derecha, si existe, el valor.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.isBlank()) continue;
            System.out.println(traducir(linea.trim()));
        }
    }

    static String traducir(String uml) {
        String modificador = switch (uml.charAt(0)) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
        String[] valor = uml.substring(1).split("=", 2);
        String[] nombreTipo = valor[0].split(":");
        String nombre = nombreTipo[0].trim();
        String tipo = nombreTipo[1].trim();
        String inicial = valor.length > 1 ? " = " + valor[1].trim() : "";
        return modificador + tipo + " " + nombre + inicial + ";";
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '- nombre : String\n+ MAXIMO : int = 30\n# saldo : double = 0\n~ activo : boolean\n', expected: 'private String nombre;\npublic int MAXIMO = 30;\nprotected double saldo = 0;\nboolean activo;\n' },
      { name: 'Sin espacios', stdin: '-notas:double[]\n+saludo:String="hola"\n', expected: 'private double[] notas;\npublic String saludo = "hola";\n' },
    ],
  },
  {
    id: 'uml-atrib-2',
    type: 'code',
    title: 'Implementar una clase del diagrama',
    prompt:
      'Implementa en Java la clase `Producto` según este diagrama, escrito en PlantUML:\n\n```plantuml\nclass Producto {\n  - codigo : String {readOnly}\n  - precio : double\n  - {static} creados : int = 0\n  + Producto(codigo : String, precio : double)\n  + getCodigo() : String\n  + getPrecio() : double\n  + subirPrecio(porcentaje : double)\n  + {static} getCreados() : int\n}\n```\n\n`subirPrecio(10)` sube un 10 %. El `main` ya está escrito.\n\nPara la entrada `A1 50 B2 20`:\n\n```text\nA1: 55,00\nCreados: 2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Producto a = new Producto(teclado.next(), teclado.nextDouble());
        Producto b = new Producto(teclado.next(), teclado.nextDouble());
        a.subirPrecio(10);
        System.out.printf("%s: %.2f%n", a.getCodigo(), a.getPrecio());
        System.out.println("Creados: " + Producto.getCreados());
    }
}

// Implementa aquí la clase Producto
`,
    hint: '`{readOnly}` se traduce por `final`; lo marcado como estático, por `static`. `subirPrecio` no devuelve nada: `void`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Producto a = new Producto(teclado.next(), teclado.nextDouble());
        Producto b = new Producto(teclado.next(), teclado.nextDouble());
        a.subirPrecio(10);
        System.out.printf("%s: %.2f%n", a.getCodigo(), a.getPrecio());
        System.out.println("Creados: " + Producto.getCreados());
    }
}

class Producto {
    private final String codigo;
    private double precio;
    private static int creados = 0;

    public Producto(String codigo, double precio) {
        this.codigo = codigo;
        this.precio = precio;
        creados++;
    }

    public String getCodigo() {
        return codigo;
    }

    public double getPrecio() {
        return precio;
    }

    public void subirPrecio(double porcentaje) {
        precio = precio * (1 + porcentaje / 100);
    }

    public static int getCreados() {
        return creados;
    }
}
`,
    require: [
      { pattern: 'private\\s+final\\s+String\\s+codigo', message: '`codigo` es privado y `{readOnly}`: `private final String codigo`.' },
      { pattern: 'private\\s+static\\s+int\\s+creados', message: '`creados` es privado y estático.' },
      { pattern: 'public\\s+void\\s+subirPrecio\\s*\\(\\s*double\\s+porcentaje\\s*\\)', message: 'Declara `public void subirPrecio(double porcentaje)`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: 'A1 50 B2 20\n', expected: 'A1: 55,00\nCreados: 2\n' },
      { name: 'Otro', stdin: 'X 200 Y 1\n', expected: 'X: 220,00\nCreados: 2\n' },
    ],
  },
  {
    id: 'uml-atrib-3',
    type: 'quiz',
    title: 'Visibilidad',
    prompt: '¿Qué símbolo UML corresponde a `protected`?',
    options: ['`+`', '`-`', '`#`', '`~`'],
    answer: 2,
    explanation: '`+` público, `-` privado, `#` protegido y `~` de paquete.',
  },
  {
    id: 'uml-atrib-4',
    type: 'quiz',
    title: 'Multiplicidad',
    prompt: 'Un atributo `telefonos : String [1..3]`. ¿Qué indica?',
    options: ['Que el texto tiene entre 1 y 3 caracteres', 'Que hay entre uno y tres teléfonos', 'Que el atributo es opcional', 'Que hay tres atributos'],
    answer: 1,
    explanation: 'La multiplicidad indica cuántos valores tiene el atributo; en Java, una colección o un array.',
  },
  {
    id: 'uml-atrib-5',
    type: 'quiz',
    title: 'Operaciones',
    prompt: '¿Qué cabecera Java corresponde a `+ calcular(base : int, altura : int) : double`?',
    options: [
      '`public calcular(int base, int altura) double`',
      '`public double calcular(int base, int altura)`',
      '`private double calcular(base int, altura int)`',
      '`public void calcular(int base, int altura)`',
    ],
    answer: 1,
    explanation: 'En Java el tipo de retorno va antes del nombre y el tipo de cada parámetro, antes de su nombre.',
  },
  {
    id: 'uml-atrib-6',
    type: 'quiz',
    title: 'Estáticos',
    prompt: '¿Cómo se representa en UML un atributo o una operación estática?',
    options: ['En cursiva', 'Subrayado', 'Entre corchetes', 'Con el símbolo `$`'],
    answer: 1,
    explanation: 'El subrayado indica un miembro de clase (`static`). La cursiva indica abstracto.',
  },
];
