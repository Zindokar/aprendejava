import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT6 · Desarrollo de clases',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué diferencia hay entre una clase y un objeto?',
      options: [
        'Ninguna: son dos nombres para lo mismo',
        'La clase es el molde que define atributos y métodos; el objeto es un ejemplar concreto creado con `new`',
        'El objeto define los atributos y la clase guarda sus valores',
        'Una clase solo puede tener un objeto',
      ],
      answer: 1,
      explanation: 'De una misma clase se pueden crear muchos objetos, cada uno con su propio estado.',
    },
    {
      id: 'q2',
      prompt: '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        Caja c = new Caja(8);\n        System.out.println(c.valor);\n    }\n}\n\nclass Caja {\n    int valor;\n\n    Caja(int valor) {\n        valor = valor;\n    }\n}\n```',
      options: ['`8`', '`0`', 'No compila', 'Lanza una excepción'],
      answer: 1,
      explanation: 'Sin `this`, `valor = valor` asigna el parámetro a sí mismo. El atributo conserva su valor por defecto, 0.',
    },
    {
      id: 'q3',
      prompt: 'Una clase declara solo el constructor `Mesa(int patas)`. ¿Qué ocurre con `new Mesa()`?',
      options: ['Crea una mesa con 0 patas', 'No compila: ya no existe el constructor sin parámetros', 'Llama a `Mesa(int)` con el valor 0', 'Lanza una excepción al ejecutar'],
      answer: 1,
      explanation: 'El constructor por defecto solo existe mientras la clase no declara ninguno.',
    },
    {
      id: 'q4',
      prompt: '¿Qué hace `this(lado, lado);` como primera sentencia de un constructor?',
      options: ['Crea un segundo objeto', 'Llama a otro constructor de la misma clase', 'Asigna `lado` a dos atributos', 'Llama a un método llamado `this`'],
      answer: 1,
      explanation: '`this(...)` reutiliza otro constructor de la clase y debe ser la primera sentencia.',
    },
    {
      id: 'q5',
      prompt: '¿Cuál de estos diseños encapsula correctamente la edad de una persona?',
      options: [
        '`public int edad;`',
        '`private int edad;` sin ningún método que la use',
        '`private int edad;` con `getEdad()` y un `setEdad(int)` que rechaza valores negativos',
        '`static int edad;`',
      ],
      answer: 2,
      explanation: 'El atributo queda oculto y todos los cambios pasan por un método que valida.',
    },
    {
      id: 'q6',
      prompt: '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        new Ficha();\n        new Ficha();\n        Ficha f = new Ficha();\n        System.out.println(f.numero + " " + Ficha.creadas);\n    }\n}\n\nclass Ficha {\n    static int creadas;\n    int numero;\n\n    Ficha() {\n        creadas++;\n        numero++;\n    }\n}\n```',
      options: ['`3 3`', '`1 3`', '`1 1`', '`3 1`'],
      answer: 1,
      explanation: '`numero` es de cada objeto: en cada ficha pasa de 0 a 1. `creadas` es único para la clase y se incrementa tres veces.',
    },
    {
      id: 'q7',
      prompt: '¿Por qué no compila este método?\n\n```java\nclass Alumno {\n    String nombre;\n\n    static void saludar() {\n        System.out.println("Hola, " + nombre);\n    }\n}\n```',
      options: [
        'Porque `nombre` no está inicializado',
        'Porque un método `static` no puede acceder a un atributo de instancia sin un objeto',
        'Porque los métodos `static` no pueden imprimir',
        'Porque falta `this.` delante de `nombre`',
      ],
      answer: 1,
      explanation: 'Un método de clase no se ejecuta sobre ningún objeto: no hay un `nombre` al que referirse.',
    },
    {
      id: 'q8',
      prompt: 'Si una clase no redefine `toString()`, ¿qué muestra `System.out.println(objeto)`?',
      options: ['Los valores de todos sus atributos', 'El nombre de la clase seguido de `@` y un número', '`null`', 'No compila'],
      answer: 1,
      explanation: 'El `toString` heredado devuelve algo como `Punto@1b6d3586`.',
    },
    {
      id: 'q9',
      prompt: 'Al redefinir `equals`, ¿cuál es la cabecera correcta en la clase `Punto`?',
      options: ['`public boolean equals(Punto otro)`', '`public boolean equals(Object otro)`', '`public static boolean equals(Punto a, Punto b)`', '`public int equals(Object otro)`'],
      answer: 1,
      explanation: 'El parámetro debe ser `Object`. Con `Punto` se crearía un método distinto en lugar de redefinir el heredado.',
    },
    {
      id: 'q10',
      prompt: '¿Cuál de estas afirmaciones sobre `enum` y `record` es correcta?',
      options: [
        'Los valores de un `enum` se crean con `new`',
        'Los componentes de un `record` se pueden modificar con setters',
        'Un `record` genera automáticamente constructor, métodos de consulta, `toString`, `equals` y `hashCode`',
        'Un `enum` no puede tener atributos ni métodos',
      ],
      answer: 2,
      explanation: 'Los records son clases de datos inmutables con todo ese código generado. Los `enum` sí pueden tener atributos y métodos, pero no se crean con `new`.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut06-p1',
      type: 'code',
      title: 'La clase Fraccion',
      prompt:
        'Escribe la clase `Fraccion`, con dos atributos **privados** enteros (numerador y denominador):\n\n- Un constructor `Fraccion(int numerador, int denominador)`.\n- `Fraccion multiplicar(Fraccion otra)`: devuelve una fracción **nueva**, producto de las dos (numerador por numerador y denominador por denominador), sin simplificar.\n- `double valor()`: el resultado de dividir numerador entre denominador.\n- `toString()`: con el formato `numerador/denominador`.\n- `equals(Object)`: dos fracciones son iguales si tienen el mismo numerador y el mismo denominador.\n\nEl `main` lee los cuatro números de dos fracciones.\n\nPara la entrada `1 2 3 4`:\n\n```text\n1/2 * 3/4 = 3/8\n0,375\nfalse\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Fraccion a = new Fraccion(teclado.nextInt(), teclado.nextInt());
        Fraccion b = new Fraccion(teclado.nextInt(), teclado.nextInt());
        Fraccion producto = a.multiplicar(b);

        System.out.println(a + " * " + b + " = " + producto);
        System.out.printf("%.3f%n", producto.valor());
        System.out.println(a.equals(b));
    }
}

