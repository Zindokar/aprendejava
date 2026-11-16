import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'streams-1',
    type: 'code',
    title: 'Del bucle al stream',
    prompt:
      'El método `aprobados` usa un bucle para devolver las notas mayores o iguales que 5. Reescríbelo **en una sola sentencia** con un stream (`filter` y `toList`), sin bucles.\n\nPara la entrada `7 4 9 5 2`:\n\n```text\n[7, 9, 5]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }
        System.out.println(aprobados(notas));
    }

    static List<Integer> aprobados(List<Integer> notas) {
        List<Integer> resultado = new ArrayList<>();
        for (int n : notas) {
            if (n >= 5) {
                resultado.add(n);
            }
        }
        return resultado;
    }
}
`,
    hint: '`return notas.stream().filter(n -> n >= 5).toList();`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }
        System.out.println(aprobados(notas));
    }

    static List<Integer> aprobados(List<Integer> notas) {
        return notas.stream().filter(n -> n >= 5).toList();
    }
}
`,
    require: [
      { pattern: '\\.\\s*stream\\s*\\(\\s*\\)', message: 'Usa `notas.stream()`.' },
      { pattern: '\\.\\s*filter\\s*\\(', message: 'Filtra con `filter`.' },
    ],
    forbid: [{ pattern: 'resultado\\s*\\.\\s*add', message: 'Sustituye el bucle por el stream.' }],
    tests: [
      { name: 'Ejemplo', stdin: '7 4 9 5 2\n', expected: '[7, 9, 5]\n' },
      { name: 'Ninguno', stdin: '1 2\n', expected: '[]\n' },
      { name: 'Todos', stdin: '10 5\n', expected: '[10, 5]\n' },
    ],
  },
  {
    id: 'streams-2',
    type: 'code',
    title: 'Estadísticas en una línea cada una',
    prompt:
      'Lee números enteros y calcula con streams (`mapToInt`, `sum`, `max`, `average`, `count`…):\n\n1. La suma.\n2. El máximo.\n3. La media, con dos decimales.\n4. Cuántos son negativos.\n\nPara la entrada `4 -2 10 7 -5`:\n\n```text\nSuma: 14\nMáximo: 10\nMedia: 2,80\nNegativos: 2\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }

    }
}
`,
    hint: '`numeros.stream().mapToInt(n -> n).sum()`, `.max().getAsInt()`, `.average().orElse(0)` y `numeros.stream().filter(n -> n < 0).count()`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }

        int suma = numeros.stream().mapToInt(n -> n).sum();
        int maximo = numeros.stream().mapToInt(n -> n).max().getAsInt();
        double media = numeros.stream().mapToInt(n -> n).average().orElse(0);
        long negativos = numeros.stream().filter(n -> n < 0).count();

        System.out.println("Suma: " + suma);
        System.out.println("Máximo: " + maximo);
        System.out.printf("Media: %.2f%n", media);
        System.out.println("Negativos: " + negativos);
    }
}
`,
    require: [{ pattern: '\\.\\s*mapToInt\\s*\\(', message: 'Usa `mapToInt` para obtener un `IntStream`.' }],
    forbid: [{ pattern: '\\bfor\\s*\\([^)]*:\\s*numeros\\s*\\)', message: 'Calcula los resultados con streams, sin recorrer `numeros` con un bucle.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 -2 10 7 -5\n', expected: 'Suma: 14\nMáximo: 10\nMedia: 2,80\nNegativos: 2\n' },
      { name: 'Un número', stdin: '-3\n', expected: 'Suma: -3\nMáximo: -3\nMedia: -3,00\nNegativos: 1\n' },
    ],
  },
  {
    id: 'streams-3',
    type: 'code',
    title: 'Nombres de los mejores',
    prompt:
      'Con la lista de productos, usa un único stream para obtener los **nombres en mayúsculas** de los productos con **precio mayor que 20**, ordenados por **precio de mayor a menor**, y únelos con `Collectors.joining(", ")`.\n\nPara la entrada `4 ratón 15 teclado 35 monitor 180 cable 25`:\n\n```text\nMONITOR, TECLADO, CABLE\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Producto> productos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            productos.add(new Producto(teclado.next(), teclado.nextDouble()));
        }

        String resultado = "";
        // Calcula resultado con un stream

        System.out.println(resultado);
    }
}

