import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'relaciones-1',
    type: 'code',
    title: 'Leer las multiplicidades',
    prompt:
      'Escribe un programa que lea relaciones UML con el formato `ClaseA multA nombre multB ClaseB` y las exprese en dos frases, una en cada sentido, como se recomienda para revisar un diagrama:\n\n- «Un ClaseA nombre multB ClaseB.»\n- «Un ClaseB se relaciona con multA ClaseA.»\n\nTraduce las multiplicidades: `1` → `un`, `0..1` → `como mucho un`, `*` y `0..*` → `cero o más`, `1..*` → `uno o más`; cualquier otra (`2..5`) se escribe tal cual, con `entre` delante y `y` en lugar de `..` (`entre 2 y 5`).\n\nPara la entrada `Profesor 1 imparte 0..* Modulo`:\n\n```text\nUn Profesor imparte cero o más Modulo.\nUn Modulo se relaciona con un Profesor.\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String multA = teclado.next();
            String nombre = teclado.next();
            String multB = teclado.next();
            String b = teclado.next();
            // Completa

        }
    }

    static String texto(String multiplicidad) {
        // Completa
        return multiplicidad;
    }
}
`,
    hint: 'Usa un `switch` sobre la multiplicidad para los casos fijos y, en el `default`, `"entre " + m.replace("..", " y ")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNext()) {
            String a = teclado.next();
            String multA = teclado.next();
            String nombre = teclado.next();
            String multB = teclado.next();
            String b = teclado.next();
            System.out.println("Un " + a + " " + nombre + " " + texto(multB) + " " + b + ".");
            System.out.println("Un " + b + " se relaciona con " + texto(multA) + " " + a + ".");
        }
    }

    static String texto(String multiplicidad) {
        return switch (multiplicidad) {
            case "1" -> "un";
            case "0..1" -> "como mucho un";
            case "*", "0..*" -> "cero o más";
            case "1..*" -> "uno o más";
            default -> "entre " + multiplicidad.replace("..", " y ");
        };
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'Profesor 1 imparte 0..* Modulo\n', expected: 'Un Profesor imparte cero o más Modulo.\nUn Modulo se relaciona con un Profesor.\n' },
      {
        name: 'Varias relaciones',
        stdin: 'Equipo 0..1 tiene 2..25 Jugador\nPedido * pertenece 1 Cliente\n',
        expected: 'Un Equipo tiene entre 2 y 25 Jugador.\nUn Jugador se relaciona con como mucho un Equipo.\nUn Pedido pertenece un Cliente.\nUn Cliente se relaciona con cero o más Pedido.\n',
      },
    ],
  },
  {
    id: 'relaciones-2',
    type: 'code',
    title: 'Implementar una composición',
    prompt:
      'Implementa este diagrama, donde un `Pedido` está **compuesto** por líneas (`Pedido ◆── 1..* Linea`) y **asociado** a un `Cliente` (`Pedido 0..* ──► 1 Cliente`):\n\n- `Cliente` tiene un nombre (constructor y getter).\n- `Pedido` recibe el `Cliente` en el constructor (multiplicidad 1: obligatorio) y **crea él mismo** las líneas en `anadirLinea(String producto, int unidades, double precio)`. Tiene `double total()` y `int numeroLineas()`.\n- `Linea` tiene producto, unidades y precio, y `double importe()`.\n\nEl `main` ya está escrito.\n\nPara la entrada `Ada 2 teclado 2 30 cable 4 2,5`:\n\n```text\nPedido de Ada: 2 líneas, 70,00 €\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cliente c = new Cliente(teclado.next());
        Pedido p = new Pedido(c);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            p.anadirLinea(teclado.next(), teclado.nextInt(), teclado.nextDouble());
        }
        System.out.printf("Pedido de %s: %d líneas, %.2f €%n", p.getCliente().getNombre(), p.numeroLineas(), p.total());
    }
}

