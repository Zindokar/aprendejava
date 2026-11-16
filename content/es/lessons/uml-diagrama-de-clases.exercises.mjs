import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'uml-1',
    type: 'code',
    title: 'Dibujar una clase',
    prompt:
      'Escribe un programa que dibuje en texto la caja UML de una clase. La entrada tiene el nombre de la clase en la primera línea, después los atributos, una línea `--` y después las operaciones. La caja tiene el **ancho** de la línea más larga más 4 (dos de borde y un espacio a cada lado); el nombre va **centrado** (si sobra un espacio, a la derecha) y el resto alineado a la izquierda. Usa `+`, `-` y `|` para los bordes.\n\nPara la entrada:\n\n```text\nCuenta\n- saldo: double\n--\n+ getSaldo(): double\n```\n\nLa salida es:\n\n```text\n+----------------------+\n|        Cuenta        |\n+----------------------+\n| - saldo: double      |\n+----------------------+\n| + getSaldo(): double |\n+----------------------+\n```',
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
        List<String> operaciones = new ArrayList<>();
        List<String> actual = atributos;
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.trim().equals("--")) {
                actual = operaciones;
            } else if (!linea.isBlank()) {
                actual.add(linea.trim());
            }
        }

        // Dibuja la caja

    }
}
`,
    hint: 'Calcula `ancho` como la longitud máxima de todas las líneas (nombre incluido). El borde es `"+" + "-".repeat(ancho + 2) + "+"`. Para centrar: `izquierda = (ancho - nombre.length()) / 2` espacios y el resto a la derecha. Para alinear a la izquierda: `String.format("| %-" + ancho + "s |", texto)`.',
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
        List<String> operaciones = new ArrayList<>();
        List<String> actual = atributos;
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.trim().equals("--")) {
                actual = operaciones;
            } else if (!linea.isBlank()) {
                actual.add(linea.trim());
            }
        }

        int ancho = nombre.length();
        for (String s : atributos) ancho = Math.max(ancho, s.length());
        for (String s : operaciones) ancho = Math.max(ancho, s.length());

        String borde = "+" + "-".repeat(ancho + 2) + "+";
        int izquierda = (ancho - nombre.length()) / 2;
        int derecha = ancho - nombre.length() - izquierda;

        System.out.println(borde);
        System.out.println("| " + " ".repeat(izquierda) + nombre + " ".repeat(derecha) + " |");
        System.out.println(borde);
        for (String s : atributos) System.out.println(String.format("| %-" + ancho + "s |", s));
        System.out.println(borde);
        for (String s : operaciones) System.out.println(String.format("| %-" + ancho + "s |", s));
        System.out.println(borde);
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: 'Cuenta\n- saldo: double\n--\n+ getSaldo(): double\n',
        expected: '+----------------------+\n|        Cuenta        |\n+----------------------+\n| - saldo: double      |\n+----------------------+\n| + getSaldo(): double |\n+----------------------+\n',
      },
      {
        name: 'Nombre más largo',
        stdin: 'CuentaBancaria\n- x: int\n--\n',
        expected: '+----------------+\n| CuentaBancaria |\n+----------------+\n| - x: int       |\n+----------------+\n+----------------+\n',
      },
    ],
  },
  {
    id: 'uml-2',
    type: 'quiz',
    title: 'Compartimentos',
    prompt: '¿Qué contienen, en orden, los tres compartimentos de una clase en UML?',
    options: ['Atributos, nombre, operaciones', 'Nombre, atributos, operaciones', 'Nombre, operaciones, relaciones', 'Paquete, nombre, atributos'],
    answer: 1,
    explanation: 'Solo el nombre es obligatorio; los otros dos se pueden omitir según el nivel de detalle.',
  },
  {
    id: 'uml-3',
    type: 'quiz',
    title: 'Tipos en UML',
    prompt: '¿Cómo se escribe en UML un atributo privado `edad` de tipo entero?',
    options: ['`private int edad`', '`- edad: int`', '`+ int: edad`', '`edad(int)`'],
    answer: 1,
    explanation: 'Visibilidad, nombre, dos puntos y tipo: el tipo va detrás.',
  },
  {
    id: 'uml-4',
    type: 'quiz',
    title: 'Estructural o de comportamiento',
    prompt: '¿Cuál de estos es un diagrama **estructural**?',
    options: ['De casos de uso', 'De secuencia', 'De clases', 'De estados'],
    answer: 2,
    explanation: 'Los estructurales muestran qué elementos hay; los de comportamiento, qué ocurre con el tiempo.',
  },
  {
    id: 'uml-5',
    type: 'quiz',
    title: 'Interfaces',
    prompt: '¿Cómo se indica en UML que un elemento es una interfaz?',
    options: ['Con el nombre en cursiva', 'Con el estereotipo «interface» sobre el nombre', 'Con el nombre subrayado', 'Con un borde doble'],
    answer: 1,
    explanation: 'La cursiva indica una clase o un método abstracto; el subrayado, un miembro estático.',
  },
  {
    id: 'uml-6',
    type: 'quiz',
    title: 'Encontrar las clases',
    prompt: 'En la frase «El cliente realiza pedidos que contienen productos», ¿qué elementos son candidatos a clases?',
    options: ['Realiza, contienen', 'Cliente, pedido, producto', 'Solo cliente', 'El, que'],
    answer: 1,
    explanation: 'Los sustantivos suelen ser clases; los verbos, operaciones o relaciones.',
  },
];
