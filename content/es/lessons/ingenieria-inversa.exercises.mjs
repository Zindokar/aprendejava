import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'inversa-1',
    type: 'code',
    title: 'Del código a UML',
    prompt:
      'Escribe una herramienta de ingeniería inversa sencilla: lee el código de **una** clase Java (una declaración por línea) y genera su notación UML:\n\n- La línea `class Nombre` (con o sin `public`, y con `extends`/`implements` opcionales) da el nombre de la clase, que se muestra en la primera línea. Las relaciones se muestran **al final**: si hereda, `Padre <|-- Nombre`; si implementa una interfaz, `Interfaz <|.. Nombre`.\n- Cada atributo (línea terminada en `;` sin paréntesis) se muestra como `visibilidad nombre : tipo`.\n- Cada método (línea con `(` que termina en `{`) se muestra como `visibilidad nombre() : tipo` (sin parámetros, para simplificar).\n\nVisibilidades: `public` `+`, `private` `-`, `protected` `#`, nada `~`. Ignora `static`, `final` y los valores iniciales. El resto de líneas (llaves, cuerpos de métodos) se ignoran.\n\nPara la entrada:\n\n```text\npublic class Coche extends Vehiculo implements Comparable {\n    private int plazas;\n    protected final String marca = "Seat";\n    public double impuesto() {\n        return 100;\n    }\n    boolean esGrande() {\n        return plazas > 5;\n    }\n}\n```\n\nLa salida es:\n\n```text\nCoche\n- plazas : int\n# marca : String\n+ impuesto() : double\n~ esGrande() : boolean\nVehiculo <|-- Coche\nComparable <|.. Coche\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Para cada línea, quita los modificadores (`public`, `private`, `protected`, `static`, `final`) después de anotar la visibilidad. En un atributo, corta en `=` o en `;`: quedan el tipo y el nombre. En un método, lo que hay antes de `(` son el tipo y el nombre. Ignora las líneas que empiecen por `return`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> relaciones = new ArrayList<>();
        String nombreClase = null;

        String linea;
        while ((linea = in.readLine()) != null) {
            String l = linea.trim();
            if (l.isEmpty() || l.equals("{") || l.equals("}") || l.startsWith("return")) continue;

            String vis = "~";
            List<String> palabras = new ArrayList<>(List.of(l.split("\\s+")));
            if (palabras.remove("public")) vis = "+";
            if (palabras.remove("private")) vis = "-";
            if (palabras.remove("protected")) vis = "#";
            palabras.remove("static");
            palabras.remove("final");
            palabras.remove("abstract");

            if (palabras.get(0).equals("class")) {
                nombreClase = palabras.get(1);
                System.out.println(nombreClase);
                for (int i = 2; i < palabras.size() - 1; i++) {
                    if (palabras.get(i).equals("extends")) relaciones.add(palabras.get(i + 1) + " <|-- " + nombreClase);
                    if (palabras.get(i).equals("implements")) relaciones.add(palabras.get(i + 1) + " <|.. " + nombreClase);
                }
            } else if (l.contains("(") && l.endsWith("{")) {
                String cabecera = String.join(" ", palabras);
                String[] tipoNombre = cabecera.substring(0, cabecera.indexOf('(')).trim().split("\\s+");
                System.out.println(vis + " " + tipoNombre[1] + "() : " + tipoNombre[0]);
            } else if (l.endsWith(";") && !l.contains("(")) {
                String decl = String.join(" ", palabras);
                int corte = decl.contains("=") ? decl.indexOf('=') : decl.indexOf(';');
                String[] tipoNombre = decl.substring(0, corte).trim().split("\\s+");
                System.out.println(vis + " " + tipoNombre[1] + " : " + tipoNombre[0]);
            }
        }
        relaciones.forEach(System.out::println);
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: 'public class Coche extends Vehiculo implements Comparable {\n    private int plazas;\n    protected final String marca = "Seat";\n    public double impuesto() {\n        return 100;\n    }\n    boolean esGrande() {\n        return plazas > 5;\n    }\n}\n',
        expected: 'Coche\n- plazas : int\n# marca : String\n+ impuesto() : double\n~ esGrande() : boolean\nVehiculo <|-- Coche\nComparable <|.. Coche\n',
      },
      {
        name: 'Sin herencia, con estáticos',
        stdin: 'class Contador {\n    private static int total = 0;\n    public static int getTotal() {\n        return total;\n    }\n}\n',
        expected: 'Contador\n- total : int\n+ getTotal() : int\n',
      },
    ],
  },
  {
    id: 'inversa-2',
    type: 'quiz',
    title: 'Ingeniería inversa',
    prompt: '¿Qué es la ingeniería inversa aplicada a los diagramas de clases?',
    options: [
      'Generar el código a partir del diagrama',
      'Obtener el diagrama a partir del código existente',
      'Ejecutar el código hacia atrás',
      'Probar el código con pruebas de caja negra',
    ],
    answer: 1,
    explanation: 'Sirve para entender y documentar sistemas que ya existen.',
  },
  {
    id: 'inversa-3',
    type: 'quiz',
    title: 'Del atributo a la relación',
    prompt: 'Una clase `Biblioteca` tiene el atributo `private List<Libro> libros;`. ¿Qué se dibuja en el diagrama?',
    options: [
      'Una herencia de `Biblioteca` a `Libro`',
      'Una asociación (o agregación) de `Biblioteca` hacia `Libro` con multiplicidad `*`',
      'Una dependencia',
      'Nada: las listas no se representan',
    ],
    answer: 1,
    explanation: 'Un atributo de tipo colección de otra clase del sistema es una relación con multiplicidad múltiple.',
  },
  {
    id: 'inversa-4',
    type: 'quiz',
    title: 'Lo que el código no dice',
    prompt: '¿Qué información suele ser difícil de deducir solo a partir del código?',
    options: [
      'El nombre de las clases',
      'Si una relación todo-parte es agregación o composición',
      'Los tipos de los atributos',
      'Qué clase hereda de cuál',
    ],
    answer: 1,
    explanation: 'Depende de si la parte puede vivir sin el todo, algo que el código muchas veces no refleja claramente.',
  },
  {
    id: 'inversa-5',
    type: 'quiz',
    title: 'Reflexión',
    prompt: '¿Qué permite la reflexión de Java (`java.lang.reflect`)?',
    options: [
      'Que un programa examine sus propias clases, atributos y métodos en tiempo de ejecución',
      'Que el programa se ejecute más rápido',
      'Compilar código en tiempo de ejecución',
      'Dibujar diagramas UML',
    ],
    answer: 0,
    explanation: 'La usan herramientas de ingeniería inversa, frameworks y el propio JUnit para encontrar los métodos `@Test`.',
  },
  {
    id: 'inversa-6',
    type: 'quiz',
    title: 'Diagramas generados',
    prompt: 'Una herramienta genera automáticamente el diagrama de un proyecto de 300 clases. ¿Qué conviene hacer?',
    options: [
      'Imprimirlo tal cual',
      'Filtrar: quedarse con las clases importantes, ocultar getters y setters y agrupar por paquetes',
      'Borrar clases del proyecto para que quepa',
      'Nada: un diagrama completo siempre es mejor',
    ],
    answer: 1,
    explanation: 'Un diagrama sirve para comunicar; con 300 clases y todos sus métodos no se lee.',
  },
];
