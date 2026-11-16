import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'herencia-uml-1',
    type: 'code',
    title: 'Interpretar PlantUML',
    prompt:
      'Escribe un programa que traduzca relaciones escritas en **PlantUML** a frases. Cada línea tiene la forma `A símbolo B` y los símbolos son:\n\n| Símbolo | Frase |\n| --- | --- |\n| `<\\|--` | `B hereda de A` |\n| `<\\|..` | `B implementa A` |\n| `*--` | `A se compone de B` |\n| `o--` | `A agrega B` |\n| `..>` | `A depende de B` |\n| `-->` | `A está asociado a B` |\n\nCualquier otro símbolo: `relación desconocida: símbolo`.\n\nPara la entrada:\n\n```text\nEmpleado <|-- Fijo\nPagable <|.. Empleado\nFactura *-- Linea\nNomina ..> Empleado\n```\n\nLa salida es:\n\n```text\nFijo hereda de Empleado\nEmpleado implementa Pagable\nFactura se compone de Linea\nNomina depende de Empleado\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String simbolo = teclado.next();
            String b = teclado.next();
            // Completa

        }
    }
}
`,
    hint: 'Un `switch` sobre `simbolo` que devuelva la frase.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String simbolo = teclado.next();
            String b = teclado.next();
            String frase = switch (simbolo) {
                case "<|--" -> b + " hereda de " + a;
                case "<|.." -> b + " implementa " + a;
                case "*--" -> a + " se compone de " + b;
                case "o--" -> a + " agrega " + b;
                case "..>" -> a + " depende de " + b;
                case "-->" -> a + " está asociado a " + b;
                default -> "relación desconocida: " + simbolo;
            };
            System.out.println(frase);
        }
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'Empleado <|-- Fijo\nPagable <|.. Empleado\nFactura *-- Linea\nNomina ..> Empleado\n', expected: 'Fijo hereda de Empleado\nEmpleado implementa Pagable\nFactura se compone de Linea\nNomina depende de Empleado\n' },
      { name: 'El resto', stdin: 'Equipo o-- Jugador\nPedido --> Cliente\nA ==> B\n', expected: 'Equipo agrega Jugador\nPedido está asociado a Cliente\nrelación desconocida: ==>\n' },
    ],
  },
  {
    id: 'herencia-uml-2',
    type: 'code',
    title: 'Implementar el diagrama',
    prompt:
      'Implementa en Java este diagrama:\n\n```plantuml\n@startuml\ninterface Medible {\n  + medida() : double\n}\nabstract class Figura {\n  # nombre : String\n  + Figura(nombre : String)\n  + describir() : String\n}\nMedible <|.. Figura\nFigura <|-- Circulo\nFigura <|-- Cuadrado\nCirculo : - radio : double\nCuadrado : - lado : double\nclass Regla\nRegla ..> Medible : usa\n@enduml\n```\n\n- `medida()` es el área: π·r² para el círculo y lado² para el cuadrado.\n- `describir()` devuelve el nombre, dos puntos y la medida con dos decimales (usa `String.format`).\n- `Regla` tiene un método `Medible mayor(Medible a, Medible b)` que devuelve el de mayor medida (si empatan, el primero).\n\nEl `main` ya está escrito.\n\nPara la entrada `1 2`:\n\n```text\nCírculo: 3,14\nCuadrado: 4,00\nMayor: Cuadrado: 4,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Figura c = new Circulo(teclado.nextDouble());
        Figura q = new Cuadrado(teclado.nextDouble());
        System.out.println(c.describir());
        System.out.println(q.describir());
        Medible m = new Regla().mayor(c, q);
        System.out.println("Mayor: " + ((Figura) m).describir());
    }
}

