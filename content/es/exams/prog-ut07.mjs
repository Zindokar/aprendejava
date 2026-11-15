import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT7 · Herencia, interfaces y polimorfismo',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué relación entre dos clases justifica usar herencia?',
      options: ['«Tiene un»', '«Es un»', '«Usa un»', '«Crea un»'],
      answer: 1,
      explanation: 'La herencia modela la relación «es un»; «tiene un» es composición o agregación.',
    },
    {
      id: 'q2',
      prompt: '¿Qué ocurre si el constructor de una subclase no llama a `super(...)` y la superclase **solo** tiene el constructor `Persona(String nombre)`?',
      options: [
        'Se llama a `Persona(String)` con `null`',
        'No compila: Java intenta llamar a `super()` y no existe',
        'Compila, pero la parte de `Persona` queda sin inicializar',
        'Lanza una excepción al crear el objeto',
      ],
      answer: 1,
      explanation: 'Si no se escribe `super(...)`, se llama implícitamente a `super()`, que aquí no existe.',
    },
    {
      id: 'q3',
      prompt: 'Un atributo `protected` de la clase `Cuenta` es accesible desde…',
      options: ['Solo la clase `Cuenta`', 'Solo las subclases de `Cuenta`', 'La propia clase, su paquete y sus subclases', 'Cualquier clase'],
      answer: 2,
      explanation: '`protected` amplía el acceso de paquete a las subclases, estén donde estén.',
    },
    {
      id: 'q4',
      prompt: '¿Qué imprime este código?\n\n```java\nclass A {\n    String hola() { return "A"; }\n}\nclass B extends A {\n    @Override\n    String hola() { return "B" + super.hola(); }\n}\n\n// en main:\nA x = new B();\nSystem.out.println(x.hola());\n```',
      options: ['`A`', '`B`', '`BA`', '`AB`'],
      answer: 2,
      explanation: 'Se ejecuta el método del objeto real (`B`), que añade el resultado de la versión heredada.',
    },
    {
      id: 'q5',
      prompt: '¿Cuál de estos métodos **sobrescribe** `void mover(int pasos)` de la superclase?',
      options: ['`void mover(double pasos)`', '`void mover(int pasos, int velocidad)`', '`void mover(int metros)`', '`int mover(int pasos)`'],
      answer: 2,
      explanation: 'Para sobrescribir importan el nombre, los tipos de los parámetros y el retorno; el nombre del parámetro da igual. Cambiar el retorno a `int` no compila.',
    },
    {
      id: 'q6',
      prompt: 'Con `Animal a = new Perro();`, ¿qué decide el tipo de la variable (`Animal`)?',
      options: [
        'Qué versión de un método sobrescrito se ejecuta',
        'Qué métodos se pueden llamar a través de `a`',
        'De qué clase es el objeto creado',
        'Nada: solo importa el objeto',
      ],
      answer: 1,
      explanation: 'El compilador solo permite llamar a lo que existe en `Animal`; qué versión se ejecuta lo decide el objeto, al ejecutar.',
    },
    {
      id: 'q7',
      prompt: '¿Cuál de estas afirmaciones sobre las clases abstractas es **falsa**?',
      options: [
        'Pueden tener constructores',
        'Pueden tener métodos con cuerpo',
        'Se pueden instanciar con `new` si no tienen métodos abstractos',
        'Se pueden usar como tipo de variables y parámetros',
      ],
      answer: 2,
      explanation: 'Una clase declarada `abstract` nunca se puede instanciar, tenga o no métodos abstractos.',
    },
    {
      id: 'q8',
      prompt: '¿Qué diferencia principal hay entre una clase abstracta y una interfaz?',
      options: [
        'Las interfaces pueden tener constructores y las clases abstractas no',
        'Una clase hereda de una sola clase, pero puede implementar varias interfaces',
        'Las interfaces no admiten polimorfismo',
        'Las clases abstractas no pueden tener atributos',
      ],
      answer: 1,
      explanation: 'Java no permite herencia múltiple de clases, pero sí implementar todas las interfaces que se quiera.',
    },
    {
      id: 'q9',
      prompt: '¿Qué ocurre al ejecutar este código?\n\n```java\nObject o = "Hola";\nInteger n = (Integer) o;\n```',
      options: ['`n` vale `null`', 'No compila', 'Lanza `ClassCastException`', '`n` vale 4, la longitud del texto'],
      answer: 2,
      explanation: 'El compilador lo acepta porque un `Object` podría ser un `Integer`, pero el objeto real es un `String`.',
    },
    {
      id: 'q10',
      prompt: '¿Cuál de estas lambdas es válida para `interface Op { int aplicar(int a, int b); }`?',
      options: ['`a -> a * 2`', '`(a, b) -> a * b`', '`() -> 0`', '`(a, b) -> { a * b }`'],
      answer: 1,
      explanation: 'Debe recibir dos parámetros y devolver un `int`. Con llaves haría falta `return`.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut07-p1',
      type: 'code',
      title: 'El parque móvil',
      prompt:
        'Escribe la clase **abstracta** `Vehiculo`, con un atributo privado `String matricula` (con constructor y getter) y el método abstracto `double tasa()`. Después, tres subclases:\n\n- `Coche`: recibe la potencia en CV. Tasa: **2 €** por CV.\n- `Moto`: recibe la cilindrada. Tasa: **20 €** si es de 125 cc o menos; **60 €** si es mayor.\n- `Camion`: recibe los ejes. Tasa: **150 €** por eje.\n\nEl `main` lee cuántos vehículos hay y, de cada uno, una letra (`C`, `M`, `K`), la matrícula y el dato numérico. Muestra la tasa de cada uno y el total.\n\nPara la entrada `3 C 1234ABC 90 M 5678DEF 125 K 9999XYZ 3`:\n\n```text\n1234ABC: 180,00\n5678DEF: 20,00\n9999XYZ: 450,00\nTotal: 650,00\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Vehiculo[] flota = new Vehiculo[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            String matricula = teclado.next();
            int dato = teclado.nextInt();
            if (tipo.equals("C")) {
                flota[i] = new Coche(matricula, dato);
            } else if (tipo.equals("M")) {
                flota[i] = new Moto(matricula, dato);
            } else {
                flota[i] = new Camion(matricula, dato);
            }
        }

        double total = 0;
        for (Vehiculo v : flota) {
            System.out.printf("%s: %.2f%n", v.getMatricula(), v.tasa());
            total += v.tasa();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

// Escribe aquí Vehiculo, Coche, Moto y Camion
`,
      hint: 'Cada subclase llama a `super(matricula)` en su constructor y sobrescribe `tasa()`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Vehiculo[] flota = new Vehiculo[n];

        for (int i = 0; i < n; i++) {
            String tipo = teclado.next();
            String matricula = teclado.next();
            int dato = teclado.nextInt();
            if (tipo.equals("C")) {
                flota[i] = new Coche(matricula, dato);
            } else if (tipo.equals("M")) {
                flota[i] = new Moto(matricula, dato);
            } else {
                flota[i] = new Camion(matricula, dato);
            }
        }

        double total = 0;
        for (Vehiculo v : flota) {
            System.out.printf("%s: %.2f%n", v.getMatricula(), v.tasa());
            total += v.tasa();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

abstract class Vehiculo {
    private String matricula;

    protected Vehiculo(String matricula) {
        this.matricula = matricula;
    }

    public String getMatricula() {
        return matricula;
    }

    public abstract double tasa();
}

class Coche extends Vehiculo {
    private int potencia;

    public Coche(String matricula, int potencia) {
        super(matricula);
        this.potencia = potencia;
    }

    @Override
    public double tasa() {
        return potencia * 2;
    }
}

class Moto extends Vehiculo {
    private int cilindrada;

    public Moto(String matricula, int cilindrada) {
        super(matricula);
        this.cilindrada = cilindrada;
    }

    @Override
    public double tasa() {
        return cilindrada <= 125 ? 20 : 60;
    }
}

class Camion extends Vehiculo {
    private int ejes;

    public Camion(String matricula, int ejes) {
        super(matricula);
        this.ejes = ejes;
    }

    @Override
    public double tasa() {
        return ejes * 150;
    }
}
`,
      require: [
        { pattern: 'abstract\\s+class\\s+Vehiculo\\b', message: 'Declara `Vehiculo` como clase abstracta.' },
        { pattern: 'abstract\\s+double\\s+tasa\\s*\\(\\s*\\)\\s*;', message: 'Declara el método abstracto `double tasa()`.' },
      ],
      forbid: [{ pattern: 'instanceof', message: 'Resuélvelo con polimorfismo, sin `instanceof`.' }],
      tests: [
        { name: 'Ejemplo', stdin: '3 C 1234ABC 90 M 5678DEF 125 K 9999XYZ 3\n', expected: '1234ABC: 180,00\n5678DEF: 20,00\n9999XYZ: 450,00\nTotal: 650,00\n' },
        { name: 'Moto grande', stdin: '1 M 1111AAA 600\n', expected: '1111AAA: 60,00\nTotal: 60,00\n' },
        { name: 'Moto de 126 cc', stdin: '2 M 1A 126 M 2B 49\n', expected: '1A: 60,00\n2B: 20,00\nTotal: 80,00\n' },
        { name: 'Sin vehículos', stdin: '0\n', expected: 'Total: 0,00\n' },
      ],
    },
    {
      id: 'exam-prog-ut07-p2',
      type: 'code',
      title: 'Transformaciones de texto',
      prompt:
        'La interfaz funcional `Transformacion` tiene el método `String aplicar(String s)`. Completa el array `pasos` con **tres lambdas**, en este orden:\n\n1. Quitar los espacios del principio y del final.\n2. Pasar a mayúsculas.\n3. Sustituir cada espacio por un guion bajo `_`.\n\nY escribe el método estático `String aplicarTodas(String texto, Transformacion[] pasos)`, que aplica las transformaciones una tras otra, cada una sobre el resultado de la anterior.\n\nPara la entrada `  hola mundo java `:\n\n```text\n[HOLA_MUNDO_JAVA]\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

        Transformacion[] pasos = {
            // Escribe aquí las tres lambdas
        };

        System.out.println("[" + aplicarTodas(texto, pasos) + "]");
    }

    // Escribe aquí aplicarTodas

}

