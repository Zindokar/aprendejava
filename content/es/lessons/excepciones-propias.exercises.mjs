import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'propias-1',
    type: 'code',
    title: 'Tu primera excepción',
    prompt:
      'Crea la excepción **checked** `AforoCompletoException`, con un constructor que reciba el mensaje. El resto del programa ya la usa.\n\nEl `main` lee cuántas personas intentan entrar en una sala con aforo 3.\n\nPara la entrada `5`:\n\n```text\nEntra la persona 1\nEntra la persona 2\nEntra la persona 3\nAforo completo (3 personas)\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Sala sala = new Sala(3);

        try {
            for (int i = 1; i <= n; i++) {
                sala.entrar();
                System.out.println("Entra la persona " + i);
            }
        } catch (AforoCompletoException e) {
            System.out.println(e.getMessage());
        }
    }
}

// Escribe aquí AforoCompletoException

class Sala {
    private int aforo;
    private int dentro;

    Sala(int aforo) {
        this.aforo = aforo;
    }

    void entrar() throws AforoCompletoException {
        if (dentro == aforo) {
            throw new AforoCompletoException("Aforo completo (" + aforo + " personas)");
        }
        dentro++;
    }
}
`,
    hint: '`class AforoCompletoException extends Exception { AforoCompletoException(String mensaje) { super(mensaje); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Sala sala = new Sala(3);

        try {
            for (int i = 1; i <= n; i++) {
                sala.entrar();
                System.out.println("Entra la persona " + i);
            }
        } catch (AforoCompletoException e) {
            System.out.println(e.getMessage());
        }
    }
}

class AforoCompletoException extends Exception {
    AforoCompletoException(String mensaje) {
        super(mensaje);
    }
}

class Sala {
    private int aforo;
    private int dentro;

    Sala(int aforo) {
        this.aforo = aforo;
    }

    void entrar() throws AforoCompletoException {
        if (dentro == aforo) {
            throw new AforoCompletoException("Aforo completo (" + aforo + " personas)");
        }
        dentro++;
    }
}
`,
    require: [{ pattern: 'class\\s+AforoCompletoException\\s+extends\\s+Exception\\b', message: '`AforoCompletoException` debe heredar de `Exception` (checked).' }],
    tests: [
      { name: 'Se llena', stdin: '5\n', expected: 'Entra la persona 1\nEntra la persona 2\nEntra la persona 3\nAforo completo (3 personas)\n' },
      { name: 'Caben todos', stdin: '2\n', expected: 'Entra la persona 1\nEntra la persona 2\n' },
      { name: 'Justo el aforo', stdin: '3\n', expected: 'Entra la persona 1\nEntra la persona 2\nEntra la persona 3\n' },
    ],
  },
  {
    id: 'propias-2',
    type: 'code',
    title: 'Lanzar la tuya',
    prompt:
      'La excepción `PinIncorrectoException` ya existe. Completa el método `validar(int pin)` de `Tarjeta`: si el pin no coincide con el de la tarjeta, debe **lanzarla** con el mensaje `PIN incorrecto`; si coincide, imprime `Acceso concedido`.\n\nEl `main` lee hasta 3 intentos y se detiene en cuanto uno es correcto. La tarjeta tiene el pin `1234`.\n\nPara la entrada `1111 1234 9999`:\n\n```text\nPIN incorrecto\nAcceso concedido\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Tarjeta t = new Tarjeta(1234);

        for (int i = 0; i < 3; i++) {
            try {
                t.validar(teclado.nextInt());
                break;
            } catch (PinIncorrectoException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class PinIncorrectoException extends Exception {
    PinIncorrectoException(String mensaje) {
        super(mensaje);
    }
}

class Tarjeta {
    private int pin;

    Tarjeta(int pin) {
        this.pin = pin;
    }

    void validar(int intento) throws PinIncorrectoException {
        // Completa
    }
}
`,
    hint: '`if (intento != pin) { throw new PinIncorrectoException("PIN incorrecto"); }` y después el mensaje de éxito.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Tarjeta t = new Tarjeta(1234);

        for (int i = 0; i < 3; i++) {
            try {
                t.validar(teclado.nextInt());
                break;
            } catch (PinIncorrectoException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class PinIncorrectoException extends Exception {
    PinIncorrectoException(String mensaje) {
        super(mensaje);
    }
}

class Tarjeta {
    private int pin;

    Tarjeta(int pin) {
        this.pin = pin;
    }

    void validar(int intento) throws PinIncorrectoException {
        if (intento != pin) {
            throw new PinIncorrectoException("PIN incorrecto");
        }
        System.out.println("Acceso concedido");
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+PinIncorrectoException', message: 'Lanza `PinIncorrectoException` con `throw new`.' }],
    tests: [
      { name: 'Al segundo intento', stdin: '1111 1234 9999\n', expected: 'PIN incorrecto\nAcceso concedido\n' },
      { name: 'Tres fallos', stdin: '1 2 3\n', expected: 'PIN incorrecto\nPIN incorrecto\nPIN incorrecto\n' },
      { name: 'A la primera', stdin: '1234 0 0\n', expected: 'Acceso concedido\n' },
    ],
  },
  {
    id: 'propias-3',
    type: 'code',
    title: 'Una excepción con datos',
    prompt:
      'Completa la excepción `NotaInvalidaException`: además del mensaje (`Nota inválida`), debe guardar la **nota** que causó el error en un atributo privado y ofrecerla con `double getNota()`.\n\nEl `main` lee varias notas y, para las inválidas, usa `getNota()`.\n\nPara la entrada `3 7 12,5 -1`:\n\n```text\nGuardada: 7,0\nNota inválida: 12,5\nNota inválida: -1,0\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                double nota = comprobar(teclado.nextDouble());
                System.out.printf("Guardada: %.1f%n", nota);
            } catch (NotaInvalidaException e) {
                System.out.printf("%s: %.1f%n", e.getMessage(), e.getNota());
            }
        }
    }

    static double comprobar(double nota) throws NotaInvalidaException {
        if (nota < 0 || nota > 10) {
            throw new NotaInvalidaException(nota);
        }
        return nota;
    }
}

