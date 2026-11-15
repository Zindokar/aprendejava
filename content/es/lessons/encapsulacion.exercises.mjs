import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'encapsulacion-1',
    type: 'code',
    title: 'Atributos a salvo',
    prompt:
      'La clase `Persona` tiene sus atributos abiertos. Hazlos **`private`** y añade los getters `getNombre()` y `getEdad()`. Después corrige el `main` para que use los getters.\n\n```text\nAda tiene 36 años\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Persona p = new Persona("Ada", 36);
        System.out.println(p.nombre + " tiene " + p.edad + " años");
    }
}

class Persona {
    String nombre;
    int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
}
`,
    hint: '`private String nombre;` y `public String getNombre() { return nombre; }`. En el `main`, `p.getNombre()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Persona p = new Persona("Ada", 36);
        System.out.println(p.getNombre() + " tiene " + p.getEdad() + " años");
    }
}

class Persona {
    private String nombre;
    private int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    public String getNombre() {
        return nombre;
    }

    public int getEdad() {
        return edad;
    }
}
`,
    require: [
      { pattern: 'private\\s+String\\s+nombre', message: 'El atributo `nombre` debe ser `private`.' },
      { pattern: 'private\\s+int\\s+edad', message: 'El atributo `edad` debe ser `private`.' },
      { pattern: 'String\\s+getNombre\\s*\\(\\s*\\)', message: 'Añade el getter `getNombre()`.' },
      { pattern: 'int\\s+getEdad\\s*\\(\\s*\\)', message: 'Añade el getter `getEdad()`.' },
    ],
    tests: [{ name: 'Usa los getters', expected: 'Ada tiene 36 años\n' }],
  },
  {
    id: 'encapsulacion-2',
    type: 'code',
    title: 'Un setter que valida',
    prompt:
      'Añade a `Alumno` el método `setNota(double nota)`. Solo debe cambiar la nota si el valor está **entre 0 y 10** (ambos incluidos); en otro caso, la nota se queda como estaba.\n\nEl `main` lee tres notas e intenta ponerlas una tras otra.\n\nPara la entrada `7,5 12 -3`:\n\n```text\n7,5\n7,5\n7,5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Alumno a = new Alumno("Ada");

        for (int i = 0; i < 3; i++) {
            a.setNota(teclado.nextDouble());
            System.out.printf("%.1f%n", a.getNota());
        }
    }
}

class Alumno {
    private String nombre;
    private double nota;

    public Alumno(String nombre) {
        this.nombre = nombre;
    }

    public double getNota() {
        return nota;
    }

    // Añade aquí setNota

}
`,
    hint: '`if (nota >= 0 && nota <= 10) { this.nota = nota; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Alumno a = new Alumno("Ada");

        for (int i = 0; i < 3; i++) {
            a.setNota(teclado.nextDouble());
            System.out.printf("%.1f%n", a.getNota());
        }
    }
}

class Alumno {
    private String nombre;
    private double nota;

    public Alumno(String nombre) {
        this.nombre = nombre;
    }

    public double getNota() {
        return nota;
    }

    public void setNota(double nota) {
        if (nota >= 0 && nota <= 10) {
            this.nota = nota;
        }
    }
}
`,
    require: [{ pattern: 'void\\s+setNota\\s*\\(\\s*double\\s+\\w+\\s*\\)', message: 'Añade el método `void setNota(double nota)`.' }],
    tests: [
      { name: 'Una válida y dos inválidas', stdin: '7,5 12 -3\n', expected: '7,5\n7,5\n7,5\n' },
      { name: 'Todas válidas', stdin: '0 10 5,5\n', expected: '0,0\n10,0\n5,5\n' },
      { name: 'Ninguna válida', stdin: '11 -1 10,1\n', expected: '0,0\n0,0\n0,0\n' },
    ],
  },
  {
    id: 'encapsulacion-3',
    type: 'code',
    title: 'La cuenta que no se deja engañar',
    prompt:
      'Escribe la clase `Cuenta` completa, con el atributo `saldo` **privado**:\n\n- `double getSaldo()`.\n- `void ingresar(double cantidad)`: solo ingresa si la cantidad es positiva.\n- `boolean retirar(double cantidad)`: si la cantidad es positiva y hay saldo suficiente, la resta y devuelve `true`; si no, no hace nada y devuelve `false`.\n\nEl `main` lee una cantidad a ingresar y otra a retirar.\n\nPara la entrada `100 30`:\n\n```text\ntrue\n70,00\n```\n\nPara la entrada `100 250`:\n\n```text\nfalse\n100,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cuenta c = new Cuenta();

        c.ingresar(teclado.nextDouble());
        System.out.println(c.retirar(teclado.nextDouble()));
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

// Escribe aquí la clase Cuenta
`,
    hint: 'En `retirar`: `if (cantidad <= 0 || cantidad > saldo) { return false; }` y después `saldo -= cantidad; return true;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cuenta c = new Cuenta();

        c.ingresar(teclado.nextDouble());
        System.out.println(c.retirar(teclado.nextDouble()));
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

