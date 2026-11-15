import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'conjuntos-1',
    type: 'code',
    title: 'Palabras distintas',
    prompt:
      'Lee una frase y muestra cuántas palabras **distintas** tiene y cuáles son, en orden alfabético. Ignora mayúsculas y minúsculas (pásalo todo a minúsculas). Usa un `TreeSet`.\n\nPara la entrada `El perro y el gato y EL loro`:\n\n```text\n5 palabras distintas\n[el, gato, loro, perro, y]\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().toLowerCase().split(" ");

    }
}
`,
    hint: '`TreeSet<String> distintas = new TreeSet<>();` y añade cada palabra con `add`. Después `distintas.size()`.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().toLowerCase().split(" ");

        TreeSet<String> distintas = new TreeSet<>();
        for (String p : palabras) {
            distintas.add(p);
        }
        System.out.println(distintas.size() + " palabras distintas");
        System.out.println(distintas);
    }
}
`,
    require: [{ pattern: 'TreeSet\\s*<\\s*String\\s*>', message: 'Usa un `TreeSet<String>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'El perro y el gato y EL loro\n', expected: '5 palabras distintas\n[el, gato, loro, perro, y]\n' },
      { name: 'Sin repetidas', stdin: 'uno dos tres\n', expected: '3 palabras distintas\n[dos, tres, uno]\n' },
      { name: 'Todas iguales', stdin: 'Sí sí SÍ\n', expected: '1 palabras distintas\n[sí]\n' },
    ],
  },
  {
    id: 'conjuntos-2',
    type: 'code',
    title: 'El primer repetido',
    prompt:
      'Lee números enteros hasta el `0` y muestra el **primero que aparece por segunda vez**. Si ninguno se repite, muestra `Sin repetidos`. Usa un `HashSet` y aprovecha que `add` devuelve `false` si el elemento ya estaba.\n\nPara la entrada `4 7 1 9 7 4 0`:\n\n```text\n7\n```',
    starter: java`
import java.util.HashSet;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: 'Recorre los números; si `!vistos.add(n)`, ese es el primer repetido: imprímelo y termina.',
    solution: java`
import java.util.HashSet;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Set<Integer> vistos = new HashSet<>();

        int n = teclado.nextInt();
        while (n != 0) {
            if (!vistos.add(n)) {
                System.out.println(n);
                return;
            }
            n = teclado.nextInt();
        }
        System.out.println("Sin repetidos");
    }
}
`,
    require: [{ pattern: 'HashSet\\s*<', message: 'Usa un `HashSet`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 7 1 9 7 4 0\n', expected: '7\n' },
      { name: 'Sin repetidos', stdin: '1 2 3 0\n', expected: 'Sin repetidos\n' },
      { name: 'Seguidos', stdin: '5 5 0\n', expected: '5\n' },
      { name: 'Vacío', stdin: '0\n', expected: 'Sin repetidos\n' },
    ],
  },
  {
    id: 'conjuntos-3',
    type: 'code',
    title: 'Aficiones en común',
    prompt:
      'Lee dos líneas con las aficiones de dos personas, separadas por espacios. Muestra, en orden alfabético:\n\n1. Las aficiones que tienen **en común**.\n2. Las que tiene **solo la primera**.\n3. **Todas** las aficiones entre las dos.\n\nUsa `TreeSet` y los métodos `retainAll`, `removeAll` y `addAll` sobre copias.\n\nPara la entrada:\n\n```text\ncine leer correr cocinar\ncorrer nadar cine\n```\n\nLa salida es:\n\n```text\nEn común: [cine, correr]\nSolo la primera: [cocinar, leer]\nTodas: [cine, cocinar, correr, leer, nadar]\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Set<String> a = new TreeSet<>(List.of(teclado.nextLine().split(" ")));
        Set<String> b = new TreeSet<>(List.of(teclado.nextLine().split(" ")));

    }
}
`,
    hint: '`Set<String> comun = new TreeSet<>(a); comun.retainAll(b);` y lo mismo con `removeAll` y `addAll`.',
    solution: java`
