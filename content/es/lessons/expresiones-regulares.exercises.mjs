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
    id: 'regex-1',
    type: 'code',
    title: 'Código postal',
    prompt:
      'El programa lee una línea en `texto`. Usando `matches` y una expresión regular, indica si es un código postal: **exactamente cinco dígitos**.\n\nPara la entrada `41001`:\n\n```text\nVálido\n```\n\nEn caso contrario imprime `No válido`.',
    starter,
    hint: 'El patrón es `\\\\d{5}` (en el código, con la barra doble: `"\\\\d{5}"`).',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println(texto.matches("\\d{5}") ? "Válido" : "No válido");
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Usa el método `matches` con una expresión regular.' }],
    tests: [
      { name: 'Cinco dígitos', stdin: '41001\n', expected: 'Válido\n' },
      { name: 'Cuatro dígitos', stdin: '4100\n', expected: 'No válido\n' },
      { name: 'Con una letra', stdin: '4100A\n', expected: 'No válido\n' },
      { name: 'Seis dígitos', stdin: '410011\n', expected: 'No válido\n' },
    ],
  },
  {
    id: 'regex-2',
    type: 'code',
    title: 'Matrículas',
    prompt:
      'Una matrícula española actual tiene **cuatro dígitos, un espacio y tres letras mayúsculas**. Lee una línea e indica si lo es.\n\nPara la entrada `1234 BCD`:\n\n```text\nMatrícula correcta\n```\n\nEn caso contrario imprime `Matrícula incorrecta`.',
    starter,
    hint: 'Cuatro dígitos `\\\\d{4}`, un espacio y tres mayúsculas `[A-Z]{3}`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        if (texto.matches("\\d{4} [A-Z]{3}")) {
            System.out.println("Matrícula correcta");
        } else {
            System.out.println("Matrícula incorrecta");
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Usa el método `matches` con una expresión regular.' }],
    tests: [
      { name: 'Correcta', stdin: '1234 BCD\n', expected: 'Matrícula correcta\n' },
      { name: 'Letras en minúscula', stdin: '1234 bcd\n', expected: 'Matrícula incorrecta\n' },
      { name: 'Faltan dígitos', stdin: '123 BCD\n', expected: 'Matrícula incorrecta\n' },
      { name: 'Sin espacio', stdin: '1234BCD\n', expected: 'Matrícula incorrecta\n' },
      { name: 'Sobran letras', stdin: '1234 BCDF\n', expected: 'Matrícula incorrecta\n' },
    ],
  },
  {
    id: 'regex-3',
    type: 'code',
    title: 'Solo los números',
    prompt:
      'El programa lee un teléfono escrito de cualquier manera (con espacios, guiones, paréntesis...). Con `replaceAll`, quédate **solo con los dígitos** e imprímelos junto con cuántos son.\n\nPara la entrada `(+34) 612-34 56 78`:\n\n```text\n34612345678\n11 dígitos\n```',
    starter,
    hint: '`texto.replaceAll("[^0-9]", "")` elimina todo lo que no sea un dígito.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String digitos = texto.replaceAll("[^0-9]", "");
        System.out.println(digitos);
        System.out.println(digitos.length() + " dígitos");
    }
}
`,
    require: [{ pattern: '\\.\\s*replaceAll\\s*\\(', message: 'Usa `replaceAll` con una expresión regular.' }],
    tests: [
      { name: 'Con prefijo y símbolos', stdin: '(+34) 612-34 56 78\n', expected: '34612345678\n11 dígitos\n' },
      { name: 'Ya limpio', stdin: '955123456\n', expected: '955123456\n9 dígitos\n' },
    ],
  },
  {
    id: 'regex-4',
    type: 'code',
    title: 'Contar palabras de verdad',
    prompt:
      'El programa lee una frase en la que puede haber **varios espacios seguidos** y espacios al principio y al final. Imprime cuántas palabras tiene, separándolas con `split` y una expresión regular.\n\nPara la entrada `   el   veloz murciélago    vuela  `:\n\n```text\nPalabras: 4\n```',
    starter,
    hint: '`texto.trim().split("\\\\s+")`: quita los espacios de los extremos y separa por uno o más espacios.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String[] palabras = texto.trim().split("\\s+");
        System.out.println("Palabras: " + palabras.length);
    }
}
`,
    require: [{ pattern: '\\.\\s*split\\s*\\(', message: 'Usa `split` con una expresión regular.' }],
    tests: [
      { name: 'Espacios repetidos', stdin: '   el   veloz murciélago    vuela  \n', expected: 'Palabras: 4\n' },
      { name: 'Una palabra', stdin: 'Java\n', expected: 'Palabras: 1\n' },
      { name: 'Frase normal', stdin: 'uno dos tres\n', expected: 'Palabras: 3\n' },
    ],
  },
  {
    id: 'regex-5',
    type: 'quiz',
    title: 'Leer un patrón',
    prompt: '¿Cuál de estos textos coincide con el patrón `[A-Z]{2}\\d{3}`?',
    options: ['`ab123`', '`AB12`', '`XY987`', '`XYZ98`'],
    answer: 2,
    explanation: 'El patrón pide exactamente dos letras mayúsculas seguidas de exactamente tres dígitos.',
  },
  {
    id: 'regex-6',
    type: 'quiz',
    title: 'Cuantificadores',
    prompt: '¿Qué significa el patrón `\\d+`?',
    options: ['Exactamente un dígito', 'Cero o más dígitos', 'Uno o más dígitos', 'Un dígito seguido de un signo más'],
    answer: 2,
    explanation: '`+` significa «una o más veces» lo que tiene delante. «Cero o más» sería `*`, y un signo más literal se escribiría `\\+`.',
  },
];
