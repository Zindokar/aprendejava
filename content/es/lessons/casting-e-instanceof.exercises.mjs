import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'casting-1',
    type: 'code',
    title: 'Recuperar al perro',
    prompt:
      'El `main` no compila: `a` es de tipo `Animal` y los animales no tienen `traerPelota()`. Haz un **downcasting** a `Perro` para poder llamar al método.\n\n```text\nToma la pelota\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Animal a = new Perro();
        a.traerPelota();
    }
}

class Animal { }

class Perro extends Animal {
    void traerPelota() {
        System.out.println("Toma la pelota");
    }
}
`,
    hint: '`Perro p = (Perro) a;` y después `p.traerPelota();`, o en una línea: `((Perro) a).traerPelota();`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Animal a = new Perro();
        Perro p = (Perro) a;
        p.traerPelota();
    }
}

class Animal { }

class Perro extends Animal {
    void traerPelota() {
        System.out.println("Toma la pelota");
    }
}
`,
    require: [{ pattern: '\\(\\s*Perro\\s*\\)', message: 'Convierte `a` a `Perro` con un cast: `(Perro) a`.' }],
    tests: [{ name: 'El perro trae la pelota', expected: 'Toma la pelota\n' }],
  },
  {
    id: 'casting-2',
    type: 'code',
    title: 'Contar por tipos',
    prompt:
      'El `main` crea un array de vehículos. Usa `instanceof` para contar cuántos son `Coche` y cuántos `Moto`.\n\nEl `main` lee una palabra formada por letras `c` (coche) y `m` (moto).\n\nPara la entrada `cmcc`:\n\n```text\nCoches: 3\nMotos: 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String letras = teclado.next();
        Vehiculo[] garaje = new Vehiculo[letras.length()];
        for (int i = 0; i < letras.length(); i++) {
            garaje[i] = letras.charAt(i) == 'c' ? new Coche() : new Moto();
        }

        int coches = 0;
        int motos = 0;
        // Cuenta con instanceof

        System.out.println("Coches: " + coches);
        System.out.println("Motos: " + motos);
    }
}

class Vehiculo { }

class Coche extends Vehiculo { }

class Moto extends Vehiculo { }
`,
    hint: '`for (Vehiculo v : garaje) { if (v instanceof Coche) { coches++; } else if (v instanceof Moto) { motos++; } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String letras = teclado.next();
        Vehiculo[] garaje = new Vehiculo[letras.length()];
        for (int i = 0; i < letras.length(); i++) {
            garaje[i] = letras.charAt(i) == 'c' ? new Coche() : new Moto();
        }

        int coches = 0;
        int motos = 0;
        for (Vehiculo v : garaje) {
            if (v instanceof Coche) {
                coches++;
            } else if (v instanceof Moto) {
                motos++;
            }
        }

        System.out.println("Coches: " + coches);
        System.out.println("Motos: " + motos);
    }
}

class Vehiculo { }

class Coche extends Vehiculo { }

class Moto extends Vehiculo { }
`,
    require: [{ pattern: 'instanceof', message: 'Usa `instanceof` para distinguir los tipos.' }],
    tests: [
      { name: 'Mezcla', stdin: 'cmcc\n', expected: 'Coches: 3\nMotos: 1\n' },
      { name: 'Solo motos', stdin: 'mmmmm\n', expected: 'Coches: 0\nMotos: 5\n' },
      { name: 'Uno de cada', stdin: 'mc\n', expected: 'Coches: 1\nMotos: 1\n' },
    ],
  },
  {
    id: 'casting-3',
    type: 'code',
    title: 'Solo los que pueden',
    prompt:
      'Algunos empleados son `Jefe`, y solo los jefes tienen el método `int getEquipo()` (cuántas personas dirigen). Escribe el método estático `int totalDirigidos(Empleado[] plantilla)`, que sume el equipo de todos los jefes. Usa `instanceof` con *pattern matching*.\n\nEl `main` lee los empleados: `E` (empleado normal) o `J` seguido del tamaño de su equipo.\n\nPara la entrada `4 E J 5 E J 3`:\n\n```text\n8\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Empleado[] plantilla = new Empleado[n];
        for (int i = 0; i < n; i++) {
            if (teclado.next().equals("J")) {
                plantilla[i] = new Jefe(teclado.nextInt());
            } else {
                plantilla[i] = new Empleado();
            }
        }
        System.out.println(totalDirigidos(plantilla));
    }

    // Escribe aquí totalDirigidos

}

