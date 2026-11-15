import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'interfaces-1',
    type: 'code',
    title: 'Cosas que se encienden',
    prompt:
      'Escribe la interfaz `Encendible` con los métodos `void encender()` y `void apagar()`. Después haz que `Lampara` la implemente: al encender imprime `Lámpara encendida` y al apagar `Lámpara apagada`.\n\n```text\nLámpara encendida\nLámpara apagada\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Encendible e = new Lampara();
        e.encender();
        e.apagar();
    }
}

// Escribe aquí la interfaz Encendible

class Lampara {

}
`,
    hint: '`interface Encendible { void encender(); void apagar(); }` y `class Lampara implements Encendible`, con los métodos `public`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Encendible e = new Lampara();
        e.encender();
        e.apagar();
    }
}

interface Encendible {
    void encender();
    void apagar();
}

class Lampara implements Encendible {
    @Override
    public void encender() {
        System.out.println("Lámpara encendida");
    }

    @Override
    public void apagar() {
        System.out.println("Lámpara apagada");
    }
}
`,
    require: [
      { pattern: 'interface\\s+Encendible\\b', message: 'Define la interfaz `Encendible`.' },
      { pattern: 'class\\s+Lampara\\s+implements\\s+Encendible\\b', message: '`Lampara` debe implementar `Encendible`.' },
    ],
    tests: [{ name: 'Se enciende y se apaga', expected: 'Lámpara encendida\nLámpara apagada\n' }],
  },
  {
    id: 'interfaces-2',
    type: 'code',
    title: 'Todo lo que tiene precio',
    prompt:
      'La interfaz `ConPrecio` declara `double precio()`. `Libro` y `Entrada` no tienen nada en común, pero las dos la implementan. Escribe el método estático `double total(ConPrecio[] cosas)` que sume los precios.\n\nEl `main` lee el precio de un libro, el precio de una entrada y cuántas entradas se compran.\n\nPara la entrada `19,95 12 3`:\n\n```text\n55,95\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Libro libro = new Libro(teclado.nextDouble());
        double precioEntrada = teclado.nextDouble();
        int cuantas = teclado.nextInt();

        ConPrecio[] compra = new ConPrecio[cuantas + 1];
        compra[0] = libro;
        for (int i = 1; i <= cuantas; i++) {
            compra[i] = new Entrada(precioEntrada);
        }
        System.out.printf("%.2f%n", total(compra));
    }

    // Escribe aquí total

}

interface ConPrecio {
    double precio();
}

class Libro implements ConPrecio {
    private double pvp;

    Libro(double pvp) {
        this.pvp = pvp;
    }

    @Override
    public double precio() {
        return pvp;
    }
}

class Entrada implements ConPrecio {
    private double importe;

    Entrada(double importe) {
        this.importe = importe;
    }

    @Override
    public double precio() {
        return importe;
    }
}
`,
    hint: '`for (ConPrecio c : cosas) { suma += c.precio(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Libro libro = new Libro(teclado.nextDouble());
        double precioEntrada = teclado.nextDouble();
        int cuantas = teclado.nextInt();

        ConPrecio[] compra = new ConPrecio[cuantas + 1];
        compra[0] = libro;
        for (int i = 1; i <= cuantas; i++) {
            compra[i] = new Entrada(precioEntrada);
        }
        System.out.printf("%.2f%n", total(compra));
    }

    static double total(ConPrecio[] cosas) {
        double suma = 0;
        for (ConPrecio c : cosas) {
            suma += c.precio();
        }
        return suma;
    }
}

interface ConPrecio {
    double precio();
}

class Libro implements ConPrecio {
    private double pvp;

    Libro(double pvp) {
        this.pvp = pvp;
    }

    @Override
    public double precio() {
        return pvp;
    }
}

class Entrada implements ConPrecio {
    private double importe;

    Entrada(double importe) {
        this.importe = importe;
    }

    @Override
    public double precio() {
        return importe;
    }
}
`,
    require: [{ pattern: 'double\\s+total\\s*\\(\\s*ConPrecio\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static double total(ConPrecio[] cosas)`.' }],
    tests: [
      { name: 'Libro y tres entradas', stdin: '19,95 12 3\n', expected: '55,95\n' },
      { name: 'Solo el libro', stdin: '9,5 20 0\n', expected: '9,50\n' },
      { name: 'Muchas entradas', stdin: '0 2,5 10\n', expected: '25,00\n' },
    ],
  },
  {
    id: 'interfaces-3',
    type: 'code',
    title: 'Un método default',
    prompt:
      'Añade a la interfaz `Medible` un método **`default`** llamado `boolean esMayorQue(Medible otro)`, que devuelva `true` si la medida de este objeto es mayor que la del otro. Así, todas las clases que implementan `Medible` lo tendrán sin escribirlo.\n\nEl `main` lee la longitud de una cuerda y el lado de una mesa cuadrada (cuya medida es su perímetro).\n\nPara la entrada `10 2`:\n\n```text\ntrue\nfalse\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Medible cuerda = new Cuerda(teclado.nextDouble());
        Medible mesa = new Mesa(teclado.nextDouble());

        System.out.println(cuerda.esMayorQue(mesa));
        System.out.println(mesa.esMayorQue(cuerda));
    }
}