// Implementa aquí Medible, Figura, Circulo, Cuadrado y Regla
`,
    hint: '`abstract class Figura implements Medible` con un constructor `protected Figura(String nombre)`. Las subclases llaman a `super("Círculo")` o `super("Cuadrado")`. `describir()` puede estar en `Figura` y usar `medida()`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Figura c = new Circulo(teclado.nextDouble());
        Figura q = new Cuadrado(teclado.nextDouble());
        System.out.println(c.describir());
        System.out.println(q.describir());
        Medible m = new Regla().mayor(c, q);
        System.out.println("Mayor: " + ((Figura) m).describir());
    }
}

interface Medible {
    double medida();
}

abstract class Figura implements Medible {
    protected String nombre;

    public Figura(String nombre) {
        this.nombre = nombre;
    }

    public String describir() {
        return String.format("%s: %.2f", nombre, medida());
    }
}

class Circulo extends Figura {
    private double radio;

    Circulo(double radio) {
        super("Círculo");
        this.radio = radio;
    }

    @Override
    public double medida() {
        return Math.PI * radio * radio;
    }
}

class Cuadrado extends Figura {
    private double lado;

    Cuadrado(double lado) {
        super("Cuadrado");
        this.lado = lado;
    }

    @Override
    public double medida() {
        return lado * lado;
    }
}

class Regla {
    Medible mayor(Medible a, Medible b) {
        return b.medida() > a.medida() ? b : a;
    }
}
`,
    require: [
      { pattern: 'interface\\s+Medible\\b', message: 'Declara la interfaz `Medible`.' },
      { pattern: 'abstract\\s+class\\s+Figura\\s+implements\\s+Medible', message: '`Figura` es abstracta y realiza `Medible`.' },
      { pattern: 'class\\s+Circulo\\s+extends\\s+Figura', message: '`Circulo` hereda de `Figura`.' },
      { pattern: 'class\\s+Cuadrado\\s+extends\\s+Figura', message: '`Cuadrado` hereda de `Figura`.' },
      { pattern: 'Medible\\s+mayor\\s*\\(\\s*Medible\\s+\\w+\\s*,\\s*Medible\\s+\\w+\\s*\\)', message: '`Regla` depende de `Medible`: `Medible mayor(Medible a, Medible b)`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '1 2\n', expected: 'Círculo: 3,14\nCuadrado: 4,00\nMayor: Cuadrado: 4,00\n' },
      { name: 'Gana el círculo', stdin: '3 2\n', expected: 'Círculo: 28,27\nCuadrado: 4,00\nMayor: Círculo: 28,27\n' },
    ],
  },
  {
    id: 'herencia-uml-3',
    type: 'quiz',
    title: 'Triángulo hueco',
    prompt: 'Una línea **discontinua** terminada en un **triángulo hueco** que apunta a `Comparable`. ¿Qué relación es?',
    options: ['Herencia', 'Realización: la clase implementa la interfaz', 'Dependencia', 'Composición'],
    answer: 1,
    explanation: 'Con línea continua sería herencia; con línea discontinua, realización de una interfaz.',
  },
  {
    id: 'herencia-uml-4',
    type: 'quiz',
    title: 'Dependencia o asociación',
    prompt: 'La clase `Informe` recibe una `Impresora` como parámetro de su método `imprimir`, pero no la guarda. ¿Qué relación hay?',
    options: ['Asociación', 'Composición', 'Dependencia', 'Generalización'],
    answer: 2,
    explanation: 'Solo la usa durante el método; si la guardara en un atributo, sería una asociación.',
  },
  {
    id: 'herencia-uml-5',
    type: 'quiz',
    title: 'Hacia dónde apunta',
    prompt: 'En una relación de herencia entre `Animal` (superclase) y `Perro`, ¿hacia dónde apunta el triángulo?',
    options: ['Hacia `Perro`', 'Hacia `Animal`', 'Hacia los dos', 'No tiene dirección'],
    answer: 1,
    explanation: 'Siempre hacia la clase más general.',
  },
  {
    id: 'herencia-uml-6',
    type: 'quiz',
    title: 'Qué se dibuja en la subclase',
    prompt: '¿Qué atributos y métodos se dibujan en una subclase?',
    options: [
      'Todos, incluidos los heredados',
      'Solo los propios y los que sobrescribe',
      'Ninguno: se ven en la superclase',
      'Solo los públicos',
    ],
    answer: 1,
    explanation: 'Los heredados se sobreentienden; repetirlos haría el diagrama confuso.',
  },
];