class Empleado { }

class Jefe extends Empleado {
    private int equipo;

    Jefe(int equipo) {
        this.equipo = equipo;
    }

    int getEquipo() {
        return equipo;
    }
}
`,
    hint: '`if (e instanceof Jefe j) { total += j.getEquipo(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Empleado[] plantilla = new Empleado[n];
        for (int i = 0; i < n; i++) {
            if (teclado.next().equals("J")) {
                plantilla[i] = new Jefe(teclado.nextInt());
            } else {
                plantilla[i] = new Empleado();
            }
        }
        System.out.println(totalDirigidos(plantilla));
    }

    static int totalDirigidos(Empleado[] plantilla) {
        int total = 0;
        for (Empleado e : plantilla) {
            if (e instanceof Jefe j) {
                total += j.getEquipo();
            }
        }
        return total;
    }
}

class Empleado { }

class Jefe extends Empleado {
    private int equipo;

    Jefe(int equipo) {
        this.equipo = equipo;
    }

    int getEquipo() {
        return equipo;
    }
}
`,
    require: [
      { pattern: 'int\\s+totalDirigidos\\s*\\(\\s*Empleado\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static int totalDirigidos(Empleado[] plantilla)`.' },
      { pattern: 'instanceof\\s+Jefe\\s+\\w+', message: 'Usa `instanceof Jefe j` (pattern matching).' },
    ],
    tests: [
      { name: 'Dos jefes', stdin: '4 E J 5 E J 3\n', expected: '8\n' },
      { name: 'Sin jefes', stdin: '3 E E E\n', expected: '0\n' },
      { name: 'Solo un jefe', stdin: '1 J 12\n', expected: '12\n' },
    ],
  },
  {
    id: 'casting-4',
    type: 'quiz',
    title: 'Un cast que falla',
    prompt: '`Perro` y `Gato` heredan de `Animal`. ¿Qué ocurre con este código?\n\n```java\nAnimal a = new Gato();\nPerro p = (Perro) a;\n```',
    options: ['No compila', 'Compila, pero lanza `ClassCastException` al ejecutar', 'Convierte el gato en perro', '`p` vale `null`'],
    answer: 1,
    explanation: 'El compilador no sabe qué hay dentro de `a` y acepta el cast; al ejecutar, el objeto resulta ser un `Gato`.',
  },
  {
    id: 'casting-5',
    type: 'quiz',
    title: 'instanceof y la herencia',
    prompt: 'Con `Animal a = new Perro();` (y `Perro extends Animal`), ¿qué vale `a instanceof Animal`?',
    options: ['`true`', '`false`', 'No compila', 'Depende de si `Animal` es abstracta'],
    answer: 0,
    explanation: '`instanceof` es `true` para el tipo exacto y para todas sus superclases e interfaces: un perro es un animal.',
  },
  {
    id: 'casting-6',
    type: 'quiz',
    title: 'instanceof con null',
    prompt: 'Si `Animal a = null;`, ¿qué ocurre al evaluar `a instanceof Perro`?',
    options: ['Lanza `NullPointerException`', 'Devuelve `true`', 'Devuelve `false`', 'No compila'],
    answer: 2,
    explanation: '`null` no es una instancia de nada: `instanceof` devuelve `false` sin lanzar ninguna excepción.',
  },
];
