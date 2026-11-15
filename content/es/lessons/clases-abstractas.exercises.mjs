import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'abstractas-1',
    type: 'code',
    title: 'Una figura que no se puede crear',
    prompt:
      'Convierte `Figura` en una clase **abstracta** y su método `area()` en un método **abstracto** (sin cuerpo). Las subclases ya lo implementan.\n\n```text\n12.0\n9.0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = { new Rectangulo(4, 3), new Cuadrado(3) };
        for (Figura f : figuras) {
            System.out.println(f.area());
        }
    }
}

class Figura {
    double area() {
        return 0;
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

class Cuadrado extends Figura {
    private double lado;

    Cuadrado(double lado) {
        this.lado = lado;
    }

    @Override
    double area() {
        return lado * lado;
    }
}
`,
    hint: '`abstract class Figura { abstract double area(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = { new Rectangulo(4, 3), new Cuadrado(3) };
        for (Figura f : figuras) {
            System.out.println(f.area());
        }
    }
}

abstract class Figura {
    abstract double area();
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

class Cuadrado extends Figura {
    private double lado;

    Cuadrado(double lado) {
        this.lado = lado;
    }

    @Override
    double area() {
        return lado * lado;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Figura\\b', message: 'Declara `Figura` como `abstract class`.' },
      { pattern: 'abstract\\s+double\\s+area\\s*\\(\\s*\\)\\s*;', message: 'Declara `area()` como método abstracto, terminado en `;` y sin cuerpo.' },
    ],
    tests: [{ name: 'Las subclases calculan el área', expected: '12.0\n9.0\n' }],
  },
  {
    id: 'abstractas-2',
    type: 'code',
    title: 'Cumplir el contrato',
    prompt:
      'La clase abstracta `Vehiculo` declara `abstract int ruedas()` y `abstract String tipo()`. Escribe las clases `Bici` (2 ruedas, tipo `bicicleta`) y `Camion` (6 ruedas, tipo `camión`). El método `describir()` ya está hecho.\n\n```text\nUna bicicleta con 2 ruedas\nUn camión con 6 ruedas\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Vehiculo[] garaje = { new Bici(), new Camion() };
        for (Vehiculo v : garaje) {
            System.out.println(v.describir());
        }
    }
}

abstract class Vehiculo {
    abstract int ruedas();
    abstract String tipo();

    String describir() {
        String articulo = tipo().endsWith("a") ? "Una" : "Un";
        return articulo + " " + tipo() + " con " + ruedas() + " ruedas";
    }
}

// Escribe aquí Bici y Camion
`,
    hint: '`class Bici extends Vehiculo { @Override int ruedas() { return 2; } @Override String tipo() { return "bicicleta"; } }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Vehiculo[] garaje = { new Bici(), new Camion() };
        for (Vehiculo v : garaje) {
            System.out.println(v.describir());
        }
    }
}

abstract class Vehiculo {
    abstract int ruedas();
    abstract String tipo();

    String describir() {
        String articulo = tipo().endsWith("a") ? "Una" : "Un";
        return articulo + " " + tipo() + " con " + ruedas() + " ruedas";
    }
}

class Bici extends Vehiculo {
    @Override
    int ruedas() {
        return 2;
    }

    @Override
    String tipo() {
        return "bicicleta";
    }
}

class Camion extends Vehiculo {
    @Override
    int ruedas() {
        return 6;
    }

    @Override
    String tipo() {
        return "camión";
    }
}
`,
    require: [
      { pattern: 'class\\s+Bici\\s+extends\\s+Vehiculo\\b', message: '`Bici` debe heredar de `Vehiculo`.' },
      { pattern: 'class\\s+Camion\\s+extends\\s+Vehiculo\\b', message: '`Camion` debe heredar de `Vehiculo`.' },
    ],
    tests: [{ name: 'Cada vehículo se describe', expected: 'Una bicicleta con 2 ruedas\nUn camión con 6 ruedas\n' }],
  },
  {
    id: 'abstractas-3',
    type: 'code',
    title: 'Tarifas de aparcamiento',
    prompt:
      'Escribe la clase abstracta `Tarifa` con:\n\n- Un atributo privado `int minutos`, un constructor que lo reciba y su getter.\n- Un método abstracto `double precio()`.\n\nY dos subclases:\n\n- `TarifaNormal`: **0,05 €** por minuto.\n- `TarifaResidente`: los primeros **60 minutos gratis**; el resto, a **0,02 €** el minuto.\n\nEl `main` lee una letra (`N` o `R`) y los minutos.\n\nPara la entrada `R 90`:\n\n```text\n0,60 €\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String tipo = teclado.next();
        int minutos = teclado.nextInt();

        Tarifa t;
        if (tipo.equals("N")) {
            t = new TarifaNormal(minutos);
        } else {
            t = new TarifaResidente(minutos);
        }
        System.out.printf("%.2f €%n", t.precio());
    }
}

