import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'variables-1',
    type: 'code',
    title: 'Presenta a tu personaje',
    prompt:
      'Declara una variable `String nombre` con el valor `"Link"` y una variable `int nivel` con el valor `7`. Después, usando las variables, imprime:\n\n```text\nLink está en el nivel 7\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Declara aquí las variables

        // Imprime la frase usando las variables

    }
}
`,
    hint: 'Concatena con `+`: `nombre + " está en el nivel " + nivel`. No olvides los espacios dentro de las comillas.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String nombre = "Link";
        int nivel = 7;
        System.out.println(nombre + " está en el nivel " + nivel);
    }
}
`,
    require: [
      { pattern: 'String\\s+nombre\\b', message: 'Declara una variable `String nombre`.' },
      { pattern: 'int\\s+nivel\\b', message: 'Declara una variable `int nivel`.' },
      { pattern: 'nombre\\s*\\+|\\+\\s*nombre', message: 'Usa la variable `nombre` al imprimir, no escribas el texto a mano.' },
    ],
    tests: [{ name: 'Imprime la presentación', expected: 'Link está en el nivel 7\n' }],
  },
  {
    id: 'variables-2',
    type: 'code',
    title: 'El marcador',
    prompt:
      'El marcador empieza en `0`. Modifica la variable `puntos` (sin crear otras) para que el programa imprima:\n\n```text\n0\n10\n25\n```\n\nPrimero suma 10 y después suma 15 **al valor que ya tenga**.',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int puntos = 0;
        System.out.println(puntos);

        // Suma 10 puntos

        System.out.println(puntos);

        // Suma 15 puntos más

        System.out.println(puntos);
    }
}
`,
    hint: 'Para sumar al valor actual: `puntos = puntos + 10;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int puntos = 0;
        System.out.println(puntos);

        puntos = puntos + 10;

        System.out.println(puntos);

        puntos = puntos + 15;

        System.out.println(puntos);
    }
}
`,
    require: [{ pattern: 'puntos\\s*(=\\s*puntos\\s*\\+|\\+=)', message: 'Suma sobre el valor que ya tiene `puntos` (por ejemplo `puntos = puntos + 10`).' }],
    tests: [{ name: 'El marcador evoluciona 0 → 10 → 25', expected: '0\n10\n25\n' }],
  },
  {
    id: 'variables-3',
    type: 'code',
    title: 'Intercambio',
    prompt:
      'Intercambia los valores de `a` y `b` **sin escribir de nuevo los números**. Necesitarás una tercera variable auxiliar. La salida debe ser:\n\n```text\na = 9\nb = 5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 9;

        // Intercambia aquí los valores

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
`,
    hint: 'Si haces `a = b;` pierdes el valor de `a`. Guárdalo antes en otra variable: `int aux = a;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 9;

        int aux = a;
        a = b;
        b = aux;

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
`,
    forbid: [
      { pattern: '\\ba\\s*=\\s*9\\b', message: 'No vale asignar el 9 a mano: usa las variables.' },
      { pattern: '\\bb\\s*=\\s*5\\b', message: 'No vale asignar el 5 a mano: usa las variables.' },
    ],
    require: [{ pattern: '\\ba\\s*=\\s*b\\b', message: 'En algún momento tendrás que hacer `a = b;`.' }],
    tests: [{ name: 'Los valores quedan intercambiados', expected: 'a = 9\nb = 5\n' }],
  },
  {
    id: 'variables-4',
    type: 'code',
    title: 'Nombres ilegales',
    prompt:
      'Los identificadores de este programa incumplen las reglas de Java. Renómbralos (siguiendo el convenio *lowerCamelCase*) para que compile e imprima:\n\n```text\n3 noches por 180 euros\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int 3noches = 3;
        int precio-total = 180;
        String class = " noches por ";

        System.out.println(3noches + class + precio-total + " euros");
    }
}
`,
    hint: 'Un identificador no puede empezar por dígito, ni llevar guiones, ni ser una palabra reservada como `class`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int noches = 3;
        int precioTotal = 180;
        String texto = " noches por ";

        System.out.println(noches + texto + precioTotal + " euros");
    }
}
`,
    tests: [{ name: 'Compila e imprime la frase', expected: '3 noches por 180 euros\n' }],
  },
  {
    id: 'variables-5',
    type: 'quiz',
    title: 'El mejor nombre',
    prompt: '¿Cuál de estos identificadores es **válido** y además sigue el **convenio** de Java para una variable?',
    options: ['`Numero_De_Alumnos`', '`numeroDeAlumnos`', '`2alumnos`', '`numero-alumnos`'],
    answer: 1,
    explanation: 'Las variables se escriben en lowerCamelCase. Las otras opciones o no compilan o no siguen el convenio.',
  },
];