interface Medible {
    double medida();

    // Añade aquí el método default

}

class Cuerda implements Medible {
    private double longitud;

    Cuerda(double longitud) {
        this.longitud = longitud;
    }

    @Override
    public double medida() {
        return longitud;
    }
}

class Mesa implements Medible {
    private double lado;

    Mesa(double lado) {
        this.lado = lado;
    }

    @Override
    public double medida() {
        return 4 * lado;
    }
}
`,
    hint: '`default boolean esMayorQue(Medible otro) { return medida() > otro.medida(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Medible cuerda = new Cuerda(teclado.nextDouble());
        Medible mesa = new Mesa(teclado.nextDouble());

        System.out.println(cuerda.esMayorQue(mesa));
        System.out.println(mesa.esMayorQue(cuerda));
    }
}

interface Medible {
    double medida();

    default boolean esMayorQue(Medible otro) {
        return medida() > otro.medida();
    }
}

class Cuerda implements Medible {
    private double longitud;

    Cuerda(double longitud) {
        this.longitud = longitud;
    }

    @Override
    public double medida() {
        return longitud;
    }
}

class Mesa implements Medible {
    private double lado;

    Mesa(double lado) {
        this.lado = lado;
    }

    @Override
    public double medida() {
        return 4 * lado;
    }
}
`,
    require: [{ pattern: 'default\\s+boolean\\s+esMayorQue\\s*\\(', message: 'Declara `esMayorQue` como método `default` de la interfaz.' }],
    tests: [
      { name: 'La cuerda es mayor', stdin: '10 2\n', expected: 'true\nfalse\n' },
      { name: 'La mesa es mayor', stdin: '3 1\n', expected: 'false\ntrue\n' },
      { name: 'Iguales', stdin: '8 2\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'interfaces-4',
    type: 'code',
    title: 'Herencia más interfaz',
    prompt:
      'Escribe la clase `Smartphone`, que **hereda** de `Dispositivo` e **implementa** las interfaces `Llamador` y `Fotografo`:\n\n- `llamar(String numero)` imprime `Llamando al ` seguido del número.\n- `hacerFoto()` imprime `Clic`.\n\n```text\nPixel encendido\nLlamando al 600123456\nClic\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Pixel");
        s.encender();

        Llamador l = s;
        l.llamar("600123456");

        Fotografo f = s;
        f.hacerFoto();
    }
}

class Dispositivo {
    private String modelo;

    Dispositivo(String modelo) {
        this.modelo = modelo;
    }

    void encender() {
        System.out.println(modelo + " encendido");
    }
}

interface Llamador {
    void llamar(String numero);
}

interface Fotografo {
    void hacerFoto();
}

// Escribe aquí la clase Smartphone
`,
    hint: '`class Smartphone extends Dispositivo implements Llamador, Fotografo`, con un constructor que llame a `super(modelo)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Smartphone s = new Smartphone("Pixel");
        s.encender();

        Llamador l = s;
        l.llamar("600123456");

        Fotografo f = s;
        f.hacerFoto();
    }
}

class Dispositivo {
    private String modelo;

    Dispositivo(String modelo) {
        this.modelo = modelo;
    }

    void encender() {
        System.out.println(modelo + " encendido");
    }
}

interface Llamador {
    void llamar(String numero);
}

interface Fotografo {
    void hacerFoto();
}

class Smartphone extends Dispositivo implements Llamador, Fotografo {
    Smartphone(String modelo) {
        super(modelo);
    }

    @Override
    public void llamar(String numero) {
        System.out.println("Llamando al " + numero);
    }

    @Override
    public void hacerFoto() {
        System.out.println("Clic");
    }
}
`,
    require: [{ pattern: 'class\\s+Smartphone\\s+extends\\s+Dispositivo\\s+implements\\s+(Llamador\\s*,\\s*Fotografo|Fotografo\\s*,\\s*Llamador)\\b', message: '`Smartphone` debe heredar de `Dispositivo` e implementar `Llamador` y `Fotografo`.' }],
    tests: [{ name: 'Hace de todo', expected: 'Pixel encendido\nLlamando al 600123456\nClic\n' }],
  },
  {
    id: 'interfaces-5',
    type: 'quiz',
    title: 'Herencia múltiple',
    prompt: '¿Cuál de estas declaraciones es válida en Java? (`A` y `B` son clases; `I` y `J`, interfaces.)',
    options: ['`class C extends A, B { }`', '`class C implements A { }`', '`class C extends A implements I, J { }`', '`class C implements I extends A { }`'],
    answer: 2,
    explanation: 'Una clase hereda de una sola clase y puede implementar varias interfaces; `extends` va siempre antes que `implements`.',
  },
  {
    id: 'interfaces-6',
    type: 'quiz',
    title: 'Atributos de una interfaz',
    prompt: 'En `interface Config { int MAX = 10; }`, ¿qué es `MAX`?',
    options: [
      'Un atributo que cada objeto que implementa la interfaz puede cambiar',
      'Una constante: `public static final`, aunque no se escriba',
      'Un error: las interfaces no pueden tener atributos',
      'Un atributo privado de la interfaz',
    ],
    answer: 1,
    explanation: 'Los atributos de una interfaz son siempre constantes públicas y estáticas.',
  },
];
