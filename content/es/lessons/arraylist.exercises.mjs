import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'arraylist-1',
    type: 'code',
    title: 'Hasta que diga fin',
    prompt:
      'Lee palabras hasta encontrar `fin` y guárdalas en un `ArrayList<String>`. Después muestra la lista y cuántas palabras tiene.\n\nPara la entrada `sol luna estrella fin`:\n\n```text\n[sol, luna, estrella]\n3 palabras\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: '`ArrayList<String> palabras = new ArrayList<>();`, un bucle que lee con `next()` y `add`, y al final `palabras.size()`.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ArrayList<String> palabras = new ArrayList<>();

        String p = teclado.next();
        while (!p.equals("fin")) {
            palabras.add(p);
            p = teclado.next();
        }

        System.out.println(palabras);
        System.out.println(palabras.size() + " palabras");
    }
}
`,
    require: [{ pattern: 'ArrayList\\s*<\\s*String\\s*>', message: 'Usa un `ArrayList<String>`.' }],
    tests: [
      { name: 'Tres palabras', stdin: 'sol luna estrella fin\n', expected: '[sol, luna, estrella]\n3 palabras\n' },
      { name: 'Ninguna', stdin: 'fin\n', expected: '[]\n0 palabras\n' },
      { name: 'Repetidas', stdin: 'a a b fin\n', expected: '[a, a, b]\n3 palabras\n' },
    ],
  },
  {
    id: 'arraylist-2',
    type: 'code',
    title: 'Por encima de la media',
    prompt:
      'Lee números enteros hasta el `0` (que no cuenta) y guárdalos en un `ArrayList<Integer>`. Muestra la media con dos decimales y, después, los números que están **por encima** de la media, separados por espacios. Habrá al menos un número.\n\nPara la entrada `4 8 6 2 10 0`:\n\n```text\nMedia: 6,00\n8 10 \n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`,
    hint: 'Primero llena la lista y suma; luego calcula la media con `(double) suma / lista.size()`; por último, recorre la lista otra vez imprimiendo los mayores.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ArrayList<Integer> numeros = new ArrayList<>();
        int suma = 0;

        int n = teclado.nextInt();
        while (n != 0) {
            numeros.add(n);
            suma += n;
            n = teclado.nextInt();
        }

        double media = (double) suma / numeros.size();
        System.out.printf("Media: %.2f%n", media);
        for (int x : numeros) {
            if (x > media) {
                System.out.print(x + " ");
            }
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: 'ArrayList\\s*<\\s*Integer\\s*>', message: 'Usa un `ArrayList<Integer>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 8 6 2 10 0\n', expected: 'Media: 6,00\n8 10 \n' },
      { name: 'Todos iguales', stdin: '5 5 5 0\n', expected: 'Media: 5,00\n\n' },
      { name: 'Con negativos', stdin: '-3 1 3 0\n', expected: 'Media: 0,33\n1 3 \n' },
    ],
  },
  {
    id: 'arraylist-3',
    type: 'code',
    title: 'La lista de tareas',
    prompt:
      'Gestiona una lista de tareas con órdenes, una por línea:\n\n- `+ texto`: añade la tarea al final.\n- `- n`: borra la tarea de la posición `n` (empezando en 1). Si no existe, muestra `No existe la tarea n`.\n- `?`: muestra las tareas numeradas desde 1, o `Sin tareas` si no hay ninguna.\n\nEl `main` lee cuántas órdenes hay. Las tareas pueden tener espacios.\n\nPara la entrada:\n\n```text\n5\n+ comprar pan\n+ estudiar Java\n- 3\n- 1\n?\n```\n\nLa salida es:\n\n```text\nNo existe la tarea 3\n1. estudiar Java\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        ArrayList<String> tareas = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String linea = teclado.nextLine();
            // Completa
        }
    }
}
`,
    hint: 'Mira el primer carácter con `linea.charAt(0)`. El resto de la línea es `linea.substring(2)`. Para borrar la posición `p` (desde 1), comprueba `p >= 1 && p <= tareas.size()` y haz `tareas.remove(p - 1)`.',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        ArrayList<String> tareas = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String linea = teclado.nextLine();
            char orden = linea.charAt(0);
            if (orden == '+') {
                tareas.add(linea.substring(2));
            } else if (orden == '-') {
                int p = Integer.parseInt(linea.substring(2).trim());
                if (p >= 1 && p <= tareas.size()) {
                    tareas.remove(p - 1);
                } else {
                    System.out.println("No existe la tarea " + p);
                }
            } else if (tareas.isEmpty()) {
                System.out.println("Sin tareas");
            } else {
                for (int j = 0; j < tareas.size(); j++) {
                    System.out.println((j + 1) + ". " + tareas.get(j));
                }
            }
        }
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '5\n+ comprar pan\n+ estudiar Java\n- 3\n- 1\n?\n', expected: 'No existe la tarea 3\n1. estudiar Java\n' },
      { name: 'Lista vacía', stdin: '2\n?\n- 1\n', expected: 'Sin tareas\nNo existe la tarea 1\n' },
      { name: 'Borrar en medio', stdin: '5\n+ a\n+ b\n+ c\n- 2\n?\n', expected: '1. a\n2. c\n' },
    ],
  },
  {
    id: 'arraylist-4',
    type: 'code',
    title: 'Quitar los suspensos',
    prompt:
      'El `main` llena una lista con notas. Usa **`removeIf`** con una lambda para eliminar las notas **menores que 5** y muestra la lista resultante.\n\nPara la entrada `6 3 7,5 4,9 5 10 2`:\n\n```text\n[7.5, 5.0, 10.0]\n```\n\n(La primera cifra indica cuántas notas hay.)',
    starter: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        ArrayList<Double> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(teclado.nextDouble());
        }

        // Elimina las notas menores que 5

        System.out.println(notas);
    }
}
`,
    hint: '`notas.removeIf(nota -> nota < 5);`',
    solution: java`
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        ArrayList<Double> notas = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            notas.add(teclado.nextDouble());
        }

        notas.removeIf(nota -> nota < 5);

        System.out.println(notas);
    }
}
`,
    require: [{ pattern: '\\.\\s*removeIf\\s*\\(', message: 'Usa `removeIf` con una lambda.' }],
    tests: [
      { name: 'Ejemplo', stdin: '6 3 7,5 4,9 5 10 2\n', expected: '[7.5, 5.0, 10.0]\n' },
      { name: 'Todas aprobadas', stdin: '2 5 6\n', expected: '[5.0, 6.0]\n' },
      { name: 'Todas suspensas', stdin: '3 1 2 3\n', expected: '[]\n' },
    ],
  },
  {
    id: 'arraylist-5',
    type: 'quiz',
    title: 'Tipos primitivos',
    prompt: '¿Cuál de estas declaraciones **no** compila?',
    options: ['`ArrayList<Integer> a = new ArrayList<>();`', '`ArrayList<int> a = new ArrayList<>();`', '`ArrayList<String> a = new ArrayList<>();`', '`List<Double> a = new ArrayList<>();`'],
    answer: 1,
    explanation: 'Las colecciones solo guardan objetos: para números enteros se usa el wrapper `Integer`.',
  },
  {
    id: 'arraylist-6',
    type: 'quiz',
    title: 'remove con enteros',
    prompt: '¿Qué imprime este código?\n\n```java\nArrayList<Integer> a = new ArrayList<>();\na.add(10);\na.add(20);\na.add(30);\na.remove(1);\nSystem.out.println(a);\n```',
    options: ['`[20, 30]`', '`[10, 30]`', '`[10, 20, 30]`', 'Lanza una excepción'],
    answer: 1,
    explanation: 'Con un `int` como argumento, `remove` borra por **posición**: la 1 es el 20. Para borrar el valor habría que pasar un `Integer`.',
  },
];
