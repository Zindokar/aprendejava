import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'patrones-1',
    type: 'code',
    title: 'Cláusulas de guarda',
    prompt:
      'Refactoriza el método `envio` sustituyendo los `if` anidados por **cláusulas de guarda** (un `if` con `return` para cada caso especial), sin cambiar el resultado. No debe quedar ningún `else`.\n\nReglas actuales: pedidos de 0 € o menos → error (`-1`); clientes premium → gratis; pedidos de 50 € o más → gratis; resto → 4,95 €.\n\nPara la entrada `3 30 false 60 false 10 true`:\n\n```text\n4,95\n0,00\n0,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.printf("%.2f%n", envio(teclado.nextDouble(), teclado.nextBoolean()));
        }
    }

    static double envio(double importe, boolean premium) {
        double coste;
        if (importe > 0) {
            if (premium) {
                coste = 0;
            } else {
                if (importe >= 50) {
                    coste = 0;
                } else {
                    coste = 4.95;
                }
            }
        } else {
            coste = -1;
        }
        return coste;
    }
}
`,
    hint: '`if (importe <= 0) return -1; if (premium) return 0; if (importe >= 50) return 0; return 4.95;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.printf("%.2f%n", envio(teclado.nextDouble(), teclado.nextBoolean()));
        }
    }

    static double envio(double importe, boolean premium) {
        if (importe <= 0) return -1;
        if (premium) return 0;
        if (importe >= 50) return 0;
        return 4.95;
    }
}
`,
    forbid: [{ pattern: '\\belse\\b', message: 'Con cláusulas de guarda no hacen falta `else`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '3 30 false 60 false 10 true\n', expected: '4,95\n0,00\n0,00\n' },
      { name: 'Límites y error', stdin: '3 50 false 0 true -5 false\n', expected: '0,00\n-1,00\n-1,00\n' },
    ],
  },
  {
    id: 'patrones-2',
    type: 'code',
    title: 'Sustituir el switch por polimorfismo',
    prompt:
      'El método `sueldo` decide con un `switch` según el tipo de empleado, y habrá que tocarlo cada vez que aparezca un tipo nuevo. Refactoriza con **polimorfismo**: haz `Empleado` abstracta con un método abstracto `double sueldo()` y crea las subclases `Fijo` (sueldo = base), `Comercial` (base + 10 % de las ventas) y `Becario` (base / 2). El `main` ya crea los objetos con una fábrica que **no** debes cambiar, salvo para construir las subclases. No debe quedar ningún `switch` ni `instanceof`.\n\nPara la entrada `3 F 1500 C 1000 3000 B 1200`:\n\n```text\n1500,00\n1300,00\n600,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            Empleado e = crear(teclado);
            System.out.printf("%.2f%n", sueldo(e));
        }
    }

    static Empleado crear(Scanner teclado) {
        String tipo = teclado.next();
        double base = teclado.nextDouble();
        double ventas = tipo.equals("C") ? teclado.nextDouble() : 0;
        return new Empleado(tipo, base, ventas);
    }

    static double sueldo(Empleado e) {
        switch (e.tipo) {
            case "F": return e.base;
            case "C": return e.base + e.ventas * 0.10;
            case "B": return e.base / 2;
            default: throw new IllegalArgumentException("Tipo desconocido");
        }
    }
}

class Empleado {
    String tipo;
    double base;
    double ventas;

    Empleado(String tipo, double base, double ventas) {
        this.tipo = tipo;
        this.base = base;
        this.ventas = ventas;
    }
}
`,
    hint: 'En `crear`, devuelve `new Fijo(base)`, `new Comercial(base, ventas)` o `new Becario(base)` según el tipo (un `if` en la fábrica está bien: es el único sitio que conoce los tipos). En `main`, `e.sueldo()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            Empleado e = crear(teclado);
            System.out.printf("%.2f%n", e.sueldo());
        }
    }

    static Empleado crear(Scanner teclado) {
        String tipo = teclado.next();
        double base = teclado.nextDouble();
        if (tipo.equals("C")) {
            return new Comercial(base, teclado.nextDouble());
        }
        if (tipo.equals("B")) {
            return new Becario(base);
        }
        return new Fijo(base);
    }
}

