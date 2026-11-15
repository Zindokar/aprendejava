import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tipos-1',
    type: 'code',
    title: 'Cada dato en su caja',
    prompt:
      'Declara cuatro variables con el **tipo más adecuado** y estos valores, e imprímelas en este orden (una por línea):\n\n- `distanciaSolKm`: 149600000000 (no cabe en un `int`)\n- `pi`: 3.1416\n- `inicial`: la letra J\n- `matriculado`: verdadero\n\n```text\n149600000000\n3.1416\nJ\ntrue\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Declara las cuatro variables


        System.out.println(distanciaSolKm);
        System.out.println(pi);
        System.out.println(inicial);
        System.out.println(matriculado);
    }
}
`,
    hint: 'Un entero que no cabe en `int` es un `long` y su literal lleva `L` al final. Un carácter va entre comillas simples.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        long distanciaSolKm = 149_600_000_000L;
        double pi = 3.1416;
        char inicial = 'J';
        boolean matriculado = true;

        System.out.println(distanciaSolKm);
        System.out.println(pi);
        System.out.println(inicial);
        System.out.println(matriculado);
    }
}
`,
    require: [
      { pattern: 'long\\s+distanciaSolKm\\b', message: '`distanciaSolKm` debe ser de tipo `long`.' },
      { pattern: 'double\\s+pi\\b', message: '`pi` debe ser de tipo `double`.' },
      { pattern: 'char\\s+inicial\\b', message: '`inicial` debe ser de tipo `char`.' },
      { pattern: 'boolean\\s+matriculado\\b', message: '`matriculado` debe ser de tipo `boolean`.' },
    ],
    tests: [{ name: 'Imprime los cuatro valores', expected: '149600000000\n3.1416\nJ\ntrue\n' }],
  },
  {
    id: 'tipos-2',
    type: 'code',
    title: 'Milisegundos de un año',
    prompt:
      'Este programa calcula cuántos milisegundos tiene un año de 365 días, pero **imprime un resultado absurdo** por culpa de un desbordamiento. Arréglalo para que imprima:\n\n```text\n31536000000\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int milisegundos = 365 * 24 * 60 * 60 * 1000;
        System.out.println(milisegundos);
    }
}
`,
    hint: 'No basta con cambiar el tipo de la variable: la multiplicación sigue haciéndose con `int`. Haz que el primer número sea `long`: `365L`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        long milisegundos = 365L * 24 * 60 * 60 * 1000;
        System.out.println(milisegundos);
    }
}
`,
    forbid: [{ pattern: '31_?536_?000_?000', message: 'No escribas el resultado a mano: deja que el programa lo calcule.' }],
    tests: [{ name: 'Calcula sin desbordarse', expected: '31536000000\n' }],
  },
  {
    id: 'tipos-3',
    type: 'code',
    title: 'Un ticket con formato',
    prompt:
      'Usando **una sola sentencia** `println` y secuencias de escape, imprime este ticket (entre el nombre y el precio hay un **tabulador**):\n\n```text\nCafé\t1.20\nTostada\t2.50\nTotal: "3.70"\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("");
    }
}
`,
    hint: '`\\n` salta de línea, `\\t` es un tabulador y `\\"` escribe unas comillas dentro del texto.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Café\t1.20\nTostada\t2.50\nTotal: \"3.70\"");
    }
}
`,
    require: [{ pattern: '\\\\t', message: 'Usa la secuencia de escape `\\t` para el tabulador.' }],
    forbid: [{ pattern: 'println[\\s\\S]*println', message: 'Usa una sola sentencia `println`.' }],
    tests: [{ name: 'Imprime el ticket', expected: 'Café\t1.20\nTostada\t2.50\nTotal: "3.70"\n' }],
  },
  {
    id: 'tipos-4',
    type: 'quiz',
    title: 'Decimales traicioneros',
    prompt: '¿Qué imprime `System.out.println(0.1 + 0.2 == 0.3);`?',
    options: ['`true`', '`false`', '`0.3`', 'Un error de compilación'],
    answer: 1,
    explanation: '0.1 + 0.2 da 0.30000000000000004 por la representación binaria de los decimales. Nunca compares `double` con `==`.',
  },
  {
    id: 'tipos-5',
    type: 'quiz',
    title: 'El tipo correcto',
    prompt: '¿Cuál es la declaración correcta?',
    options: ["`char letra = \"A\";`", '`float precio = 9.99;`', '`long grande = 5000000000L;`', '`boolean activo = "true";`'],
    answer: 2,
    explanation: 'Un `char` va con comillas simples, un literal `float` necesita la `f` y un `boolean` no lleva comillas.',
  },
];
