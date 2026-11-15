import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'throw-1',
    type: 'code',
    title: 'Una edad imposible',
    prompt:
      'Haz que el constructor de `Persona` lance una `IllegalArgumentException` con el mensaje `Edad no válida: ` seguido de la edad cuando esta sea **negativa o mayor que 150**. El `main` ya captura la excepción.\n\nPara la entrada `Ada 200`:\n\n```text\nError: Edad no válida: 200\n```\n\nPara la entrada `Ada 36`:\n\n```text\nAda, 36 años\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        try {
            Persona p = new Persona(teclado.next(), teclado.nextInt());
            System.out.println(p);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class Persona {
    private String nombre;
    private int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    @Override
    public String toString() {
        return nombre + ", " + edad + " años";
    }
}
`,
    hint: '`if (edad < 0 || edad > 150) { throw new IllegalArgumentException("Edad no válida: " + edad); }` al principio del constructor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        try {
            Persona p = new Persona(teclado.next(), teclado.nextInt());
            System.out.println(p);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class Persona {
    private String nombre;
    private int edad;

    public Persona(String nombre, int edad) {
        if (edad < 0 || edad > 150) {
            throw new IllegalArgumentException("Edad no válida: " + edad);
        }
        this.nombre = nombre;
        this.edad = edad;
    }

    @Override
    public String toString() {
        return nombre + ", " + edad + " años";
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException\\s*\\(', message: 'Lanza una `IllegalArgumentException` con `throw new`.' }],
    tests: [
      { name: 'Demasiado mayor', stdin: 'Ada 200\n', expected: 'Error: Edad no válida: 200\n' },
      { name: 'Correcta', stdin: 'Ada 36\n', expected: 'Ada, 36 años\n' },
      { name: 'Negativa', stdin: 'Bob -1\n', expected: 'Error: Edad no válida: -1\n' },
      { name: 'Límites válidos', stdin: 'Eva 150\n', expected: 'Eva, 150 años\n' },
    ],
  },
  {
    id: 'throw-2',
    type: 'code',
    title: 'El almacén que no se queda en negativo',
    prompt:
      'Completa el método `sacar(int unidades)` de `Almacen`:\n\n- Si `unidades` es 0 o negativo, lanza `IllegalArgumentException` con el mensaje `Cantidad no válida`.\n- Si no hay suficiente stock, lanza `IllegalStateException` con el mensaje `Stock insuficiente`.\n- En otro caso, resta las unidades.\n\nEl `main` empieza con 10 unidades, lee varias cantidades a sacar e informa de cada intento.\n\nPara la entrada `3 4 0 20`:\n\n```text\nQuedan 6\nCantidad no válida\nStock insuficiente\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Almacen a = new Almacen(10);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                a.sacar(teclado.nextInt());
                System.out.println("Quedan " + a.getStock());
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class Almacen {
    private int stock;

    public Almacen(int stock) {
        this.stock = stock;
    }

    public int getStock() {
        return stock;
    }

    public void sacar(int unidades) {
        // Completa
    }
}
`,
    hint: 'Primero las dos comprobaciones con `throw new ...`, y al final `stock -= unidades;`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Almacen a = new Almacen(10);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                a.sacar(teclado.nextInt());
                System.out.println("Quedan " + a.getStock());
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class Almacen {
    private int stock;

    public Almacen(int stock) {
        this.stock = stock;
    }

    public int getStock() {
        return stock;
    }

    public void sacar(int unidades) {
        if (unidades <= 0) {
            throw new IllegalArgumentException("Cantidad no válida");
        }
        if (unidades > stock) {
            throw new IllegalStateException("Stock insuficiente");
        }
        stock -= unidades;
    }
}
`,
    require: [
      { pattern: 'throw\\s+new\\s+IllegalArgumentException', message: 'Lanza `IllegalArgumentException` para las cantidades no válidas.' },
      { pattern: 'throw\\s+new\\s+IllegalStateException', message: 'Lanza `IllegalStateException` cuando no hay stock.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '3 4 0 20\n', expected: 'Quedan 6\nCantidad no válida\nStock insuficiente\n' },
      { name: 'Vaciar justo', stdin: '2 10 1\n', expected: 'Quedan 0\nStock insuficiente\n' },
      { name: 'Negativa', stdin: '2 -3 2\n', expected: 'Cantidad no válida\nQuedan 8\n' },
    ],
  },
  {
    id: 'throw-3',
    type: 'code',
    title: 'Declarar con throws',
    prompt:
      'El método `pausar` llama a `Thread.sleep`, que lanza la excepción checked `InterruptedException`. **No la captures dentro de `pausar`**: declárala con `throws` y captúrala en el `main`, donde, si se produjera, se imprimiría `Interrumpido`.\n\n```text\nUno\nDos\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Uno");
        pausar();
        System.out.println("Dos");
    }

    static void pausar() {
        Thread.sleep(100);
    }
}
`,
    hint: 'Cabecera: `static void pausar() throws InterruptedException`. En `main`, rodea las llamadas con `try { ... } catch (InterruptedException e) { ... }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("Uno");
            pausar();
            System.out.println("Dos");
        } catch (InterruptedException e) {
            System.out.println("Interrumpido");
        }
    }

    static void pausar() throws InterruptedException {
        Thread.sleep(100);
    }
}
`,
    require: [{ pattern: 'pausar\\s*\\(\\s*\\)\\s*throws\\s+InterruptedException', message: 'Declara `throws InterruptedException` en la cabecera de `pausar`.' }],
    tests: [{ name: 'Compila y funciona', expected: 'Uno\nDos\n' }],
  },
  {
    id: 'throw-4',
    type: 'code',
    title: 'Convertir notas',
    prompt:
      'Escribe el método estático `String calificacion(double nota)`, que devuelve `Suspenso` (menos de 5), `Aprobado` (de 5 a menos de 7), `Notable` (de 7 a menos de 9) o `Sobresaliente` (9 o más). Si la nota no está entre 0 y 10, debe lanzar `IllegalArgumentException` con el mensaje `Nota fuera de rango`.\n\nEl `main` lee varias notas.\n\nPara la entrada `3 4,5 11 9`:\n\n```text\nSuspenso\nNota fuera de rango\nSobresaliente\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            try {
                System.out.println(calificacion(teclado.nextDouble()));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    // Escribe aquí calificacion

}
`,
    hint: 'Empieza por `if (nota < 0 || nota > 10) { throw new IllegalArgumentException("Nota fuera de rango"); }` y luego la cadena de `if`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            try {
                System.out.println(calificacion(teclado.nextDouble()));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    static String calificacion(double nota) {
        if (nota < 0 || nota > 10) {
            throw new IllegalArgumentException("Nota fuera de rango");
        }
        if (nota < 5) {
            return "Suspenso";
        } else if (nota < 7) {
            return "Aprobado";
        } else if (nota < 9) {
            return "Notable";
        }
        return "Sobresaliente";
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException', message: 'Lanza `IllegalArgumentException` si la nota está fuera de rango.' }],
    tests: [
      { name: 'Ejemplo', stdin: '3 4,5 11 9\n', expected: 'Suspenso\nNota fuera de rango\nSobresaliente\n' },
      { name: 'Límites', stdin: '4 5 7 10 0\n', expected: 'Aprobado\nNotable\nSobresaliente\nSuspenso\n' },
      { name: 'Negativa', stdin: '2 -0,5 6,99\n', expected: 'Nota fuera de rango\nAprobado\n' },
    ],
  },
  {
    id: 'throw-5',
    type: 'quiz',
    title: 'throw y throws',
    prompt: '¿Cuál de estas líneas es correcta?',
    options: [
      '`throws new IllegalArgumentException("x");`',
      '`void leer() throw IOException { }`',
      '`throw new IllegalArgumentException("x");`',
      '`throw IllegalArgumentException;`',
    ],
    answer: 2,
    explanation: '`throw` (sin s) es la sentencia que lanza un objeto creado con `new`. `throws` va en la cabecera del método.',
  },
  {
    id: 'throw-6',
    type: 'quiz',
    title: 'Un constructor que lanza',
    prompt: 'Si el constructor de `Fecha` lanza una excepción en `Fecha f = new Fecha(31, 13);`, ¿qué ocurre con `f`?',
    options: [
      '`f` apunta a una fecha con los atributos a 0',
      'El objeto no llega a crearse y la asignación a `f` no se produce',
      '`f` apunta a una fecha con día 31 y mes 13',
      'Se crea la fecha y la excepción solo es un aviso',
    ],
    answer: 1,
    explanation: 'Si el constructor no termina, no hay objeto: es la forma de garantizar que nunca existan objetos inválidos.',
  },
];
