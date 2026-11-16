import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ftexto-1',
    type: 'code',
    title: 'Guardar y recuperar',
    prompt:
      'El programa lee palabras de la entrada y llama a `guardar` y después a `contarLineas`. Completa los dos métodos:\n\n- `guardar(String fichero, String[] palabras)`: escribe cada palabra en una línea del fichero, con `BufferedWriter` o `PrintWriter`.\n- `contarLineas(String fichero)`: lee el fichero con `BufferedReader` y devuelve cuántas líneas tiene.\n\nPara la entrada `sol luna estrella`:\n\n```text\nGuardadas 3 líneas en palabras.txt\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");

        guardar("palabras.txt", palabras);
        System.out.println("Guardadas " + contarLineas("palabras.txt") + " líneas en palabras.txt");
    }

    static void guardar(String fichero, String[] palabras) throws IOException {
        // Completa
    }

    static int contarLineas(String fichero) throws IOException {
        // Completa
        return 0;
    }
}
`,
    hint: 'Para escribir: `try (PrintWriter out = new PrintWriter(new FileWriter(fichero))) { for (String p : palabras) out.println(p); }`. Para contar: el bucle de `readLine` con un contador.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");

        guardar("palabras.txt", palabras);
        System.out.println("Guardadas " + contarLineas("palabras.txt") + " líneas en palabras.txt");
    }

    static void guardar(String fichero, String[] palabras) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter(fichero))) {
            for (String p : palabras) {
                out.println(p);
            }
        }
    }

    static int contarLineas(String fichero) throws IOException {
        int n = 0;
        try (BufferedReader in = new BufferedReader(new FileReader(fichero))) {
            while (in.readLine() != null) {
                n++;
            }
        }
        return n;
    }
}
`,
    require: [
      { pattern: 'new\\s+FileWriter\\s*\\(', message: 'Escribe el fichero con un `FileWriter`.' },
      { pattern: 'new\\s+FileReader\\s*\\(', message: 'Lee el fichero con un `FileReader`.' },
    ],
    tests: [
      { name: 'Tres palabras', stdin: 'sol luna estrella\n', expected: 'Guardadas 3 líneas en palabras.txt\n' },
      { name: 'Una', stdin: 'hola\n', expected: 'Guardadas 1 líneas en palabras.txt\n' },
    ],
  },
  {
    id: 'ftexto-2',
    type: 'code',
    title: 'Un diario que crece',
    prompt:
      'Completa el método `anotar(String texto)` para que **añada** una línea al final del fichero `diario.txt` (modo *append*), sin borrar lo anterior. El `main` lo llama con cada línea de la entrada y después muestra el fichero entero.\n\nPara la entrada:\n\n```text\nlunes: examen\nmartes: práctica\n```\n\nLa salida es:\n\n```text\nlunes: examen\nmartes: práctica\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        String linea;
        while ((linea = teclado.readLine()) != null) {
            anotar(linea);
        }

        try (BufferedReader in = new BufferedReader(new FileReader("diario.txt"))) {
            while ((linea = in.readLine()) != null) {
                System.out.println(linea);
            }
        }
    }

    static void anotar(String texto) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diario.txt"))) {
            out.println(texto);
        }
    }
}
`,
    hint: 'Pasa `true` como segundo argumento: `new FileWriter("diario.txt", true)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        String linea;
        while ((linea = teclado.readLine()) != null) {
            anotar(linea);
        }

        try (BufferedReader in = new BufferedReader(new FileReader("diario.txt"))) {
            while ((linea = in.readLine()) != null) {
                System.out.println(linea);
            }
        }
    }

    static void anotar(String texto) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diario.txt", true))) {
            out.println(texto);
        }
    }
}
`,
    require: [{ pattern: 'new\\s+FileWriter\\s*\\(\\s*"diario\\.txt"\\s*,\\s*true\\s*\\)', message: 'Abre el fichero en modo añadir: `new FileWriter("diario.txt", true)`.' }],
    tests: [
      { name: 'Dos líneas', stdin: 'lunes: examen\nmartes: práctica\n', expected: 'lunes: examen\nmartes: práctica\n' },
      { name: 'Tres líneas', stdin: 'a\nb\nc\n', expected: 'a\nb\nc\n' },
    ],
  },
  {
    id: 'ftexto-3',
    type: 'code',
    title: 'Procesar un CSV',
    prompt:
      'El programa copia la entrada en el fichero `ventas.csv` (ya está hecho). Cada línea tiene el formato `producto;unidades;precio`, y la primera es una cabecera. Léelo con `BufferedReader`, **salta la cabecera** y muestra el importe de cada línea (unidades × precio) y el total. Los precios usan punto decimal.\n\nPara la entrada:\n\n```text\nproducto;unidades;precio\nteclado;2;30\ncable;10;4.5\n```\n\nLa salida es:\n\n```text\nteclado: 60,00\ncable: 45,00\nTotal: 105,00\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("ventas.csv");

        // Lee ventas.csv y calcula los importes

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
    hint: 'Tras abrir el lector, un `in.readLine();` descarta la cabecera. Después, para cada línea: `String[] c = linea.split(";");`, `int u = Integer.parseInt(c[1]);`, `double p = Double.parseDouble(c[2]);`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("ventas.csv");

        double total = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("ventas.csv"))) {
            in.readLine();
            String linea;
            while ((linea = in.readLine()) != null) {
                String[] c = linea.split(";");
                double importe = Integer.parseInt(c[1]) * Double.parseDouble(c[2]);
                System.out.printf("%s: %.2f%n", c[0], importe);
                total += importe;
            }
        }
        System.out.printf("Total: %.2f%n", total);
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
    require: [{ pattern: 'new\\s+FileReader\\s*\\(\\s*"ventas\\.csv"\\s*\\)', message: 'Lee el fichero `ventas.csv` con un `FileReader`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'producto;unidades;precio\nteclado;2;30\ncable;10;4.5\n', expected: 'teclado: 60,00\ncable: 45,00\nTotal: 105,00\n' },
      { name: 'Solo cabecera', stdin: 'producto;unidades;precio\n', expected: 'Total: 0,00\n' },
      { name: 'Una línea', stdin: 'producto;unidades;precio\nsilla;3;19.99\n', expected: 'silla: 59,97\nTotal: 59,97\n' },
    ],
  },
  {
    id: 'ftexto-4',
    type: 'code',
    title: 'Un fichero que no existe',
    prompt:
      'El método `leerPrimeraLinea` falla con una excepción si el fichero no existe. Captura la **`FileNotFoundException`** y, en ese caso, devuelve el texto `(no existe)`. El `main` crea un fichero con el nombre `hay.txt` y luego intenta leer el que se indica en la entrada.\n\nPara la entrada `hay.txt`:\n\n```text\ncontenido de prueba\n```\n\nPara la entrada `falta.txt`:\n\n```text\n(no existe)\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("hay.txt"))) {
            out.println("contenido de prueba");
        }
        Scanner teclado = new Scanner(System.in);
        System.out.println(leerPrimeraLinea(teclado.next()));
    }

    static String leerPrimeraLinea(String fichero) throws IOException {
        try (BufferedReader in = new BufferedReader(new FileReader(fichero))) {
            return in.readLine();
        }
    }
}
`,
    hint: 'Añade al `try` un `catch (FileNotFoundException e) { return "(no existe)"; }`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("hay.txt"))) {
            out.println("contenido de prueba");
        }
        Scanner teclado = new Scanner(System.in);
        System.out.println(leerPrimeraLinea(teclado.next()));
    }

    static String leerPrimeraLinea(String fichero) throws IOException {
        try (BufferedReader in = new BufferedReader(new FileReader(fichero))) {
            return in.readLine();
        } catch (FileNotFoundException e) {
            return "(no existe)";
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*FileNotFoundException\\b', message: 'Captura `FileNotFoundException`.' }],
    tests: [
      { name: 'Existe', stdin: 'hay.txt\n', expected: 'contenido de prueba\n' },
      { name: 'No existe', stdin: 'falta.txt\n', expected: '(no existe)\n' },
    ],
  },
  {
    id: 'ftexto-5',
    type: 'quiz',
    title: 'Abrir para escribir',
    prompt: 'El fichero `notas.txt` tiene 20 líneas. ¿Qué contiene después de ejecutar esto?\n\n```java\ntry (FileWriter f = new FileWriter("notas.txt")) {\n    f.write("nueva\\n");\n}\n```',
    options: ['Las 20 líneas y «nueva» al final', 'Solo «nueva»', '«nueva» y después las 20 líneas', 'Nada: falla porque el fichero ya existe'],
    answer: 1,
    explanation: 'Sin el segundo argumento `true`, `FileWriter` vacía el fichero al abrirlo.',
  },
  {
    id: 'ftexto-6',
    type: 'quiz',
    title: 'Un fichero vacío',
    prompt: 'Un programa escribe varias líneas con un `BufferedWriter` pero nunca lo cierra ni llama a `flush()`. ¿Qué puede pasar?',
    options: [
      'Nada: los datos se escriben en el momento',
      'Que el fichero quede vacío o incompleto, porque los datos se quedan en el búfer',
      'Que el programa no compile',
      'Que los datos se escriban dos veces',
    ],
    answer: 1,
    explanation: 'El búfer solo se vuelca al disco al llenarse, al hacer `flush()` o al cerrar. Con try-with-resources no hay que acordarse.',
  },
];
