import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'herencia-1',
    type: 'code',
    title: 'Un perro es un animal',
    prompt:
      'Define la clase `Perro` de modo que **herede** de `Animal` y añada el método `void ladrar()`, que imprime `¡Guau!`. El `main` ya está escrito.\n\n```text\nToby está comiendo\n¡Guau!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Perro p = new Perro();
        p.nombre = "Toby";

        p.comer();
        p.ladrar();
    }
}

class Animal {
    String nombre;

    void comer() {
        System.out.println(nombre + " está comiendo");
    }
}

// Define aquí la clase Perro
`,
    hint: '`class Perro extends Animal { void ladrar() { System.out.println("¡Guau!"); } }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Perro p = new Perro();
        p.nombre = "Toby";

        p.comer();
        p.ladrar();
    }
}

class Animal {
    String nombre;

    void comer() {
        System.out.println(nombre + " está comiendo");
    }
}

class Perro extends Animal {
    void ladrar() {
        System.out.println("¡Guau!");
    }
}
`,
    require: [{ pattern: 'class\\s+Perro\\s+extends\\s+Animal\\b', message: '`Perro` debe heredar de `Animal` con `extends`.' }],
    tests: [{ name: 'Hereda comer y añade ladrar', expected: 'Toby está comiendo\n¡Guau!\n' }],
  },
  {
    id: 'herencia-2',
    type: 'code',
    title: 'El constructor de la subclase',
    prompt:
      'La clase `Empleado` hereda de `Persona`, pero le falta el **constructor**: debe recibir el nombre y el sueldo, pasar el nombre a la superclase con `super(...)` y guardar el sueldo.\n\nEl `main` lee el nombre y el sueldo.\n\nPara la entrada `Ada 2100,5`:\n\n```text\nAda cobra 2100,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Empleado e = new Empleado(teclado.next(), teclado.nextDouble());

        System.out.printf("%s cobra %.2f%n", e.getNombre(), e.getSueldo());
    }
}

class Persona {
    private String nombre;

    public Persona(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }
}

class Empleado extends Persona {
    private double sueldo;

    // Añade aquí el constructor

    public double getSueldo() {
        return sueldo;
    }
}
`,
    hint: '`public Empleado(String nombre, double sueldo) { super(nombre); this.sueldo = sueldo; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Empleado e = new Empleado(teclado.next(), teclado.nextDouble());

        System.out.printf("%s cobra %.2f%n", e.getNombre(), e.getSueldo());
    }
}

class Persona {
    private String nombre;

    public Persona(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }
}

class Empleado extends Persona {
    private double sueldo;

    public Empleado(String nombre, double sueldo) {
        super(nombre);
        this.sueldo = sueldo;
    }

    public double getSueldo() {
        return sueldo;
    }
}
`,
    require: [{ pattern: 'super\\s*\\(', message: 'Llama al constructor de `Persona` con `super(...)`.' }],
    tests: [
      { name: 'Ada', stdin: 'Ada 2100,5\n', expected: 'Ada cobra 2100,50\n' },
      { name: 'Alan', stdin: 'Alan 1800\n', expected: 'Alan cobra 1800,00\n' },
    ],
  },
  {
    id: 'herencia-3',
    type: 'code',
    title: 'Una cuenta con intereses',
    prompt:
      'Escribe la clase `CuentaAhorro`, que hereda de `Cuenta` y añade:\n\n- Un atributo privado `double interes` (por ejemplo `0.05` para un 5 %).\n- Un constructor `CuentaAhorro(double saldo, double interes)`.\n- Un método `void aplicarIntereses()`, que ingresa en la cuenta el saldo multiplicado por el interés.\n\nEl saldo es `private` en `Cuenta`: usa sus métodos públicos.\n\nEl `main` lee el saldo y el interés.\n\nPara la entrada `1000 0,05`:\n\n```text\n1050,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        CuentaAhorro c = new CuentaAhorro(teclado.nextDouble(), teclado.nextDouble());

        c.aplicarIntereses();
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

class Cuenta {
    private double saldo;

    public Cuenta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void ingresar(double cantidad) {
        if (cantidad > 0) {
            saldo += cantidad;
        }
    }
}

// Escribe aquí la clase CuentaAhorro
`,
    hint: 'En `aplicarIntereses`: `ingresar(getSaldo() * interes);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        CuentaAhorro c = new CuentaAhorro(teclado.nextDouble(), teclado.nextDouble());

        c.aplicarIntereses();
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

class Cuenta {
    private double saldo;

