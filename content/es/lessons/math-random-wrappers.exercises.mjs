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
    id: 'math-1',
    type: 'code',
    title: 'La hipotenusa',
    prompt:
      'Lee los dos catetos de un triángulo rectángulo (enteros) y calcula la hipotenusa con el teorema de Pitágoras, usando `Math.sqrt` y `Math.pow`. Muéstrala con **dos decimales**.\n\nPara la entrada `3 4`:\n\n```text\nHipotenusa: 5,00\n```',
    starter,
    hint: '`Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2))` y un `printf` con `%.2f`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        double h = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
        System.out.printf("Hipotenusa: %.2f%n", h);
    }
}
`,
    require: [{ pattern: 'Math\\s*\\.\\s*sqrt', message: 'Usa `Math.sqrt`.' }],
    tests: [
      { name: '3 y 4', stdin: '3 4\n', expected: 'Hipotenusa: 5,00\n' },
      { name: '1 y 1', stdin: '1 1\n', expected: 'Hipotenusa: 1,41\n' },
      { name: '5 y 12', stdin: '5 12\n', expected: 'Hipotenusa: 13,00\n' },
    ],
  },
  {
    id: 'math-2',
    type: 'code',
    title: 'Botes de pintura',
    prompt:
      'Un bote de pintura cubre 12 metros cuadrados. Lee la superficie a pintar (un entero, en m²) y calcula cuántos botes **enteros** hay que comprar: no se venden medios botes, así que hay que redondear **hacia arriba**.\n\nPara la entrada `30`:\n\n```text\nBotes: 3\n```',
    starter,
    hint: '`Math.ceil(superficie / 12.0)` redondea hacia arriba (ojo: divide entre `12.0` para no hacer división entera) y devuelve un `double`: conviértelo a `int`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int superficie = teclado.nextInt();
        int botes = (int) Math.ceil(superficie / 12.0);
        System.out.println("Botes: " + botes);
    }
}
`,
    tests: [
      { name: '30 m²', stdin: '30\n', expected: 'Botes: 3\n' },
      { name: 'Justo 24 m²', stdin: '24\n', expected: 'Botes: 2\n' },
      { name: '1 m²', stdin: '1\n', expected: 'Botes: 1\n' },
      { name: '25 m²', stdin: '25\n', expected: 'Botes: 3\n' },
    ],
  },
  {
    id: 'math-3',
    type: 'code',
    title: 'Azar dentro de un rango',
    prompt:
      'Lee dos enteros, `min` y `max`. Genera **500 números aleatorios** entre `min` y `max` (ambos incluidos) con un objeto `Random` y comprueba que ninguno se sale del rango. Imprime el resultado de la comprobación.\n\nPara la entrada `10 20`:\n\n```text\nGenerados: 500\nTodos entre 10 y 20: true\n```',
    starter: java`
import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int min = teclado.nextInt();
        int max = teclado.nextInt();

    }
}
`,
    hint: 'La fórmula es `azar.nextInt(max - min + 1) + min`. Usa una bandera `boolean` que se ponga a `false` si algún número es menor que `min` o mayor que `max`.',
    solution: java`
import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int min = teclado.nextInt();
        int max = teclado.nextInt();
        Random azar = new Random();
        boolean dentro = true;
        int generados = 0;
        for (int i = 0; i < 500; i++) {
            int n = azar.nextInt(max - min + 1) + min;
            generados++;
            if (n < min || n > max) {
                dentro = false;
            }
        }
        System.out.println("Generados: " + generados);
        System.out.println("Todos entre " + min + " y " + max + ": " + dentro);
    }
}
`,
    require: [
      { pattern: 'new\\s+Random\\s*\\(', message: 'Crea un objeto `Random`.' },
      { pattern: '\\.\\s*nextInt\\s*\\(', message: 'Genera los números con `nextInt`.' },
    ],
    tests: [
      { name: 'Entre 10 y 20', stdin: '10 20\n', expected: 'Generados: 500\nTodos entre 10 y 20: true\n' },
      { name: 'Entre -5 y 5', stdin: '-5 5\n', expected: 'Generados: 500\nTodos entre -5 y 5: true\n' },
      { name: 'Un solo valor posible', stdin: '7 7\n', expected: 'Generados: 500\nTodos entre 7 y 7: true\n' },
    ],
  },
  {
    id: 'math-4',
    type: 'code',
    title: 'Analizar una contraseña',
    prompt:
      'Lee una contraseña (una palabra) y cuenta cuántas **letras mayúsculas**, cuántas **minúsculas** y cuántos **dígitos** tiene, usando los métodos de `Character`.\n\nPara la entrada `Java21Mola`:\n\n```text\nMayúsculas: 2\nMinúsculas: 6\nDígitos: 2\n```',
    starter,
    hint: 'Recorre el texto con `charAt(i)` y usa `Character.isUpperCase(c)`, `Character.isLowerCase(c)` y `Character.isDigit(c)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String clave = teclado.next();
        int mayusculas = 0;
        int minusculas = 0;
        int digitos = 0;
        for (int i = 0; i < clave.length(); i++) {
            char c = clave.charAt(i);
            if (Character.isUpperCase(c)) {
                mayusculas++;
            } else if (Character.isLowerCase(c)) {
                minusculas++;
            } else if (Character.isDigit(c)) {
                digitos++;
            }
        }
        System.out.println("Mayúsculas: " + mayusculas);
        System.out.println("Minúsculas: " + minusculas);
        System.out.println("Dígitos: " + digitos);
    }
}
`,
    require: [{ pattern: 'Character\\s*\\.\\s*is', message: 'Usa los métodos de la clase `Character`.' }],
    tests: [
      { name: 'Java21Mola', stdin: 'Java21Mola\n', expected: 'Mayúsculas: 2\nMinúsculas: 6\nDígitos: 2\n' },
      { name: 'Solo símbolos', stdin: '#!?\n', expected: 'Mayúsculas: 0\nMinúsculas: 0\nDígitos: 0\n' },
      { name: 'Solo dígitos', stdin: '1234\n', expected: 'Mayúsculas: 0\nMinúsculas: 0\nDígitos: 4\n' },
    ],
  },
  {
    id: 'math-5',
    type: 'quiz',
    title: 'Un dado de 6 caras',
    prompt: 'Con `Random azar = new Random();`, ¿qué expresión simula correctamente un dado (valores de 1 a 6, todos posibles)?',
    options: ['`azar.nextInt(6)`', '`azar.nextInt(6) + 1`', '`azar.nextInt(7)`', '`azar.nextInt(5) + 1`'],
    answer: 1,
    explanation: '`nextInt(6)` da valores de 0 a 5; al sumar 1 quedan de 1 a 6. Las otras opciones incluyen el 0 o dejan fuera el 6.',
  },
  {
    id: 'math-6',
    type: 'quiz',
    title: 'Redondeos',
    prompt: '¿Cuál es el valor de `(int) 4.9`, de `Math.round(4.5)` y de `Math.floor(-4.2)`, en ese orden?',
    options: ['`5`, `5` y `-4.0`', '`4`, `5` y `-5.0`', '`4`, `4` y `-4.0`', '`5`, `4` y `-5.0`'],
    answer: 1,
    explanation: 'El casting trunca (4), `round` redondea al más cercano (5) y `floor` baja al entero inferior, que en los negativos es -5.',
  },
];
