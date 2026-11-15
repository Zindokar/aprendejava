import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'polimorfismo-1',
    type: 'code',
    title: 'Un zoo en un array',
    prompt:
      'Completa el `main`: crea un array de tipo `Animal[]` con, en este orden, un `Perro`, un `Gato` y una `Vaca`, y recórrelo llamando a `hacerSonido()` sobre cada uno.\n\n```text\n¡Guau!\n¡Miau!\n¡Muu!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Crea el array y recórrelo

    }
}

class Animal {
    void hacerSonido() {
        System.out.println("...");
    }
}

class Perro extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Guau!");
    }
}

class Gato extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Miau!");
    }
}

class Vaca extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Muu!");
    }
}
`,
    hint: '`Animal[] zoo = { new Perro(), new Gato(), new Vaca() };` y `for (Animal a : zoo) { a.hacerSonido(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Perro(), new Gato(), new Vaca() };
        for (Animal a : zoo) {
            a.hacerSonido();
        }
    }
}

class Animal {
    void hacerSonido() {
        System.out.println("...");
    }
}

class Perro extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Guau!");
    }
}

class Gato extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Miau!");
    }
}

class Vaca extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Muu!");
    }
}
`,
    require: [{ pattern: 'Animal\\s*\\[\\s*\\]', message: 'Usa un array de tipo `Animal[]`.' }],
    tests: [{ name: 'Cada animal con su sonido', expected: '¡Guau!\n¡Miau!\n¡Muu!\n' }],
  },
  {
    id: 'polimorfismo-2',
    type: 'code',
    title: 'Añadir una figura sin tocar el resto',
    prompt:
      'El programa suma el área de una lista de figuras. Escribe la clase `Triangulo` (base y altura; área = base · altura / 2) que herede de `Figura`. **No cambies** el método `areaTotal`.\n\nEl `main` lee cuántas figuras hay y, de cada una, una letra (`C` círculo, `R` rectángulo, `T` triángulo) y sus medidas.\n\nPara la entrada `2 T 4 3 R 2 5`:\n\n```text\n16,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Figura[] figuras = new Figura[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("C")) {
                figuras[i] = new Circulo(teclado.nextDouble());
            } else if (tipo.equals("R")) {
                figuras[i] = new Rectangulo(teclado.nextDouble(), teclado.nextDouble());
            } else {
                figuras[i] = new Triangulo(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", areaTotal(figuras));
    }

    static double areaTotal(Figura[] figuras) {
        double total = 0;
        for (Figura f : figuras) {
            total += f.area();
        }
        return total;
    }
}

class Figura {
    double area() {
        return 0;
    }
}

class Circulo extends Figura {
    private double radio;

    Circulo(double radio) {
        this.radio = radio;
    }

    @Override
    double area() {
        return Math.PI * radio * radio;
    }
}

class Rectangulo extends Figura {
    private double base;
    private double altura;

    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura;
    }
}

// Escribe aquí la clase Triangulo
`,
    hint: 'Copia la estructura de `Rectangulo` y cambia la fórmula: `return base * altura / 2;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Figura[] figuras = new Figura[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("C")) {
                figuras[i] = new Circulo(teclado.nextDouble());
            } else if (tipo.equals("R")) {
                figuras[i] = new Rectangulo(teclado.nextDouble(), teclado.nextDouble());
            } else {
                figuras[i] = new Triangulo(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", areaTotal(figuras));
    }

    static double areaTotal(Figura[] figuras) {
        double total = 0;
        for (Figura f : figuras) {
            total += f.area();
        }
        return total;
    }
}

class Figura {
    double area() {
        return 0;
    }
}

class Circulo extends Figura {
    private double radio;

    Circulo(double radio) {
        this.radio = radio;
    }

    @Override
    double area() {
        return Math.PI * radio * radio;
    }
}

class Rectangulo extends Figura {
    private double base;
    private double altura;

    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura;
    }
}

class Triangulo extends Figura {
    private double base;
    private double altura;

    Triangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura / 2;
    }
}
`,
    require: [{ pattern: 'class\\s+Triangulo\\s+extends\\s+Figura\\b', message: '`Triangulo` debe heredar de `Figura`.' }],
    forbid: [{ pattern: 'instanceof', message: 'No preguntes por el tipo: deja que cada figura calcule su área.' }],
    tests: [
      { name: 'Triángulo y rectángulo', stdin: '2 T 4 3 R 2 5\n', expected: '16,00\n' },
      { name: 'Solo triángulos', stdin: '3 T 1 1 T 2 2 T 3 3\n', expected: '7,00\n' },
      { name: 'Las tres figuras', stdin: '3 C 1 R 1 1 T 10 1\n', expected: '9,14\n' },
    ],
  },
  {
    id: 'polimorfismo-3',
    type: 'code',
    title: 'Nóminas de todo tipo',
    prompt:
      'Escribe el método estático `double totalNominas(Empleado[] plantilla)`, que devuelve la suma de `sueldo()` de todos los empleados. Cada subclase calcula el sueldo a su manera: no preguntes por el tipo.\n\nEl `main` lee los empleados: `F` fijo (sueldo mensual), `H` por horas (horas y precio por hora) y `C` comercial (base y ventas; cobra la base más un 10 % de las ventas).\n\nPara la entrada `3 F 1500 H 20 12,5 C 1000 3000`:\n\n```text\n3050,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Empleado[] plantilla = new Empleado[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("F")) {
                plantilla[i] = new Fijo(teclado.nextDouble());
            } else if (tipo.equals("H")) {
                plantilla[i] = new PorHoras(teclado.nextInt(), teclado.nextDouble());
            } else {
                plantilla[i] = new Comercial(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalNominas(plantilla));
    }

    // Escribe aquí totalNominas

}

