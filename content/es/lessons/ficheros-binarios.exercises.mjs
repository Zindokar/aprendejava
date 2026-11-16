import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'binarios-1',
    type: 'code',
    title: 'Guardar números en binario',
    prompt:
      'Lee números enteros de la entrada y guárdalos en el fichero `numeros.dat` con un **`DataOutputStream`** (`writeInt`). Después, el programa (ya escrito) muestra el tamaño del fichero y los lee.\n\nPara la entrada `5 1500 -3 2000000`:\n\n```text\n16 bytes\n5 1500 -3 2000000 \n```',
    starter: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);

        // Escribe los números en numeros.dat

        System.out.println(Files.size(Path.of("numeros.dat")) + " bytes");
        try (DataInputStream in = new DataInputStream(new FileInputStream("numeros.dat"))) {
            while (true) {
                System.out.print(in.readInt() + " ");
            }
        } catch (EOFException e) {
            System.out.println();
        }
    }
}
`,
    hint: '`try (DataOutputStream out = new DataOutputStream(new FileOutputStream("numeros.dat"))) { while (teclado.hasNextInt()) { out.writeInt(teclado.nextInt()); } }`',
    solution: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);

        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("numeros.dat"))) {
            while (teclado.hasNextInt()) {
                out.writeInt(teclado.nextInt());
            }
        }

        System.out.println(Files.size(Path.of("numeros.dat")) + " bytes");
        try (DataInputStream in = new DataInputStream(new FileInputStream("numeros.dat"))) {
            while (true) {
                System.out.print(in.readInt() + " ");
            }
        } catch (EOFException e) {
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*writeInt\\s*\\(', message: 'Escribe los números con `writeInt`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '5 1500 -3 2000000\n', expected: '16 bytes\n5 1500 -3 2000000 \n' },
      { name: 'Uno', stdin: '42\n', expected: '4 bytes\n42 \n' },
    ],
  },
  {
    id: 'binarios-2',
    type: 'code',
    title: 'Leer registros binarios',
    prompt:
      'El programa crea el fichero `productos.dat` con registros formados por un texto (`writeUTF`), un `int` (unidades) y un `double` (precio). Léelo con un **`DataInputStream`** hasta el final (`EOFException`) y muestra cada producto con su importe, y el total.\n\nPara la entrada `teclado 2 30 cable 10 4,5`:\n\n```text\nteclado: 60,00\ncable: 45,00\nTotal: 105,00\n```',
    starter: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("productos.dat"))) {
            while (teclado.hasNext()) {
                out.writeUTF(teclado.next());
                out.writeInt(teclado.nextInt());
                out.writeDouble(teclado.nextDouble());
            }
        }

        // Lee productos.dat

    }
}
`,
    hint: 'Dentro de un `try` con el `DataInputStream`, un `while (true)` que lee `readUTF`, `readInt` y `readDouble` en ese orden. En el `catch (EOFException e)` muestra el total.',
    solution: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("productos.dat"))) {
            while (teclado.hasNext()) {
                out.writeUTF(teclado.next());
                out.writeInt(teclado.nextInt());
                out.writeDouble(teclado.nextDouble());
            }
        }

        double total = 0;
        try (DataInputStream in = new DataInputStream(new FileInputStream("productos.dat"))) {
            while (true) {
                String nombre = in.readUTF();
                int unidades = in.readInt();
                double precio = in.readDouble();
                double importe = unidades * precio;
                System.out.printf("%s: %.2f%n", nombre, importe);
                total += importe;
            }
        } catch (EOFException e) {
            System.out.printf("Total: %.2f%n", total);
        }
    }
}
`,
    require: [
      { pattern: '\\.\\s*readUTF\\s*\\(', message: 'Lee el nombre con `readUTF`.' },
      { pattern: 'catch\\s*\\(\\s*EOFException\\b', message: 'Detecta el final con `EOFException`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: 'teclado 2 30 cable 10 4,5\n', expected: 'teclado: 60,00\ncable: 45,00\nTotal: 105,00\n' },
      { name: 'Vacío', stdin: '\n', expected: 'Total: 0,00\n' },
    ],
  },
  {
    id: 'binarios-3',
    type: 'code',
    title: 'Saltar al registro',
    prompt:
      'El programa guarda en `notas.dat` las notas de una clase como enteros (4 bytes cada una), con **`RandomAccessFile`**. Completa el método `leerNota(f, posicion)`, que usa `seek` para ir **directamente** a la nota de esa posición (empezando en 0) y devolverla; si la posición no existe, devuelve `-1`.\n\nLa entrada tiene las notas en una línea y, en la siguiente, las posiciones a consultar.\n\nPara la entrada:\n\n```text\n7 4 9 5 10\n2 0 8\n```\n\nLa salida es:\n\n```text\n9\n7\n-1\n```',
    starter: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        String[] consultas = teclado.nextLine().split(" ");

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            for (String c : consultas) {
                System.out.println(leerNota(f, Integer.parseInt(c)));
            }
        }
    }

    static int leerNota(RandomAccessFile f, int posicion) throws IOException {
        // Completa
        return 0;
    }
}
`,
    hint: 'El registro empieza en el byte `posicion * 4`. Existe si `posicion >= 0` y `posicion * 4 < f.length()`. Después: `f.seek(posicion * 4L); return f.readInt();`',
    solution: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        String[] consultas = teclado.nextLine().split(" ");

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            for (String c : consultas) {
                System.out.println(leerNota(f, Integer.parseInt(c)));
            }
        }
    }

    static int leerNota(RandomAccessFile f, int posicion) throws IOException {
        long inicio = posicion * 4L;
        if (posicion < 0 || inicio >= f.length()) {
            return -1;
        }
        f.seek(inicio);
        return f.readInt();
    }
}
`,
    require: [{ pattern: '\\.\\s*seek\\s*\\(', message: 'Usa `seek` para ir a la posición.' }],
    tests: [
      { name: 'Ejemplo', stdin: '7 4 9 5 10\n2 0 8\n', expected: '9\n7\n-1\n' },
      { name: 'Última y negativa', stdin: '1 2 3\n2 -1 3\n', expected: '3\n-1\n-1\n' },
    ],
  },
  {
    id: 'binarios-4',
    type: 'code',
    title: 'Modificar sin reescribir',
    prompt:
      'Completa el método `subirNota(f, posicion, puntos)`: debe leer la nota guardada en esa posición, sumarle los puntos (sin pasar de 10) y **escribirla en el mismo sitio**, sin tocar el resto del fichero. Cada nota es un `int` de 4 bytes.\n\nLa entrada tiene las notas y, después, pares `posición puntos`.\n\nPara la entrada:\n\n```text\n5 8 3\n0 2 1 5\n```\n\nLa salida es:\n\n```text\n7 10 3\n```',
    starter: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        Scanner cambios = new Scanner(teclado.nextLine());

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            while (cambios.hasNextInt()) {
                subirNota(f, cambios.nextInt(), cambios.nextInt());
            }
            f.seek(0);
            StringBuilder sb = new StringBuilder();
            while (f.getFilePointer() < f.length()) {
                sb.append(f.readInt()).append(' ');
            }
            System.out.println(sb.toString().trim());
        }
    }

    static void subirNota(RandomAccessFile f, int posicion, int puntos) throws IOException {
        // Completa
    }
}
`,
    hint: '`f.seek(posicion * 4L); int nota = f.readInt(); nota = Math.min(10, nota + puntos); f.seek(posicion * 4L); f.writeInt(nota);` (tras leer, el puntero ha avanzado: vuelve atrás antes de escribir).',
    solution: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        Scanner cambios = new Scanner(teclado.nextLine());

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            while (cambios.hasNextInt()) {
                subirNota(f, cambios.nextInt(), cambios.nextInt());
            }
            f.seek(0);
            StringBuilder sb = new StringBuilder();
            while (f.getFilePointer() < f.length()) {
                sb.append(f.readInt()).append(' ');
            }
            System.out.println(sb.toString().trim());
        }
    }

    static void subirNota(RandomAccessFile f, int posicion, int puntos) throws IOException {
        f.seek(posicion * 4L);
        int nota = f.readInt();
        nota = Math.min(10, nota + puntos);
        f.seek(posicion * 4L);
        f.writeInt(nota);
    }
}
`,
    require: [{ pattern: '\\.\\s*seek\\s*\\(', message: 'Usa `seek` para situarte en el registro.' }],
    tests: [
      { name: 'Ejemplo', stdin: '5 8 3\n0 2 1 5\n', expected: '7 10 3\n' },
      { name: 'Dos veces la misma', stdin: '1 1\n1 3 1 4\n', expected: '1 8\n' },
    ],
  },
  {
    id: 'binarios-5',
    type: 'quiz',
    title: 'Tamaño en binario',
    prompt: 'Con `DataOutputStream` se escriben tres `int` y dos `double`. ¿Cuántos bytes ocupa el fichero?',
    options: ['5', '20', '28', 'Depende de los valores'],
    answer: 2,
    explanation: '3 × 4 + 2 × 8 = 28 bytes. En binario, el tamaño depende del tipo, no del valor.',
  },
  {
    id: 'binarios-6',
    type: 'quiz',
    title: 'Leer en otro orden',
    prompt: 'Un programa escribe `writeInt(5)` y después `writeDouble(2.5)`, y otro lo lee con `readDouble()` y después `readInt()`. ¿Qué ocurre?',
    options: [
      'Lee 2.5 y 5: Java detecta el orden',
      'Lanza una excepción indicando que los tipos no coinciden',
      'Lee valores sin sentido, o llega al final antes de tiempo: el fichero no guarda los tipos',
      'No compila',
    ],
    answer: 2,
    explanation: 'Un fichero binario son solo bytes. Interpretarlos correctamente depende de leerlos en el mismo orden y con los mismos tipos.',
  },
];
