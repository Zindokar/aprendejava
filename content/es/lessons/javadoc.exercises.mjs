import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'javadoc-1',
    type: 'code',
    title: 'Documentar un método',
    prompt:
      'Escribe el comentario **Javadoc** del método `calcularLetra`, justo encima de él, con:\n\n- Una frase de resumen.\n- Un `@param` para `numero`.\n- Un `@return` que diga qué devuelve.\n- Un `@throws IllegalArgumentException` que indique cuándo se lanza.\n\nEl programa ya funciona: no cambies el código, solo documéntalo.\n\nPara la entrada `12345678`:\n\n```text\n12345678Z\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        System.out.println(numero + "" + calcularLetra(numero));
    }

    static char calcularLetra(int numero) {
        if (numero < 0 || numero > 99_999_999) {
            throw new IllegalArgumentException("Número de DNI fuera de rango");
        }
        return "TRWAGMYFPDXBNJZSQVHLCKE".charAt(numero % 23);
    }
}
`,
    hint: 'Empieza con `/**`, una línea por etiqueta empezando con ` * `, y cierra con ` */`. Por ejemplo: ` * @param numero número del DNI, entre 0 y 99 999 999`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        System.out.println(numero + "" + calcularLetra(numero));
    }

    /**
     * Calcula la letra de control de un DNI español.
     *
     * @param numero número del DNI, entre 0 y 99 999 999
     * @return la letra que corresponde al número
     * @throws IllegalArgumentException si el número está fuera de rango
     */
    static char calcularLetra(int numero) {
        if (numero < 0 || numero > 99_999_999) {
            throw new IllegalArgumentException("Número de DNI fuera de rango");
        }
        return "TRWAGMYFPDXBNJZSQVHLCKE".charAt(numero % 23);
    }
}
`,
    require: [
      { pattern: '/\\*\\*[\\s\\S]*?\\*/\\s*static\\s+char\\s+calcularLetra', message: 'Escribe un comentario `/** ... */` justo encima de `calcularLetra`.', raw: true },
      { pattern: '@param\\s+numero\\s+\\S', message: 'Documenta el parámetro con `@param numero ...`.', raw: true },
      { pattern: '@return\\s+\\S', message: 'Documenta el valor devuelto con `@return ...`.', raw: true },
      { pattern: '@throws\\s+IllegalArgumentException\\s+\\S', message: 'Documenta la excepción con `@throws IllegalArgumentException ...`.', raw: true },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '12345678\n', expected: '12345678Z\n' },
      { name: 'Otro', stdin: '7\n', expected: '7F\n' },
    ],
  },
  {
    id: 'javadoc-2',
    type: 'code',
    title: 'Comprobar la documentación',
    prompt:
      'Escribe un comprobador de documentación, como los que incluyen los analizadores de código. Lee de la entrada el código de **un** método con su comentario Javadoc y comprueba que hay un `@param` por cada parámetro del método. Muestra los parámetros sin documentar, en orden, con `Falta @param nombre`, o `Documentación completa` si no falta ninguno.\n\nPara simplificar: la cabecera del método es la primera línea que contiene `(` y no empieza por `*` ni por `/`, y los parámetros están separados por comas, cada uno con su tipo y su nombre (`int a`).\n\nPara la entrada:\n\n```text\n/**\n * Calcula el precio final.\n * @param precio precio sin IVA\n */\npublic double precioFinal(double precio, int unidades, boolean vip) {\n```\n\nLa salida es:\n\n```text\nFalta @param unidades\nFalta @param vip\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> documentados = new ArrayList<>();
        String cabecera = null;

        String linea;
        while ((linea = in.readLine()) != null) {
            String l = linea.trim();
            // Completa: recoge los @param y localiza la cabecera

        }

        // Completa: extrae los parámetros de la cabecera y compara

    }
}
`,
    hint: 'Si la línea contiene `@param`, el nombre es la palabra siguiente: `l.split("\\\\s+")` y busca la posición de `@param`. Los parámetros están entre `(` y `)`: sepáralos por comas y quédate con la última palabra de cada uno.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> documentados = new ArrayList<>();
        String cabecera = null;

        String linea;
        while ((linea = in.readLine()) != null) {
            String l = linea.trim();
            if (l.contains("@param")) {
                String[] palabras = l.split("\\s+");
                for (int i = 0; i < palabras.length - 1; i++) {
                    if (palabras[i].equals("@param")) {
                        documentados.add(palabras[i + 1]);
                    }
                }
            } else if (cabecera == null && l.contains("(") && !l.startsWith("*") && !l.startsWith("/")) {
                cabecera = l;
            }
        }

        String dentro = cabecera.substring(cabecera.indexOf('(') + 1, cabecera.indexOf(')')).trim();
        boolean completa = true;
        if (!dentro.isEmpty()) {
            for (String p : dentro.split(",")) {
                String[] partes = p.trim().split("\\s+");
                String nombre = partes[partes.length - 1];
                if (!documentados.contains(nombre)) {
                    System.out.println("Falta @param " + nombre);
                    completa = false;
                }
            }
        }
        if (completa) {
            System.out.println("Documentación completa");
        }
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: '/**\n * Calcula el precio final.\n * @param precio precio sin IVA\n */\npublic double precioFinal(double precio, int unidades, boolean vip) {\n',
        expected: 'Falta @param unidades\nFalta @param vip\n',
      },
      {
        name: 'Completa',
        stdin: '/**\n * Suma.\n * @param a primero\n * @param b segundo\n * @return la suma\n */\nint sumar(int a, int b) {\n',
        expected: 'Documentación completa\n',
      },
      { name: 'Sin parámetros', stdin: '/** Saluda. */\nvoid saludar() {\n', expected: 'Documentación completa\n' },
    ],
  },
  {
    id: 'javadoc-3',
    type: 'quiz',
    title: 'Comentario de documentación',
    prompt: '¿Qué comentario procesa la herramienta `javadoc`?',
    options: ['`// texto`', '`/* texto */`', '`/** texto */`', '`# texto`'],
    answer: 2,
    explanation: 'Solo los que empiezan por `/**`, colocados justo antes de lo que documentan.',
  },
  {
    id: 'javadoc-4',
    type: 'quiz',
    title: 'Etiquetas',
    prompt: '¿Qué etiqueta de Javadoc describe una excepción que puede lanzar un método?',
    options: ['`@return`', '`@exception` o `@throws`', '`@error`', '`@see`'],
    answer: 1,
    explanation: '`@throws` (y su sinónimo antiguo `@exception`) indica el tipo de excepción y cuándo se lanza.',
  },
  {
    id: 'javadoc-5',
    type: 'quiz',
    title: 'La primera frase',
    prompt: '¿Qué papel tiene la primera frase de un comentario Javadoc?',
    options: [
      'Ninguno especial',
      'Es el resumen: aparece en las listas de la documentación y en las sugerencias del IDE',
      'Indica el autor',
      'Se ignora al generar la documentación',
    ],
    answer: 1,
    explanation: 'Por eso debe ser breve, completa y terminar en punto.',
  },
  {
    id: 'javadoc-6',
    type: 'quiz',
    title: 'Qué documentar',
    prompt: '¿Qué elementos de una clase es más importante documentar con Javadoc?',
    options: [
      'Las variables locales',
      'Los elementos `public` y `protected`, que usarán otras clases',
      'Solo los `private`',
      'Únicamente el método `main`',
    ],
    answer: 1,
    explanation: 'Son la interfaz de la clase: quien la usa necesita saber cómo funcionan sin leer su código.',
  },
];
