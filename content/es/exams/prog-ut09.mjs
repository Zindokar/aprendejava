import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT9 · Colecciones y genéricos',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué colección elegirías para guardar los DNI de los alumnos matriculados, sin repetidos y sin importar el orden, con búsquedas muy rápidas?',
      options: ['`ArrayList<String>`', '`HashSet<String>`', '`TreeMap<String, String>`', '`ArrayDeque<String>`'],
      answer: 1,
      explanation: 'Un `HashSet` no admite repetidos y comprueba si un elemento está de forma casi inmediata.',
    },
    {
      id: 'q2',
      prompt: '¿Qué imprime este código?\n\n```java\nList<String> l = new ArrayList<>();\nl.add("a");\nl.add("b");\nl.add(0, "c");\nl.remove("a");\nSystem.out.println(l);\n```',
      options: ['`[b, c]`', '`[c, b]`', '`[c, a, b]`', '`[a, b]`'],
      answer: 1,
      explanation: 'Tras los `add`: `[c, a, b]`. Al borrar «a» queda `[c, b]`.',
    },
    {
      id: 'q3',
      prompt: '¿Por qué no compila `List<int> numeros = new ArrayList<>();`?',
      options: [
        'Porque falta el tamaño inicial',
        'Porque los genéricos solo admiten clases: hay que usar `Integer`',
        'Porque `List` es una interfaz',
        'Porque el diamante `<>` está vacío',
      ],
      answer: 1,
      explanation: 'Las colecciones guardan objetos; los primitivos se envuelven en su wrapper.',
    },
    {
      id: 'q4',
      prompt: '¿Qué ocurre si borras elementos de un `ArrayList` con `lista.remove(x)` dentro de un for-each que la recorre?',
      options: [
        'Funciona sin problemas',
        'Se lanza `ConcurrentModificationException`',
        'Se borran todos los elementos',
        'No compila',
      ],
      answer: 1,
      explanation: 'Hay que usar el `remove()` de un `Iterator` explícito o `removeIf`.',
    },
    {
      id: 'q5',
      prompt: '¿Qué devuelve `mapa.get(clave)` si la clave no existe en un `HashMap`?',
      options: ['Una excepción', '`0`', '`null`', 'Una cadena vacía'],
      answer: 2,
      explanation: 'Para obtener un valor por defecto se usa `getOrDefault`.',
    },
    {
      id: 'q6',
      prompt: '¿Qué imprime este código?\n\n```java\nMap<String, Integer> m = new TreeMap<>();\nm.put("pera", 3);\nm.put("kiwi", 5);\nm.put("pera", 1);\nSystem.out.println(m);\n```',
      options: ['`{pera=3, kiwi=5, pera=1}`', '`{kiwi=5, pera=1}`', '`{pera=1, kiwi=5}`', '`{kiwi=5, pera=3}`'],
      answer: 1,
      explanation: 'La clave repetida sustituye el valor, y el `TreeMap` ordena las claves alfabéticamente.',
    },
    {
      id: 'q7',
      prompt: 'Para guardar objetos de una clase tuya en un `HashSet` y que no se repitan los que tienen los mismos datos, ¿qué debe redefinir la clase?',
      options: ['Solo `toString`', '`equals` y `hashCode`', 'Solo `compareTo`', 'Nada: el conjunto lo detecta solo'],
      answer: 1,
      explanation: '`HashSet` usa `hashCode` para localizar y `equals` para comparar.',
    },
    {
      id: 'q8',
      prompt: 'Una clase implementa `Comparable<Alumno>` y su `compareTo` compara por nombre. ¿Qué hace `Collections.sort(lista)`?',
      options: [
        'Nada: hace falta un `Comparator`',
        'Ordena los alumnos por nombre',
        'Ordena los alumnos por el orden en que se crearon',
        'Lanza una excepción',
      ],
      answer: 1,
      explanation: 'Sin `Comparator`, `sort` usa el orden natural que define `compareTo`.',
    },
    {
      id: 'q9',
      prompt: 'Se apilan (con `push`) 1, 2 y 3 en un `ArrayDeque`. ¿Qué devuelve el primer `pop()`?',
      options: ['1', '2', '3', '`null`'],
      answer: 2,
      explanation: 'Una pila es LIFO: sale primero el último que entró.',
    },
    {
      id: 'q10',
      prompt: '¿Qué imprime este código?\n\n```java\nList<Integer> l = List.of(3, 8, 1, 6);\nSystem.out.println(l.stream()\n        .filter(n -> n > 2)\n        .map(n -> n * 10)\n        .toList());\n```',
      options: ['`[30, 80, 60]`', '`[3, 8, 6]`', '`[30, 80, 10, 60]`', '`3`'],
      answer: 0,
      explanation: 'Se filtran 3, 8 y 6, y cada uno se multiplica por 10.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut09-p1',
      type: 'code',
      title: 'El ranking de palabras',
      prompt:
        'Lee un texto (una línea) y cuenta cuántas veces aparece cada palabra, **ignorando mayúsculas**. Muestra las **3 palabras más frecuentes** con el formato `palabra: veces`, de más a menos frecuente; a igualdad de veces, en orden **alfabético**. Si hay menos de 3 palabras distintas, muestra las que haya.\n\nPara la entrada `El sol y el mar y EL cielo y la luna`:\n\n```text\nel: 3\ny: 3\ncielo: 1\n```',
      starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().toLowerCase().split(" ");

    }
}
`,
      hint: 'Cuenta en un `Map<String, Integer>`. Pasa `entrySet()` a una lista y ordénala con `Map.Entry.<String, Integer>comparingByValue().reversed().thenComparing(Map.Entry.comparingByKey())`, o con una lambda que compare primero los valores y luego las claves.',
      solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().toLowerCase().split(" ");

        Map<String, Integer> cuenta = new HashMap<>();
        for (String p : palabras) {
            cuenta.put(p, cuenta.getOrDefault(p, 0) + 1);
        }

        List<Map.Entry<String, Integer>> entradas = new ArrayList<>(cuenta.entrySet());
        entradas.sort((a, b) -> {
            if (!a.getValue().equals(b.getValue())) {
                return Integer.compare(b.getValue(), a.getValue());
            }
            return a.getKey().compareTo(b.getKey());
        });

        for (int i = 0; i < Math.min(3, entradas.size()); i++) {
            System.out.println(entradas.get(i).getKey() + ": " + entradas.get(i).getValue());
        }
    }
}
`,
      require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*Integer\\s*>', message: 'Cuenta las palabras en un `Map<String, Integer>`.' }],
      tests: [
        { name: 'Ejemplo', stdin: 'El sol y el mar y EL cielo y la luna\n', expected: 'el: 3\ny: 3\ncielo: 1\n' },
        { name: 'Dos palabras distintas', stdin: 'hola Hola adiós\n', expected: 'hola: 2\nadiós: 1\n' },
        { name: 'Todas distintas', stdin: 'd c b a\n', expected: 'a: 1\nb: 1\nc: 1\n' },
      ],
    },
    {
      id: 'exam-prog-ut09-p2',
      type: 'code',
      title: 'Notas por asignatura',
      prompt:
        'Lee notas con el formato `alumno asignatura nota` y, usando colecciones (o streams), muestra para cada **asignatura**, en orden alfabético:\n\n`asignatura: media (n notas) mejor: alumno`\n\ndonde la media lleva dos decimales y `mejor` es el alumno con la nota más alta de esa asignatura (si empatan, el que aparece primero en la entrada).\n\nEl `main` lee cuántas notas hay.\n\nPara la entrada:\n\n```text\n5\nAda PROG 9\nAlan PROG 7,5\nAda ED 6\nGrace PROG 9\nAlan ED 8\n```\n\nLa salida es:\n\n```text\nED: 7,00 (2 notas) mejor: Alan\nPROG: 8,50 (3 notas) mejor: Ada\n```',
      starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Nota> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(new Nota(teclado.next(), teclado.next(), teclado.nextDouble()));
        }

        // Completa

    }
}