class NotaInvalidaException extends Exception {
    // Completa: atributo, constructor y getNota()

}
`,
    hint: '`private final double nota;` y un constructor `NotaInvalidaException(double nota) { super("Nota inválida"); this.nota = nota; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                double nota = comprobar(teclado.nextDouble());
                System.out.printf("Guardada: %.1f%n", nota);
            } catch (NotaInvalidaException e) {
                System.out.printf("%s: %.1f%n", e.getMessage(), e.getNota());
            }
        }
    }

    static double comprobar(double nota) throws NotaInvalidaException {
        if (nota < 0 || nota > 10) {
            throw new NotaInvalidaException(nota);
        }
        return nota;
    }
}

class NotaInvalidaException extends Exception {
    private final double nota;

    NotaInvalidaException(double nota) {
        super("Nota inválida");
        this.nota = nota;
    }

    double getNota() {
        return nota;
    }
}
`,
    require: [{ pattern: 'super\\s*\\(\\s*"Nota inválida"\\s*\\)', message: 'Pasa el mensaje `"Nota inválida"` a la superclase con `super(...)`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '3 7 12,5 -1\n', expected: 'Guardada: 7,0\nNota inválida: 12,5\nNota inválida: -1,0\n' },
      { name: 'Todas válidas', stdin: '2 0 10\n', expected: 'Guardada: 0,0\nGuardada: 10,0\n' },
    ],
  },
  {
    id: 'propias-4',
    type: 'code',
    title: 'Una familia de excepciones',
    prompt:
      'Crea una jerarquía de excepciones **checked** para un sistema de reservas:\n\n- `ReservaException`, que hereda de `Exception` y recibe el mensaje.\n- `FechaPasadaException` y `HabitacionOcupadaException`, que heredan de `ReservaException`. Sus constructores **no** reciben nada: pasan a la superclase los mensajes `La fecha ya ha pasado` y `Habitación ocupada`, respectivamente.\n\nEl `main` lee varios días y habitaciones; hoy es el día 10 y la habitación 101 está ocupada.\n\nPara la entrada `3 5 102 12 101 15 103`:\n\n```text\nFecha: La fecha ya ha pasado\nOtro problema: Habitación ocupada\nReserva hecha: día 15, habitación 103\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            int dia = teclado.nextInt();
            int habitacion = teclado.nextInt();
            try {
                reservar(dia, habitacion);
                System.out.println("Reserva hecha: día " + dia + ", habitación " + habitacion);
            } catch (FechaPasadaException e) {
                System.out.println("Fecha: " + e.getMessage());
            } catch (ReservaException e) {
                System.out.println("Otro problema: " + e.getMessage());
            }
        }
    }

    static void reservar(int dia, int habitacion) throws ReservaException {
        if (dia < 10) {
            throw new FechaPasadaException();
        }
        if (habitacion == 101) {
            throw new HabitacionOcupadaException();
        }
    }
}

