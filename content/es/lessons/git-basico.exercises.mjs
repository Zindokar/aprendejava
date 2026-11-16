import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'git-1',
    type: 'code',
    title: 'Un .gitignore en miniatura',
    prompt:
      'Implementa una versión simplificada de las reglas de `.gitignore`. La entrada tiene primero las líneas del `.gitignore`, después una línea `---` y después rutas de ficheros (con `/` como separador). Para cada ruta, muestra `ignorado` o `versionado`.\n\nReglas a implementar:\n\n- Las líneas vacías y las que empiezan por `#` no cuentan.\n- `*.ext` ignora cualquier fichero cuyo nombre termine en `.ext`, esté donde esté.\n- `carpeta/` ignora todo lo que esté dentro de una carpeta con ese nombre, a cualquier nivel.\n- Cualquier otro patrón ignora los ficheros cuyo **nombre** (la última parte de la ruta) sea exactamente ese.\n\nPara la entrada:\n\n```text\n# generados\n*.class\ntarget/\n.env\n---\nsrc/Main.java\ntarget/classes/Main.class\nsrc/Main.class\n.env\nconfig/.env\nREADME.md\n```\n\nLa salida es:\n\n```text\nsrc/Main.java: versionado\ntarget/classes/Main.class: ignorado\nsrc/Main.class: ignorado\n.env: ignorado\nconfig/.env: ignorado\nREADME.md: versionado\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> patrones = new ArrayList<>();
        String linea;
        while (!(linea = in.readLine()).equals("---")) {
            linea = linea.trim();
            if (!linea.isEmpty() && !linea.startsWith("#")) {
                patrones.add(linea);
            }
        }
        while ((linea = in.readLine()) != null) {
            System.out.println(linea + ": " + (ignorado(linea, patrones) ? "ignorado" : "versionado"));
        }
    }

    static boolean ignorado(String ruta, List<String> patrones) {
        // Completa
        return false;
    }
}
`,
    hint: 'Separa la ruta: `String[] partes = ruta.split("/")`; el nombre es la última parte. Para `carpeta/`, mira si alguna de las partes anteriores a la última es igual a `carpeta`. Para `*.ext`, `nombre.endsWith(patron.substring(1))`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> patrones = new ArrayList<>();
        String linea;
        while (!(linea = in.readLine()).equals("---")) {
            linea = linea.trim();
            if (!linea.isEmpty() && !linea.startsWith("#")) {
                patrones.add(linea);
            }
        }
        while ((linea = in.readLine()) != null) {
            System.out.println(linea + ": " + (ignorado(linea, patrones) ? "ignorado" : "versionado"));
        }
    }

    static boolean ignorado(String ruta, List<String> patrones) {
        String[] partes = ruta.split("/");
        String nombre = partes[partes.length - 1];
        for (String p : patrones) {
            if (p.startsWith("*.")) {
                if (nombre.endsWith(p.substring(1))) return true;
            } else if (p.endsWith("/")) {
                String carpeta = p.substring(0, p.length() - 1);
                for (int i = 0; i < partes.length - 1; i++) {
                    if (partes[i].equals(carpeta)) return true;
                }
            } else if (nombre.equals(p)) {
                return true;
            }
        }
        return false;
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: '# generados\n*.class\ntarget/\n.env\n---\nsrc/Main.java\ntarget/classes/Main.class\nsrc/Main.class\n.env\nconfig/.env\nREADME.md\n',
        expected: 'src/Main.java: versionado\ntarget/classes/Main.class: ignorado\nsrc/Main.class: ignorado\n.env: ignorado\nconfig/.env: ignorado\nREADME.md: versionado\n',
      },
      {
        name: 'Carpeta a cualquier nivel, no fichero con ese nombre',
        stdin: 'build/\n---\nmodulo/build/app.jar\nbuild\nsrc/builder/A.java\n',
        expected: 'modulo/build/app.jar: ignorado\nbuild: versionado\nsrc/builder/A.java: versionado\n',
      },
    ],
  },
  {
    id: 'git-2',
    type: 'code',
    title: 'Interpretar git status',
    prompt:
      'La orden `git status --short` muestra cada fichero con dos letras: la primera es su estado en el **área de preparación** y la segunda en el **directorio de trabajo** (`M` modificado, `A` añadido, `D` borrado, espacio sin cambios); `??` significa sin seguimiento. Lee esa salida y cuenta cuántos ficheros están **preparados** (primera letra distinta de espacio y de `?`), cuántos tienen **cambios sin preparar** (segunda letra distinta de espacio y de `?`) y cuántos están **sin seguimiento**. Un fichero puede contar en los dos primeros grupos.\n\nPara la entrada:\n\n```text\nM  src/Notas.java\n M src/Alumno.java\nMM src/Main.java\nA  src/Boletin.java\n?? apuntes.txt\n```\n\nLa salida es:\n\n```text\nPreparados: 3\nSin preparar: 2\nSin seguimiento: 1\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Para cada línea, `char x = linea.charAt(0)` y `char y = linea.charAt(1)`. Si `x == \'?\'`, es sin seguimiento; si no, cuenta `x != \' \'` y `y != \' \'` por separado.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        int preparados = 0, sinPreparar = 0, sinSeguimiento = 0;
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.length() < 3) continue;
            char x = linea.charAt(0);
            char y = linea.charAt(1);
            if (x == '?') {
                sinSeguimiento++;
            } else {
                if (x != ' ') preparados++;
                if (y != ' ') sinPreparar++;
            }
        }
        System.out.println("Preparados: " + preparados);
        System.out.println("Sin preparar: " + sinPreparar);
        System.out.println("Sin seguimiento: " + sinSeguimiento);
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'M  src/Notas.java\n M src/Alumno.java\nMM src/Main.java\nA  src/Boletin.java\n?? apuntes.txt\n', expected: 'Preparados: 3\nSin preparar: 2\nSin seguimiento: 1\n' },
      { name: 'Borrados', stdin: 'D  viejo.java\n D otro.java\n', expected: 'Preparados: 1\nSin preparar: 1\nSin seguimiento: 0\n' },
    ],
  },
  {
    id: 'git-3',
    type: 'quiz',
    title: 'Las tres áreas',
    prompt: 'Has modificado `Main.java` y has ejecutado `git add Main.java`. ¿Dónde está el cambio ahora?',
    options: ['Solo en el directorio de trabajo', 'En el área de preparación, listo para el próximo commit', 'Ya en el repositorio', 'En GitHub'],
    answer: 1,
    explanation: '`git add` prepara el cambio; hasta el `git commit` no pasa al repositorio, y hasta el `git push` no sale de tu ordenador.',
  },
  {
    id: 'git-4',
    type: 'quiz',
    title: 'Distribuido',
    prompt: '¿Qué significa que Git sea un sistema de control de versiones **distribuido**?',
    options: [
      'Que solo funciona en red',
      'Que cada copia del repositorio contiene la historia completa del proyecto',
      'Que los ficheros se reparten entre varios servidores',
      'Que es gratuito',
    ],
    answer: 1,
    explanation: 'Se puede trabajar sin conexión y cualquier copia sirve de respaldo.',
  },
  {
    id: 'git-5',
    type: 'quiz',
    title: 'Un buen mensaje',
    prompt: '¿Cuál es el mejor mensaje de commit?',
    options: ['`cambios`', '`arreglos varios`', '`Corrige la media cuando un alumno no tiene notas`', '`commit 27`'],
    answer: 2,
    explanation: 'Un buen mensaje dice qué cambia y por qué, para entender la historia sin abrir el código.',
  },
  {
    id: 'git-6',
    type: 'quiz',
    title: 'Un secreto en la historia',
    prompt: 'Subiste por error un fichero con una contraseña y en el siguiente commit lo borraste. ¿Está a salvo la contraseña?',
    options: [
      'Sí: ya no está en el repositorio',
      'No: sigue en la historia de Git y hay que cambiarla',
      'Sí, si el repositorio es privado',
      'Solo si se borra también en local',
    ],
    answer: 1,
    explanation: 'Git guarda todas las versiones. Lo seguro es cambiar la contraseña y, desde el principio, excluir los secretos con `.gitignore`.',
  },
];
