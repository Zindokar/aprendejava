import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'pilas-1',
    type: 'code',
    title: 'Al revés con una pila',
    prompt:
      'Lee una frase y muéstrala con las palabras en **orden inverso**, usando una pila (`Deque` con `push` y `pop`).\n\nPara la entrada `uno dos tres cuatro`:\n\n```text\ncuatro tres dos uno\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");

    }
}
`,
    hint: 'Apila todas las palabras con `push`; después, mientras la pila no esté vacía, `pop`. Une el resultado con `String.join(" ", ...)` o con un `StringBuilder`.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");

        Deque<String> pila = new ArrayDeque<>();
        for (String p : palabras) {
            pila.push(p);
        }

        StringBuilder sb = new StringBuilder();
        while (!pila.isEmpty()) {
            sb.append(pila.pop());
            if (!pila.isEmpty()) {
                sb.append(" ");
            }
        }
        System.out.println(sb);
    }
}
`,
    require: [
      { pattern: '\\.\\s*push\\s*\\(', message: 'Apila con `push`.' },
      { pattern: '\\.\\s*pop\\s*\\(', message: 'Desapila con `pop`.' },
    ],
    tests: [
      { name: 'Cuatro palabras', stdin: 'uno dos tres cuatro\n', expected: 'cuatro tres dos uno\n' },
      { name: 'Una', stdin: 'hola\n', expected: 'hola\n' },
    ],
  },
  {
    id: 'pilas-2',
    type: 'code',
    title: 'Paréntesis equilibrados',
    prompt:
      'Escribe el método `boolean equilibrada(String texto)`, que comprueba con una pila si los paréntesis `(` `)` y corchetes `[` `]` están bien emparejados. Los demás caracteres se ignoran.\n\nEl `main` lee varias líneas.\n\nPara la entrada:\n\n```text\n3\n(a[b]c)\n(a[b)c]\n((\n```\n\nLa salida es:\n\n```text\nsí\nno\nno\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        for (int i = 0; i < n; i++) {
            System.out.println(equilibrada(teclado.nextLine()) ? "sí" : "no");
        }
    }

    static boolean equilibrada(String texto) {
        // Completa
        return true;
    }
}
`,
    hint: 'Apila los de apertura. Con uno de cierre: si la pila está vacía o lo que sacas no es su pareja, `false`. Al final, la pila debe estar vacía.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());
        for (int i = 0; i < n; i++) {
            System.out.println(equilibrada(teclado.nextLine()) ? "sí" : "no");
        }
    }

    static boolean equilibrada(String texto) {
        Deque<Character> pila = new ArrayDeque<>();
        for (char c : texto.toCharArray()) {
            if (c == '(' || c == '[') {
                pila.push(c);
            } else if (c == ')' || c == ']') {
                if (pila.isEmpty()) {
                    return false;
                }
                char abierto = pila.pop();
                if ((c == ')' && abierto != '(') || (c == ']' && abierto != '[')) {
                    return false;
                }
            }
        }
        return pila.isEmpty();
    }
}
`,
    require: [{ pattern: 'Deque\\s*<\\s*Character\\s*>', message: 'Usa una pila `Deque<Character>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '3\n(a[b]c)\n(a[b)c]\n((\n', expected: 'sí\nno\nno\n' },
      { name: 'Cierre sin apertura', stdin: '2\n)(\nsin nada\n', expected: 'no\nsí\n' },
      { name: 'Anidados', stdin: '1\n[([])()]\n', expected: 'sí\n' },
    ],
  },
  {
    id: 'pilas-3',
    type: 'code',
    title: 'La cola de la panadería',
    prompt:
      'Simula una cola con órdenes, una por línea:\n\n- `llega nombre`: la persona se pone al final de la cola.\n- `atender`: se atiende a la primera; muestra `Atendido: nombre`, o `Nadie en la cola` si está vacía.\n\nAl terminar, muestra `Quedan: n`. Usa un `Queue` con `offer` y `poll`.\n\nPara la entrada:\n\n```text\n5\nllega Ada\nllega Alan\natender\nllega Grace\natender\n```\n\nLa salida es:\n\n```text\nAtendido: Ada\nAtendido: Alan\nQuedan: 1\n```',
    starter: java`
import java.util.ArrayDeque;
import java.util.Queue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Lee la orden con `next()`. Si es `llega`, lee el nombre y haz `offer`. Si es `atender`, `String p = cola.poll();` y comprueba si es `null`.',
    solution: java`
import java.util.ArrayDeque;
import java.util.Queue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Queue<String> cola = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            String orden = teclado.next();
            if (orden.equals("llega")) {
                cola.offer(teclado.next());
            } else {
                String p = cola.poll();
                if (p == null) {
                    System.out.println("Nadie en la cola");
                } else {
                    System.out.println("Atendido: " + p);
                }
            }
        }
        System.out.println("Quedan: " + cola.size());
    }
}
`,
    require: [
      { pattern: '\\.\\s*offer\\s*\\(', message: 'Añade a la cola con `offer`.' },
      { pattern: '\\.\\s*poll\\s*\\(', message: 'Saca de la cola con `poll`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '5\nllega Ada\nllega Alan\natender\nllega Grace\natender\n', expected: 'Atendido: Ada\nAtendido: Alan\nQuedan: 1\n' },
      { name: 'Cola vacía', stdin: '2\natender\nllega Linus\n', expected: 'Nadie en la cola\nQuedan: 1\n' },
    ],
  },
  {
    id: 'pilas-4',
    type: 'code',
    title: 'Primero los más urgentes',
    prompt:
      'Lee tareas con su prioridad (un número: **cuanto menor, más urgente**) y muéstralas en el orden en que se deben hacer usando una **`PriorityQueue`**. No habrá dos tareas con la misma prioridad.\n\nPara la entrada `4 lavar 3 pagar 1 comprar 2 leer 9`:\n\n```text\n1 pagar\n2 comprar\n3 lavar\n9 leer\n```',
    starter: java`
