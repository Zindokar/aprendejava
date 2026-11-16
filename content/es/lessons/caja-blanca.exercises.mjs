import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'cajablanca-1',
    type: 'code',
    title: 'Calcular la complejidad ciclomática',
    prompt:
      'Escribe un programa que calcule de forma aproximada la **complejidad ciclomática** de un fragmento de código Java: **1 + número de decisiones**, contando como decisión cada aparición de las palabras `if`, `while`, `for` y `case`, y de los operadores `&&`, `||` y `?`.\n\nEl código llega por la entrada estándar (varias líneas). Las palabras deben aparecer como palabras completas: `ifSaldo` o `format` no cuentan. Muestra la complejidad y su interpretación: `sencillo` (hasta 10), `moderado` (11 a 20) o `complejo` (más de 20).\n\nPara la entrada:\n\n```text\nif (a > 0 && b > 0) {\n    for (int i = 0; i < a; i++) {\n        total += i;\n    }\n}\nreturn total > 10 ? "alto" : "bajo";\n```\n\nLa salida es:\n\n```text\nV(G) = 5 (sencillo)\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String codigo = new Scanner(System.in).useDelimiter("\\A").next();

    }
}
`,
    hint: 'Con expresiones regulares: `Pattern.compile("\\\\b(if|while|for|case)\\\\b|&&|\\\\|\\\\||\\\\?")` y un `Matcher` cuyo `find()` vas contando.',
    solution: java`
import java.util.Scanner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String codigo = new Scanner(System.in).useDelimiter("\\A").next();

        Matcher m = Pattern.compile("\\b(if|while|for|case)\\b|&&|\\|\\||\\?").matcher(codigo);
        int decisiones = 0;
        while (m.find()) {
            decisiones++;
        }
        int vg = decisiones + 1;
        String nivel = vg <= 10 ? "sencillo" : vg <= 20 ? "moderado" : "complejo";
        System.out.println("V(G) = " + vg + " (" + nivel + ")");
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'if (a > 0 && b > 0) {\n    for (int i = 0; i < a; i++) {\n        total += i;\n    }\n}\nreturn total > 10 ? "alto" : "bajo";\n', expected: 'V(G) = 5 (sencillo)\n' },
      { name: 'Sin decisiones', stdin: 'int x = 1;\nString formato = "ok";\nifSaldo = 3;\n', expected: 'V(G) = 1 (sencillo)\n' },
      {
        name: 'Un switch largo',
        stdin: 'switch (d) {\ncase 1: case 2: case 3: case 4: case 5: case 6:\ncase 7: case 8: case 9: case 10: case 11: case 12:\n}\nwhile (a || b) { }\n',
        expected: 'V(G) = 15 (moderado)\n',
      },
    ],
  },
  {
    id: 'cajablanca-2',
    type: 'code',
    title: 'Cubrir todas las ramas',
    prompt:
      'El método `tarifa` tiene **cuatro ramas**, marcadas con `registrar("A")`… `registrar("D")`. El programa ejecuta las pruebas que tú escribas en el array `pruebas` (pares edad, ¿es estudiante?) y muestra la cobertura. Elige el **mínimo** número de pruebas (cuatro) para alcanzar el **100 %** de cobertura de ramas, en el orden A, B, C, D.\n\nLa salida debe ser:\n\n```text\nA B C D\nCobertura: 4/4\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;

public class Main {
    static List<String> ramas = new ArrayList<>();

    public static void main(String[] args) {
        // Cada prueba: { edad, esEstudiante (1 = sí, 0 = no) }
        int[][] pruebas = {
            { 30, 0 },
        };

        for (int[] p : pruebas) {
            tarifa(p[0], p[1] == 1);
        }
        System.out.println(String.join(" ", ramas));
        System.out.println("Cobertura: " + ramas.stream().distinct().count() + "/4");
    }

    static void registrar(String rama) {
        ramas.add(rama);
    }

    static double tarifa(int edad, boolean estudiante) {
        if (edad < 12) {
            registrar("A");
            return 0;
        } else if (edad >= 65) {
            registrar("B");
            return 3;
        } else if (estudiante) {
            registrar("C");
            return 5;
        }
        registrar("D");
        return 9;
    }
}
`,
    hint: 'Necesitas un niño, una persona mayor, un estudiante adulto y un adulto que no sea estudiante, en ese orden.',
    solution: java`
import java.util.ArrayList;
import java.util.List;

public class Main {
    static List<String> ramas = new ArrayList<>();

    public static void main(String[] args) {
        int[][] pruebas = {
            { 8, 0 },
            { 70, 0 },
            { 20, 1 },
            { 30, 0 },
        };

        for (int[] p : pruebas) {
            tarifa(p[0], p[1] == 1);
        }
        System.out.println(String.join(" ", ramas));
        System.out.println("Cobertura: " + ramas.stream().distinct().count() + "/4");
    }

    static void registrar(String rama) {
        ramas.add(rama);
    }

    static double tarifa(int edad, boolean estudiante) {
        if (edad < 12) {
            registrar("A");
            return 0;
        } else if (edad >= 65) {
            registrar("B");
            return 3;
        } else if (estudiante) {
            registrar("C");
            return 5;
        }
        registrar("D");
        return 9;
    }
}
`,
    tests: [{ name: 'Cobertura completa con cuatro pruebas', expected: 'A B C D\nCobertura: 4/4\n' }],
  },
  {
    id: 'cajablanca-3',
    type: 'quiz',
    title: 'Contar decisiones',
    prompt: '¿Cuál es la complejidad ciclomática de este método?\n\n```java\nint f(int a, int b) {\n    int r = 0;\n    if (a > 0) {\n        r = a;\n    }\n    while (b > 0) {\n        r += b;\n        b--;\n    }\n    return r;\n}\n```',
    options: ['1', '2', '3', '4'],
    answer: 2,
    explanation: 'Hay dos decisiones (`if` y `while`): V(G) = 2 + 1 = 3.',
  },
  {
    id: 'cajablanca-4',
    type: 'quiz',
    title: 'Con la fórmula del grafo',
    prompt: 'Un grafo de flujo tiene 9 aristas y 7 nodos. ¿Cuál es su complejidad ciclomática?',
    options: ['2', '4', '16', '18'],
    answer: 1,
    explanation: 'V(G) = aristas − nodos + 2 = 9 − 7 + 2 = 4.',
  },
  {
    id: 'cajablanca-5',
    type: 'quiz',
    title: 'Qué indica V(G)',
    prompt: 'Además de la complejidad del código, ¿qué indica la complejidad ciclomática?',
    options: [
      'El tiempo que tarda en ejecutarse',
      'El número mínimo de casos de prueba para recorrer todos los caminos independientes',
      'El número de líneas del método',
      'El número de errores que tiene',
    ],
    answer: 1,
    explanation: 'Cada camino independiente necesita al menos un caso de prueba.',
  },
  {
    id: 'cajablanca-6',
    type: 'quiz',
    title: 'Cobertura completa',
    prompt: 'Las pruebas de un método alcanzan el 100 % de cobertura de sentencias. ¿Qué puedes afirmar?',
    options: [
      'Que el método no tiene errores',
      'Que todas sus líneas se han ejecutado al menos una vez',
      'Que se han probado todos los caminos posibles',
      'Que el método cumple la especificación',
    ],
    answer: 1,
    explanation: 'Ejecutar una línea no es comprobar que es correcta para todos los valores.',
  },
];
