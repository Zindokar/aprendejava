import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT10 · Entrada/salida, ficheros e interfaces gráficas',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas. Cada ejecución tiene una carpeta de trabajo vacía donde puedes crear ficheros.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué familia de clases es la adecuada para leer un fichero `.csv`?',
      options: ['`InputStream` (bytes)', '`Reader` (caracteres)', '`ObjectInputStream`', '`RandomAccessFile`'],
      answer: 1,
      explanation: 'Un CSV es texto: se lee con flujos de caracteres, que gestionan la codificación.',
    },
    {
      id: 'q2',
      prompt: '¿Qué devuelve `readLine()` de un `BufferedReader` al llegar al final del fichero?',
      options: ['`""`', '`null`', '`-1`', 'Lanza `EOFException`'],
      answer: 1,
      explanation: 'Por eso el bucle de lectura es `while ((linea = in.readLine()) != null)`.',
    },
    {
      id: 'q3',
      prompt: '¿Qué hace `new FileWriter("datos.txt", true)`?',
      options: [
        'Abre el fichero solo si existe',
        'Abre el fichero para añadir al final, sin borrar su contenido',
        'Crea una copia de seguridad antes de escribir',
        'Abre el fichero en modo binario',
      ],
      answer: 1,
      explanation: 'El segundo argumento activa el modo *append*. Sin él, el fichero se vacía al abrirlo.',
    },
    {
      id: 'q4',
      prompt: '¿Qué ventaja tiene `Files.lines(ruta)` frente a `Files.readAllLines(ruta)` con ficheros muy grandes?',
      options: [
        'Ninguna: hacen lo mismo',
        'Lee las líneas según se necesitan en lugar de cargar el fichero entero en memoria',
        'Ordena las líneas',
        'No necesita gestionar excepciones',
      ],
      answer: 1,
      explanation: '`readAllLines` devuelve una lista con todo el fichero; `lines` es un stream perezoso que hay que cerrar.',
    },
    {
      id: 'q5',
      prompt: 'Con `DataOutputStream` se escriben, por este orden, un `int`, un `double` y un `boolean`. ¿Cómo deben leerse?',
      options: [
        'En cualquier orden',
        '`readInt`, `readDouble`, `readBoolean`, en ese orden',
        'Con `readLine` y convirtiendo cada línea',
        'Con `readObject`',
      ],
      answer: 1,
      explanation: 'Un fichero binario no guarda los tipos: hay que leer en el mismo orden y con los mismos tipos.',
    },
    {
      id: 'q6',
      prompt: 'En un `RandomAccessFile` con registros de 52 bytes, ¿en qué byte empieza el registro número 10 (contando desde 0)?',
      options: ['10', '52', '520', '572'],
      answer: 2,
      explanation: 'El registro `n` empieza en `n × tamaño`: 10 × 52 = 520. Con `seek(520)` se salta directamente a él.',
    },
    {
      id: 'q7',
      prompt: '¿Qué ocurre con un atributo marcado como `transient` al serializar un objeto?',
      options: [
        'Se guarda cifrado',
        'No se guarda; al recuperar el objeto tiene su valor por defecto',
        'Se guarda solo si no es `null`',
        'Provoca `NotSerializableException`',
      ],
      answer: 1,
      explanation: '`transient` excluye el atributo de la serialización.',
    },
    {
      id: 'q8',
      prompt: '¿Qué imprime `System.out.printf("[%-6s|%6.1f]", "ab", 2.25);` con configuración regional española?',
      options: ['`[ab    |   2,3]`', '`[    ab|2,3   ]`', '`[ab|2,25]`', '`[ab    |   2.3]`'],
      answer: 0,
      explanation: '`%-6s` alinea a la izquierda en 6 caracteres y `%6.1f` a la derecha con un decimal, usando coma en español.',
    },
    {
      id: 'q9',
      prompt: 'En un programa con Swing, ¿qué se registra en un `JButton` para reaccionar cuando se pulsa?',
      options: ['Un `Runnable`', 'Un `ActionListener`', 'Un `Comparator`', 'Un `Thread`'],
      answer: 1,
      explanation: 'Con `addActionListener`. Swing llama a `actionPerformed` en cada pulsación.',
    },
    {
      id: 'q10',
      prompt: '¿Por qué un fichero de datos (CSV, configuración) debería escribir los decimales con punto, y no con el formato local?',
      options: [
        'Porque el punto ocupa menos',
        'Porque otro programa, o el mismo con otra configuración regional, podría no entender la coma',
        'Porque Java no sabe escribir comas',
        'No importa: todos los programas entienden los dos formatos',
      ],
      answer: 1,
      explanation: 'Los datos deben tener un formato fijo; el formato local es para lo que se muestra al usuario.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut10-p1',
      type: 'code',
      title: 'Informe de notas desde un CSV',
      prompt:
        'El programa copia la entrada en el fichero `notas.csv` (ya está hecho). Cada línea tiene el formato `alumno;nota` (nota con punto decimal) y **no hay cabecera**. Puede haber líneas vacías, que se ignoran, y líneas con una nota que no es un número, que se cuentan como erróneas.\n\nLee el fichero y escribe un **nuevo fichero** `informe.txt` con una línea por alumno válido, con el formato `alumno: APROBADO` o `alumno: SUSPENSO` (aprobado si la nota es 5 o más). Después, el programa (ya escrito) muestra el informe. Al final, muestra por pantalla cuántas líneas erróneas había.\n\nPara la entrada:\n\n```text\nAda;9.5\nAlan;4.25\n\nGrace;diez\nLinus;5\n```\n\nLa salida es:\n\n```text\nAda: APROBADO\nAlan: SUSPENSO\nLinus: APROBADO\nErróneas: 1\n```',
      starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("notas.csv");

        int erroneas = 0;
        // Lee notas.csv y escribe informe.txt

        System.out.print(Files.readString(Path.of("informe.txt")));
        System.out.println("Erróneas: " + erroneas);
    }

    static void copiarEntrada(String fichero) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(fichero))) {
            String linea;
            while ((linea = teclado.readLine()) != null) {
                out.println(linea);
            }
        }
    }
}
`,
      hint: 'Abre los dos ficheros en el mismo try-with-resources (uno para leer, otro para escribir). Salta las líneas con `linea.isBlank()`. Para la nota, `Double.parseDouble` dentro de un `try` que capture `NumberFormatException` y sume una errónea.',
      solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("notas.csv");

        int erroneas = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("notas.csv"));
             PrintWriter out = new PrintWriter(new FileWriter("informe.txt"))) {
            String linea;
            while ((linea = in.readLine()) != null) {
                if (linea.isBlank()) {
                    continue;
                }
                String[] campos = linea.split(";");
                try {
                    double nota = Double.parseDouble(campos[1].trim());
                    out.println(campos[0] + ": " + (nota >= 5 ? "APROBADO" : "SUSPENSO"));
                } catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
                    erroneas++;
                }
            }
        }

        System.out.print(Files.readString(Path.of("informe.txt")));
        System.out.println("Erróneas: " + erroneas);
    }

    static void copiarEntrada(String fichero) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(fichero))) {
            String linea;
            while ((linea = teclado.readLine()) != null) {
                out.println(linea);
            }
        }
    }
}
`,
      require: [{ pattern: 'informe\\.txt"\\s*\\)', message: 'Escribe el resultado en el fichero `informe.txt`.' }],
      tests: [
        { name: 'Ejemplo', stdin: 'Ada;9.5\nAlan;4.25\n\nGrace;diez\nLinus;5\n', expected: 'Ada: APROBADO\nAlan: SUSPENSO\nLinus: APROBADO\nErróneas: 1\n' },
        { name: 'Sin errores', stdin: 'A;5\nB;4.99\n', expected: 'A: APROBADO\nB: SUSPENSO\nErróneas: 0\n' },
        { name: 'Todo erróneo', stdin: 'X;?\nY;\n', expected: 'Erróneas: 2\n' },
      ],
    },
    {
      id: 'exam-prog-ut10-p2',
      type: 'code',
      title: 'Guardar y cargar la partida',
      prompt:
        'Haz que la clase `Partida` se pueda **serializar**, sin guardar el atributo `ultimoMensaje` (es temporal). Después completa `guardar(Partida p, String fichero)` y `cargar(String fichero)` con `ObjectOutputStream` y `ObjectInputStream`.\n\nEl `main` juega una partida con las órdenes de la entrada, la guarda, la recupera y continúa con la recuperada.\n\nPara la entrada `Ada 10 25 -5`:\n\n```text\nAda: 30 puntos, 3 jugadas, mensaje: null\nAda: 31 puntos, 4 jugadas, mensaje: +1\n```',
      starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Partida p = new Partida(teclado.next());
        while (teclado.hasNextInt()) {
            p.jugar(teclado.nextInt());
        }

        guardar(p, "partida.dat");
        Partida recuperada = cargar("partida.dat");
        System.out.println(recuperada);

        recuperada.jugar(1);
        System.out.println(recuperada);
    }

    static void guardar(Partida p, String fichero) throws IOException {
        // Completa
    }

    static Partida cargar(String fichero) throws IOException, ClassNotFoundException {
        // Completa
        return null;
    }
}

