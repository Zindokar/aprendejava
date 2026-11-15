import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'lambdas-1',
    type: 'code',
    title: 'De clase anónima a lambda',
    prompt:
      'El `main` usa una clase anónima para implementar `Operacion`. Sustitúyela por una **expresión lambda** que haga lo mismo.\n\nPara la entrada `6 7`:\n\n```text\n42\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacion multiplicar = new Operacion() {
            @Override
            public int aplicar(int x, int y) {
                return x * y;
            }
        };

        System.out.println(multiplicar.aplicar(a, b));
    }
}

@FunctionalInterface
interface Operacion {
    int aplicar(int x, int y);
}
`,
    hint: '`Operacion multiplicar = (x, y) -> x * y;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacion multiplicar = (x, y) -> x * y;

        System.out.println(multiplicar.aplicar(a, b));
    }
}

@FunctionalInterface
interface Operacion {
    int aplicar(int x, int y);
}
`,
    require: [{ pattern: '->', message: 'Usa una expresión lambda (`->`).' }],
    forbid: [{ pattern: 'new\\s+Operacion\\s*\\(', message: 'Elimina la clase anónima: sustitúyela por la lambda.' }],
    tests: [
      { name: '6 por 7', stdin: '6 7\n', expected: '42\n' },
      { name: 'Con negativos', stdin: '-3 5\n', expected: '-15\n' },
    ],
  },
  {
    id: 'lambdas-2',
    type: 'code',
    title: 'Una calculadora de lambdas',
    prompt:
      'Completa el array `ops` con **cuatro lambdas** de tipo `Operacion`, en este orden: suma, resta, multiplicación y el **mayor** de los dos números. El resto del programa ya las usa.\n\nPara la entrada `9 4`:\n\n```text\n13\n5\n36\n9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacion[] ops = {
            // Escribe aquí las cuatro lambdas, separadas por comas
        };

        for (Operacion op : ops) {
            System.out.println(op.aplicar(a, b));
        }
    }
}

@FunctionalInterface
interface Operacion {
    int aplicar(int x, int y);
}
`,
    hint: '`(x, y) -> x + y`, `(x, y) -> x - y`… y para el mayor, `(x, y) -> Math.max(x, y)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        Operacion[] ops = {
            (x, y) -> x + y,
            (x, y) -> x - y,
            (x, y) -> x * y,
            (x, y) -> Math.max(x, y)
        };

        for (Operacion op : ops) {
            System.out.println(op.aplicar(a, b));
        }
    }
}

@FunctionalInterface
interface Operacion {
    int aplicar(int x, int y);
}
`,
    require: [{ pattern: '->[\\s\\S]*->[\\s\\S]*->[\\s\\S]*->', message: 'Escribe las cuatro operaciones como lambdas.' }],
    tests: [
      { name: '9 y 4', stdin: '9 4\n', expected: '13\n5\n36\n9\n' },
      { name: '2 y 10', stdin: '2 10\n', expected: '12\n-8\n20\n10\n' },
    ],
  },
  {
    id: 'lambdas-3',
    type: 'code',
    title: 'Filtrar con un Predicate',
    prompt:
      'Escribe el método estático `int contar(String[] palabras, Predicate<String> condicion)`, que devuelve cuántas palabras cumplen la condición. El `main` lo usa con dos lambdas.\n\nEl `main` lee una frase.\n\nPara la entrada `El gato come pescado azul`:\n\n```text\nLargas: 1\nCon a: 3\n```',
    starter: java`
import java.util.Scanner;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");

        System.out.println("Largas: " + contar(palabras, p -> p.length() > 4));
        System.out.println("Con a: " + contar(palabras, p -> p.contains("a")));
    }

    // Escribe aquí contar

}
`,
    hint: 'Recorre el array y suma 1 cada vez que `condicion.test(p)` sea `true`.',
    solution: java`
import java.util.Scanner;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");

        System.out.println("Largas: " + contar(palabras, p -> p.length() > 4));
        System.out.println("Con a: " + contar(palabras, p -> p.contains("a")));
    }

    static int contar(String[] palabras, Predicate<String> condicion) {
        int total = 0;
        for (String p : palabras) {
            if (condicion.test(p)) {
                total++;
            }
        }
        return total;
    }
}
`,
    require: [{ pattern: 'int\\s+contar\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*\\w+\\s*,\\s*Predicate\\s*<\\s*String\\s*>\\s*\\w+\\s*\\)', message: 'Define `static int contar(String[] palabras, Predicate<String> condicion)`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'El gato come pescado azul\n', expected: 'Largas: 1\nCon a: 3\n' },
      { name: 'Ninguna', stdin: 'yo tu el\n', expected: 'Largas: 0\nCon a: 0\n' },
      { name: 'Todas', stdin: 'manzana banana naranja\n', expected: 'Largas: 3\nCon a: 3\n' },
    ],
  },
  {
    id: 'lambdas-4',
    type: 'code',
    title: 'Una clase anidada estática',
    prompt:
      'Dentro de la clase `Agenda`, declara una clase anidada **estática** `Contacto` con los atributos `nombre` y `telefono`, un constructor y un `toString()` que devuelva `nombre: telefono`. El `main` la usa como `Agenda.Contacto`.\n\n```text\nAda: 600111222\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Agenda.Contacto c = new Agenda.Contacto("Ada", "600111222");
        System.out.println(c);
    }
}

class Agenda {
    // Declara aquí la clase anidada Contacto

}
`,
    hint: '`static class Contacto { private String nombre; private String telefono; ... }` dentro de las llaves de `Agenda`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Agenda.Contacto c = new Agenda.Contacto("Ada", "600111222");
        System.out.println(c);
    }
}

class Agenda {
    static class Contacto {
        private String nombre;
        private String telefono;

        Contacto(String nombre, String telefono) {
            this.nombre = nombre;
            this.telefono = telefono;
        }

        @Override
        public String toString() {
            return nombre + ": " + telefono;
        }
    }
}
`,
    require: [{ pattern: 'static\\s+class\\s+Contacto\\b', message: 'Declara `static class Contacto` dentro de `Agenda`.' }],
    tests: [{ name: 'El contacto se muestra', expected: 'Ada: 600111222\n' }],
  },
  {
    id: 'lambdas-5',
    type: 'quiz',
    title: 'Interfaz funcional',
    prompt: '¿Cuál de estas interfaces se puede implementar con una expresión lambda?',
    options: [
      '`interface A { void uno(); void dos(); }`',
      '`interface B { int calcular(int x); }`',
      '`interface C { }`',
      '`interface D { int MAX = 5; }`',
    ],
    answer: 1,
    explanation: 'Una lambda implementa una interfaz funcional: exactamente un método abstracto.',
  },
  {
    id: 'lambdas-6',
    type: 'quiz',
    title: 'Leer una lambda',
    prompt: 'Dado `Function<Integer, Integer> f = x -> x * x + 1;`, ¿qué devuelve `f.apply(3)`?',
    options: ['`7`', '`10`', '`16`', '`9`'],
    answer: 1,
    explanation: '3 · 3 + 1 = 10. Como el cuerpo es una sola expresión, su valor se devuelve sin escribir `return`.',
  },
];