    public Cuenta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void ingresar(double cantidad) {
        if (cantidad > 0) {
            saldo += cantidad;
        }
    }
}

class CuentaAhorro extends Cuenta {
    private double interes;

    public CuentaAhorro(double saldo, double interes) {
        super(saldo);
        this.interes = interes;
    }

    public void aplicarIntereses() {
        ingresar(getSaldo() * interes);
    }
}
`,
    require: [
      { pattern: 'class\\s+CuentaAhorro\\s+extends\\s+Cuenta\\b', message: '`CuentaAhorro` debe heredar de `Cuenta`.' },
      { pattern: 'private\\s+double\\s+saldo', message: 'No cambies `Cuenta`: `saldo` debe seguir siendo `private`.' },
    ],
    tests: [
      { name: '5 %', stdin: '1000 0,05\n', expected: '1050,00\n' },
      { name: '10 %', stdin: '250 0,1\n', expected: '275,00\n' },
      { name: 'Sin interés', stdin: '300 0\n', expected: '300,00\n' },
    ],
  },
  {
    id: 'herencia-4',
    type: 'code',
    title: 'Tres niveles',
    prompt:
      'Completa la jerarquía `Vehiculo` → `Coche` → `Taxi`:\n\n- `Coche` hereda de `Vehiculo` y añade `int puertas`, con el constructor `Coche(String matricula, int puertas)` y su getter.\n- `Taxi` hereda de `Coche` y añade `int licencia`, con el constructor `Taxi(String matricula, int puertas, int licencia)` y su getter.\n\n```text\n1234ABC\n5\n77\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Taxi t = new Taxi("1234ABC", 5, 77);

        System.out.println(t.getMatricula());
        System.out.println(t.getPuertas());
        System.out.println(t.getLicencia());
    }
}

class Vehiculo {
    private String matricula;

    public Vehiculo(String matricula) {
        this.matricula = matricula;
    }

    public String getMatricula() {
        return matricula;
    }
}

// Escribe aquí las clases Coche y Taxi
`,
    hint: 'El constructor de `Taxi` llama a `super(matricula, puertas)`, que es el de `Coche`; y este, a `super(matricula)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Taxi t = new Taxi("1234ABC", 5, 77);

        System.out.println(t.getMatricula());
        System.out.println(t.getPuertas());
        System.out.println(t.getLicencia());
    }
}

class Vehiculo {
    private String matricula;

    public Vehiculo(String matricula) {
        this.matricula = matricula;
    }

    public String getMatricula() {
        return matricula;
    }
}

class Coche extends Vehiculo {
    private int puertas;

    public Coche(String matricula, int puertas) {
        super(matricula);
        this.puertas = puertas;
    }

    public int getPuertas() {
        return puertas;
    }
}

class Taxi extends Coche {
    private int licencia;

    public Taxi(String matricula, int puertas, int licencia) {
        super(matricula, puertas);
        this.licencia = licencia;
    }

    public int getLicencia() {
        return licencia;
    }
}
`,
    require: [
      { pattern: 'class\\s+Coche\\s+extends\\s+Vehiculo\\b', message: '`Coche` debe heredar de `Vehiculo`.' },
      { pattern: 'class\\s+Taxi\\s+extends\\s+Coche\\b', message: '`Taxi` debe heredar de `Coche`.' },
    ],
    tests: [{ name: 'El taxi lo hereda todo', expected: '1234ABC\n5\n77\n' }],
  },
  {
    id: 'herencia-5',
    type: 'quiz',
    title: 'Orden de construcción',
    prompt: '¿Qué imprime `new C();`?\n\n```java\nclass A { A() { System.out.print("A"); } }\nclass B extends A { B() { System.out.print("B"); } }\nclass C extends B { C() { System.out.print("C"); } }\n```',
    options: ['`C`', '`CBA`', '`ABC`', 'No compila: falta `super()`'],
    answer: 2,
    explanation: 'Cada constructor empieza llamando (aunque no se escriba) al de su superclase: se construye de arriba abajo.',
  },
  {
    id: 'herencia-6',
    type: 'quiz',
    title: '¿Herencia o composición?',
    prompt: '¿En cuál de estos casos es adecuada la herencia?',
    options: [
      '`Coche` y `Rueda`',
      '`Biblioteca` y `Libro`',
      '`Gato` y `Animal`',
      '`Pedido` y `Cliente`',
    ],
    answer: 2,
    explanation: 'Un gato **es un** animal. En los otros casos la relación es «tiene»: composición o agregación.',
  },
];