class Partida {
    private String jugador;
    private int puntos;
    private int jugadas;
    private String ultimoMensaje;

    Partida(String jugador) {
        this.jugador = jugador;
    }

    void jugar(int valor) {
        puntos += valor;
        jugadas++;
        ultimoMensaje = (valor >= 0 ? "+" : "") + valor;
    }

    @Override
    public String toString() {
        return jugador + ": " + puntos + " puntos, " + jugadas + " jugadas, mensaje: " + ultimoMensaje;
    }
}
`,
      hint: '`class Partida implements Serializable` con `private transient String ultimoMensaje;`. En `cargar`: `return (Partida) in.readObject();`.',
      solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Partida p = new Partida(teclado.next());
        while (teclado.hasNextInt()) {
            p.jugar(teclado.nextInt());
        }

        guardar(p, "partida.dat");
        Partida recuperada = cargar("partida.dat");
        System.out.println(recuperada);

        recuperada.jugar(1);
        System.out.println(recuperada);
    }

    static void guardar(Partida p, String fichero) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(fichero))) {
            out.writeObject(p);
        }
    }

    static Partida cargar(String fichero) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(fichero))) {
            return (Partida) in.readObject();
        }
    }
}

class Partida implements Serializable {
    private String jugador;
    private int puntos;
    private int jugadas;
    private transient String ultimoMensaje;

    Partida(String jugador) {
        this.jugador = jugador;
    }

    void jugar(int valor) {
        puntos += valor;
        jugadas++;
        ultimoMensaje = (valor >= 0 ? "+" : "") + valor;
    }

    @Override
    public String toString() {
        return jugador + ": " + puntos + " puntos, " + jugadas + " jugadas, mensaje: " + ultimoMensaje;
    }
}
`,
      require: [
        { pattern: 'class\\s+Partida\\s+implements\\s+Serializable', message: '`Partida` debe implementar `Serializable`.' },
        { pattern: 'transient\\s+String\\s+ultimoMensaje', message: '`ultimoMensaje` no debe serializarse: márcalo como `transient`.' },
      ],
      tests: [
        { name: 'Ejemplo', stdin: 'Ada 10 25 -5\n', expected: 'Ada: 30 puntos, 3 jugadas, mensaje: null\nAda: 31 puntos, 4 jugadas, mensaje: +1\n' },
        { name: 'Sin jugadas', stdin: 'Alan\n', expected: 'Alan: 0 puntos, 0 jugadas, mensaje: null\nAlan: 1 puntos, 1 jugadas, mensaje: +1\n' },
      ],
    },
  ],
};
