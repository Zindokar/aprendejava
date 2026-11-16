import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'depurar-1',
    type: 'code',
    title: 'La media de los aprobados',
    prompt:
      'El método `mediaAprobados` de la lección da un resultado erróneo. Encuentra el defecto (sigue los valores de `suma` y `aprobados` en cada vuelta, con el depurador de tu IDE o con trazas) y corrígelo. Si no hay ningún aprobado, debe devolver `0`.\n\nPara la entrada `4 7 9 3 5`:\n\n```text\n7,00\n```',
    starter: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] notas = Arrays.stream(teclado.nextLine().trim().split(" ")).mapToInt(Integer::parseInt).toArray();
        System.out.printf("%.2f%n", mediaAprobados(notas));
    }

    static double mediaAprobados(int[] notas) {
        int suma = 0;
        int aprobados = 0;
        for (int i = 0; i < notas.length; i++) {
            if (notas[i] >= 5) {
                suma += notas[i];
            }
            aprobados++;
        }
        return (double) suma / aprobados;
    }
}
`,
    hint: '`aprobados++` debe ir dentro del `if`. Y antes de dividir, comprueba si `aprobados` es 0.',
    solution: java`
import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] notas = Arrays.stream(teclado.nextLine().trim().split(" ")).mapToInt(Integer::parseInt).toArray();
        System.out.printf("%.2f%n", mediaAprobados(notas));
    }

    static double mediaAprobados(int[] notas) {
        int suma = 0;
        int aprobados = 0;
        for (int i = 0; i < notas.length; i++) {
            if (notas[i] >= 5) {
                suma += notas[i];
                aprobados++;
            }
        }
        if (aprobados == 0) {
            return 0;
        }
        return (double) suma / aprobados;
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '4 7 9 3 5\n', expected: '7,00\n' },
      { name: 'Ningún aprobado', stdin: '1 2 3\n', expected: '0,00\n' },
      { name: 'Todos aprobados', stdin: '5 6\n', expected: '5,50\n' },
    ],
  },
  {
    id: 'depurar-2',
    type: 'code',
    title: 'Una vuelta de más',
    prompt:
      'El método `invertir` debería devolver el texto al revés, pero lanza una excepción. Encuentra el defecto y corrígelo.\n\nPara la entrada `depurar`:\n\n```text\nraruped\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.println(invertir(teclado.nextLine()));
    }

    static String invertir(String texto) {
        StringBuilder sb = new StringBuilder();
        for (int i = texto.length(); i >= 0; i--) {
            sb.append(texto.charAt(i));
        }
        return sb.toString();
    }
}
`,
    hint: 'El último índice válido de un texto es `length() - 1`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.println(invertir(teclado.nextLine()));
    }

    static String invertir(String texto) {
        StringBuilder sb = new StringBuilder();
        for (int i = texto.length() - 1; i >= 0; i--) {
            sb.append(texto.charAt(i));
        }
        return sb.toString();
    }
}
`,
    forbid: [{ pattern: '\\.\\s*reverse\\s*\\(', message: 'Corrige el bucle en lugar de usar `reverse()`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'depurar\n', expected: 'raruped\n' },
      { name: 'Una letra', stdin: 'a\n', expected: 'a\n' },
      { name: 'Con espacios', stdin: 'ab cd\n', expected: 'dc ba\n' },
    ],
  },
  {
    id: 'depurar-3',
    type: 'code',
    title: 'Textos que no coinciden',
    prompt:
      'El programa cuenta cuántas veces aparece en una lista la palabra que se busca, pero siempre da 0 con las palabras leídas del teclado. Encuentra y corrige el defecto.\n\nLa primera línea es la palabra buscada y la segunda, la lista.\n\nPara la entrada:\n\n```text\nsol\nsol luna sol estrella\n```\n\nLa salida es:\n\n```text\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String buscada = teclado.nextLine().trim();
        String[] lista = teclado.nextLine().split(" ");
        System.out.println(contar(lista, buscada));
    }

    static int contar(String[] lista, String buscada) {
        int n = 0;
        for (String p : lista) {
            if (p == buscada) {
                n++;
            }
        }
        return n;
    }
}
`,
    hint: 'Los textos se comparan por contenido con `equals`, no con `==`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String buscada = teclado.nextLine().trim();
        String[] lista = teclado.nextLine().split(" ");
        System.out.println(contar(lista, buscada));
    }

    static int contar(String[] lista, String buscada) {
        int n = 0;
        for (String p : lista) {
            if (p.equals(buscada)) {
                n++;
            }
        }
        return n;
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'sol\nsol luna sol estrella\n', expected: '2\n' },
      { name: 'No aparece', stdin: 'mar\nsol luna\n', expected: '0\n' },
    ],
  },
  {
    id: 'depurar-4',
    type: 'quiz',
    title: 'Step into o step over',
    prompt: 'El depurador está detenido en la línea `total = calcularIva(precio);` y quieres ver qué ocurre **dentro** de `calcularIva`. ¿Qué acción usas?',
    options: ['Step over', 'Step into', 'Step out', 'Resume'],
    answer: 1,
    explanation: '*Step into* entra en el método llamado; *step over* lo ejecuta entero sin entrar.',
  },
  {
    id: 'depurar-5',
    type: 'quiz',
    title: 'Un bucle de mil vueltas',
    prompt: 'Un fallo aparece solo en la vuelta 750 de un bucle. ¿Qué es lo más eficaz?',
    options: [
      'Pulsar *step over* 750 veces',
      'Un punto de ruptura condicional con la condición `i == 750`',
      'Añadir 750 `println`',
      'Reescribir el bucle',
    ],
    answer: 1,
    explanation: 'El punto de ruptura condicional detiene el programa solo cuando se cumple la condición.',
  },
  {
    id: 'depurar-6',
    type: 'quiz',
    title: 'Primer paso',
    prompt: '¿Cuál es el primer paso para depurar un fallo?',
    options: [
      'Cambiar el código hasta que funcione',
      'Reproducirlo: encontrar una entrada que lo provoque siempre',
      'Reinstalar el IDE',
      'Borrar las pruebas que fallan',
    ],
    answer: 1,
    explanation: 'Sin poder reproducirlo no se puede localizar ni comprobar que se ha corregido.',
  },
];
