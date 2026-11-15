import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

    }
}
`;

export default [
  {
    id: 'objetos-1',
    type: 'code',
    title: 'Pregúntale al texto',
    prompt:
      'El programa lee una línea en la variable `texto`. Usando métodos de `String`, imprime su **longitud**, el texto en **mayúsculas** y su **primer carácter**.\n\nPara la entrada `java mola`:\n\n```text\n9\nJAVA MOLA\nj\n```',
    starter,
    hint: 'Los tres métodos son `length()`, `toUpperCase()` y `charAt(0)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println(texto.length());
        System.out.println(texto.toUpperCase());
        System.out.println(texto.charAt(0));
    }
}
`,
    require: [
      { pattern: '\\.\\s*length\\s*\\(\\s*\\)', message: 'Usa el método `length()`.' },
      { pattern: '\\.\\s*toUpperCase\\s*\\(\\s*\\)', message: 'Usa el método `toUpperCase()`.' },
      { pattern: '\\.\\s*charAt\\s*\\(', message: 'Usa el método `charAt()`.' },
    ],
    tests: [
      { name: 'java mola', stdin: 'java mola\n', expected: '9\nJAVA MOLA\nj\n' },
      { name: 'Una palabra', stdin: 'Objeto\n', expected: '6\nOBJETO\nO\n' },
    ],
  },
  {
    id: 'objetos-2',
    type: 'code',
    title: 'Un objeto con memoria',
    prompt:
      'Crea un `StringBuilder` vacío y añádele con `append`, **en tres llamadas**, los textos `uno`, `-dos` y `-tres`. Después imprime el contenido y su longitud.\n\n```text\nuno-dos-tres\n12\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

    }
}
`,
    hint: 'Tres líneas `sb.append("...");` y después `System.out.println(sb);` y `System.out.println(sb.length());`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        sb.append("uno");
        sb.append("-dos");
        sb.append("-tres");
        System.out.println(sb);
        System.out.println(sb.length());
    }
}
`,
    require: [{ pattern: 'append[\\s\\S]*append[\\s\\S]*append', message: 'Usa `append` tres veces.' }],
    forbid: [{ pattern: '"uno-dos-tres"', message: 'No escribas el texto completo a mano: constrúyelo con `append`.' }],
    tests: [{ name: 'Construye el texto', expected: 'uno-dos-tres\n12\n' }],
  },
  {
    id: 'objetos-3',
    type: 'code',
    title: 'En cadena',
    prompt:
      'El programa lee una línea con espacios sobrantes al principio y al final. **En una sola sentencia**, encadenando métodos, quítale esos espacios (`trim()`), pásala a minúsculas (`toLowerCase()`) e imprímela entre corchetes.\n\nPara la entrada `   HOLA Mundo   `:\n\n```text\n[hola mundo]\n```',
    starter,
    hint: '`"[" + texto.trim().toLowerCase() + "]"`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println("[" + texto.trim().toLowerCase() + "]");
    }
}
`,
    require: [
      { pattern: '\\.\\s*trim\\s*\\(\\s*\\)', message: 'Usa `trim()`.' },
      { pattern: '\\.\\s*toLowerCase\\s*\\(\\s*\\)', message: 'Usa `toLowerCase()`.' },
    ],
    tests: [
      { name: 'Con espacios', stdin: '   HOLA Mundo   \n', expected: '[hola mundo]\n' },
      { name: 'Sin espacios', stdin: 'Java\n', expected: '[java]\n' },
    ],
  },
  {
    id: 'objetos-4',
    type: 'quiz',
    title: 'Clase u objeto',
    prompt: 'En `String ciudad = "Sevilla";`, ¿qué es `String` y qué es `"Sevilla"`?',
    options: [
      '`String` es un objeto y `"Sevilla"` es su clase',
      '`String` es la clase y `"Sevilla"` es un objeto (una instancia) de esa clase',
      'Los dos son tipos primitivos',
      '`String` es un método y `"Sevilla"` su argumento',
    ],
    answer: 1,
    explanation: 'La clase es el molde y el tipo de la variable; el objeto es un ejemplar concreto creado a partir de ella.',
  },
  {
    id: 'objetos-5',
    type: 'quiz',
    title: 'Estático o de instancia',
    prompt: '¿Cuál de estas llamadas es a un método **estático**?',
    options: ['`nombre.length()`', '`teclado.nextInt()`', '`Math.max(4, 9)`', '`texto.toUpperCase()`'],
    answer: 2,
    explanation: 'Un método estático se llama sobre la clase (`Math`), no sobre un objeto. Las otras tres se llaman sobre variables que guardan objetos.',
  },
];
