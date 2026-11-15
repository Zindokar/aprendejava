import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sobrescritura-1',
    type: 'code',
    title: 'Cada instrumento suena distinto',
    prompt:
      '`Guitarra` y `Tambor` heredan de `Instrumento`. **Sobrescribe** en cada una el método `sonar()` para que impriman `Tlin tlin` y `Pum pum`, respectivamente. Usa `@Override`.\n\n```text\n(silencio)\nTlin tlin\nPum pum\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        new Instrumento().sonar();
        new Guitarra().sonar();
        new Tambor().sonar();
    }
}

class Instrumento {
    void sonar() {
        System.out.println("(silencio)");
    }
}

class Guitarra extends Instrumento {

}

class Tambor extends Instrumento {

}
`,
    hint: 'Dentro de `Guitarra`: `@Override void sonar() { System.out.println("Tlin tlin"); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        new Instrumento().sonar();
        new Guitarra().sonar();
        new Tambor().sonar();
    }
}

class Instrumento {
    void sonar() {
        System.out.println("(silencio)");
    }
}

class Guitarra extends Instrumento {
    @Override
    void sonar() {
        System.out.println("Tlin tlin");
    }
}

class Tambor extends Instrumento {
    @Override
    void sonar() {
        System.out.println("Pum pum");
    }
}
`,
    require: [{ pattern: '@Override[\\s\\S]*@Override', message: 'Marca con `@Override` los dos métodos sobrescritos.' }],
    tests: [{ name: 'Cada uno con su sonido', expected: '(silencio)\nTlin tlin\nPum pum\n' }],
  },
  {
    id: 'sobrescritura-2',
    type: 'code',
    title: 'El sueldo del comercial',
    prompt:
      'Un `Comercial` es un `Empleado` que, además del sueldo base, cobra una **comisión**. Sobrescribe `sueldoTotal()` en `Comercial` para que devuelva el sueldo del empleado **más** la comisión. Reutiliza el método heredado con `super`.\n\nEl `main` lee el sueldo base y la comisión.\n\nPara la entrada `1500 320,5`:\n\n```text\n1820,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Comercial c = new Comercial(teclado.nextDouble(), teclado.nextDouble());

        System.out.printf("%.2f%n", c.sueldoTotal());
    }
}

class Empleado {
    private double sueldoBase;

    public Empleado(double sueldoBase) {
        this.sueldoBase = sueldoBase;
    }

    public double sueldoTotal() {
        return sueldoBase;
    }
}

class Comercial extends Empleado {
    private double comision;

    public Comercial(double sueldoBase, double comision) {
        super(sueldoBase);
        this.comision = comision;
    }

    // Sobrescribe aquí sueldoTotal

}
`,
    hint: '`@Override public double sueldoTotal() { return super.sueldoTotal() + comision; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Comercial c = new Comercial(teclado.nextDouble(), teclado.nextDouble());

        System.out.printf("%.2f%n", c.sueldoTotal());
    }
}

class Empleado {
    private double sueldoBase;

    public Empleado(double sueldoBase) {
        this.sueldoBase = sueldoBase;
    }

    public double sueldoTotal() {
        return sueldoBase;
    }
}

class Comercial extends Empleado {
    private double comision;

    public Comercial(double sueldoBase, double comision) {
        super(sueldoBase);
        this.comision = comision;
    }

    @Override
    public double sueldoTotal() {
        return super.sueldoTotal() + comision;
    }
}
`,
    require: [{ pattern: 'super\\s*\\.\\s*sueldoTotal\\s*\\(', message: 'Reutiliza el cálculo heredado con `super.sueldoTotal()`.' }],
    tests: [
      { name: 'Con comisión', stdin: '1500 320,5\n', expected: '1820,50\n' },
      { name: 'Sin comisión', stdin: '1200 0\n', expected: '1200,00\n' },
      { name: 'Otra', stdin: '999,99 0,01\n', expected: '1000,00\n' },
    ],
  },
  {
    id: 'sobrescritura-3',
    type: 'code',
    title: 'toString en cadena',
    prompt:
      'Sobrescribe `toString()` en `Alumno` para que devuelva lo que devuelve el de `Persona`, seguido de una coma, un espacio y el curso. No repitas el código de `Persona`: usa `super.toString()`.\n\n```text\nAda (19 años)\nAlan (23 años), 2º DAM\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Persona p = new Persona("Ada", 19);
        Alumno a = new Alumno("Alan", 23, "2º DAM");

        System.out.println(p);
        System.out.println(a);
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
        return nombre + " (" + edad + " años)";
    }
}