// Escribe aquí la clase Fraccion
`,
      hint: 'En `valor`, convierte a `double` antes de dividir: `(double) numerador / denominador`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Fraccion a = new Fraccion(teclado.nextInt(), teclado.nextInt());
        Fraccion b = new Fraccion(teclado.nextInt(), teclado.nextInt());
        Fraccion producto = a.multiplicar(b);

        System.out.println(a + " * " + b + " = " + producto);
        System.out.printf("%.3f%n", producto.valor());
        System.out.println(a.equals(b));
    }
}

class Fraccion {
    private int numerador;
    private int denominador;

    public Fraccion(int numerador, int denominador) {
        this.numerador = numerador;
        this.denominador = denominador;
    }

    public Fraccion multiplicar(Fraccion otra) {
        return new Fraccion(numerador * otra.numerador, denominador * otra.denominador);
    }

    public double valor() {
        return (double) numerador / denominador;
    }

    @Override
    public String toString() {
        return numerador + "/" + denominador;
    }

    @Override
    public boolean equals(Object otro) {
        if (this == otro) {
            return true;
        }
        if (otro == null || getClass() != otro.getClass()) {
            return false;
        }
        Fraccion f = (Fraccion) otro;
        return numerador == f.numerador && denominador == f.denominador;
    }
}
`,
      require: [
        { pattern: 'class\\s+Fraccion\\b', message: 'Define la clase `Fraccion`.' },
        { pattern: 'private\\s+int\\s+\\w+', message: 'Los atributos deben ser `private`.' },
        { pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Define `public boolean equals(Object otro)`.' },
      ],
      tests: [
        { name: 'Ejemplo', stdin: '1 2 3 4\n', expected: '1/2 * 3/4 = 3/8\n0,375\nfalse\n' },
        { name: 'Fracciones iguales', stdin: '2 5 2 5\n', expected: '2/5 * 2/5 = 4/25\n0,160\ntrue\n' },
        { name: 'Mismo valor, distinta fracción', stdin: '1 2 2 4\n', expected: '1/2 * 2/4 = 2/8\n0,250\nfalse\n' },
        { name: 'Con negativos', stdin: '-3 4 1 2\n', expected: '-3/4 * 1/2 = -3/8\n-0,375\nfalse\n' },
      ],
    },
    {
      id: 'exam-prog-ut06-p2',
      type: 'code',
      title: 'El inventario',
      prompt:
        'La clase `Articulo` ya está escrita. Escribe la clase `Inventario`, que guarda artículos en un array **privado**:\n\n- Un constructor `Inventario(int capacidad)`.\n- `boolean anadir(Articulo a)`: lo guarda y devuelve `true`; si no cabe, devuelve `false`.\n- `int unidadesTotales()`: la suma de las unidades de todos los artículos.\n- `double valorTotal()`: la suma de precio × unidades de todos los artículos.\n- `Articulo masCaro()`: el artículo de mayor **precio** (si hay empate, el primero añadido), o `null` si el inventario está vacío.\n\nEl `main` lee cuántos artículos hay y, de cada uno, nombre, precio y unidades. La capacidad del inventario es **4**.\n\nPara la entrada `2 Teclado 30 5 Monitor 150,5 2`:\n\n```text\nUnidades: 7\nValor: 451,00\nMás caro: Monitor\n```\n\nSi el inventario está vacío, la última línea es `Más caro: ninguno`.',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Inventario inventario = new Inventario(4);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            inventario.anadir(new Articulo(teclado.next(), teclado.nextDouble(), teclado.nextInt()));
        }

        System.out.println("Unidades: " + inventario.unidadesTotales());
        System.out.printf("Valor: %.2f%n", inventario.valorTotal());

        Articulo caro = inventario.masCaro();
        if (caro == null) {
            System.out.println("Más caro: ninguno");
        } else {
            System.out.println("Más caro: " + caro.getNombre());
        }
    }
}

