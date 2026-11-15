import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'crear-1',
    type: 'code',
    title: 'Crea tu objeto',
    prompt:
      'Crea un objeto `StringBuilder` con el texto inicial `Java`, añádele ` 21` con `append` e imprime el resultado y su longitud.\n\n```text\nJava 21\n7\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Crea aquí el StringBuilder

    }
}
`,
    hint: '`StringBuilder sb = new StringBuilder("Java");` y después `sb.append(" 21");`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");
        sb.append(" 21");
        System.out.println(sb);
        System.out.println(sb.length());
    }
}
`,
    require: [
      { pattern: 'new\\s+StringBuilder\\s*\\(\\s*"Java"\\s*\\)', message: 'Crea el objeto con `new StringBuilder("Java")`.' },
      { pattern: '\\.\\s*append\\s*\\(', message: 'Añade el resto con `append`.' },
    ],
    tests: [{ name: 'Crea y modifica el objeto', expected: 'Java 21\n7\n' }],
  },
  {
    id: 'crear-2',
    type: 'code',
    title: 'Dos objetos independientes',
    prompt:
      'Crea **dos** objetos `StringBuilder`: `rojo`, con el texto `rojo`, y `azul`, con el texto `azul`. Dale la vuelta **solo al primero** con `reverse()` e imprime los dos.\n\n```text\nojor\nazul\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: 'Dos `new StringBuilder(...)`, una llamada `rojo.reverse();` y dos `println`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder rojo = new StringBuilder("rojo");
        StringBuilder azul = new StringBuilder("azul");
        rojo.reverse();
        System.out.println(rojo);
        System.out.println(azul);
    }
}
`,
    require: [
      { pattern: 'new\\s+StringBuilder[\\s\\S]*new\\s+StringBuilder', message: 'Crea dos objetos `StringBuilder`.' },
      { pattern: '\\.\\s*reverse\\s*\\(\\s*\\)', message: 'Usa el método `reverse()`.' },
    ],
    forbid: [{ pattern: '"ojor"', message: 'No escribas el texto invertido a mano: usa `reverse()`.' }],
    tests: [{ name: 'Solo cambia el primero', expected: 'ojor\nazul\n' }],
  },
  {
    id: 'crear-3',
    type: 'code',
    title: 'Mil tiradas de dado',
    prompt:
      'Crea un objeto `Random` y simula **1000 tiradas** de un dado de seis caras con `nextInt(6) + 1`. Comprueba que **todas** están entre 1 y 6 y cuenta cuántas tiradas has hecho. Imprime:\n\n```text\nTiradas: 1000\nTodas válidas: true\n```',
    starter: java`
import java.util.Random;

public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`Random dado = new Random();` Dentro de un `for` de 1000 vueltas, si una tirada es menor que 1 o mayor que 6, pon una bandera `validas` a `false`.',
    solution: java`
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random dado = new Random();
        int tiradas = 0;
        boolean validas = true;
        for (int i = 0; i < 1000; i++) {
            int valor = dado.nextInt(6) + 1;
            tiradas++;
            if (valor < 1 || valor > 6) {
                validas = false;
            }
        }
        System.out.println("Tiradas: " + tiradas);
        System.out.println("Todas válidas: " + validas);
    }
}
`,
    require: [
      { pattern: 'new\\s+Random\\s*\\(', message: 'Crea un objeto con `new Random()`.' },
      { pattern: '\\.\\s*nextInt\\s*\\(', message: 'Genera cada tirada con `nextInt`.' },
      { pattern: '\\b(for|while)\\b', message: 'Repite las tiradas con un bucle.' },
    ],
    tests: [{ name: 'Mil tiradas correctas', expected: 'Tiradas: 1000\nTodas válidas: true\n' }],
  },
  {
    id: 'crear-4',
    type: 'quiz',
    title: 'Tres cosas en una línea',
    prompt: 'En `Scanner teclado = new Scanner(System.in);`, ¿qué parte **crea** el objeto?',
    options: ['`Scanner teclado`', '`new Scanner(System.in)`', 'El signo `=`', '`System.in`'],
    answer: 1,
    explanation: '`new` seguido del constructor crea el objeto. `Scanner teclado` solo declara la variable y `=` guarda en ella la referencia.',
  },
  {
    id: 'crear-5',
    type: 'quiz',
    title: 'Qué es un constructor',
    prompt: '¿Qué es un constructor?',
    options: [
      'Un método especial, con el mismo nombre que la clase, que inicializa el objeto al crearlo',
      'La variable que guarda la referencia al objeto',
      'Un método estático que devuelve el número de objetos creados',
      'Otro nombre para la clase',
    ],
    answer: 0,
    explanation: 'El constructor se ejecuta con `new` y deja el objeto en un estado inicial válido. Una clase puede tener varios, con distintos parámetros.',
  },
];
