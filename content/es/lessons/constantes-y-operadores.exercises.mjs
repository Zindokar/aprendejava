import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'operadores-1',
    type: 'code',
    title: 'De segundos a minutos',
    prompt:
      'Una canción dura `duracion = 215` segundos. Declara una **constante** `SEGUNDOS_POR_MINUTO` y calcula con `/` y `%` los minutos y segundos. Imprime:\n\n```text\n3 min 35 s\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int duracion = 215;

        // Declara la constante y calcula minutos y segundos

    }
}
`,
    hint: 'La división entera da los minutos completos y el resto (`%`) los segundos que sobran.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int duracion = 215;

        final int SEGUNDOS_POR_MINUTO = 60;
        int minutos = duracion / SEGUNDOS_POR_MINUTO;
        int segundos = duracion % SEGUNDOS_POR_MINUTO;
        System.out.println(minutos + " min " + segundos + " s");
    }
}
`,
    require: [
      { pattern: 'final\\s+int\\s+SEGUNDOS_POR_MINUTO\\b', message: 'Declara la constante `final int SEGUNDOS_POR_MINUTO`.' },
      { pattern: '%', message: 'Usa el operador `%` para obtener los segundos que sobran.' },
    ],
    tests: [{ name: 'Convierte 215 segundos', expected: '3 min 35 s\n' }],
  },
  {
    id: 'operadores-2',
    type: 'code',
    title: 'Las cifras de un número',
    prompt:
      'Dado `numero = 472`, obtén sus tres cifras usando solo `/` y `%`, e imprime:\n\n```text\nCentenas: 4\nDecenas: 7\nUnidades: 2\n```\n\nTu programa debe seguir funcionando si se cambia el valor de `numero` por cualquier otro de tres cifras.',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int numero = 472;

    }
}
`,
    hint: '`numero % 10` da las unidades. `numero / 10` «quita» la última cifra. `numero / 100` da las centenas.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int numero = 472;
        int centenas = numero / 100;
        int decenas = numero / 10 % 10;
        int unidades = numero % 10;
        System.out.println("Centenas: " + centenas);
        System.out.println("Decenas: " + decenas);
        System.out.println("Unidades: " + unidades);
    }
}
`,
    require: [
      { pattern: 'numero\\s*%', message: 'Usa `%` sobre `numero` para separar las cifras.' },
      { pattern: 'numero\\s*/', message: 'Usa `/` sobre `numero` para separar las cifras.' },
    ],
    tests: [{ name: 'Separa las cifras de 472', expected: 'Centenas: 4\nDecenas: 7\nUnidades: 2\n' }],
  },
  {
    id: 'operadores-3',
    type: 'code',
    title: 'Atajos de asignación',
    prompt:
      'Partiendo de `energia = 50`, aplica **en este orden** y usando los operadores abreviados:\n\n1. Súmale 30 (`+=`)\n2. Divídela entre 4 (`/=`)\n3. Réstale 1 (`--`)\n4. Multiplícala por 3 (`*=`)\n\nImprime el resultado final:\n\n```text\n57\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int energia = 50;

        System.out.println(energia);
    }
}
`,
    hint: '50 + 30 = 80 → 80 / 4 = 20 → 20 - 1 = 19 → 19 * 3 = 57.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int energia = 50;
        energia += 30;
        energia /= 4;
        energia--;
        energia *= 3;
        System.out.println(energia);
    }
}
`,
    require: [
      { pattern: '\\+=', message: 'Usa `+=`.' },
      { pattern: '/=', message: 'Usa `/=`.' },
      { pattern: '--', message: 'Usa `--`.' },
      { pattern: '\\*=', message: 'Usa `*=`.' },
    ],
    tests: [{ name: 'Resultado final', expected: '57\n' }],
  },
  {
    id: 'operadores-4',
    type: 'code',
    title: 'Año bisiesto',
    prompt:
      'Un año es **bisiesto** si es divisible entre 4 y no entre 100, o bien si es divisible entre 400. Guarda en la variable `boolean esBisiesto` el resultado de esa condición para `anio`, usando `&&`, `||` y `%`.\n\nPara `anio = 2024` debe imprimir:\n\n```text\n2024 bisiesto: true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int anio = 2024;

        boolean esBisiesto = false; // sustituye false por la condición

        System.out.println(anio + " bisiesto: " + esBisiesto);
    }
}
`,
    hint: '«Divisible entre 4» se escribe `anio % 4 == 0`. Usa paréntesis para agrupar la parte del `&&`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int anio = 2024;

        boolean esBisiesto = (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;

        System.out.println(anio + " bisiesto: " + esBisiesto);
    }
}
`,
    require: [
      { pattern: '&&', message: 'Usa el operador `&&`.' },
      { pattern: '\\|\\|', message: 'Usa el operador `||`.' },
      { pattern: 'anio\\s*%\\s*400', message: 'Falta comprobar si es divisible entre 400.' },
    ],
    forbid: [{ pattern: 'esBisiesto\\s*=\\s*true\\s*;', message: 'No asignes `true` directamente: escribe la condición.' }],
    tests: [{ name: '2024 es bisiesto', expected: '2024 bisiesto: true\n' }],
  },
  {
    id: 'operadores-5',
    type: 'quiz',
    title: 'División entera',
    prompt: '¿Qué valor se guarda en `media`?\n\n```java\nint suma = 15;\ndouble media = suma / 2;\n```',
    options: ['`7.5`', '`7.0`', '`8.0`', 'No compila'],
    answer: 1,
    explanation: '`suma / 2` es una división entre enteros: da 7. Después ese 7 se guarda en un `double` como 7.0. El tipo de la variable de destino no cambia cómo se hace la operación.',
  },
  {
    id: 'operadores-6',
    type: 'quiz',
    title: 'Precedencia',
    prompt: '¿Cuál es el resultado de `10 - 2 * 3 + 8 / 4`?',
    options: ['`26`', '`8`', '`6`', '`4`'],
    answer: 2,
    explanation: 'Primero `2 * 3 = 6` y `8 / 4 = 2`; después, de izquierda a derecha: `10 - 6 + 2 = 6`.',
  },
];
