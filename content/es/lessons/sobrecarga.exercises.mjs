import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sobrecarga-1',
    type: 'code',
    title: 'Dos formas de calcular el área',
    prompt:
      'Define **dos** métodos llamados `area`:\n\n- `static int area(int lado)`: área de un cuadrado.\n- `static int area(int base, int altura)`: área de un rectángulo.\n\nEl `main` ya está escrito. Salida esperada:\n\n```text\n25\n12\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(3, 4));
    }

    // Define aquí los dos métodos area

}
`,
    hint: 'Los dos se llaman igual; cambia el número de parámetros.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(3, 4));
    }

    static int area(int lado) {
        return lado * lado;
    }

    static int area(int base, int altura) {
        return base * altura;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+area\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Falta la versión `area(int lado)`.' },
      { pattern: 'static\\s+int\\s+area\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Falta la versión `area(int base, int altura)`.' },
    ],
    tests: [{ name: 'Cuadrado y rectángulo', expected: '25\n12\n' }],
  },
  {
    id: 'sobrecarga-2',
    type: 'code',
    title: 'Describir cualquier cosa',
    prompt:
      'Sobrecarga el método `describir` con tres versiones que impriman una línea cada una:\n\n- `describir(int n)` → `Entero: 7`\n- `describir(String s)` → `Texto: hola`\n- `describir(boolean b)` → `Lógico: true`\n\nEl `main` ya está escrito. Salida esperada:\n\n```text\nEntero: 7\nTexto: hola\nLógico: true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        describir(7);
        describir("hola");
        describir(true);
    }

    // Define aquí las tres versiones de describir

}
`,
    hint: 'Tres métodos `static void describir(...)`, cada uno con un parámetro de un tipo distinto.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        describir(7);
        describir("hola");
        describir(true);
    }

    static void describir(int n) {
        System.out.println("Entero: " + n);
    }

    static void describir(String s) {
        System.out.println("Texto: " + s);
    }

    static void describir(boolean b) {
        System.out.println("Lógico: " + b);
    }
}
`,
    require: [
      { pattern: 'describir\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Falta la versión `describir(int n)`.' },
      { pattern: 'describir\\s*\\(\\s*String\\s+\\w+\\s*\\)', message: 'Falta la versión `describir(String s)`.' },
      { pattern: 'describir\\s*\\(\\s*boolean\\s+\\w+\\s*\\)', message: 'Falta la versión `describir(boolean b)`.' },
    ],
    tests: [{ name: 'Las tres versiones', expected: 'Entero: 7\nTexto: hola\nLógico: true\n' }],
  },
  {
    id: 'sobrecarga-3',
    type: 'code',
    title: 'Un valor por defecto',
    prompt:
      'Ya existe `saludar(String nombre, int veces)`. Añade una versión `saludar(String nombre)` que salude **una sola vez** llamando a la otra versión (sin repetir el bucle ni el `println`).\n\nSalida esperada:\n\n```text\nHola, Ada\nHola, Alan\nHola, Alan\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        saludar("Ada");
        saludar("Alan", 2);
    }

    static void saludar(String nombre, int veces) {
        for (int i = 0; i < veces; i++) {
            System.out.println("Hola, " + nombre);
        }
    }

    // Añade aquí la versión con un solo parámetro

}
`,
    hint: 'El cuerpo de la nueva versión es una sola línea: `saludar(nombre, 1);`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        saludar("Ada");
        saludar("Alan", 2);
    }

    static void saludar(String nombre, int veces) {
        for (int i = 0; i < veces; i++) {
            System.out.println("Hola, " + nombre);
        }
    }

    static void saludar(String nombre) {
        saludar(nombre, 1);
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+saludar\\s*\\(\\s*String\\s+\\w+\\s*\\)', message: 'Añade la versión `saludar(String nombre)`.' }],
    forbid: [{ pattern: 'println[\\s\\S]*println', message: 'No repitas el `println`: la versión nueva debe llamar a la que ya existe.' }],
    tests: [{ name: 'Saluda una y dos veces', expected: 'Hola, Ada\nHola, Alan\nHola, Alan\n' }],
  },
  {
    id: 'sobrecarga-4',
    type: 'quiz',
    title: '¿Compila?',
    prompt: '¿Cuál de estas parejas de métodos **no** puede estar en la misma clase?',
    options: [
      '`int doble(int n)` y `double doble(double n)`',
      '`void pintar(int ancho)` y `void pintar(int ancho, int alto)`',
      '`int leer()` y `double leer()`',
      '`void mostrar(String s, int n)` y `void mostrar(int n, String s)`',
    ],
    answer: 2,
    explanation: 'Dos métodos no pueden diferenciarse solo en el tipo de retorno: ante la llamada `leer()` el compilador no sabría cuál elegir.',
  },
  {
    id: 'sobrecarga-5',
    type: 'quiz',
    title: 'Qué versión se ejecuta',
    prompt:
      '¿Qué imprime `mostrar(3);`?\n\n```java\nstatic void mostrar(double x) {\n    System.out.println("double");\n}\n\nstatic void mostrar(long x) {\n    System.out.println("long");\n}\n```',
    options: ['`double`', '`long`', 'No compila: no hay versión para `int`', 'Las dos líneas'],
    answer: 1,
    explanation: 'No hay versión exacta para `int`, así que Java aplica la conversión implícita más cercana: de `int` a `long` antes que a `double`.',
  },
];