record Nota(String alumno, String asignatura, double valor) { }
`,
      hint: 'Agrupa en un `TreeMap<String, List<Nota>>` con `computeIfAbsent`. Para cada asignatura, recorre su lista sumando y buscando la nota máxima (con `>` estricto, gana el primero).',
      solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Nota> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(new Nota(teclado.next(), teclado.next(), teclado.nextDouble()));
        }

        Map<String, List<Nota>> porAsignatura = new TreeMap<>();
        for (Nota nota : notas) {
            porAsignatura.computeIfAbsent(nota.asignatura(), a -> new ArrayList<>()).add(nota);
        }

        for (Map.Entry<String, List<Nota>> e : porAsignatura.entrySet()) {
            List<Nota> lista = e.getValue();
            double suma = 0;
            Nota mejor = lista.get(0);
            for (Nota nota : lista) {
                suma += nota.valor();
                if (nota.valor() > mejor.valor()) {
                    mejor = nota;
                }
            }
            System.out.printf("%s: %.2f (%d notas) mejor: %s%n",
                    e.getKey(), suma / lista.size(), lista.size(), mejor.alumno());
        }
    }
}

record Nota(String alumno, String asignatura, double valor) { }
`,
      tests: [
        { name: 'Ejemplo', stdin: '5\nAda PROG 9\nAlan PROG 7,5\nAda ED 6\nGrace PROG 9\nAlan ED 8\n', expected: 'ED: 7,00 (2 notas) mejor: Alan\nPROG: 8,50 (3 notas) mejor: Ada\n' },
        { name: 'Una asignatura', stdin: '1\nLinus BD 4,25\n', expected: 'BD: 4,25 (1 notas) mejor: Linus\n' },
        { name: 'Tres asignaturas', stdin: '3\nA Z 1\nB M 2\nC A 3\n', expected: 'A: 3,00 (1 notas) mejor: C\nM: 2,00 (1 notas) mejor: B\nZ: 1,00 (1 notas) mejor: A\n' },
      ],
    },
  ],
};