import java.util.List;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Set<String> a = new TreeSet<>(List.of(teclado.nextLine().split(" ")));
        Set<String> b = new TreeSet<>(List.of(teclado.nextLine().split(" ")));

        Set<String> comun = new TreeSet<>(a);
        comun.retainAll(b);
        Set<String> soloA = new TreeSet<>(a);
        soloA.removeAll(b);
        Set<String> todas = new TreeSet<>(a);
        todas.addAll(b);

        System.out.println("En común: " + comun);
        System.out.println("Solo la primera: " + soloA);
        System.out.println("Todas: " + todas);
    }
}
`,
    require: [
      { pattern: '\\.\\s*retainAll\\s*\\(', message: 'Calcula la intersección con `retainAll`.' },
      { pattern: '\\.\\s*removeAll\\s*\\(', message: 'Calcula la diferencia con `removeAll`.' },
      { pattern: '\\.\\s*addAll\\s*\\(', message: 'Calcula la unión con `addAll`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: 'cine leer correr cocinar\ncorrer nadar cine\n', expected: 'En común: [cine, correr]\nSolo la primera: [cocinar, leer]\nTodas: [cine, cocinar, correr, leer, nadar]\n' },
      { name: 'Nada en común', stdin: 'a b\nc\n', expected: 'En común: []\nSolo la primera: [a, b]\nTodas: [a, b, c]\n' },
      { name: 'Iguales', stdin: 'x y\ny x\n', expected: 'En común: [x, y]\nSolo la primera: []\nTodas: [x, y]\n' },
    ],
  },
  {
    id: 'conjuntos-4',
    type: 'code',
    title: 'Sin repetir y sin desordenar',
    prompt:
      'Lee una lista de ciudades visitadas (con repeticiones) y muéstralas **sin repetidos y en el orden de la primera visita**. Usa un `LinkedHashSet`.\n\nPara la entrada `Sevilla Cádiz Sevilla Huelva Cádiz`:\n\n```text\n[Sevilla, Cádiz, Huelva]\n```',
    starter: java`
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> visitas = List.of(teclado.nextLine().split(" "));

    }
}
`,
    hint: '`Set<String> ciudades = new LinkedHashSet<>(visitas);`',
    solution: java`
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> visitas = List.of(teclado.nextLine().split(" "));

        Set<String> ciudades = new LinkedHashSet<>(visitas);
        System.out.println(ciudades);
    }
}
`,
    require: [{ pattern: 'LinkedHashSet\\s*<', message: 'Usa un `LinkedHashSet`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'Sevilla Cádiz Sevilla Huelva Cádiz\n', expected: '[Sevilla, Cádiz, Huelva]\n' },
      { name: 'Orden inverso al alfabético', stdin: 'Zamora Ávila Zamora\n', expected: '[Zamora, Ávila]\n' },
    ],
  },
  {
    id: 'conjuntos-5',
    type: 'quiz',
    title: 'Qué implementación',
    prompt: 'Necesitas guardar números sin repetidos y obtenerlos siempre ordenados de menor a mayor. ¿Qué usas?',
    options: ['`ArrayList<Integer>`', '`HashSet<Integer>`', '`TreeSet<Integer>`', '`LinkedHashSet<Integer>`'],
    answer: 2,
    explanation: '`TreeSet` no admite repetidos y mantiene los elementos en su orden natural.',
  },
  {
    id: 'conjuntos-6',
    type: 'quiz',
    title: 'Objetos repetidos',
    prompt: 'La clase `Punto` **no** redefine `equals` ni `hashCode`. ¿Cuántos elementos tiene el conjunto?\n\n```java\nSet<Punto> s = new HashSet<>();\ns.add(new Punto(1, 2));\ns.add(new Punto(1, 2));\ns.add(new Punto(3, 4));\n```',
    options: ['1', '2', '3', 'No compila'],
    answer: 2,
    explanation: 'Sin `equals` y `hashCode` propios, cada objeto solo es igual a sí mismo: los dos `Punto(1, 2)` cuentan como distintos.',
  },
];
