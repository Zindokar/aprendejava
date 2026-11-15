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
    id: 'texto-1',
    type: 'code',
    title: 'Al revés',
    prompt:
      'El programa lee una línea en `texto`. Imprímela **invertida**, usando un `StringBuilder`.\n\nPara la entrada `Hola Java`:\n\n```text\navaJ aloH\n```',
    starter,
    hint: '`new StringBuilder(texto).reverse()` hace todo el trabajo.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println(new StringBuilder(texto).reverse());
    }
}
`,
    require: [{ pattern: 'StringBuilder', message: 'Usa un `StringBuilder`.' }],
    tests: [
      { name: 'Hola Java', stdin: 'Hola Java\n', expected: 'avaJ aloH\n' },
      { name: 'Una letra', stdin: 'x\n', expected: 'x\n' },
      { name: 'Números', stdin: '12345\n', expected: '54321\n' },
    ],
  },
  {
    id: 'texto-2',
    type: 'code',
    title: 'Sin espacios',
    prompt:
      'El programa lee una línea en `texto`. Construye con un `StringBuilder` una versión **sin espacios** e imprímela, junto con el número de espacios eliminados.\n\nPara la entrada `uno dos  tres`:\n\n```text\nunodostres\nEspacios: 3\n```',
    starter,
    hint: 'Recorre el texto: si el carácter es `\' \'`, cuenta; si no, `append`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        StringBuilder sb = new StringBuilder();
        int espacios = 0;
        for (char c : texto.toCharArray()) {
            if (c == ' ') {
                espacios++;
            } else {
                sb.append(c);
            }
        }
        System.out.println(sb);
        System.out.println("Espacios: " + espacios);
    }
}
`,
    tests: [
      { name: 'Tres espacios', stdin: 'uno dos  tres\n', expected: 'unodostres\nEspacios: 3\n' },
      { name: 'Sin espacios', stdin: 'Java\n', expected: 'Java\nEspacios: 0\n' },
    ],
  },
  {
    id: 'texto-3',
    type: 'code',
    title: 'Cifrado César',
    prompt:
      'La primera línea de la entrada es un desplazamiento (entre 0 y 25) y la segunda, un mensaje en **minúsculas**. Cifra el mensaje desplazando cada letra de la `a` a la `z` ese número de posiciones (después de la `z` se vuelve a la `a`). Los demás caracteres no cambian.\n\nPara la entrada:\n\n```text\n3\nhola zeta\n```\n\nla salida es:\n\n```text\nkrod chwd\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int desplazamiento = teclado.nextInt();
        teclado.nextLine();
        String mensaje = teclado.nextLine();

    }
}
`,
    hint: 'Para cada letra: `(char) (\'a\' + (c - \'a\' + desplazamiento) % 26)`. Añade el resultado a un `StringBuilder`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int desplazamiento = teclado.nextInt();
        teclado.nextLine();
        String mensaje = teclado.nextLine();
        StringBuilder cifrado = new StringBuilder();
        for (char c : mensaje.toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                cifrado.append((char) ('a' + (c - 'a' + desplazamiento) % 26));
            } else {
                cifrado.append(c);
            }
        }
        System.out.println(cifrado);
    }
}
`,
    tests: [
      { name: 'Desplazamiento 3', stdin: '3\nhola zeta\n', expected: 'krod chwd\n' },
      { name: 'Sin desplazamiento', stdin: '0\nabc xyz\n', expected: 'abc xyz\n' },
      { name: 'Da la vuelta', stdin: '1\nzz top, 99\n', expected: 'aa upq, 99\n' },
      { name: 'Desplazamiento 25', stdin: '25\nb\n', expected: 'a\n' },
    ],
  },
  {
    id: 'texto-4',
    type: 'code',
    title: 'La palabra más larga',
    prompt:
      'El programa lee una frase cuyas palabras están separadas por un espacio. Imprime cuántas palabras tiene y cuál es la **más larga** (si hay empate, la primera).\n\nPara la entrada `el veloz murcielago vuela`:\n\n```text\nPalabras: 4\nMás larga: murcielago\n```',
    starter,
    hint: '`String[] palabras = texto.split(" ");` y después el algoritmo del máximo, comparando `length()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String[] palabras = texto.split(" ");
        String masLarga = palabras[0];
        for (String p : palabras) {
            if (p.length() > masLarga.length()) {
                masLarga = p;
            }
        }
        System.out.println("Palabras: " + palabras.length);
        System.out.println("Más larga: " + masLarga);
    }
}
`,
    tests: [
      { name: 'Cuatro palabras', stdin: 'el veloz murcielago vuela\n', expected: 'Palabras: 4\nMás larga: murcielago\n' },
      { name: 'Empate: la primera', stdin: 'sol mar rio\n', expected: 'Palabras: 3\nMás larga: sol\n' },
      { name: 'Una palabra', stdin: 'Java\n', expected: 'Palabras: 1\nMás larga: Java\n' },
    ],
  },
  {
    id: 'texto-5',
    type: 'quiz',
    title: 'Aritmética de caracteres',
    prompt: '¿Qué imprime `System.out.println((char) (\'a\' + 4));`?',
    options: ['`a4`', '`e`', '`101`', '`d`'],
    answer: 1,
    explanation: 'Los códigos de las letras son consecutivos: a, b, c, d, e. Cuatro posiciones después de la `a` está la `e`; el casting convierte el número en carácter.',
  },
  {
    id: 'texto-6',
    type: 'quiz',
    title: 'Por qué StringBuilder',
    prompt: '¿Por qué es mejor usar `StringBuilder` que `+=` para construir un texto dentro de un bucle largo?',
    options: [
      'Porque `+=` no funciona con `String`',
      'Porque los `String` son inmutables y cada `+=` crea un texto nuevo copiando todo lo anterior',
      'Porque `StringBuilder` ocupa menos caracteres',
      'Porque `StringBuilder` comprueba la ortografía',
    ],
    answer: 1,
    explanation: 'Un `StringBuilder` modifica el mismo objeto; con `String` se crean y descartan miles de textos intermedios.',
  },
];
