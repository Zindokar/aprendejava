import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'clase-1',
    type: 'code',
    title: 'La clase Libro',
    prompt:
      'Define, debajo de `Main`, una clase `Libro` con dos atributos: `String titulo` e `int paginas`. El `main` ya está escrito y crea un libro.\n\n```text\nEl Quijote (863 páginas)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Libro libro = new Libro();
        libro.titulo = "El Quijote";
        libro.paginas = 863;

        System.out.println(libro.titulo + " (" + libro.paginas + " páginas)");
    }
}

// Define aquí la clase Libro
`,
    hint: '`class Libro { String titulo; int paginas; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Libro libro = new Libro();
        libro.titulo = "El Quijote";
        libro.paginas = 863;

        System.out.println(libro.titulo + " (" + libro.paginas + " páginas)");
    }
}

class Libro {
    String titulo;
    int paginas;
}
`,
    require: [{ pattern: 'class\\s+Libro\\b', message: 'Define la clase `Libro`.' }],
    tests: [{ name: 'Crea y muestra el libro', expected: 'El Quijote (863 páginas)\n' }],
  },
  {
    id: 'clase-2',
    type: 'code',
    title: 'Un círculo que sabe calcular',
    prompt:
      'Define la clase `Circulo` con un atributo `double radio` y dos métodos:\n\n- `double area()`: devuelve π · radio².\n- `double perimetro()`: devuelve 2 · π · radio.\n\nUsa `Math.PI`. El `main` lee el radio y muestra los resultados con dos decimales.\n\nPara la entrada `2`:\n\n```text\nÁrea: 12,57\nPerímetro: 12,57\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Circulo c = new Circulo();
        c.radio = teclado.nextDouble();

        System.out.printf("Área: %.2f%n", c.area());
        System.out.printf("Perímetro: %.2f%n", c.perimetro());
    }
}

// Define aquí la clase Circulo
`,
    hint: 'Los métodos no llevan `static` y usan el atributo directamente: `return Math.PI * radio * radio;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Circulo c = new Circulo();
        c.radio = teclado.nextDouble();

        System.out.printf("Área: %.2f%n", c.area());
        System.out.printf("Perímetro: %.2f%n", c.perimetro());
    }
}

class Circulo {
    double radio;

    double area() {
        return Math.PI * radio * radio;
    }

    double perimetro() {
        return 2 * Math.PI * radio;
    }
}
`,
    require: [
      { pattern: 'class\\s+Circulo\\b', message: 'Define la clase `Circulo`.' },
      { pattern: 'double\\s+area\\s*\\(\\s*\\)', message: 'Define el método `double area()`.' },
      { pattern: 'double\\s+perimetro\\s*\\(\\s*\\)', message: 'Define el método `double perimetro()`.' },
    ],
    tests: [
      { name: 'Radio 2', stdin: '2\n', expected: 'Área: 12,57\nPerímetro: 12,57\n' },
      { name: 'Radio 1', stdin: '1\n', expected: 'Área: 3,14\nPerímetro: 6,28\n' },
      { name: 'Radio 10', stdin: '10\n', expected: 'Área: 314,16\nPerímetro: 62,83\n' },
    ],
  },
  {
    id: 'clase-3',
    type: 'code',
    title: 'Un marcador con memoria',
    prompt:
      'Define la clase `Marcador` con un atributo `int puntos` y tres métodos:\n\n- `void anotar(int cantidad)`: suma `cantidad` a los puntos.\n- `void reiniciar()`: pone los puntos a 0.\n- `boolean haGanado()`: devuelve `true` si los puntos son 21 o más.\n\nEl `main` ya está escrito.\n\n```text\n15\nfalse\n22\ntrue\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Marcador m = new Marcador();

        m.anotar(10);
        m.anotar(5);
        System.out.println(m.puntos);
        System.out.println(m.haGanado());

        m.anotar(7);
        System.out.println(m.puntos);
        System.out.println(m.haGanado());

        m.reiniciar();
        System.out.println(m.puntos);
    }
}

// Define aquí la clase Marcador
`,
    hint: '`anotar` hace `puntos += cantidad;`, `reiniciar` hace `puntos = 0;` y `haGanado` devuelve `puntos >= 21`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Marcador m = new Marcador();

        m.anotar(10);
        m.anotar(5);
        System.out.println(m.puntos);
        System.out.println(m.haGanado());

        m.anotar(7);
        System.out.println(m.puntos);
        System.out.println(m.haGanado());

        m.reiniciar();
        System.out.println(m.puntos);
    }
}

class Marcador {
    int puntos;

    void anotar(int cantidad) {
        puntos += cantidad;
    }

    void reiniciar() {
        puntos = 0;
    }

    boolean haGanado() {
        return puntos >= 21;
    }
}
`,
    require: [{ pattern: 'class\\s+Marcador\\b', message: 'Define la clase `Marcador`.' }],
    tests: [{ name: 'El marcador recuerda los puntos', expected: '15\nfalse\n22\ntrue\n0\n' }],
  },
  {
    id: 'clase-4',
    type: 'code',
    title: 'Dos objetos, dos estados',
    prompt:
      'La clase `Hucha` ya está definida. Completa el `main`: crea **dos** huchas, `mia` y `tuya`; mete 20 y después 5 euros en `mia`, y 50 en `tuya`. Imprime el saldo de cada una.\n\n```text\nMía: 25\nTuya: 50\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Crea las dos huchas y úsalas

    }
}

class Hucha {
    int saldo;

    void meter(int euros) {
        saldo += euros;
    }
}
`,
    hint: '`Hucha mia = new Hucha();` y `mia.meter(20);`. Cada `new` crea una hucha distinta.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Hucha mia = new Hucha();
        Hucha tuya = new Hucha();
        mia.meter(20);
        mia.meter(5);
        tuya.meter(50);
        System.out.println("Mía: " + mia.saldo);
        System.out.println("Tuya: " + tuya.saldo);
    }
}

class Hucha {
    int saldo;

    void meter(int euros) {
        saldo += euros;
    }
}
`,
    require: [
      { pattern: 'new\\s+Hucha[\\s\\S]*new\\s+Hucha', message: 'Crea dos objetos `Hucha`.' },
      { pattern: '\\.\\s*meter\\s*\\(', message: 'Usa el método `meter`.' },
    ],
    tests: [{ name: 'Cada hucha tiene su saldo', expected: 'Mía: 25\nTuya: 50\n' }],
  },
  {
    id: 'clase-5',
    type: 'quiz',
    title: 'Valores por defecto',
    prompt: '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Punto p = new Punto();\n        System.out.println(p.x + " " + p.nombre);\n    }\n}\n\nclass Punto {\n    int x;\n    String nombre;\n}\n```',
    options: ['No compila: los atributos no tienen valor', '`0 null`', '`0` y una línea vacía', 'Lanza un `NullPointerException`'],
    answer: 1,
    explanation: 'Los atributos tienen valor por defecto: 0 los numéricos y `null` las referencias. Concatenar un `null` con un texto no da error: escribe la palabra `null`.',
  },
  {
    id: 'clase-6',
    type: 'quiz',
    title: 'Atributos y objetos',
    prompt: 'Si una clase `Coche` tiene el atributo `String color` y se crean tres objetos `Coche`, ¿cuántos valores de `color` hay en memoria?',
    options: ['Uno, compartido por los tres', 'Tres: cada objeto tiene el suyo', 'Ninguno hasta que se llame a un método', 'Depende del constructor'],
    answer: 1,
    explanation: 'Los atributos son variables de instancia: cada objeto guarda su propia copia.',
  },
];
