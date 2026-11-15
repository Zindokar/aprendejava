import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'conversiones-1',
    type: 'code',
    title: 'La media que pierde decimales',
    prompt:
      'El programa debería imprimir la media de tres notas enteras **con decimales**, pero imprime `6.0`. Corrígelo con un casting (sin cambiar el tipo de las variables) para que imprima:\n\n```text\nMedia: 6.5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int suma = 5 + 6 + 8 + 7;
        int cantidad = 4;

        double media = suma / cantidad;

        System.out.println("Media: " + media);
    }
}
`,
    hint: 'Convierte uno de los operandos **antes** de dividir: `(double) suma / cantidad`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int suma = 5 + 6 + 8 + 7;
        int cantidad = 4;

        double media = (double) suma / cantidad;

        System.out.println("Media: " + media);
    }
}
`,
    require: [
      { pattern: '\\(\\s*double\\s*\\)', message: 'Usa un casting `(double)`.' },
      { pattern: 'int\\s+suma\\b', message: 'No cambies el tipo de `suma`.' },
      { pattern: 'int\\s+cantidad\\b', message: 'No cambies el tipo de `cantidad`.' },
    ],
    tests: [{ name: 'La media conserva los decimales', expected: 'Media: 6.5\n' }],
  },
  {
    id: 'conversiones-2',
    type: 'code',
    title: 'Euros y céntimos',
    prompt:
      'Un precio está guardado en céntimos: `centimos = 1999`. Calcula e imprime:\n\n- los **euros enteros** (un `int`), \n- el precio en euros **con decimales** (un `double`).\n\n```text\nEuros enteros: 19\nPrecio: 19.99\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int centimos = 1999;

    }
}
`,
    hint: '`centimos / 100` es división entera (19). Para los decimales, divide entre `100.0` o haz un casting a `double`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int centimos = 1999;
        int euros = centimos / 100;
        double precio = centimos / 100.0;
        System.out.println("Euros enteros: " + euros);
        System.out.println("Precio: " + precio);
    }
}
`,
    require: [{ pattern: 'centimos\\s*/|/\\s*centimos|\\)\\s*centimos', message: 'Calcula los valores a partir de la variable `centimos`.' }],
    tests: [{ name: 'Calcula euros y precio', expected: 'Euros enteros: 19\nPrecio: 19.99\n' }],
  },
  {
    id: 'conversiones-3',
    type: 'code',
    title: 'La letra siguiente',
    prompt:
      'A partir de `char letra = \'M\'`, imprime su código numérico y las dos letras siguientes del alfabeto, calculándolas con aritmética y casting:\n\n```text\n77\nN\nO\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        char letra = 'M';

    }
}
`,
    hint: 'Un `char` se convierte solo a `int`. Para volver a `char`: `(char) (letra + 1)`. Ojo con los paréntesis.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        char letra = 'M';
        int codigo = letra;
        System.out.println(codigo);
        System.out.println((char) (letra + 1));
        System.out.println((char) (letra + 2));
    }
}
`,
    require: [{ pattern: '\\(\\s*char\\s*\\)', message: 'Usa un casting `(char)` para obtener las letras siguientes.' }],
    forbid: [{ pattern: "'N'|'O'|\"N\"|\"O\"", message: 'No escribas las letras a mano: calcúlalas a partir de `letra`.' }],
    tests: [{ name: 'Código y letras siguientes', expected: '77\nN\nO\n' }],
  },
  {
    id: 'conversiones-4',
    type: 'code',
    title: 'El año que viene',
    prompt:
      'El año actual ha llegado como texto: `String texto = "2025"`. Conviértelo a número y muestra el año siguiente:\n\n```text\nEl año que viene será 2026\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        String texto = "2025";

    }
}
`,
    hint: 'Convierte con `Integer.parseInt(texto)`. Al imprimir, pon la suma entre paréntesis para que no se concatene.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String texto = "2025";
        int anio = Integer.parseInt(texto);
        System.out.println("El año que viene será " + (anio + 1));
    }
}
`,
    require: [{ pattern: 'Integer\\s*\\.\\s*(parseInt|valueOf)', message: 'Convierte el texto a número con `Integer.parseInt`.' }],
    forbid: [{ pattern: '2026', message: 'No escribas 2026 a mano: calcúlalo.' }],
    tests: [{ name: 'Calcula el año siguiente', expected: 'El año que viene será 2026\n' }],
  },
  {
    id: 'conversiones-5',
    type: 'quiz',
    title: 'Concatenar o sumar',
    prompt: '¿Qué imprime `System.out.println(1 + 2 + "3" + 4 + 5);`?',
    options: ['`15`', '`12345`', '`3345`', '`339`'],
    answer: 2,
    explanation: 'De izquierda a derecha: `1 + 2` es una suma (3); `3 + "3"` ya concatena ("33"); a partir de ahí todo se pega: "334" y "3345".',
  },
  {
    id: 'conversiones-6',
    type: 'quiz',
    title: '¿Compila?',
    prompt: '¿Cuál de estas sentencias **no compila**?',
    options: ['`double d = 5;`', '`int i = 5.0;`', '`long l = 5;`', '`int i = (int) 5.9;`'],
    answer: 1,
    explanation: 'De `double` a `int` se puede perder información, así que Java exige un casting explícito.',
  },
];