class Empleado {
    double sueldo() {
        return 0;
    }
}

class Fijo extends Empleado {
    private double mensual;

    Fijo(double mensual) {
        this.mensual = mensual;
    }

    @Override
    double sueldo() {
        return mensual;
    }
}

class PorHoras extends Empleado {
    private int horas;
    private double precioHora;

    PorHoras(int horas, double precioHora) {
        this.horas = horas;
        this.precioHora = precioHora;
    }

    @Override
    double sueldo() {
        return horas * precioHora;
    }
}

class Comercial extends Empleado {
    private double base;
    private double ventas;

    Comercial(double base, double ventas) {
        this.base = base;
        this.ventas = ventas;
    }

    @Override
    double sueldo() {
        return base + ventas * 0.10;
    }
}
`,
    hint: 'Recorre el array con `for (Empleado e : plantilla)` y acumula `e.sueldo()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Empleado[] plantilla = new Empleado[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            if (tipo.equals("F")) {
                plantilla[i] = new Fijo(teclado.nextDouble());
            } else if (tipo.equals("H")) {
                plantilla[i] = new PorHoras(teclado.nextInt(), teclado.nextDouble());
            } else {
                plantilla[i] = new Comercial(teclado.nextDouble(), teclado.nextDouble());
            }
        }
        System.out.printf("%.2f%n", totalNominas(plantilla));
    }

    static double totalNominas(Empleado[] plantilla) {
        double total = 0;
        for (Empleado e : plantilla) {
            total += e.sueldo();
        }
        return total;
    }
}

class Empleado {
    double sueldo() {
        return 0;
    }
}

class Fijo extends Empleado {
    private double mensual;

    Fijo(double mensual) {
        this.mensual = mensual;
    }

    @Override
    double sueldo() {
        return mensual;
    }
}

class PorHoras extends Empleado {
    private int horas;
    private double precioHora;

    PorHoras(int horas, double precioHora) {
        this.horas = horas;
        this.precioHora = precioHora;
    }

    @Override
    double sueldo() {
        return horas * precioHora;
    }
}

class Comercial extends Empleado {
    private double base;
    private double ventas;

    Comercial(double base, double ventas) {
        this.base = base;
        this.ventas = ventas;
    }

    @Override
    double sueldo() {
        return base + ventas * 0.10;
    }
}
`,
    require: [{ pattern: 'double\\s+totalNominas\\s*\\(\\s*Empleado\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static double totalNominas(Empleado[] plantilla)`.' }],
    forbid: [{ pattern: 'instanceof', message: 'No preguntes por el tipo: llama a `sueldo()`.' }],
    tests: [
      { name: 'Uno de cada', stdin: '3 F 1500 H 20 12,5 C 1000 3000\n', expected: '3050,00\n' },
      { name: 'Plantilla vacía', stdin: '0\n', expected: '0,00\n' },
      { name: 'Solo comerciales', stdin: '2 C 800 0 C 800 10000\n', expected: '2600,00\n' },
    ],
  },
  {
    id: 'polimorfismo-4',
    type: 'quiz',
    title: '¿Compila?',
    prompt: '`Perro` hereda de `Animal`. ¿Cuál de estas líneas **no** compila?',
    options: ['`Animal a = new Perro();`', '`Animal a = new Animal();`', '`Perro p = new Animal();`', '`Object o = new Perro();`'],
    answer: 2,
    explanation: 'Un perro es un animal (y un objeto), pero un animal cualquiera no tiene por qué ser un perro.',
  },
  {
    id: 'polimorfismo-5',
    type: 'quiz',
    title: 'Qué decide cada tipo',
    prompt: 'En `Animal a = new Perro(); a.hacerSonido();`, con `hacerSonido` sobrescrito en `Perro`, ¿qué ocurre?',
    options: [
      'Se ejecuta el de `Animal`, porque la variable es de tipo `Animal`',
      'Se ejecuta el de `Perro`, porque el objeto real es un `Perro`',
      'Se ejecutan los dos, primero el de `Animal`',
      'No compila: hay que convertir `a` a `Perro`',
    ],
    answer: 1,
    explanation: 'El tipo de la variable dice qué se puede llamar; el tipo del objeto, qué versión se ejecuta (enlace dinámico).',
  },
  {
    id: 'polimorfismo-6',
    type: 'quiz',
    title: 'Métodos de la subclase',
    prompt: '`Perro` tiene un método `traerPelota()` que no existe en `Animal`. Con `Animal a = new Perro();`, ¿qué pasa con `a.traerPelota();`?',
    options: ['Funciona, porque el objeto es un perro', 'No compila: el tipo `Animal` no tiene ese método', 'Lanza una excepción al ejecutar', 'Llama a un método vacío de `Animal`'],
    answer: 1,
    explanation: 'El compilador solo mira el tipo de la variable. Para usar métodos propios de `Perro` hay que hacer un cast, que verás más adelante en esta unidad.',
  },
];
