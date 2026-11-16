import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'generar-1',
    type: 'code',
    title: 'Un generador de esqueletos',
    prompt:
      'Escribe un generador de código como los de las herramientas de modelado. Lee una clase en notación UML: la primera línea es el nombre; después, atributos (`visibilidad nombre : tipo`) y operaciones (`visibilidad nombre(param : tipo, ...) : tipoRetorno`, o sin `: tipoRetorno` si es `void`). Genera el esqueleto Java con el formato exacto del ejemplo: sangría de 4 espacios, una línea en blanco entre atributos y métodos, cuerpos vacíos `{ }` en los métodos `void` y `{ return null; }`… salvo los tipos numéricos (`int`, `double`) con `{ return 0; }` y `boolean` con `{ return false; }`.\n\nPara la entrada:\n\n```text\nCuenta\n- titular : String\n- saldo : double\n+ ingresar(cantidad : double)\n+ retirar(cantidad : double) : boolean\n+ getTitular() : String\n```\n\nLa salida es:\n\n```text\nclass Cuenta {\n    private String titular;\n    private double saldo;\n\n    public void ingresar(double cantidad) { }\n    public boolean retirar(double cantidad) { return false; }\n    public String getTitular() { return null; }\n}\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String nombre = in.readLine().trim();
        List<String> atributos = new ArrayList<>();
        List<String> metodos = new ArrayList<>();
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.isBlank()) continue;
            if (linea.contains("(")) metodos.add(linea.trim());
            else atributos.add(linea.trim());
        }

        // Genera el código

    }

    static String visibilidad(char c) {
        return switch (c) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
    }
}
`,
    hint: 'Para un método: el tipo de retorno es lo que hay tras el último `)` y los dos puntos (o `void`). Los parámetros, lo que hay entre paréntesis: sepáralos por comas, y cada uno por `:` para invertir nombre y tipo.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String nombre = in.readLine().trim();
        List<String> atributos = new ArrayList<>();
        List<String> metodos = new ArrayList<>();
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.isBlank()) continue;
            if (linea.contains("(")) metodos.add(linea.trim());
            else atributos.add(linea.trim());
        }

        System.out.println("class " + nombre + " {");
        for (String a : atributos) {
            String[] partes = a.substring(1).split(":");
            System.out.println("    " + visibilidad(a.charAt(0)) + partes[1].trim() + " " + partes[0].trim() + ";");
        }
        if (!atributos.isEmpty() && !metodos.isEmpty()) {
            System.out.println();
        }
        for (String m : metodos) {
            int abre = m.indexOf('(');
            int cierra = m.lastIndexOf(')');
            String nombreMetodo = m.substring(1, abre).trim();
            String resto = m.substring(cierra + 1).trim();
            String retorno = resto.startsWith(":") ? resto.substring(1).trim() : "void";

            List<String> params = new ArrayList<>();
            String dentro = m.substring(abre + 1, cierra).trim();
            if (!dentro.isEmpty()) {
                for (String p : dentro.split(",")) {
                    String[] np = p.split(":");
                    params.add(np[1].trim() + " " + np[0].trim());
                }
            }
            String cuerpo = switch (retorno) {
                case "void" -> "{ }";
                case "int", "double", "long", "float" -> "{ return 0; }";
                case "boolean" -> "{ return false; }";
                default -> "{ return null; }";
            };
            System.out.println("    " + visibilidad(m.charAt(0)) + retorno + " " + nombreMetodo + "(" + String.join(", ", params) + ") " + cuerpo);
        }
        System.out.println("}");
    }

    static String visibilidad(char c) {
        return switch (c) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: 'Cuenta\n- titular : String\n- saldo : double\n+ ingresar(cantidad : double)\n+ retirar(cantidad : double) : boolean\n+ getTitular() : String\n',
        expected: 'class Cuenta {\n    private String titular;\n    private double saldo;\n\n    public void ingresar(double cantidad) { }\n    public boolean retirar(double cantidad) { return false; }\n    public String getTitular() { return null; }\n}\n',
      },
      {
        name: 'Varios parámetros',
        stdin: 'Punto\n# x : int\n+ distancia(otro : Punto, escala : double) : double\n~ mover(dx : int, dy : int)\n',
        expected: 'class Punto {\n    protected int x;\n\n    public double distancia(Punto otro, double escala) { return 0; }\n    void mover(int dx, int dy) { }\n}\n',
      },
    ],
  },
  {
    id: 'generar-2',
    type: 'quiz',
    title: 'Multiplicidad y código',
    prompt: 'En el diagrama, `Curso "1" --> "0..*" Alumno` (navegable hacia `Alumno`). ¿Qué atributo tiene `Curso`?',
    options: ['`private Alumno alumno;`', '`private List<Alumno> alumnos;`', '`private Curso curso;`', 'Ninguno'],
    answer: 1,
    explanation: 'La multiplicidad `0..*` en el extremo navegable se implementa con una colección.',
  },
  {
    id: 'generar-3',
    type: 'quiz',
    title: 'Ingeniería directa',
    prompt: '¿Qué es la ingeniería directa (*forward engineering*)?',
    options: [
      'Obtener el diagrama a partir del código',
      'Generar el código a partir del diagrama',
      'Ejecutar el código directamente',
      'Probar el código antes de escribirlo',
    ],
    answer: 1,
    explanation: 'El sentido contrario, del código al diagrama, es la ingeniería inversa.',
  },
  {
    id: 'generar-4',
    type: 'quiz',
    title: 'Qué no se genera',
    prompt: '¿Qué parte del código **no** puede generarse a partir de un diagrama de clases?',
    options: ['Los atributos', 'Las cabeceras de los métodos', 'Las relaciones de herencia', 'La lógica dentro de los métodos'],
    answer: 3,
    explanation: 'El diagrama de clases describe la estructura, no el comportamiento detallado.',
  },
  {
    id: 'generar-5',
    type: 'quiz',
    title: 'Ida y vuelta',
    prompt: '¿Qué problema resuelve la ingeniería de ida y vuelta (*round-trip*)?',
    options: [
      'Que el diagrama y el código se desincronicen cuando se modifica uno de los dos',
      'Que el código sea lento',
      'Que falten pruebas',
      'Que haya conflictos en Git',
    ],
    answer: 0,
    explanation: 'Permite regenerar el código sin perder lo escrito y actualizar el diagrama con los cambios del código.',
  },
  {
    id: 'generar-6',
    type: 'quiz',
    title: 'Composición en código',
    prompt: 'El diagrama indica `Casa *-- Habitacion`. ¿Cómo se refleja en el código?',
    options: [
      '`Casa` recibe las habitaciones ya creadas por parámetro',
      '`Casa` crea sus propias habitaciones (con `new`) y las guarda',
      '`Habitacion` hereda de `Casa`',
      '`Casa` usa `Habitacion` solo como parámetro de un método',
    ],
    answer: 1,
    explanation: 'En la composición, el todo es responsable de crear y destruir sus partes.',
  },
];