class Alumno extends Persona {
    private String curso;

    public Alumno(String nombre, int edad, String curso) {
        super(nombre, edad);
        this.curso = curso;
    }

    // Sobrescribe aquí toString

}
`,
    hint: '`return super.toString() + ", " + curso;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Persona p = new Persona("Ada", 19);
        Alumno a = new Alumno("Alan", 23, "2º DAM");

        System.out.println(p);
        System.out.println(a);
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
        return nombre + " (" + edad + " años)";
    }
}

class Alumno extends Persona {
    private String curso;

    public Alumno(String nombre, int edad, String curso) {
        super(nombre, edad);
        this.curso = curso;
    }

    @Override
    public String toString() {
        return super.toString() + ", " + curso;
    }
}
`,
    require: [{ pattern: 'super\\s*\\.\\s*toString\\s*\\(', message: 'Usa `super.toString()`.' }],
    tests: [{ name: 'El alumno amplía el texto de la persona', expected: 'Ada (19 años)\nAlan (23 años), 2º DAM\n' }],
  },
  {
    id: 'sobrescritura-4',
    type: 'code',
    title: 'El error que no avisa',
    prompt:
      'Este programa debería imprimir el área del cuadrado, pero imprime `0.0`: el método de `Cuadrado` no está sobrescribiendo al de `Figura`. Encuentra el fallo y corrígelo; añade `@Override` para que no vuelva a pasar.\n\n```text\n16.0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Cuadrado c = new Cuadrado(4);
        System.out.println(c.area());
    }
}

class Figura {
    double area() {
        return 0;
    }
}

class Cuadrado extends Figura {
    private double lado;

    Cuadrado(double lado) {
        this.lado = lado;
    }

    double Area() {
        return lado * lado;
    }
}
`,
    hint: 'Java distingue mayúsculas: `Area()` y `area()` son dos métodos distintos.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Cuadrado c = new Cuadrado(4);
        System.out.println(c.area());
    }
}

class Figura {
    double area() {
        return 0;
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
    require: [{ pattern: '@Override', message: 'Añade `@Override` al método sobrescrito.' }],
    tests: [{ name: 'Se usa el área del cuadrado', expected: '16.0\n' }],
  },
  {
    id: 'sobrescritura-5',
    type: 'quiz',
    title: 'Sobrecarga o sobrescritura',
    prompt: 'La clase `Animal` tiene `void comer()`. La subclase `Perro` declara `void comer(String comida)`. ¿Qué es?',
    options: [
      'Sobrescritura: sustituye al método heredado',
      'Sobrecarga: `Perro` tiene ahora dos métodos `comer`',
      'Un error de compilación',
      'Ninguna de las dos: el método heredado desaparece',
    ],
    answer: 1,
    explanation: 'Los parámetros son distintos, así que es un método nuevo que convive con el heredado. Para sobrescribir, la cabecera debe ser idéntica.',
  },
  {
    id: 'sobrescritura-6',
    type: 'quiz',
    title: 'Qué versión se ejecuta',
    prompt: '¿Qué imprime este código?\n\n```java\nclass A {\n    String quien() { return "A"; }\n    String saludo() { return "Soy " + quien(); }\n}\n\nclass B extends A {\n    @Override\n    String quien() { return "B"; }\n}\n\n// en main:\nSystem.out.println(new B().saludo());\n```',
    options: ['`Soy A`', '`Soy B`', 'No compila', '`Soy AB`'],
    answer: 1,
    explanation: '`saludo()` se hereda de `A`, pero la llamada a `quien()` se resuelve según el objeto real, que es un `B`.',
  },
];
