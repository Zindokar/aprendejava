import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'iteradores-1',
    type: 'code',
    title: 'Recorrer con un iterador',
    prompt:
      'Recorre la lista de nombres con un **`Iterator`** explícito (`hasNext` y `next`) e imprime cada nombre en mayúsculas.\n\nPara la entrada `ada alan grace`:\n\n```text\nADA\nALAN\nGRACE\n```',
    starter: java`
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> nombres = List.of(teclado.nextLine().split(" "));

        // Recorre con un Iterator

    }
}
`,
    hint: '`Iterator<String> it = nombres.iterator(); while (it.hasNext()) { System.out.println(it.next().toUpperCase()); }`',
    solution: java`
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> nombres = List.of(teclado.nextLine().split(" "));

        Iterator<String> it = nombres.iterator();
        while (it.hasNext()) {
            System.out.println(it.next().toUpperCase());
        }
    }
}
`,
    require: [
      { pattern: 'Iterator\\s*<\\s*String\\s*>', message: 'Declara un `Iterator<String>`.' },
      { pattern: '\\.\\s*hasNext\\s*\\(', message: 'Usa `hasNext()` para saber si quedan elementos.' },
    ],
    tests: [
      { name: 'Tres nombres', stdin: 'ada alan grace\n', expected: 'ADA\nALAN\nGRACE\n' },
      { name: 'Uno', stdin: 'linus\n', expected: 'LINUS\n' },
    ],
  },
  {
    id: 'iteradores-2',
    type: 'code',
    title: 'Borrar sin excepciones',
    prompt:
      'El programa intenta borrar las palabras cortas (de **3 letras o menos**) dentro de un for-each, y falla con `ConcurrentModificationException`. Reescribe el bucle con un **`Iterator`** y su método `remove()`.\n\nPara la entrada `el sol de la tarde es naranja`:\n\n```text\n[tarde, naranja]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palabras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        for (String p : palabras) {
            if (p.length() <= 3) {
                palabras.remove(p);
            }
        }
        System.out.println(palabras);
    }
}
`,
    hint: '`Iterator<String> it = palabras.iterator(); while (it.hasNext()) { if (it.next().length() <= 3) { it.remove(); } }`',
    solution: java`
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palabras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        Iterator<String> it = palabras.iterator();
        while (it.hasNext()) {
            if (it.next().length() <= 3) {
                it.remove();
            }
        }
        System.out.println(palabras);
    }
}
`,
    require: [{ pattern: '\\bit\\w*\\s*\\.\\s*remove\\s*\\(\\s*\\)|\\.\\s*remove\\s*\\(\\s*\\)', message: 'Borra con el `remove()` del iterador.' }],
    forbid: [{ pattern: 'removeIf', message: 'Esta vez hazlo con un `Iterator` explícito, sin `removeIf`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'el sol de la tarde es naranja\n', expected: '[tarde, naranja]\n' },
      { name: 'Ninguna corta', stdin: 'programar java\n', expected: '[programar, java]\n' },
      { name: 'Todas cortas', stdin: 'a bb ccc\n', expected: '[]\n' },
    ],
  },
  {
    id: 'iteradores-3',
    type: 'code',
    title: 'Para cualquier colección',
    prompt:
      'Escribe el método estático `int sumarPares(Collection<Integer> numeros)`, que devuelve la suma de los números pares. Al recibir una `Collection`, debe funcionar tanto con la lista como con el conjunto que le pasa el `main`.\n\nPara la entrada `2 3 4 4 7 10`:\n\n```text\nLista: 20\nConjunto: 16\n```\n\n(En el conjunto, el 4 repetido solo cuenta una vez.)',
    starter: java`
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> lista = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            lista.add(Integer.parseInt(s));
        }
        Set<Integer> conjunto = new HashSet<>(lista);

        System.out.println("Lista: " + sumarPares(lista));
        System.out.println("Conjunto: " + sumarPares(conjunto));
    }

    // Escribe aquí sumarPares

}
`,
    hint: '`static int sumarPares(Collection<Integer> numeros) { int s = 0; for (int n : numeros) { if (n % 2 == 0) s += n; } return s; }`',
    solution: java`
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Scanner;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> lista = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            lista.add(Integer.parseInt(s));
        }
        Set<Integer> conjunto = new HashSet<>(lista);

        System.out.println("Lista: " + sumarPares(lista));
        System.out.println("Conjunto: " + sumarPares(conjunto));
    }

    static int sumarPares(Collection<Integer> numeros) {
        int suma = 0;
        for (int n : numeros) {
            if (n % 2 == 0) {
                suma += n;
            }
        }
        return suma;
    }
}
`,
    require: [{ pattern: 'int\\s+sumarPares\\s*\\(\\s*Collection\\s*<\\s*Integer\\s*>\\s*\\w+\\s*\\)', message: 'El parámetro debe ser `Collection<Integer>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '2 3 4 4 7 10\n', expected: 'Lista: 20\nConjunto: 16\n' },
      { name: 'Sin pares', stdin: '1 3 5\n', expected: 'Lista: 0\nConjunto: 0\n' },
      { name: 'Todo repetido', stdin: '6 6 6\n', expected: 'Lista: 18\nConjunto: 6\n' },
    ],
  },
  {
    id: 'iteradores-4',
    type: 'code',
    title: 'Corregir sobre la marcha',
    prompt:
      'Usa un **`ListIterator`** para recorrer la lista de notas y sustituir con `set` cada nota mayor que 10 por `10` y cada nota negativa por `0`.\n\nPara la entrada `7 12 -1 5 10`:\n\n```text\n[7, 10, 0, 5, 10]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }

        // Corrige las notas con un ListIterator

        System.out.println(notas);
    }
}
`,
    hint: '`ListIterator<Integer> it = notas.listIterator(); while (it.hasNext()) { int n = it.next(); if (n > 10) it.set(10); else if (n < 0) it.set(0); }`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> notas = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            notas.add(Integer.parseInt(s));
        }

        ListIterator<Integer> it = notas.listIterator();
        while (it.hasNext()) {
            int n = it.next();
            if (n > 10) {
                it.set(10);
            } else if (n < 0) {
                it.set(0);
            }
        }

        System.out.println(notas);
    }
}
`,
    require: [
      { pattern: 'ListIterator\\s*<\\s*Integer\\s*>', message: 'Usa un `ListIterator<Integer>`.' },
      { pattern: '\\.\\s*set\\s*\\(', message: 'Sustituye los valores con `set`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '7 12 -1 5 10\n', expected: '[7, 10, 0, 5, 10]\n' },
      { name: 'Nada que corregir', stdin: '0 10\n', expected: '[0, 10]\n' },
    ],
  },
  {
    id: 'iteradores-5',
    type: 'quiz',
    title: 'Qué no es una Collection',
    prompt: '¿Cuál de estas interfaces **no** hereda de `Collection`?',
    options: ['`List`', '`Set`', '`Queue`', '`Map`'],
    answer: 3,
    explanation: '`Map` guarda pares clave-valor y forma su propia jerarquía; no se puede recorrer directamente con for-each.',
  },
  {
    id: 'iteradores-6',
    type: 'quiz',
    title: 'Dos veces next',
    prompt: 'Con la lista `[1, 2, 3, 4]`, ¿qué imprime este código?\n\n```java\nIterator<Integer> it = lista.iterator();\nwhile (it.hasNext()) {\n    if (it.next() % 2 == 1) {\n        System.out.print(it.next() + " ");\n    }\n}\n```',
    options: ['`1 3 `', '`2 4 `', '`1 2 3 4 `', 'Lanza una excepción'],
    answer: 1,
    explanation: 'Cada `next()` avanza: se comprueba el 1 y se imprime el 2; se comprueba el 3 y se imprime el 4.',
  },
];
