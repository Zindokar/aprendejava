import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ramas-1',
    type: 'code',
    title: '¿Avance rápido o fusión?',
    prompt:
      'Cada rama se describe con la lista de sus commits, del más antiguo al más reciente. Al fusionar la rama `tema` en `main`:\n\n- Si el último commit de `main` está en la historia de `tema`, basta con un **avance rápido**: muestra `fast-forward`.\n- Si no, hay que hacer una **fusión de tres vías**: muestra `merge` y el **ancestro común** (el último commit que aparece en las dos historias).\n- Si el último commit de `tema` ya está en `main`, no hay nada que fusionar: `ya fusionada`.\n\nLa primera línea de la entrada es la historia de `main` y la segunda, la de `tema`.\n\nPara la entrada:\n\n```text\nC1 C2 C3 C6\nC1 C2 C3 C4 C5\n```\n\nLa salida es:\n\n```text\nmerge (ancestro común: C3)\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> main = List.of(teclado.nextLine().trim().split(" "));
        List<String> tema = List.of(teclado.nextLine().trim().split(" "));

    }
}
`,
    hint: 'Comprueba primero `main.contains(ultimo de tema)` (ya fusionada) y después `tema.contains(ultimo de main)` (fast-forward). Para el ancestro, recorre `tema` desde el final buscando el primer commit que esté en `main`.',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> main = List.of(teclado.nextLine().trim().split(" "));
        List<String> tema = List.of(teclado.nextLine().trim().split(" "));

        String ultimoMain = main.get(main.size() - 1);
        String ultimoTema = tema.get(tema.size() - 1);

        if (main.contains(ultimoTema)) {
            System.out.println("ya fusionada");
        } else if (tema.contains(ultimoMain)) {
            System.out.println("fast-forward");
        } else {
            String ancestro = null;
            for (int i = tema.size() - 1; i >= 0 && ancestro == null; i--) {
                if (main.contains(tema.get(i))) {
                    ancestro = tema.get(i);
                }
            }
            System.out.println("merge (ancestro común: " + ancestro + ")");
        }
    }
}
`,
    tests: [
      { name: 'Fusión de tres vías', stdin: 'C1 C2 C3 C6\nC1 C2 C3 C4 C5\n', expected: 'merge (ancestro común: C3)\n' },
      { name: 'Avance rápido', stdin: 'a1 a2\na1 a2 b1 b2\n', expected: 'fast-forward\n' },
      { name: 'Ya fusionada', stdin: 'x1 x2 x3 x4\nx1 x2\n', expected: 'ya fusionada\n' },
      { name: 'Ancestro lejano', stdin: 'r m1 m2 m3\nr t1\n', expected: 'merge (ancestro común: r)\n' },
    ],
  },
  {
    id: 'ramas-2',
    type: 'code',
    title: 'Resolver un conflicto',
    prompt:
      'Lee un fichero con **marcas de conflicto** de Git y resuélvelo según la estrategia indicada en la primera línea: `nuestra` (quedarse con la parte entre `<<<<<<<` y `=======`), `suya` (la parte entre `=======` y `>>>>>>>`) o `ambas` (primero la nuestra y después la suya). Las líneas fuera de los conflictos se copian tal cual y las marcas desaparecen. Puede haber varios conflictos.\n\nPara la entrada:\n\n```text\nsuya\nclass Factura {\n<<<<<<< HEAD\n    double iva = 0.21;\n=======\n    double iva = IVA_GENERAL;\n>>>>>>> nueva-busqueda\n}\n```\n\nLa salida es:\n\n```text\nclass Factura {\n    double iva = IVA_GENERAL;\n}\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String estrategia = in.readLine().trim();

    }
}
`,
    hint: 'Usa una variable de estado: `0` fuera de conflicto, `1` en la parte nuestra, `2` en la suya. Las marcas cambian el estado; en las partes del conflicto, guarda las líneas en dos listas y escríbelas al llegar a `>>>>>>>`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String estrategia = in.readLine().trim();

        int estado = 0;
        List<String> nuestra = new ArrayList<>();
        List<String> suya = new ArrayList<>();
        String linea;
        while ((linea = in.readLine()) != null) {
            if (linea.startsWith("<<<<<<<")) {
                estado = 1;
            } else if (linea.startsWith("=======") && estado == 1) {
                estado = 2;
            } else if (linea.startsWith(">>>>>>>") && estado == 2) {
                if (!estrategia.equals("suya")) nuestra.forEach(System.out::println);
                if (!estrategia.equals("nuestra")) suya.forEach(System.out::println);
                nuestra.clear();
                suya.clear();
                estado = 0;
            } else if (estado == 1) {
                nuestra.add(linea);
            } else if (estado == 2) {
                suya.add(linea);
            } else {
                System.out.println(linea);
            }
        }
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: 'suya\nclass Factura {\n<<<<<<< HEAD\n    double iva = 0.21;\n=======\n    double iva = IVA_GENERAL;\n>>>>>>> nueva-busqueda\n}\n',
        expected: 'class Factura {\n    double iva = IVA_GENERAL;\n}\n',
      },
      {
        name: 'Dos conflictos, ambas',
        stdin: 'ambas\nA\n<<<<<<< HEAD\nB1\n=======\nB2\n>>>>>>> otra\nC\n<<<<<<< HEAD\n=======\nD2\n>>>>>>> otra\n',
        expected: 'A\nB1\nB2\nC\nD2\n',
      },
      {
        name: 'Nuestra',
        stdin: 'nuestra\n<<<<<<< HEAD\nmio\n=======\ntuyo\n>>>>>>> x\n',
        expected: 'mio\n',
      },
    ],
  },
  {
    id: 'ramas-3',
    type: 'quiz',
    title: 'Fast-forward',
    prompt: '¿Cuándo hace Git una fusión por avance rápido (*fast-forward*)?',
    options: [
      'Cuando las dos ramas han cambiado los mismos ficheros',
      'Cuando la rama de destino no ha avanzado desde que se creó la otra rama',
      'Siempre que se usa `git merge`',
      'Cuando hay conflictos',
    ],
    answer: 1,
    explanation: 'Basta con mover el puntero de la rama; no hace falta commit de fusión.',
  },
  {
    id: 'ramas-4',
    type: 'quiz',
    title: 'Push rechazado',
    prompt: '`git push` se rechaza porque un compañero ha subido commits antes que tú. ¿Qué haces?',
    options: [
      '`git push --force`',
      '`git pull`, resolver los conflictos si los hay, y volver a hacer `git push`',
      'Borrar el repositorio y clonarlo de nuevo',
      'Esperar a que tu compañero deshaga sus cambios',
    ],
    answer: 1,
    explanation: 'Forzar el push borraría el trabajo de tu compañero del remoto.',
  },
  {
    id: 'ramas-5',
    type: 'quiz',
    title: 'Pull request',
    prompt: '¿Qué es una *pull request* en GitHub?',
    options: [
      'Una orden para descargar un repositorio',
      'Una petición para fusionar una rama, que el equipo puede revisar y comentar antes de aceptar',
      'Un informe de error',
      'Una copia de seguridad',
    ],
    answer: 1,
    explanation: 'Es el punto central de la revisión de código y de la integración continua en GitHub.',
  },
  {
    id: 'ramas-6',
    type: 'quiz',
    title: 'Conflictos',
    prompt: '¿Cuándo se produce un conflicto al fusionar dos ramas?',
    options: [
      'Siempre que las dos ramas tienen commits nuevos',
      'Cuando las dos ramas han modificado las mismas líneas de un fichero de forma distinta',
      'Cuando una rama tiene más commits que la otra',
      'Cuando los mensajes de commit son iguales',
    ],
    answer: 1,
    explanation: 'Si los cambios están en zonas distintas, Git los combina solo.',
  },
];
