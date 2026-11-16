import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'mapas-1',
    type: 'code',
    title: 'La agenda',
    prompt:
      'Lee una agenda: primero cuántos contactos hay y, de cada uno, el nombre y el teléfono. Guárdala en un `HashMap<String, String>`. Después lee nombres hasta `fin` y muestra el teléfono de cada uno, o `Desconocido` si no está.\n\nPara la entrada:\n\n```text\n2\nAda 600111222\nAlan 600333444\nAlan Linus fin\n```\n\nLa salida es:\n\n```text\n600333444\nDesconocido\n```',
    starter: java`
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: 'Para consultar: `agenda.getOrDefault(nombre, "Desconocido")`.',
    solution: java`
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Map<String, String> agenda = new HashMap<>();

        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            agenda.put(teclado.next(), teclado.next());
        }

        String nombre = teclado.next();
        while (!nombre.equals("fin")) {
            System.out.println(agenda.getOrDefault(nombre, "Desconocido"));
            nombre = teclado.next();
        }
    }
}
`,
    require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*String\\s*>', message: 'Usa un `Map<String, String>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '2\nAda 600111222\nAlan 600333444\nAlan Linus fin\n', expected: '600333444\nDesconocido\n' },
      { name: 'Contacto actualizado', stdin: '2\nAda 1\nAda 2\nAda fin\n', expected: '2\n' },
      { name: 'Agenda vacía', stdin: '0\nAda fin\n', expected: 'Desconocido\n' },
    ],
  },
  {
    id: 'mapas-2',
    type: 'code',
    title: 'Frecuencia de letras',
    prompt:
      'Lee una palabra y cuenta cuántas veces aparece cada letra. Muéstralas en **orden alfabético**, una por línea, con el formato `letra: veces`. Usa un `TreeMap<Character, Integer>`.\n\nPara la entrada `banana`:\n\n```text\na: 3\nb: 1\nn: 2\n```',
    starter: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String palabra = teclado.next();

    }
}
`,
    hint: 'Para cada `char c`: `cuenta.put(c, cuenta.getOrDefault(c, 0) + 1);`. Después recorre `cuenta.entrySet()`.',
    solution: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String palabra = teclado.next();

        Map<Character, Integer> cuenta = new TreeMap<>();
        for (char c : palabra.toCharArray()) {
            cuenta.put(c, cuenta.getOrDefault(c, 0) + 1);
        }

        for (Map.Entry<Character, Integer> e : cuenta.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
`,
    require: [{ pattern: 'TreeMap\\s*<', message: 'Usa un `TreeMap`.' }],
    tests: [
      { name: 'banana', stdin: 'banana\n', expected: 'a: 3\nb: 1\nn: 2\n' },
      { name: 'Una letra', stdin: 'zzz\n', expected: 'z: 3\n' },
      { name: 'Todas distintas', stdin: 'java\n', expected: 'a: 2\nj: 1\nv: 1\n' },
    ],
  },
  {
    id: 'mapas-3',
    type: 'code',
    title: 'Ventas por producto',
    prompt:
      'Lee una lista de ventas con el formato `producto importe` y acumula el **total vendido de cada producto**. Muestra los productos en orden alfabético con su total (dos decimales) y, al final, el producto que más ha vendido.\n\nEl `main` lee cuántas ventas hay.\n\nPara la entrada:\n\n```text\n5\ncafé 1,5\ntostada 2\ncafé 1,5\nzumo 3\ncafé 1,2\n```\n\nLa salida es:\n\n```text\ncafé: 4,20\ntostada: 2,00\nzumo: 3,00\nMás vendido: café\n```',
    starter: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Acumula con `ventas.put(p, ventas.getOrDefault(p, 0.0) + importe)`. Para el más vendido, recorre `entrySet()` guardando la entrada con mayor valor (con `>` estricto, gana el primero en orden alfabético).',
    solution: java`
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Map<String, Double> ventas = new TreeMap<>();

        for (int i = 0; i < n; i++) {
            String producto = teclado.next();
            double importe = teclado.nextDouble();
            ventas.put(producto, ventas.getOrDefault(producto, 0.0) + importe);
        }

        String mejor = null;
        double maximo = -1;
        for (Map.Entry<String, Double> e : ventas.entrySet()) {
            System.out.printf("%s: %.2f%n", e.getKey(), e.getValue());
            if (e.getValue() > maximo) {
                maximo = e.getValue();
                mejor = e.getKey();
            }
        }
        System.out.println("Más vendido: " + mejor);
    }
}
`,
    require: [{ pattern: 'Map\\s*<\\s*String\\s*,\\s*Double\\s*>', message: 'Usa un `Map<String, Double>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '5\ncafé 1,5\ntostada 2\ncafé 1,5\nzumo 3\ncafé 1,2\n', expected: 'café: 4,20\ntostada: 2,00\nzumo: 3,00\nMás vendido: café\n' },
      { name: 'Un producto', stdin: '1\nagua 0,8\n', expected: 'agua: 0,80\nMás vendido: agua\n' },
      { name: 'Empate', stdin: '2\nzumo 2\nbollo 2\n', expected: 'bollo: 2,00\nzumo: 2,00\nMás vendido: bollo\n' },
    ],
  },
  {
    id: 'mapas-4',
    type: 'code',
    title: 'Agrupar por inicial',
    prompt:
      'Lee una lista de nombres y agrúpalos por su **primera letra** en un `TreeMap<Character, List<String>>`. Dentro de cada grupo, los nombres van en el orden en que se leyeron. Usa `computeIfAbsent`.\n\nPara la entrada `Ana Bruno Alba Carla Beatriz Andrés`:\n\n```text\nA: [Ana, Alba, Andrés]\nB: [Bruno, Beatriz]\nC: [Carla]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] nombres = teclado.nextLine().split(" ");

    }
}
`,
    hint: '`grupos.computeIfAbsent(nombre.charAt(0), c -> new ArrayList<>()).add(nombre);`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] nombres = teclado.nextLine().split(" ");

        Map<Character, List<String>> grupos = new TreeMap<>();
        for (String nombre : nombres) {
            grupos.computeIfAbsent(nombre.charAt(0), c -> new ArrayList<>()).add(nombre);
        }

        for (Map.Entry<Character, List<String>> e : grupos.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*computeIfAbsent\\s*\\(', message: 'Usa `computeIfAbsent`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'Ana Bruno Alba Carla Beatriz Andrés\n', expected: 'A: [Ana, Alba, Andrés]\nB: [Bruno, Beatriz]\nC: [Carla]\n' },
      { name: 'Un grupo', stdin: 'Zoe Zaida\n', expected: 'Z: [Zoe, Zaida]\n' },
    ],
  },
  {
    id: 'mapas-5',
    type: 'quiz',
    title: 'Clave repetida',
    prompt: '¿Qué imprime este código?\n\n```java\nMap<String, Integer> m = new HashMap<>();\nm.put("a", 1);\nm.put("b", 2);\nm.put("a", 3);\nSystem.out.println(m.size() + " " + m.get("a"));\n```',
    options: ['`3 1`', '`3 3`', '`2 3`', '`2 1`'],
    answer: 2,
    explanation: 'Las claves no se repiten: el segundo `put` con `"a"` sustituye el valor. Quedan dos pares.',
  },
  {
    id: 'mapas-6',
    type: 'quiz',
    title: 'Una clave que no está',
    prompt: 'Con `Map<String, Integer> m = new HashMap<>();` vacío, ¿qué ocurre con `int x = m.get("z");`?',
    options: ['`x` vale 0', '`x` vale -1', 'Lanza `NullPointerException`', 'No compila'],
    answer: 2,
    explanation: '`get` devuelve `null`, y al convertir ese `null` en `int` se lanza `NullPointerException`. `getOrDefault("z", 0)` lo evita.',
  },
];