import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}

record Tarea(String nombre, int prioridad) { }
`,
    hint: '`PriorityQueue<Tarea> cola = new PriorityQueue<>(Comparator.comparingInt(Tarea::prioridad));` y saca con `poll()` mientras no esté vacía.',
    solution: java`
import java.util.Comparator;
import java.util.PriorityQueue;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        PriorityQueue<Tarea> cola = new PriorityQueue<>(Comparator.comparingInt(Tarea::prioridad));

        for (int i = 0; i < n; i++) {
            cola.offer(new Tarea(teclado.next(), teclado.nextInt()));
        }
        while (!cola.isEmpty()) {
            Tarea t = cola.poll();
            System.out.println(t.prioridad() + " " + t.nombre());
        }
    }
}

record Tarea(String nombre, int prioridad) { }
`,
    require: [{ pattern: 'PriorityQueue\\s*<\\s*Tarea\\s*>', message: 'Usa una `PriorityQueue<Tarea>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 lavar 3 pagar 1 comprar 2 leer 9\n', expected: '1 pagar\n2 comprar\n3 lavar\n9 leer\n' },
      { name: 'En orden inverso', stdin: '3 c 30 b 20 a 10\n', expected: '10 a\n20 b\n30 c\n' },
    ],
  },
  {
    id: 'pilas-5',
    type: 'quiz',
    title: 'LIFO y FIFO',
    prompt: 'Se insertan 1, 2 y 3, en ese orden, en una pila y en una cola. ¿Qué sale primero de cada una?',
    options: ['Pila: 1; cola: 1', 'Pila: 3; cola: 1', 'Pila: 1; cola: 3', 'Pila: 3; cola: 3'],
    answer: 1,
    explanation: 'La pila es LIFO (sale el último en entrar); la cola es FIFO (sale el primero).',
  },
  {
    id: 'pilas-6',
    type: 'quiz',
    title: 'poll sobre una cola vacía',
    prompt: '¿Qué ocurre al llamar a `poll()` sobre una `Queue` vacía?',
    options: ['Lanza `NoSuchElementException`', 'Devuelve `null`', 'Se queda esperando a que llegue un elemento', 'Devuelve 0'],
    answer: 1,
    explanation: '`poll` y `peek` devuelven `null` si está vacía; `remove` y `element` lanzan una excepción.',
  },
];
