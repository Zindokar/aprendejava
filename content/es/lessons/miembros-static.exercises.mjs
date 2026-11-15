import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'static-1',
    type: 'code',
    title: 'Contar objetos',
    prompt:
      'Añade a la clase `Entrada` un atributo **estático** `vendidas` que cuente cuántas entradas se han creado. El constructor debe incrementarlo.\n\nEl `main` lee un número *n* y crea *n* entradas.\n\nPara la entrada `4`:\n\n```text\nVendidas: 4\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Entrada e = new Entrada("Concierto");
        }
        System.out.println("Vendidas: " + Entrada.vendidas);
    }
}

class Entrada {
    String evento;

    Entrada(String evento) {
        this.evento = evento;
    }
}
`,
    hint: 'Declara `static int vendidas;` y pon `vendidas++;` dentro del constructor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Entrada e = new Entrada("Concierto");
        }
        System.out.println("Vendidas: " + Entrada.vendidas);
    }
}

class Entrada {
    static int vendidas;
    String evento;

    Entrada(String evento) {
        this.evento = evento;
        vendidas++;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+vendidas', message: 'Declara el atributo `static int vendidas`.' }],
    tests: [
      { name: 'Cuatro entradas', stdin: '4\n', expected: 'Vendidas: 4\n' },
      { name: 'Ninguna', stdin: '0\n', expected: 'Vendidas: 0\n' },
      { name: 'Muchas', stdin: '250\n', expected: 'Vendidas: 250\n' },
    ],
  },
  {
    id: 'static-2',
    type: 'code',
    title: 'Números de socio',
    prompt:
      'Cada `Socio` debe recibir automáticamente un **número único y consecutivo**, empezando en **100**. Completa la clase con un contador estático privado y el getter `getNumero()`.\n\n```text\n100: Ada\n101: Alan\n102: Grace\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Socio a = new Socio("Ada");
        Socio b = new Socio("Alan");
        Socio c = new Socio("Grace");

        System.out.println(a.getNumero() + ": " + a.getNombre());
        System.out.println(b.getNumero() + ": " + b.getNombre());
        System.out.println(c.getNumero() + ": " + c.getNombre());
    }
}

class Socio {
    private String nombre;

    public Socio(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }
}
`,
    hint: '`private static int siguiente = 100;` y `private int numero;`. En el constructor: `numero = siguiente; siguiente++;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Socio a = new Socio("Ada");
        Socio b = new Socio("Alan");
        Socio c = new Socio("Grace");

        System.out.println(a.getNumero() + ": " + a.getNombre());
        System.out.println(b.getNumero() + ": " + b.getNombre());
        System.out.println(c.getNumero() + ": " + c.getNombre());
    }
}

class Socio {
    private static int siguiente = 100;

    private int numero;
    private String nombre;

    public Socio(String nombre) {
        this.nombre = nombre;
        this.numero = siguiente;
        siguiente++;
    }

    public int getNumero() {
        return numero;
    }

    public String getNombre() {
        return nombre;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+\\w+', message: 'Usa un contador `static` para generar los números.' }],
    tests: [{ name: 'Números consecutivos', expected: '100: Ada\n101: Alan\n102: Grace\n' }],
  },
  {
    id: 'static-3',
    type: 'code',
    title: 'Una clase de utilidad',
    prompt:
      'Escribe la clase `Geometria` con:\n\n- Una constante `public static final double PI` con el valor `3.1416`.\n- Un método estático `double areaCirculo(double radio)`: PI · radio².\n- Un método estático `double areaRectangulo(double base, double altura)`.\n\nEl `main` lee un radio, una base y una altura.\n\nPara la entrada `1 4 2,5`:\n\n```text\n3,14\n10,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double radio = teclado.nextDouble();
        double base = teclado.nextDouble();
        double altura = teclado.nextDouble();

        System.out.printf("%.2f%n", Geometria.areaCirculo(radio));
        System.out.printf("%.2f%n", Geometria.areaRectangulo(base, altura));
    }
}

