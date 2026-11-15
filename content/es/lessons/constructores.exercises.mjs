import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'constructores-1',
    type: 'code',
    title: 'Un libro que nace completo',
    prompt:
      'Añade a la clase `Libro` un **constructor** que reciba el título y el número de páginas y los guarde en los atributos. El `main` ya lo usa.\n\n```text\nDune (612 páginas)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Libro libro = new Libro("Dune", 612);
        System.out.println(libro.titulo + " (" + libro.paginas + " páginas)");
    }
}

class Libro {
    String titulo;
    int paginas;

    // Añade aquí el constructor

}
`,
    hint: '`Libro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Libro libro = new Libro("Dune", 612);
        System.out.println(libro.titulo + " (" + libro.paginas + " páginas)");
    }
}

class Libro {
    String titulo;
    int paginas;

    Libro(String titulo, int paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }
}
`,
    require: [{ pattern: '\\bLibro\\s*\\(\\s*String\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)\\s*\\{', message: 'Añade el constructor `Libro(String titulo, int paginas)`.' }],
    tests: [{ name: 'El libro se crea con sus datos', expected: 'Dune (612 páginas)\n' }],
  },
  {
    id: 'constructores-2',
    type: 'code',
    title: 'El this que falta',
    prompt:
      'El constructor de `Punto` no funciona: los parámetros tapan a los atributos y las asignaciones no hacen nada, así que el punto se queda en `(0, 0)`. Arréglalo con `this`.\n\n```text\n(3, 7)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Punto p = new Punto(3, 7);
        System.out.println("(" + p.x + ", " + p.y + ")");
    }
}

class Punto {
    int x;
    int y;

    Punto(int x, int y) {
        x = x;
        y = y;
    }
}
`,
    hint: '`this.x = x;` y `this.y = y;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Punto p = new Punto(3, 7);
        System.out.println("(" + p.x + ", " + p.y + ")");
    }
}

class Punto {
    int x;
    int y;

    Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
`,
    tests: [{ name: 'El punto guarda sus coordenadas', expected: '(3, 7)\n' }],
  },
  {
    id: 'constructores-3',
    type: 'code',
    title: 'Dos formas de crear un cuadro',
    prompt:
      'La clase `Caja` tiene un constructor con ancho y alto. Añade un **segundo constructor** con un solo parámetro (el lado), que cree una caja cuadrada **llamando al otro constructor** con `this(...)`.\n\n```text\n4 x 2\n5 x 5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Caja a = new Caja(4, 2);
        Caja b = new Caja(5);

        System.out.println(a.ancho + " x " + a.alto);
        System.out.println(b.ancho + " x " + b.alto);
    }
}

class Caja {
    int ancho;
    int alto;

    Caja(int ancho, int alto) {
        this.ancho = ancho;
        this.alto = alto;
    }

    // Añade aquí el constructor con un solo parámetro

}
`,
    hint: '`Caja(int lado) { this(lado, lado); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Caja a = new Caja(4, 2);
        Caja b = new Caja(5);

        System.out.println(a.ancho + " x " + a.alto);
        System.out.println(b.ancho + " x " + b.alto);
    }
}

class Caja {
    int ancho;
    int alto;

    Caja(int ancho, int alto) {
        this.ancho = ancho;
        this.alto = alto;
    }

    Caja(int lado) {
        this(lado, lado);
    }
}
`,
    require: [{ pattern: 'this\\s*\\(', message: 'Llama al otro constructor con `this(...)`.' }],
    tests: [{ name: 'Rectangular y cuadrada', expected: '4 x 2\n5 x 5\n' }],
  },
  {
    id: 'constructores-4',
    type: 'code',
    title: 'Una cuenta que no nace en números rojos',
    prompt:
      'Escribe la clase `Cuenta` completa:\n\n- Atributos `String titular` y `double saldo`.\n- Un constructor `Cuenta(String titular, double saldoInicial)`. Si el saldo inicial es **negativo**, la cuenta debe crearse con saldo `0`.\n- Un método `void ingresar(double cantidad)` que suma al saldo.\n\nEl `main` lee el titular y el saldo inicial.\n\nPara la entrada `Ada -50`:\n\n```text\nAda: 0,00\nAda: 100,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cuenta c = new Cuenta(teclado.next(), teclado.nextDouble());

        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
        c.ingresar(100);
        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
    }
}

// Escribe aquí la clase Cuenta
`,
    hint: 'En el constructor: `if (saldoInicial < 0) { this.saldo = 0; } else { this.saldo = saldoInicial; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cuenta c = new Cuenta(teclado.next(), teclado.nextDouble());

        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
        c.ingresar(100);
        System.out.printf("%s: %.2f%n", c.titular, c.saldo);
    }
}

class Cuenta {
    String titular;
    double saldo;

    Cuenta(String titular, double saldoInicial) {
        this.titular = titular;
        if (saldoInicial < 0) {
            this.saldo = 0;
        } else {
            this.saldo = saldoInicial;
        }
    }

    void ingresar(double cantidad) {
        saldo += cantidad;
    }
}
`,
    require: [{ pattern: 'class\\s+Cuenta\\b', message: 'Define la clase `Cuenta`.' }],
    tests: [
      { name: 'Saldo inicial negativo', stdin: 'Ada -50\n', expected: 'Ada: 0,00\nAda: 100,00\n' },
      { name: 'Saldo inicial positivo', stdin: 'Alan 250,5\n', expected: 'Alan: 250,50\nAlan: 350,50\n' },
      { name: 'Saldo inicial cero', stdin: 'Grace 0\n', expected: 'Grace: 0,00\nGrace: 100,00\n' },
    ],
  },
  {
    id: 'constructores-5',
    type: 'quiz',
    title: 'El constructor por defecto',
    prompt: 'Una clase `Coche` declara un único constructor: `Coche(String matricula)`. ¿Qué ocurre con `new Coche()`?',
    options: [
      'Funciona: Java añade siempre un constructor sin parámetros',
      'No compila: al declarar un constructor, el constructor por defecto deja de existir',
      'Crea un coche con la matrícula a `null`',
      'Lanza una excepción al ejecutar',
    ],
    answer: 1,
    explanation: 'Java solo proporciona el constructor por defecto cuando la clase no declara ninguno.',
  },
  {
    id: 'constructores-6',
    type: 'quiz',
    title: 'Cómo se reconoce',
    prompt: '¿Cuál de estas es la cabecera de un **constructor** de la clase `Mesa`?',
    options: ['`void Mesa(int patas)`', '`Mesa(int patas)`', '`static Mesa crear(int patas)`', '`new Mesa(int patas)`'],
    answer: 1,
    explanation: 'Un constructor se llama como la clase y no tiene tipo de retorno. Con `void` delante sería un método normal.',
  },
];