class Cuenta {
    private double saldo;

    public double getSaldo() {
        return saldo;
    }

    public void ingresar(double cantidad) {
        if (cantidad > 0) {
            saldo += cantidad;
        }
    }

    public boolean retirar(double cantidad) {
        if (cantidad <= 0 || cantidad > saldo) {
            return false;
        }
        saldo -= cantidad;
        return true;
    }
}
`,
    require: [
      { pattern: 'class\\s+Cuenta\\b', message: 'Define la clase `Cuenta`.' },
      { pattern: 'private\\s+double\\s+saldo', message: 'El atributo `saldo` debe ser `private`.' },
    ],
    tests: [
      { name: 'Retirada posible', stdin: '100 30\n', expected: 'true\n70,00\n' },
      { name: 'Sin saldo suficiente', stdin: '100 250\n', expected: 'false\n100,00\n' },
      { name: 'Retirar todo', stdin: '80 80\n', expected: 'true\n0,00\n' },
      { name: 'Ingreso negativo ignorado', stdin: '-50 10\n', expected: 'false\n0,00\n' },
      { name: 'Retirada negativa', stdin: '50 -10\n', expected: 'false\n50,00\n' },
    ],
  },
  {
    id: 'encapsulacion-4',
    type: 'code',
    title: 'Un termostato con límites',
    prompt:
      'Escribe la clase `Termostato`, con un atributo privado `int temperatura` que empieza en **20**:\n\n- `int getTemperatura()`.\n- `void subir()`: suma 1 grado, pero nunca pasa de **30**.\n- `void bajar()`: resta 1 grado, pero nunca baja de **10**.\n\nEl `main` lee una palabra formada por letras `s` (subir) y `b` (bajar) y muestra la temperatura final.\n\nPara la entrada `sssb`:\n\n```text\n22\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String ordenes = teclado.next();
        Termostato t = new Termostato();

        for (int i = 0; i < ordenes.length(); i++) {
            if (ordenes.charAt(i) == 's') {
                t.subir();
            } else {
                t.bajar();
            }
        }
        System.out.println(t.getTemperatura());
    }
}

// Escribe aquí la clase Termostato
`,
    hint: 'Declara `private int temperatura = 20;`. En `subir`: `if (temperatura < 30) { temperatura++; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String ordenes = teclado.next();
        Termostato t = new Termostato();

        for (int i = 0; i < ordenes.length(); i++) {
            if (ordenes.charAt(i) == 's') {
                t.subir();
            } else {
                t.bajar();
            }
        }
        System.out.println(t.getTemperatura());
    }
}

class Termostato {
    private int temperatura = 20;

    public int getTemperatura() {
        return temperatura;
    }

    public void subir() {
        if (temperatura < 30) {
            temperatura++;
        }
    }

    public void bajar() {
        if (temperatura > 10) {
            temperatura--;
        }
    }
}
`,
    require: [
      { pattern: 'class\\s+Termostato\\b', message: 'Define la clase `Termostato`.' },
      { pattern: 'private\\s+int\\s+temperatura', message: 'El atributo `temperatura` debe ser `private`.' },
    ],
    tests: [
      { name: 'Sube y baja', stdin: 'sssb\n', expected: '22\n' },
      { name: 'Tope superior', stdin: 'ssssssssssssss\n', expected: '30\n' },
      { name: 'Tope inferior', stdin: 'bbbbbbbbbbbbbbb\n', expected: '10\n' },
      { name: 'Tope y vuelta', stdin: 'ssssssssssssb\n', expected: '29\n' },
    ],
  },
  {
    id: 'encapsulacion-5',
    type: 'quiz',
    title: 'Hasta dónde llega private',
    prompt: 'Un atributo declarado `private` en la clase `Cuenta` es accesible…',
    options: [
      'Solo desde el objeto concreto al que pertenece',
      'Desde cualquier método de la clase `Cuenta`, también sobre otros objetos `Cuenta`',
      'Desde todas las clases del mismo fichero',
      'Desde cualquier clase, pero solo para leerlo',
    ],
    answer: 1,
    explanation: '`private` limita el acceso a la clase, no al objeto: un método de `Cuenta` puede tocar los atributos privados de otra `Cuenta`.',
  },
  {
    id: 'encapsulacion-6',
    type: 'quiz',
    title: 'Para qué sirve',
    prompt: '¿Cuál es la principal ventaja de que `saldo` sea privado y solo cambie con `ingresar` y `retirar`?',
    options: [
      'El programa se ejecuta más rápido',
      'El objeto ocupa menos memoria',
      'La clase garantiza por sí misma que el saldo siempre es válido',
      'Se escribe menos código',
    ],
    answer: 2,
    explanation: 'Todas las modificaciones pasan por métodos que comprueban los datos, así que el objeto nunca queda en un estado incoherente.',
  },
];