class Articulo {
    private String nombre;
    private double precio;
    private int unidades;

    public Articulo(String nombre, double precio, int unidades) {
        this.nombre = nombre;
        this.precio = precio;
        this.unidades = unidades;
    }

    public String getNombre() {
        return nombre;
    }

    public double getPrecio() {
        return precio;
    }

    public int getUnidades() {
        return unidades;
    }
}

// Escribe aquí la clase Inventario
`,
      hint: 'Necesitas un array `Articulo[]` y un contador de posiciones ocupadas. Recorre siempre hasta el contador, no hasta `length`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Inventario inventario = new Inventario(4);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            inventario.anadir(new Articulo(teclado.next(), teclado.nextDouble(), teclado.nextInt()));
        }

        System.out.println("Unidades: " + inventario.unidadesTotales());
        System.out.printf("Valor: %.2f%n", inventario.valorTotal());

        Articulo caro = inventario.masCaro();
        if (caro == null) {
            System.out.println("Más caro: ninguno");
        } else {
            System.out.println("Más caro: " + caro.getNombre());
        }
    }
}

class Articulo {
    private String nombre;
    private double precio;
    private int unidades;

    public Articulo(String nombre, double precio, int unidades) {
        this.nombre = nombre;
        this.precio = precio;
        this.unidades = unidades;
    }

    public String getNombre() {
        return nombre;
    }

    public double getPrecio() {
        return precio;
    }

    public int getUnidades() {
        return unidades;
    }
}

class Inventario {
    private Articulo[] articulos;
    private int cuantos;

    public Inventario(int capacidad) {
        articulos = new Articulo[capacidad];
    }

    public boolean anadir(Articulo a) {
        if (cuantos == articulos.length) {
            return false;
        }
        articulos[cuantos] = a;
        cuantos++;
        return true;
    }

    public int unidadesTotales() {
        int total = 0;
        for (int i = 0; i < cuantos; i++) {
            total += articulos[i].getUnidades();
        }
        return total;
    }

    public double valorTotal() {
        double total = 0;
        for (int i = 0; i < cuantos; i++) {
            total += articulos[i].getPrecio() * articulos[i].getUnidades();
        }
        return total;
    }

    public Articulo masCaro() {
        if (cuantos == 0) {
            return null;
        }
        Articulo caro = articulos[0];
        for (int i = 1; i < cuantos; i++) {
            if (articulos[i].getPrecio() > caro.getPrecio()) {
                caro = articulos[i];
            }
        }
        return caro;
    }
}
`,
      require: [
        { pattern: 'class\\s+Inventario\\b', message: 'Define la clase `Inventario`.' },
        { pattern: 'private\\s+Articulo\\s*\\[\\s*\\]', message: 'Guarda los artículos en un array `private`.' },
      ],
      tests: [
        { name: 'Ejemplo', stdin: '2 Teclado 30 5 Monitor 150,5 2\n', expected: 'Unidades: 7\nValor: 451,00\nMás caro: Monitor\n' },
        { name: 'Inventario vacío', stdin: '0\n', expected: 'Unidades: 0\nValor: 0,00\nMás caro: ninguno\n' },
        { name: 'No cabe el quinto', stdin: '5 A 1 1 B 2 1 C 3 1 D 4 1 E 100 10\n', expected: 'Unidades: 4\nValor: 10,00\nMás caro: D\n' },
        { name: 'Empate de precio', stdin: '3 Uno 9,5 1 Dos 9,5 2 Tres 1 3\n', expected: 'Unidades: 6\nValor: 31,50\nMás caro: Uno\n' },
      ],
    },
  ],
};