record Producto(String nombre, double precio) { }
`,
    hint: '`.filter(p -> p.precio() > 20).sorted(Comparator.comparingDouble(Producto::precio).reversed()).map(p -> p.nombre().toUpperCase()).collect(Collectors.joining(", "))`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Producto> productos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            productos.add(new Producto(teclado.next(), teclado.nextDouble()));
        }

        String resultado = productos.stream()
                .filter(p -> p.precio() > 20)
                .sorted(Comparator.comparingDouble(Producto::precio).reversed())
                .map(p -> p.nombre().toUpperCase())
                .collect(Collectors.joining(", "));

        System.out.println(resultado);
    }
}

record Producto(String nombre, double precio) { }
`,
    require: [{ pattern: 'Collectors\\s*\\.\\s*joining\\s*\\(', message: 'Une los nombres con `Collectors.joining`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 ratón 15 teclado 35 monitor 180 cable 25\n', expected: 'MONITOR, TECLADO, CABLE\n' },
      { name: 'Ninguno caro', stdin: '2 a 1 b 20\n', expected: '\n' },
      { name: 'Uno', stdin: '1 silla 49,99\n', expected: 'SILLA\n' },
    ],
  },
  {
    id: 'streams-4',
    type: 'code',
    title: 'Contar por ciclo',
    prompt:
      'Lee alumnos con el formato `nombre ciclo` y usa `Collectors.groupingBy` con `Collectors.counting()` para contar **cuántos alumnos hay en cada ciclo**. Muestra el mapa ordenado por ciclo (usa `TreeMap::new`).\n\nPara la entrada `5 Ada DAM Alan ASIR Grace DAM Linus DAW Margaret DAM`:\n\n```text\n{ASIR=1, DAM=3, DAW=1}\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Alumno> alumnos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            alumnos.add(new Alumno(teclado.next(), teclado.next()));
        }

        // Agrupa y cuenta

    }
}

record Alumno(String nombre, String ciclo) { }
`,
    hint: '`Map<String, Long> cuenta = alumnos.stream().collect(Collectors.groupingBy(Alumno::ciclo, TreeMap::new, Collectors.counting()));`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Alumno> alumnos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            alumnos.add(new Alumno(teclado.next(), teclado.next()));
        }

        Map<String, Long> cuenta = alumnos.stream()
                .collect(Collectors.groupingBy(Alumno::ciclo, TreeMap::new, Collectors.counting()));
        System.out.println(cuenta);
    }
}

record Alumno(String nombre, String ciclo) { }
`,
    require: [{ pattern: 'Collectors\\s*\\.\\s*groupingBy\\s*\\(', message: 'Usa `Collectors.groupingBy`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '5 Ada DAM Alan ASIR Grace DAM Linus DAW Margaret DAM\n', expected: '{ASIR=1, DAM=3, DAW=1}\n' },
      { name: 'Un ciclo', stdin: '2 A DAM B DAM\n', expected: '{DAM=2}\n' },
    ],
  },
  {
    id: 'streams-5',
    type: 'quiz',
    title: 'Intermedia o terminal',
    prompt: '¿Cuál de estas operaciones es **terminal**?',
    options: ['`filter`', '`map`', '`sorted`', '`count`'],
    answer: 3,
    explanation: '`count` produce un resultado y cierra el stream. Las otras devuelven otro stream y se pueden encadenar.',
  },
  {
    id: 'streams-6',
    type: 'quiz',
    title: 'Qué imprime',
    prompt: '¿Qué imprime este código?\n\n```java\nList<String> l = List.of("uno", "dos", "tres", "cuatro");\nSystem.out.println(l.stream()\n        .filter(s -> s.length() > 3)\n        .map(String::length)\n        .toList());\n```',
    options: ['`[tres, cuatro]`', '`[4, 6]`', '`[3, 3, 4, 6]`', '`2`'],
    answer: 1,
    explanation: 'Pasan el filtro «tres» y «cuatro», y `map` sustituye cada palabra por su longitud.',
  },
];