// Implementa aquí Cliente, Pedido y Linea
`,
    hint: 'En `Pedido`: `private final Cliente cliente;` y `private final List<Linea> lineas = new ArrayList<>();`. En `anadirLinea`: `lineas.add(new Linea(producto, unidades, precio));`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cliente c = new Cliente(teclado.next());
        Pedido p = new Pedido(c);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            p.anadirLinea(teclado.next(), teclado.nextInt(), teclado.nextDouble());
        }
        System.out.printf("Pedido de %s: %d líneas, %.2f €%n", p.getCliente().getNombre(), p.numeroLineas(), p.total());
    }
}

class Cliente {
    private final String nombre;

    Cliente(String nombre) {
        this.nombre = nombre;
    }

    String getNombre() {
        return nombre;
    }
}

class Pedido {
    private final Cliente cliente;
    private final List<Linea> lineas = new ArrayList<>();

    Pedido(Cliente cliente) {
        this.cliente = cliente;
    }

    Cliente getCliente() {
        return cliente;
    }

    void anadirLinea(String producto, int unidades, double precio) {
        lineas.add(new Linea(producto, unidades, precio));
    }

    int numeroLineas() {
        return lineas.size();
    }

    double total() {
        double suma = 0;
        for (Linea l : lineas) {
            suma += l.importe();
        }
        return suma;
    }
}

class Linea {
    private final String producto;
    private final int unidades;
    private final double precio;

    Linea(String producto, int unidades, double precio) {
        this.producto = producto;
        this.unidades = unidades;
        this.precio = precio;
    }

    double importe() {
        return unidades * precio;
    }
}
`,
    require: [
      { pattern: 'new\\s+Linea\\s*\\(', message: 'En una composición, `Pedido` crea sus líneas: `new Linea(...)` dentro de `anadirLinea`.' },
      { pattern: 'List\\s*<\\s*Linea\\s*>', message: 'La multiplicidad `1..*` se implementa con una lista de `Linea`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: 'Ada 2 teclado 2 30 cable 4 2,5\n', expected: 'Pedido de Ada: 2 líneas, 70,00 €\n' },
      { name: 'Una línea', stdin: 'Alan 1 monitor 1 199,99\n', expected: 'Pedido de Alan: 1 líneas, 199,99 €\n' },
    ],
  },
  {
    id: 'relaciones-3',
    type: 'quiz',
    title: 'El rombo negro',
    prompt: '¿Qué relación representa un rombo **negro** en el extremo de una línea?',
    options: ['Agregación', 'Composición', 'Herencia', 'Dependencia'],
    answer: 1,
    explanation: 'Rombo negro: composición (las partes no existen sin el todo). Rombo blanco: agregación.',
  },
  {
    id: 'relaciones-4',
    type: 'quiz',
    title: 'Agregación o composición',
    prompt: 'Una `Biblioteca` contiene `Libro`s; un libro puede donarse a otra biblioteca y sigue existiendo si la biblioteca cierra. ¿Qué relación es?',
    options: ['Composición', 'Agregación', 'Herencia', 'Realización'],
    answer: 1,
    explanation: 'Es una relación todo-parte, pero la parte vive por su cuenta y puede cambiar de todo.',
  },
  {
    id: 'relaciones-5',
    type: 'quiz',
    title: 'Navegabilidad',
    prompt: 'En el diagrama, `Pedido ──► Cliente` (flecha hacia `Cliente`). ¿Qué significa en el código?',
    options: [
      '`Cliente` tiene un atributo de tipo `Pedido`',
      '`Pedido` tiene un atributo de tipo `Cliente`',
      '`Pedido` hereda de `Cliente`',
      'Las dos clases están en el mismo paquete',
    ],
    answer: 1,
    explanation: 'La flecha indica que desde un pedido se puede llegar a su cliente, no al revés.',
  },
  {
    id: 'relaciones-6',
    type: 'quiz',
    title: 'Clase de asociación',
    prompt: '¿Dónde se guarda la **nota** que obtiene un alumno en un módulo concreto?',
    options: ['En la clase `Alumno`', 'En la clase `Modulo`', 'En una clase de asociación, como `Matricula`', 'En una variable estática'],
    answer: 2,
    explanation: 'La nota pertenece a la relación entre un alumno y un módulo, no a ninguno de los dos por separado.',
  },
];
