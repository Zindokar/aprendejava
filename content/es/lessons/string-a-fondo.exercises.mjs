import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'string-1',
    type: 'code',
    title: 'La contraseña',
    prompt:
      'El programa lee una palabra y debería imprimir `Acceso concedido` si es `java` (en minúsculas) y `Acceso denegado` en otro caso. Pero compara con `==` y siempre deniega. Corrígelo.\n\nPara la entrada `java`:\n\n```text\nAcceso concedido\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String clave = teclado.next();

        if (clave == "java") {
            System.out.println("Acceso concedido");
        } else {
            System.out.println("Acceso denegado");
        }
    }
}
`,
    hint: 'Los textos se comparan con `equals`: `clave.equals("java")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String clave = teclado.next();

        if (clave.equals("java")) {
            System.out.println("Acceso concedido");
        } else {
            System.out.println("Acceso denegado");
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*equals\\s*\\(', message: 'Compara los textos con `equals`.' }],
    forbid: [{ pattern: '==\\s*"', message: 'No compares textos con `==`.' }],
    tests: [
      { name: 'Clave correcta', stdin: 'java\n', expected: 'Acceso concedido\n' },
      { name: 'Clave incorrecta', stdin: 'python\n', expected: 'Acceso denegado\n' },
      { name: 'Distingue mayúsculas', stdin: 'Java\n', expected: 'Acceso denegado\n' },
    ],
  },
  {
    id: 'string-2',
    type: 'code',
    title: 'Contar vocales',
    prompt:
      'Lee una línea de texto y cuenta cuántas **vocales** (a, e, i, o, u, mayúsculas o minúsculas, sin tildes) contiene.\n\nPara la entrada `Programar en Java`:\n\n```text\nVocales: 6\n```',
    starter,
    hint: 'Pasa el texto a minúsculas, recórrelo con un `for` y `charAt(i)`, y comprueba si cada carácter es una de las cinco vocales. Los `char` sí se comparan con `==`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine().toLowerCase();
        int vocales = 0;
        for (int i = 0; i < texto.length(); i++) {
            char c = texto.charAt(i);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                vocales++;
            }
        }
        System.out.println("Vocales: " + vocales);
    }
}
`,
    tests: [
      { name: 'Programar en Java', stdin: 'Programar en Java\n', expected: 'Vocales: 6\n' },
      { name: 'En mayúsculas', stdin: 'AEIOU\n', expected: 'Vocales: 5\n' },
      { name: 'Sin vocales', stdin: 'xyz 123\n', expected: 'Vocales: 0\n' },
    ],
  },
  {
    id: 'string-3',
    type: 'code',
    title: 'Usuario y dominio',
    prompt:
      'Lee una dirección de correo. Si no contiene una arroba, imprime `Correo no válido`. Si la contiene, imprime por separado el usuario y el dominio.\n\nPara la entrada `ada@ejemplo.com`:\n\n```text\nUsuario: ada\nDominio: ejemplo.com\n```',
    starter,
    hint: '`indexOf("@")` devuelve la posición de la arroba, o `-1` si no está. Usa `substring(0, pos)` y `substring(pos + 1)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String correo = teclado.nextLine();
        int pos = correo.indexOf("@");
        if (pos == -1) {
            System.out.println("Correo no válido");
        } else {
            System.out.println("Usuario: " + correo.substring(0, pos));
            System.out.println("Dominio: " + correo.substring(pos + 1));
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*substring\\s*\\(|\\.\\s*split\\s*\\(', message: 'Extrae las partes con `substring` (o `split`).' }],
    tests: [
      { name: 'Correo válido', stdin: 'ada@ejemplo.com\n', expected: 'Usuario: ada\nDominio: ejemplo.com\n' },
      { name: 'Sin arroba', stdin: 'ada.ejemplo.com\n', expected: 'Correo no válido\n' },
      { name: 'Otro correo', stdin: 'alan.turing@uni.edu\n', expected: 'Usuario: alan.turing\nDominio: uni.edu\n' },
    ],
  },
  {
    id: 'string-4',
    type: 'code',
    title: '¿Es un palíndromo?',
    prompt:
      'Un **palíndromo** se lee igual al derecho que al revés. Lee una palabra e indica si lo es, sin distinguir mayúsculas de minúsculas.\n\nPara la entrada `Reconocer`:\n\n```text\nEs un palíndromo\n```\n\nEn caso contrario imprime `No es un palíndromo`.',
    starter,
    hint: 'Pasa la palabra a minúsculas, dale la vuelta con `new StringBuilder(palabra).reverse().toString()` y compara con `equals`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String palabra = teclado.next().toLowerCase();
        String alReves = new StringBuilder(palabra).reverse().toString();
        if (palabra.equals(alReves)) {
            System.out.println("Es un palíndromo");
        } else {
            System.out.println("No es un palíndromo");
        }
    }
}
`,
    tests: [
      { name: 'Reconocer', stdin: 'Reconocer\n', expected: 'Es un palíndromo\n' },
      { name: 'Java', stdin: 'Java\n', expected: 'No es un palíndromo\n' },
      { name: 'Una letra', stdin: 'a\n', expected: 'Es un palíndromo\n' },
      { name: 'Radar', stdin: 'radar\n', expected: 'Es un palíndromo\n' },
    ],
  },
  {
    id: 'string-5',
    type: 'code',
    title: 'El texto que no cambia',
    prompt:
      'El programa debería limpiar el nombre (quitar los espacios de los extremos y pasarlo a mayúsculas), pero lo imprime tal cual llega. Corrígelo.\n\nPara la entrada `  ada lovelace  `:\n\n```text\n[ADA LOVELACE]\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();

        nombre.trim();
        nombre.toUpperCase();

        System.out.println("[" + nombre + "]");
    }
}
`,
    hint: 'Los `String` son inmutables: guarda el resultado, `nombre = nombre.trim();`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();

        nombre = nombre.trim();
        nombre = nombre.toUpperCase();

        System.out.println("[" + nombre + "]");
    }
}
`,
    tests: [
      { name: 'Con espacios', stdin: '  ada lovelace  \n', expected: '[ADA LOVELACE]\n' },
      { name: 'Ya limpio', stdin: 'ALAN\n', expected: '[ALAN]\n' },
    ],
  },
  {
    id: 'string-6',
    type: 'quiz',
    title: 'substring',
    prompt: '¿Qué devuelve `"Programación".substring(3, 7)`?',
    options: ['`"gram"`', '`"grama"`', '`"ogra"`', '`"gra"`'],
    answer: 0,
    explanation: 'Empieza en la posición 3 (la `g`) y termina **antes** de la 7: cuatro caracteres, `gram`.',
  },
];