@FunctionalInterface
interface Transformacion {
    String aplicar(String s);
}
`,
      hint: '`s -> s.trim()`, `s -> s.toUpperCase()`, `s -> s.replace(" ", "_")`. En `aplicarTodas`, recorre los pasos haciendo `texto = t.aplicar(texto);`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

        Transformacion[] pasos = {
            s -> s.trim(),
            s -> s.toUpperCase(),
            s -> s.replace(" ", "_")
        };

        System.out.println("[" + aplicarTodas(texto, pasos) + "]");
    }

    static String aplicarTodas(String texto, Transformacion[] pasos) {
        String resultado = texto;
        for (Transformacion t : pasos) {
            resultado = t.aplicar(resultado);
        }
        return resultado;
    }
}

@FunctionalInterface
interface Transformacion {
    String aplicar(String s);
}
`,
      require: [
        { pattern: '->[\\s\\S]*->[\\s\\S]*->', message: 'Escribe las tres transformaciones como lambdas.' },
        { pattern: 'String\\s+aplicarTodas\\s*\\(\\s*String\\s+\\w+\\s*,\\s*Transformacion\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Define `static String aplicarTodas(String texto, Transformacion[] pasos)`.' },
      ],
      tests: [
        { name: 'Ejemplo', stdin: '  hola mundo java \n', expected: '[HOLA_MUNDO_JAVA]\n' },
        { name: 'Sin espacios', stdin: 'dam\n', expected: '[DAM]\n' },
        { name: 'Espacios dobles', stdin: 'a  b\n', expected: '[A__B]\n' },
        { name: 'Ya en mayúsculas', stdin: ' YA ESTA \n', expected: '[YA_ESTA]\n' },
      ],
    },
  ],
};