// Escribe aquí las tres excepciones
`,
    hint: '`class FechaPasadaException extends ReservaException { FechaPasadaException() { super("La fecha ya ha pasado"); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            int dia = teclado.nextInt();
            int habitacion = teclado.nextInt();
            try {
                reservar(dia, habitacion);
                System.out.println("Reserva hecha: día " + dia + ", habitación " + habitacion);
            } catch (FechaPasadaException e) {
                System.out.println("Fecha: " + e.getMessage());
            } catch (ReservaException e) {
                System.out.println("Otro problema: " + e.getMessage());
            }
        }
    }

    static void reservar(int dia, int habitacion) throws ReservaException {
        if (dia < 10) {
            throw new FechaPasadaException();
        }
        if (habitacion == 101) {
            throw new HabitacionOcupadaException();
        }
    }
}

class ReservaException extends Exception {
    ReservaException(String mensaje) {
        super(mensaje);
    }
}

class FechaPasadaException extends ReservaException {
    FechaPasadaException() {
        super("La fecha ya ha pasado");
    }
}

class HabitacionOcupadaException extends ReservaException {
    HabitacionOcupadaException() {
        super("Habitación ocupada");
    }
}
`,
    require: [
      { pattern: 'class\\s+ReservaException\\s+extends\\s+Exception\\b', message: '`ReservaException` debe heredar de `Exception`.' },
      { pattern: 'class\\s+FechaPasadaException\\s+extends\\s+ReservaException\\b', message: '`FechaPasadaException` debe heredar de `ReservaException`.' },
      { pattern: 'class\\s+HabitacionOcupadaException\\s+extends\\s+ReservaException\\b', message: '`HabitacionOcupadaException` debe heredar de `ReservaException`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '3 5 102 12 101 15 103\n', expected: 'Fecha: La fecha ya ha pasado\nOtro problema: Habitación ocupada\nReserva hecha: día 15, habitación 103\n' },
      { name: 'Las dos causas: gana la fecha', stdin: '1 3 101\n', expected: 'Fecha: La fecha ya ha pasado\n' },
      { name: 'Hoy mismo', stdin: '1 10 200\n', expected: 'Reserva hecha: día 10, habitación 200\n' },
    ],
  },
  {
    id: 'propias-5',
    type: 'quiz',
    title: 'Checked o unchecked',
    prompt: 'Declaras `class ProductoAgotadoException extends RuntimeException`. ¿Qué implica?',
    options: [
      'Que los métodos que la lanzan deben declararla con `throws`',
      'Que es unchecked: el compilador no obliga a capturarla ni a declararla',
      'Que no se puede capturar con `catch`',
      'Que no puede tener mensaje',
    ],
    answer: 1,
    explanation: 'Todo lo que hereda de `RuntimeException` es unchecked. Se puede capturar igual que cualquier otra.',
  },
  {
    id: 'propias-6',
    type: 'quiz',
    title: 'El mensaje',
    prompt: '¿Por qué el constructor de una excepción propia suele llamar a `super(mensaje)`?',
    options: [
      'Porque es obligatorio para que compile',
      'Para que `getMessage()`, heredado de `Throwable`, devuelva ese texto',
      'Para que la excepción sea checked',
      'Para que se imprima automáticamente por pantalla',
    ],
    answer: 1,
    explanation: 'El mensaje se guarda en la superclase; sin pasárselo, `getMessage()` devolvería `null`.',
  },
];
