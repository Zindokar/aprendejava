import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'cajanegra-1',
    type: 'code',
    title: 'Generar los valores límite',
    prompt:
      'Escribe un programa que, dado un rango válido `a`–`b` (con `a < b`), genere los **valores límite** que hay que probar: `a-1, a, a+1, b-1, b, b+1`, indicando si cada uno es válido. Si dos valores coinciden (por ejemplo, cuando el rango es muy pequeño), no lo repitas: muestra cada valor una vez, en orden creciente.\n\nPara la entrada `18 64`:\n\n```text\n17 no válido\n18 válido\n19 válido\n63 válido\n64 válido\n65 no válido\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

    }
}
`,
    hint: 'Mete los seis valores en un `TreeSet<Integer>`: elimina los repetidos y los ordena. Después, cada valor es válido si `a <= v && v <= b`.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        TreeSet<Integer> valores = new TreeSet<>();
        valores.add(a - 1);
        valores.add(a);
        valores.add(a + 1);
        valores.add(b - 1);
        valores.add(b);
        valores.add(b + 1);

        for (int v : valores) {
            System.out.println(v + (v >= a && v <= b ? " válido" : " no válido"));
        }
    }
}
`,
    tests: [
      { name: 'Edad adulta', stdin: '18 64\n', expected: '17 no válido\n18 válido\n19 válido\n63 válido\n64 válido\n65 no válido\n' },
      { name: 'Rango pequeño', stdin: '1 2\n', expected: '0 no válido\n1 válido\n2 válido\n3 no válido\n' },
      { name: 'Negativos', stdin: '-10 10\n', expected: '-11 no válido\n-10 válido\n-9 válido\n9 válido\n10 válido\n11 no válido\n' },
    ],
  },
  {
    id: 'cajanegra-2',
    type: 'code',
    title: 'Encontrar el defecto con los límites',
    prompt:
      'Según su especificación, `precioEntrada(edad)` cuesta **0 €** para menores de 4 años (0 a 3), **5 €** de 4 a 12, **9 €** de 13 a 64 y **6 €** de 65 en adelante; para edades negativas, `-1`. La implementación tiene **defectos en los límites**. Ejecuta todos los valores límite de la entrada, compara con lo que dice la especificación (calcúlalo en `esperado`) y muestra los que fallan con el formato `edad: esperado X, obtenido Y`.\n\nLa entrada es la lista de edades a probar.\n\nPara la entrada `-1 0 3 4 12 13 64 65`:\n\n```text\n4: esperado 5, obtenido 0\n65: esperado 6, obtenido 9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNextInt()) {
            int edad = teclado.nextInt();
            // Compara esperado(edad) con precioEntrada(edad)

        }
    }

    // Lo que dice la especificación: complétalo
    static int esperado(int edad) {
        return 0;
    }

    // Implementación con defectos: no la corrijas
    static int precioEntrada(int edad) {
        if (edad < 0) return -1;
        if (edad <= 4) return 0;
        if (edad <= 12) return 5;
        if (edad <= 65) return 9;
        return 6;
    }
}
`,
    hint: 'En `esperado`: `if (edad < 0) return -1; if (edad <= 3) return 0; if (edad <= 12) return 5; if (edad <= 64) return 9; return 6;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNextInt()) {
            int edad = teclado.nextInt();
            int e = esperado(edad);
            int o = precioEntrada(edad);
            if (e != o) {
                System.out.println(edad + ": esperado " + e + ", obtenido " + o);
            }
        }
    }

    static int esperado(int edad) {
        if (edad < 0) return -1;
        if (edad <= 3) return 0;
        if (edad <= 12) return 5;
        if (edad <= 64) return 9;
        return 6;
    }

    static int precioEntrada(int edad) {
        if (edad < 0) return -1;
        if (edad <= 4) return 0;
        if (edad <= 12) return 5;
        if (edad <= 65) return 9;
        return 6;
    }
}
`,
    require: [{ pattern: 'if\\s*\\(\\s*edad\\s*<=\\s*65\\s*\\)\\s*return\\s+9\\s*;', message: 'No corrijas `precioEntrada`: las pruebas deben detectar sus defectos.' }],
    tests: [
      { name: 'Ejemplo', stdin: '-1 0 3 4 12 13 64 65\n', expected: '4: esperado 5, obtenido 0\n65: esperado 6, obtenido 9\n' },
      { name: 'Valores centrales', stdin: '2 8 30 80\n', expected: '' },
      { name: 'Límites altos', stdin: '64 65 66\n', expected: '65: esperado 6, obtenido 9\n' },
    ],
  },
  {
    id: 'cajanegra-3',
    type: 'quiz',
    title: 'Clases para un rango',
    prompt: 'Un campo acepta una cantidad de **1 a 99** unidades. ¿Cuántas clases de equivalencia hay?',
    options: ['Una válida', 'Una válida y una no válida', 'Una válida y dos no válidas', 'Noventa y nueve válidas'],
    answer: 2,
    explanation: 'Válida: de 1 a 99. No válidas: menor que 1 y mayor que 99.',
  },
  {
    id: 'cajanegra-4',
    type: 'quiz',
    title: 'Valores límite',
    prompt: 'Para el rango de 1 a 99, ¿qué conjunto de valores corresponde al análisis de valores límite?',
    options: ['1, 50, 99', '0, 1, 2, 98, 99, 100', '-1, 0, 100', '1, 99'],
    answer: 1,
    explanation: 'Se prueban los extremos y los valores a cada lado: a−1, a, a+1, b−1, b, b+1.',
  },
  {
    id: 'cajanegra-5',
    type: 'quiz',
    title: 'Casos no válidos',
    prompt: 'Al diseñar casos de prueba con clases de equivalencia, ¿cuántas clases **no válidas** debe cubrir cada caso?',
    options: ['Todas las posibles', 'Exactamente una', 'Ninguna', 'Dos'],
    answer: 1,
    explanation: 'Si un caso tiene dos datos incorrectos y el programa lo rechaza, no sabes cuál de los dos ha detectado.',
  },
  {
    id: 'cajanegra-6',
    type: 'quiz',
    title: 'Caja negra',
    prompt: '¿En qué se basan las pruebas de caja negra para diseñar los casos?',
    options: ['En el código fuente', 'En la especificación: entradas y salidas esperadas', 'En la estructura de la base de datos', 'En la experiencia del usuario final'],
    answer: 1,
    explanation: 'Se trata el programa como una caja cerrada; por eso se pueden preparar antes de programar.',
  },
];