// Escribe aquí la clase Geometria
`,
    hint: '`public static final double PI = 3.1416;` y `static double areaCirculo(double radio) { return PI * radio * radio; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double radio = teclado.nextDouble();
        double base = teclado.nextDouble();
        double altura = teclado.nextDouble();

        System.out.printf("%.2f%n", Geometria.areaCirculo(radio));
        System.out.printf("%.2f%n", Geometria.areaRectangulo(base, altura));
    }
}

class Geometria {
    public static final double PI = 3.1416;

    static double areaCirculo(double radio) {
        return PI * radio * radio;
    }

    static double areaRectangulo(double base, double altura) {
        return base * altura;
    }
}
`,
    require: [
      { pattern: 'class\\s+Geometria\\b', message: 'Define la clase `Geometria`.' },
      { pattern: 'static\\s+final\\s+double\\s+PI|final\\s+static\\s+double\\s+PI', message: 'Declara la constante `static final double PI`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '1 4 2,5\n', expected: '3,14\n10,00\n' },
      { name: 'Radio 10', stdin: '10 3 3\n', expected: '314,16\n9,00\n' },
      { name: 'Ceros', stdin: '0 0 7\n', expected: '0,00\n0,00\n' },
    ],
  },
  {
    id: 'static-4',
    type: 'code',
    title: 'El error del contexto estático',
    prompt:
      'Este programa no compila: `non-static method saludar() cannot be referenced from a static context`. Arréglalo **sin añadir `static`** a nada: crea un objeto y llama al método sobre él.\n\n```text\nHola, soy Moka\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Mascota.saludar();
    }
}

class Mascota {
    String nombre = "Moka";

    void saludar() {
        System.out.println("Hola, soy " + nombre);
    }
}
`,
    hint: '`Mascota m = new Mascota();` y después `m.saludar();`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Mascota m = new Mascota();
        m.saludar();
    }
}

class Mascota {
    String nombre = "Moka";

    void saludar() {
        System.out.println("Hola, soy " + nombre);
    }
}
`,
    require: [{ pattern: 'new\\s+Mascota\\s*\\(', message: 'Crea un objeto `Mascota` con `new`.' }],
    forbid: [{ pattern: 'static\\s+(void\\s+saludar|String\\s+nombre)', message: 'No añadas `static`: crea un objeto.' }],
    tests: [{ name: 'Saluda', expected: 'Hola, soy Moka\n' }],
  },
  {
    id: 'static-5',
    type: 'quiz',
    title: 'Uno para todos',
    prompt: '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Caja a = new Caja();\n        Caja b = new Caja();\n        a.propio = 5;\n        a.comun = 5;\n        b.propio = 9;\n        b.comun = 9;\n        System.out.println(a.propio + " " + a.comun);\n    }\n}\n\nclass Caja {\n    int propio;\n    static int comun;\n}\n```',
    options: ['`5 5`', '`5 9`', '`9 9`', '`9 5`'],
    answer: 1,
    explanation: '`propio` es de cada objeto: el de `a` sigue valiendo 5. `comun` es único para toda la clase: `b.comun = 9` cambia el mismo dato que ve `a`.',
  },
  {
    id: 'static-6',
    type: 'quiz',
    title: 'Qué puede usar un método static',
    prompt: 'Dentro de un método `static` de una clase, ¿qué se puede usar directamente?',
    options: [
      'Cualquier atributo de la clase',
      '`this` y los atributos de instancia',
      'Solo sus parámetros, sus variables locales y los miembros `static`',
      'Nada: los métodos `static` no pueden usar atributos',
    ],
    answer: 2,
    explanation: 'Un método estático no se ejecuta sobre ningún objeto: no hay `this` ni atributos de instancia, salvo que reciba o cree un objeto.',
  },
];
