import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'metodos-1',
    type: 'code',
    title: 'Tu primer método',
    prompt:
      'Define un método `static void mostrarCabecera()` que imprima las tres líneas de la cabecera, y llámalo desde `main` (el `main` ya está escrito). La salida debe ser:\n\n```text\n*****************\n  APRENDE JAVA\n*****************\nLección 1\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        mostrarCabecera();
        System.out.println("Lección 1");
    }

    // Define aquí el método mostrarCabecera

}
`,
    hint: 'La cabecera es `static void mostrarCabecera() {` y dentro van tres `println`. La línea tiene 17 asteriscos.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        mostrarCabecera();
        System.out.println("Lección 1");
    }

    static void mostrarCabecera() {
        System.out.println("*****************");
        System.out.println("  APRENDE JAVA");
        System.out.println("*****************");
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+mostrarCabecera\\s*\\(\\s*\\)', message: 'Define el método `static void mostrarCabecera()`.' }],
    tests: [{ name: 'Muestra la cabecera y la lección', expected: '*****************\n  APRENDE JAVA\n*****************\nLección 1\n' }],
  },
  {
    id: 'metodos-2',
    type: 'code',
    title: 'No te repitas',
    prompt:
      'Este programa repite tres veces el mismo bloque de código. Crea un método `static void dibujarSeparador()` con ese bloque y sustituye las tres copias por llamadas. La salida no debe cambiar:\n\n```text\n-=-=-=-=-=\nEntrantes\n-=-=-=-=-=\nPostres\n-=-=-=-=-=\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();

        System.out.println("Entrantes");

        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();

        System.out.println("Postres");

        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();
    }
}
`,
    hint: 'Mueve el `for` y el `println()` al nuevo método y deja en `main` tres llamadas `dibujarSeparador();`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        dibujarSeparador();
        System.out.println("Entrantes");
        dibujarSeparador();
        System.out.println("Postres");
        dibujarSeparador();
    }

    static void dibujarSeparador() {
        for (int i = 0; i < 5; i++) {
            System.out.print("-=");
        }
        System.out.println();
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+dibujarSeparador\\s*\\(\\s*\\)', message: 'Define el método `static void dibujarSeparador()`.' }],
    forbid: [{ pattern: '\\bfor\\b[\\s\\S]*\\bfor\\b', message: 'El bucle debe aparecer una sola vez: dentro del método.' }],
    tests: [{ name: 'El menú no cambia', expected: '-=-=-=-=-=\nEntrantes\n-=-=-=-=-=\nPostres\n-=-=-=-=-=\n' }],
  },
  {
    id: 'metodos-3',
    type: 'code',
    title: 'Métodos que llaman a métodos',
    prompt:
      'Completa el programa definiendo **dos** métodos:\n\n- `static void lineaDeEstrellas()`: imprime `**********` (diez asteriscos) y salta de línea.\n- `static void marco()`: llama a `lineaDeEstrellas()`, imprime `*  JAVA  *` y vuelve a llamar a `lineaDeEstrellas()`.\n\nEl `main` ya está escrito. La salida debe ser:\n\n```text\n**********\n*  JAVA  *\n**********\n**********\n*  JAVA  *\n**********\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        marco();
        marco();
    }

}
`,
    hint: 'Define primero `lineaDeEstrellas()` y después `marco()`, que la llama dos veces. Los dos van fuera de `main` y dentro de la clase.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        marco();
        marco();
    }

    static void lineaDeEstrellas() {
        System.out.println("**********");
    }

    static void marco() {
        lineaDeEstrellas();
        System.out.println("*  JAVA  *");
        lineaDeEstrellas();
    }
}
`,
    require: [
      { pattern: 'static\\s+void\\s+lineaDeEstrellas\\s*\\(\\s*\\)', message: 'Define el método `static void lineaDeEstrellas()`.' },
      { pattern: 'static\\s+void\\s+marco\\s*\\(\\s*\\)', message: 'Define el método `static void marco()`.' },
    ],
    tests: [{ name: 'Dos marcos', expected: '**********\n*  JAVA  *\n**********\n**********\n*  JAVA  *\n**********\n' }],
  },
  {
    id: 'metodos-4',
    type: 'quiz',
    title: 'Sigue el flujo',
    prompt:
      '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.print("A");\n        uno();\n        System.out.print("B");\n    }\n\n    static void uno() {\n        System.out.print("C");\n        dos();\n        System.out.print("D");\n    }\n\n    static void dos() {\n        System.out.print("E");\n    }\n}\n```',
    options: ['`ABCDE`', '`ACEDB`', '`ACDEB`', '`ACEBD`'],
    answer: 1,
    explanation: 'Cada llamada salta al método, lo ejecuta entero y vuelve: A, entra en `uno` (C), entra en `dos` (E), vuelve a `uno` (D) y vuelve a `main` (B).',
  },
  {
    id: 'metodos-5',
    type: 'quiz',
    title: 'Dónde se define',
    prompt: '¿Dónde se escribe la definición de un método nuevo?',
    options: [
      'Dentro de `main`, antes de usarlo',
      'Fuera de la clase, al final del fichero',
      'Dentro de la clase, pero fuera de los demás métodos',
      'En un fichero distinto, obligatoriamente',
    ],
    answer: 2,
    explanation: 'Los métodos se definen dentro de las llaves de la clase y no se pueden anidar unos dentro de otros. El orden entre ellos no importa.',
  },
];
