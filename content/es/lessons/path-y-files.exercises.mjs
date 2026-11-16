import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'nio-1',
    type: 'code',
    title: 'Ida y vuelta en dos líneas',
    prompt:
      'Lee una línea de la entrada, guárdala en el fichero `nota.txt` con **`Files.writeString`** y vuelve a leerla con **`Files.readString`**. Muestra lo leído en mayúsculas y el tamaño del fichero en bytes con `Files.size`.\n\nPara la entrada `hola java`:\n\n```text\nHOLA JAVA\n9 bytes\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        Path fichero = Path.of("nota.txt");

    }
}
`,
    hint: '`Files.writeString(fichero, texto);`, `String leido = Files.readString(fichero);` y `Files.size(fichero)`.',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        Path fichero = Path.of("nota.txt");

        Files.writeString(fichero, texto);
        String leido = Files.readString(fichero);
        System.out.println(leido.toUpperCase());
        System.out.println(Files.size(fichero) + " bytes");
    }
}
`,
    require: [
      { pattern: 'Files\\s*\\.\\s*writeString\\s*\\(', message: 'Escribe con `Files.writeString`.' },
      { pattern: 'Files\\s*\\.\\s*readString\\s*\\(', message: 'Lee con `Files.readString`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: 'hola java\n', expected: 'HOLA JAVA\n9 bytes\n' },
      { name: 'Con tilde (2 bytes en UTF-8)', stdin: 'año\n', expected: 'AÑO\n4 bytes\n' },
    ],
  },
  {
    id: 'nio-2',
    type: 'code',
    title: 'Las líneas más largas',
    prompt:
      'El programa guarda la entrada en `texto.txt`. Léelo con **`Files.readAllLines`** y muestra cuántas líneas tiene y la línea **más larga** (si hay empate, la primera).\n\nPara la entrada:\n\n```text\nuno\ntres tristes\ndos\n```\n\nLa salida es:\n\n```text\n3 líneas\nMás larga: tres tristes\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("texto.txt"), new String(System.in.readAllBytes()).lines().toList());

        // Lee texto.txt con readAllLines

    }
}
`,
    hint: '`List<String> lineas = Files.readAllLines(Path.of("texto.txt"));` y recorre buscando la de mayor `length()`.',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("texto.txt"), new String(System.in.readAllBytes()).lines().toList());

        List<String> lineas = Files.readAllLines(Path.of("texto.txt"));
        String larga = "";
        for (String l : lineas) {
            if (l.length() > larga.length()) {
                larga = l;
            }
        }
        System.out.println(lineas.size() + " líneas");
        System.out.println("Más larga: " + larga);
    }
}
`,
    require: [{ pattern: 'Files\\s*\\.\\s*readAllLines\\s*\\(', message: 'Lee el fichero con `Files.readAllLines`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'uno\ntres tristes\ndos\n', expected: '3 líneas\nMás larga: tres tristes\n' },
      { name: 'Empate', stdin: 'abc\nxyz\n', expected: '2 líneas\nMás larga: abc\n' },
    ],
  },
  {
    id: 'nio-3',
    type: 'code',
    title: 'Ordenar una carpeta',
    prompt:
      'El programa crea varios ficheros vacíos en la carpeta de trabajo con los nombres de la entrada. Muévelos a subcarpetas según su **extensión** (lo que va detrás del último punto): `foto.png` debe acabar en `png/foto.png`. Crea cada carpeta con `Files.createDirectories` y mueve con `Files.move`.\n\nAl final, el programa (ya escrito) lista lo que hay en cada carpeta.\n\nPara la entrada `foto.png notas.txt logo.png lista.txt`:\n\n```text\npng: [foto.png, logo.png]\ntxt: [lista.txt, notas.txt]\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;
import java.util.TreeSet;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] nombres = teclado.nextLine().split(" ");
        for (String n : nombres) {
            Files.createFile(Path.of(n));
        }

        for (String n : nombres) {
            // Mueve el fichero n a la carpeta de su extensión

        }

        TreeSet<String> carpetas = new TreeSet<>();
        for (String n : nombres) {
            carpetas.add(n.substring(n.lastIndexOf('.') + 1));
        }
        for (String c : carpetas) {
            TreeSet<String> dentro = new TreeSet<>();
            if (Files.isDirectory(Path.of(c))) {
                try (Stream<Path> s = Files.list(Path.of(c))) {
                    s.forEach(p -> dentro.add(p.getFileName().toString()));
                }
            }
            System.out.println(c + ": " + dentro);
        }
    }
}
`,
    hint: '`String ext = n.substring(n.lastIndexOf(\'.\') + 1);`, `Path carpeta = Path.of(ext); Files.createDirectories(carpeta); Files.move(Path.of(n), carpeta.resolve(n));`',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;
import java.util.TreeSet;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] nombres = teclado.nextLine().split(" ");
        for (String n : nombres) {
            Files.createFile(Path.of(n));
        }

        for (String n : nombres) {
            String ext = n.substring(n.lastIndexOf('.') + 1);
            Path carpeta = Path.of(ext);
            Files.createDirectories(carpeta);
            Files.move(Path.of(n), carpeta.resolve(n));
        }

        TreeSet<String> carpetas = new TreeSet<>();
        for (String n : nombres) {
            carpetas.add(n.substring(n.lastIndexOf('.') + 1));
        }
        for (String c : carpetas) {
            TreeSet<String> dentro = new TreeSet<>();
            if (Files.isDirectory(Path.of(c))) {
                try (Stream<Path> s = Files.list(Path.of(c))) {
                    s.forEach(p -> dentro.add(p.getFileName().toString()));
                }
            }
            System.out.println(c + ": " + dentro);
        }
    }
}
`,
    require: [
      { pattern: 'Files\\s*\\.\\s*createDirector(y|ies)\\s*\\(', message: 'Crea las carpetas con `Files.createDirectories`.' },
      { pattern: 'Files\\s*\\.\\s*move\\s*\\(', message: 'Mueve los ficheros con `Files.move`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: 'foto.png notas.txt logo.png lista.txt\n', expected: 'png: [foto.png, logo.png]\ntxt: [lista.txt, notas.txt]\n' },
      { name: 'Doble punto', stdin: 'copia.tar.gz app.java\n', expected: 'gz: [copia.tar.gz]\njava: [app.java]\n' },
    ],
  },
  {
    id: 'nio-4',
    type: 'code',
    title: 'Contar con Files.lines',
    prompt:
      'El programa guarda la entrada en `registro.log`. Usa **`Files.lines`** (en un try-with-resources) para contar cuántas líneas contienen la palabra `ERROR`.\n\nPara la entrada:\n\n```text\nINFO arranque\nERROR disco lleno\nINFO usuario entra\nERROR sin red\n```\n\nLa salida es:\n\n```text\nErrores: 2\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("registro.log"), new String(System.in.readAllBytes()).lines().toList());

        long errores = 0;
        // Cuenta con Files.lines

        System.out.println("Errores: " + errores);
    }
}
`,
    hint: '`try (Stream<String> s = Files.lines(Path.of("registro.log"))) { errores = s.filter(l -> l.contains("ERROR")).count(); }`',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("registro.log"), new String(System.in.readAllBytes()).lines().toList());

        long errores = 0;
        try (Stream<String> s = Files.lines(Path.of("registro.log"))) {
            errores = s.filter(l -> l.contains("ERROR")).count();
        }

        System.out.println("Errores: " + errores);
    }
}
`,
    require: [{ pattern: 'Files\\s*\\.\\s*lines\\s*\\(', message: 'Usa `Files.lines`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'INFO arranque\nERROR disco lleno\nINFO usuario entra\nERROR sin red\n', expected: 'Errores: 2\n' },
      { name: 'Sin errores', stdin: 'INFO todo bien\n', expected: 'Errores: 0\n' },
    ],
  },
  {
    id: 'nio-5',
    type: 'quiz',
    title: 'Rutas relativas',
    prompt: '¿Desde dónde se resuelve una ruta relativa como `Path.of("datos/notas.csv")`?',
    options: ['Desde la raíz del disco', 'Desde la carpeta personal del usuario', 'Desde la carpeta de trabajo del programa', 'Desde la carpeta donde está el `.java`'],
    answer: 2,
    explanation: 'Las rutas relativas parten del directorio de trabajo, que es desde donde se lanzó el programa (en un IDE, normalmente la carpeta del proyecto).',
  },
  {
    id: 'nio-6',
    type: 'quiz',
    title: 'Ficheros enormes',
    prompt: 'Tienes que contar las líneas de un fichero de 20 GB. ¿Qué método es el adecuado?',
    options: ['`Files.readString`', '`Files.readAllLines`', '`Files.lines` dentro de un try-with-resources', 'Cualquiera: todos leen igual'],
    answer: 2,
    explanation: 'Los dos primeros cargan el fichero entero en memoria. `Files.lines` lo va leyendo según se necesita.',
  },
];