abstract class Empleado {
    protected final double base;

    Empleado(double base) {
        this.base = base;
    }

    abstract double sueldo();
}

class Fijo extends Empleado {
    Fijo(double base) {
        super(base);
    }

    @Override
    double sueldo() {
        return base;
    }
}

class Comercial extends Empleado {
    private final double ventas;

    Comercial(double base, double ventas) {
        super(base);
        this.ventas = ventas;
    }

    @Override
    double sueldo() {
        return base + ventas * 0.10;
    }
}

class Becario extends Empleado {
    Becario(double base) {
        super(base);
    }

    @Override
    double sueldo() {
        return base / 2;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Empleado\\b', message: 'Haz `Empleado` abstracta.' },
      { pattern: 'abstract\\s+double\\s+sueldo\\s*\\(\\s*\\)', message: 'Declara el método abstracto `double sueldo()`.' },
      { pattern: 'class\\s+Comercial\\s+extends\\s+Empleado', message: 'Crea la subclase `Comercial`.' },
    ],
    forbid: [
      { pattern: '\\bswitch\\b', message: 'No debe quedar ningún `switch`.' },
      { pattern: '\\binstanceof\\b', message: 'No uses `instanceof`: deja que cada subclase calcule su sueldo.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '3 F 1500 C 1000 3000 B 1200\n', expected: '1500,00\n1300,00\n600,00\n' },
      { name: 'Comercial sin ventas', stdin: '1 C 900 0\n', expected: '900,00\n' },
    ],
  },
  {
    id: 'patrones-3',
    type: 'quiz',
    title: 'El nombre de la refactorización',
    prompt: 'Un método recibe `(String calle, int numero, String ciudad, String cp)` y otros tres métodos reciben los mismos cuatro datos. ¿Qué refactorización aplicarías?',
    options: ['Renombrar', 'Introducir objeto parámetro (una clase `Direccion`)', 'Integrar método', 'Sustituir condicional por polimorfismo'],
    answer: 1,
    explanation: 'Los datos que viajan siempre juntos forman un concepto que merece su propia clase.',
  },
  {
    id: 'patrones-4',
    type: 'quiz',
    title: 'Envidia de funcionalidades',
    prompt: 'Un método de `Pedido` llama a cinco getters de `Cliente` y a ninguno de `Pedido`. ¿Qué refactorización sugiere?',
    options: ['Mover el método a `Cliente`', 'Extraer variable', 'Renombrar el método', 'Encapsular atributo'],
    answer: 0,
    explanation: 'El comportamiento debe estar junto a los datos que usa.',
  },
  {
    id: 'patrones-5',
    type: 'quiz',
    title: 'Comentarios y métodos',
    prompt: 'Dentro de un método largo hay un bloque de diez líneas precedido del comentario `// validar el DNI`. ¿Qué refactorización es la más indicada?',
    options: ['Borrar el comentario', 'Extraer método, llamándolo `validarDni`', 'Mover atributo', 'Introducir objeto parámetro'],
    answer: 1,
    explanation: 'El comentario ya da el nombre del método; tras extraerlo, el comentario sobra.',
  },
  {
    id: 'patrones-6',
    type: 'quiz',
    title: 'Paso a paso',
    prompt: '¿Cómo se deben aplicar las refactorizaciones?',
    options: [
      'Todas a la vez, para terminar antes',
      'De una en una, ejecutando las pruebas después de cada una',
      'Solo al final del proyecto',
      'Sin pruebas, porque no cambian el comportamiento',
    ],
    answer: 1,
    explanation: 'Los pasos pequeños permiten saber qué cambio rompió algo y deshacerlo.',
  },
];