// Escribe aquí Tarifa, TarifaNormal y TarifaResidente
`,
    hint: 'En `TarifaResidente`: `int pagan = Math.max(0, getMinutos() - 60); return pagan * 0.02;`. Los constructores de las subclases llaman a `super(minutos)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String tipo = teclado.next();
        int minutos = teclado.nextInt();

        Tarifa t;
        if (tipo.equals("N")) {
            t = new TarifaNormal(minutos);
        } else {
            t = new TarifaResidente(minutos);
        }
        System.out.printf("%.2f €%n", t.precio());
    }
}

abstract class Tarifa {
    private int minutos;

    protected Tarifa(int minutos) {
        this.minutos = minutos;
    }

    public int getMinutos() {
        return minutos;
    }

    public abstract double precio();
}

class TarifaNormal extends Tarifa {
    public TarifaNormal(int minutos) {
        super(minutos);
    }

    @Override
    public double precio() {
        return getMinutos() * 0.05;
    }
}

class TarifaResidente extends Tarifa {
    public TarifaResidente(int minutos) {
        super(minutos);
    }

    @Override
    public double precio() {
        int pagan = Math.max(0, getMinutos() - 60);
        return pagan * 0.02;
    }
}
`,
    require: [
      { pattern: 'abstract\\s+class\\s+Tarifa\\b', message: 'Declara `Tarifa` como clase abstracta.' },
      { pattern: 'abstract\\s+double\\s+precio\\s*\\(\\s*\\)\\s*;', message: 'Declara el método abstracto `double precio()`.' },
    ],
    tests: [
      { name: 'Residente 90 min', stdin: 'R 90\n', expected: '0,60 €\n' },
      { name: 'Residente 45 min', stdin: 'R 45\n', expected: '0,00 €\n' },
      { name: 'Normal 90 min', stdin: 'N 90\n', expected: '4,50 €\n' },
      { name: 'Residente justo 60', stdin: 'R 60\n', expected: '0,00 €\n' },
      { name: 'Normal 0 min', stdin: 'N 0\n', expected: '0,00 €\n' },
    ],
  },
  {
    id: 'abstractas-4',
    type: 'quiz',
    title: 'Instanciar una clase abstracta',
    prompt: '`Animal` es una clase abstracta y `Perro` una subclase concreta. ¿Qué línea **no** compila?',
    options: ['`Animal a = new Perro();`', '`Animal[] zoo = new Animal[10];`', '`Animal a = new Animal();`', '`void cuidar(Animal a) { }`'],
    answer: 2,
    explanation: 'No se pueden crear objetos de una clase abstracta. Sí se pueden usar variables, arrays y parámetros de su tipo. Ojo: `new Animal[10]` crea un array vacío, no animales.',
  },
  {
    id: 'abstractas-5',
    type: 'quiz',
    title: 'Una subclase incompleta',
    prompt: 'Una clase concreta hereda de una clase abstracta con dos métodos abstractos, pero solo implementa uno. ¿Qué ocurre?',
    options: [
      'Compila; el método que falta devuelve un valor por defecto',
      'Compila, pero lanza una excepción al llamar al método que falta',
      'No compila, salvo que la subclase se declare también `abstract`',
      'Compila si el método que falta es `void`',
    ],
    answer: 2,
    explanation: 'Una clase concreta debe implementar todos los métodos abstractos que hereda. Es la garantía que ofrece `abstract`.',
  },
  {
    id: 'abstractas-6',
    type: 'quiz',
    title: 'Qué puede tener',
    prompt: '¿Cuál de estas cosas **no** puede tener una clase abstracta?',
    options: ['Atributos privados', 'Constructores', 'Métodos con cuerpo', 'Objetos creados directamente con `new`'],
    answer: 3,
    explanation: 'Una clase abstracta puede tener de todo, como cualquier otra; lo único que no se puede es instanciarla.',
  },
];
