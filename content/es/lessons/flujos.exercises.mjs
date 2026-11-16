import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'flujos-1',
    type: 'code',
    title: 'Numerar líneas',
    prompt:
      'El programa lee todo lo que llega por la entrada estándar envolviendo `System.in` en un `BufferedReader`. Usa `readLine()` en un bucle hasta que devuelva `null` y muestra cada línea precedida de su número y `: `.\n\nPara la entrada:\n\n```text\nhola\nmundo\n\nfin\n```\n\nLa salida es:\n\n```text\n1: hola\n2: mundo\n3: \n4: fin\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: '`String linea; int n = 1; while ((linea = entrada.readLine()) != null) { System.out.println(n + ": " + linea); n++; }`',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

        String linea;
        int n = 1;
        while ((linea = entrada.readLine()) != null) {
            System.out.println(n + ": " + linea);
            n++;
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*readLine\\s*\\(', message: 'Lee las líneas con `readLine()`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'hola\nmundo\n\nfin\n', expected: '1: hola\n2: mundo\n3: \n4: fin\n' },
      { name: 'Una línea', stdin: 'solo\n', expected: '1: solo\n' },
      { name: 'Vacío', stdin: '', expected: '' },
    ],
  },
  {
    id: 'flujos-2',
    type: 'code',
    title: 'Escribir en un PrintWriter',
    prompt:
      'Completa el método `tabla(int n)`: debe escribir la tabla de multiplicar de `n` (del 1 al 5) en un `PrintWriter` que envuelve a un `StringWriter`, y devolver el texto resultante. El `main` lo imprime.\n\nPara la entrada `7`:\n\n```text\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n```',
    starter: java`
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print(tabla(teclado.nextInt()));
    }

    static String tabla(int n) {
        StringWriter destino = new StringWriter();
        // Escribe con un PrintWriter sobre destino

        return destino.toString();
    }
}
`,
    hint: '`try (PrintWriter out = new PrintWriter(destino)) { for (int i = 1; i <= 5; i++) { out.println(n + " x " + i + " = " + n * i); } }`',
    solution: java`
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print(tabla(teclado.nextInt()));
    }

    static String tabla(int n) {
        StringWriter destino = new StringWriter();
        try (PrintWriter out = new PrintWriter(destino)) {
            for (int i = 1; i <= 5; i++) {
                out.println(n + " x " + i + " = " + n * i);
            }
        }
        return destino.toString();
    }
}
`,
    require: [{ pattern: 'new\\s+PrintWriter\\s*\\(\\s*destino\\s*\\)', message: 'Crea un `PrintWriter` sobre `destino`.' }],
    tests: [
      { name: 'Tabla del 7', stdin: '7\n', expected: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n' },
      { name: 'Tabla del 0', stdin: '0\n', expected: '0 x 1 = 0\n0 x 2 = 0\n0 x 3 = 0\n0 x 4 = 0\n0 x 5 = 0\n' },
    ],
  },
  {
    id: 'flujos-3',
    type: 'code',
    title: 'Salida normal y salida de error',
    prompt:
      'Lee números enteros, uno por línea, hasta el final de la entrada. Escribe por **`System.out`** el doble de cada número válido, y por **`System.err`** un aviso para cada línea que no sea un número. Al final, muestra por `System.out` cuántas líneas eran válidas.\n\n(Solo se comprueba la salida estándar.)\n\nPara la entrada:\n\n```text\n4\nhola\n10\n```\n\nLa salida estándar es:\n\n```text\n8\n20\nVálidas: 2\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Dentro del bucle de `readLine`, un `try { int n = Integer.parseInt(linea.trim()); ... } catch (NumberFormatException e) { System.err.println("No es un número: " + linea); }`',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

        String linea;
        int validas = 0;
        while ((linea = entrada.readLine()) != null) {
            try {
                int n = Integer.parseInt(linea.trim());
                System.out.println(n * 2);
                validas++;
            } catch (NumberFormatException e) {
                System.err.println("No es un número: " + linea);
            }
        }
        System.out.println("Válidas: " + validas);
    }
}
`,
    require: [{ pattern: 'System\\s*\\.\\s*err\\s*\\.\\s*print', message: 'Escribe los avisos por `System.err`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4\nhola\n10\n', expected: '8\n20\nVálidas: 2\n' },
      { name: 'Ninguno válido', stdin: 'a\nb\n', expected: 'Válidas: 0\n' },
    ],
  },
  {
    id: 'flujos-4',
    type: 'quiz',
    title: 'Bytes o caracteres',
    prompt: '¿Qué tipo de flujo es el adecuado para leer un fichero de texto con tildes y eñes?',
    options: ['Un flujo de bytes (`InputStream`)', 'Un flujo de caracteres (`Reader`)', '`System.out`', 'Da igual: son equivalentes'],
    answer: 1,
    explanation: 'Los flujos de caracteres convierten los bytes en letras según la codificación; leyendo bytes, los caracteres que ocupan más de uno se rompen.',
  },
  {
    id: 'flujos-5',
    type: 'quiz',
    title: 'El final del fichero',
    prompt: '¿Qué devuelve `BufferedReader.readLine()` cuando ya no quedan líneas?',
    options: ['Una cadena vacía `""`', '`null`', 'Lanza `EOFException`', '`-1`'],
    answer: 1,
    explanation: 'Por eso el bucle típico es `while ((linea = lector.readLine()) != null)`. Una línea vacía devuelve `""`, que es distinto.',
  },
  {
    id: 'flujos-6',
    type: 'quiz',
    title: 'Flujos que envuelven',
    prompt: 'En `new BufferedReader(new FileReader("a.txt"))`, ¿qué papel tiene cada objeto?',
    options: [
      '`FileReader` añade el búfer y `BufferedReader` abre el fichero',
      '`FileReader` lee caracteres del fichero y `BufferedReader` lo envuelve para añadir un búfer y la lectura por líneas',
      'Los dos abren el fichero dos veces',
      '`BufferedReader` convierte el fichero en binario',
    ],
    answer: 1,
    explanation: 'Los flujos se encadenan como capas: uno se conecta al origen y los demás le añaden capacidades.',
  },
];
