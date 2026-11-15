import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'composicion-1',
    type: 'code',
    title: 'Un libro tiene un autor',
    prompt:
      'La clase `Autor` ya está escrita. Completa la clase `Libro`: debe tener un atributo privado de tipo `Autor`, guardarlo en el constructor y ofrecer el getter `getAutor()`.\n\n```text\nMomo\nMichael Ende\nAlemania\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Autor ende = new Autor("Michael Ende", "Alemania");
        Libro libro = new Libro("Momo", ende);

        System.out.println(libro.getTitulo());
        System.out.println(libro.getAutor().getNombre());
        System.out.println(libro.getAutor().getPais());
    }
}

class Autor {
    private String nombre;
    private String pais;

    public Autor(String nombre, String pais) {
        this.nombre = nombre;
        this.pais = pais;
    }

    public String getNombre() {
        return nombre;
    }

    public String getPais() {
        return pais;
    }
}

class Libro {
    private String titulo;

    public Libro(String titulo) {
        this.titulo = titulo;
    }

    public String getTitulo() {
        return titulo;
    }
}
`,
    hint: 'Añade `private Autor autor;`, un segundo parámetro `Autor autor` en el constructor y `public Autor getAutor() { return autor; }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Autor ende = new Autor("Michael Ende", "Alemania");
        Libro libro = new Libro("Momo", ende);

        System.out.println(libro.getTitulo());
        System.out.println(libro.getAutor().getNombre());
        System.out.println(libro.getAutor().getPais());
    }
}

class Autor {
    private String nombre;
    private String pais;

    public Autor(String nombre, String pais) {
        this.nombre = nombre;
        this.pais = pais;
    }

    public String getNombre() {
        return nombre;
    }

    public String getPais() {
        return pais;
    }
}

class Libro {
    private String titulo;
    private Autor autor;

    public Libro(String titulo, Autor autor) {
        this.titulo = titulo;
        this.autor = autor;
    }

    public String getTitulo() {
        return titulo;
    }

    public Autor getAutor() {
        return autor;
    }
}
`,
    require: [{ pattern: 'private\\s+Autor\\s+\\w+', message: 'Añade a `Libro` un atributo privado de tipo `Autor`.' }],
    tests: [{ name: 'El libro conoce a su autor', expected: 'Momo\nMichael Ende\nAlemania\n' }],
  },
  {
    id: 'composicion-2',
    type: 'code',
    title: 'Un segmento entre dos puntos',
    prompt:
      'Escribe la clase `Segmento`, formada por dos objetos `Punto` (`inicio` y `fin`), con:\n\n- Un constructor `Segmento(Punto inicio, Punto fin)`.\n- Un método `double longitud()`: la distancia entre los dos puntos, √((x₂−x₁)² + (y₂−y₁)²).\n- Un `toString()` que devuelva los dos puntos separados por ` -> `.\n\nEl `main` lee las cuatro coordenadas.\n\nPara la entrada `0 0 3 4`:\n\n```text\n(0, 0) -> (3, 4)\n5,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Punto a = new Punto(teclado.nextInt(), teclado.nextInt());
        Punto b = new Punto(teclado.nextInt(), teclado.nextInt());
        Segmento s = new Segmento(a, b);

        System.out.println(s);
        System.out.printf("%.2f%n", s.longitud());
    }
}

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

// Escribe aquí la clase Segmento
`,
    hint: 'En `longitud`: `int dx = fin.getX() - inicio.getX();` (igual con `dy`) y `return Math.sqrt(dx * dx + dy * dy);`. En `toString`: `return inicio + " -> " + fin;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Punto a = new Punto(teclado.nextInt(), teclado.nextInt());
        Punto b = new Punto(teclado.nextInt(), teclado.nextInt());
        Segmento s = new Segmento(a, b);

        System.out.println(s);
        System.out.printf("%.2f%n", s.longitud());
    }
}

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

class Segmento {
    private Punto inicio;
    private Punto fin;

    public Segmento(Punto inicio, Punto fin) {
        this.inicio = inicio;
        this.fin = fin;
    }

    public double longitud() {
        int dx = fin.getX() - inicio.getX();
        int dy = fin.getY() - inicio.getY();
        return Math.sqrt(dx * dx + dy * dy);
    }

    @Override
    public String toString() {
        return inicio + " -> " + fin;
    }
}
`,
    require: [{ pattern: 'class\\s+Segmento\\b', message: 'Define la clase `Segmento`.' }],
    tests: [
      { name: 'Triángulo 3-4-5', stdin: '0 0 3 4\n', expected: '(0, 0) -> (3, 4)\n5,00\n' },
      { name: 'Horizontal', stdin: '2 1 9 1\n', expected: '(2, 1) -> (9, 1)\n7,00\n' },
      { name: 'Con negativos', stdin: '-1 -1 1 1\n', expected: '(-1, -1) -> (1, 1)\n2,83\n' },
      { name: 'Mismo punto', stdin: '5 5 5 5\n', expected: '(5, 5) -> (5, 5)\n0,00\n' },
    ],
  },
  {
    id: 'composicion-3',
    type: 'code',
    title: 'El carrito de la compra',
    prompt:
      'Completa la clase `Carrito`, que guarda productos en un array:\n\n- `boolean anadir(Producto p)`: lo guarda en la primera posición libre y devuelve `true`; si el carrito está lleno, devuelve `false`.\n- `double total()`: la suma de los precios de los productos añadidos.\n\nEl `main` lee cuántos productos hay y, de cada uno, su nombre y su precio. El carrito tiene capacidad para **3**.\n\nPara la entrada `2 Pan 1,5 Queso 4`:\n\n```text\ntrue\ntrue\nTotal: 5,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Carrito carrito = new Carrito(3);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Producto p = new Producto(teclado.next(), teclado.nextDouble());
            System.out.println(carrito.anadir(p));
        }
        System.out.printf("Total: %.2f%n", carrito.total());
    }
}

class Producto {
    private String nombre;
    private double precio;

    public Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public double getPrecio() {
        return precio;
    }
}

class Carrito {
    private Producto[] productos;
    private int cuantos;

    public Carrito(int capacidad) {
        productos = new Producto[capacidad];
    }

    public boolean anadir(Producto p) {
        // Completa
        return false;
    }

    public double total() {
        // Completa
        return 0;
    }
}
`,
    hint: 'En `anadir`: si `cuantos == productos.length`, devuelve `false`; si no, `productos[cuantos] = p; cuantos++;`. En `total`, recorre solo hasta `cuantos`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Carrito carrito = new Carrito(3);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Producto p = new Producto(teclado.next(), teclado.nextDouble());
            System.out.println(carrito.anadir(p));
        }
        System.out.printf("Total: %.2f%n", carrito.total());
    }
}

class Producto {
    private String nombre;
    private double precio;

    public Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public double getPrecio() {
        return precio;
    }
}

class Carrito {
    private Producto[] productos;
    private int cuantos;

    public Carrito(int capacidad) {
        productos = new Producto[capacidad];
    }

    public boolean anadir(Producto p) {
        if (cuantos == productos.length) {
            return false;
        }
        productos[cuantos] = p;
        cuantos++;
        return true;
    }

    public double total() {
        double suma = 0;
        for (int i = 0; i < cuantos; i++) {
            suma += productos[i].getPrecio();
        }
        return suma;
    }
}
`,
    tests: [
      { name: 'Dos productos', stdin: '2 Pan 1,5 Queso 4\n', expected: 'true\ntrue\nTotal: 5,50\n' },
      { name: 'Carrito lleno', stdin: '4 A 1 B 2 C 3 D 10\n', expected: 'true\ntrue\ntrue\nfalse\nTotal: 6,00\n' },
      { name: 'Carrito vacío', stdin: '0\n', expected: 'Total: 0,00\n' },
      { name: 'Justo la capacidad', stdin: '3 A 0,25 B 0,25 C 0,5\n', expected: 'true\ntrue\ntrue\nTotal: 1,00\n' },
    ],
  },
  {
    id: 'composicion-4',
    type: 'code',
    title: 'La mejor nota del grupo',
    prompt:
      'Añade a la clase `Grupo` el método `Alumno mejor()`, que devuelve el alumno con la **nota más alta** (si hay empate, el primero que se añadió). El grupo tiene al menos un alumno.\n\nEl `main` lee cuántos alumnos hay y, de cada uno, su nombre y su nota.\n\nPara la entrada `3 Ada 8,5 Alan 9,25 Grace 7`:\n\n```text\nAlan: 9,25\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Grupo grupo = new Grupo(n);

        for (int i = 0; i < n; i++) {
            grupo.anadir(new Alumno(teclado.next(), teclado.nextDouble()));
        }

        Alumno m = grupo.mejor();
        System.out.printf("%s: %.2f%n", m.getNombre(), m.getNota());
    }
}

class Alumno {
    private String nombre;
    private double nota;

    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    public String getNombre() {
        return nombre;
    }

    public double getNota() {
        return nota;
    }
}

class Grupo {
    private Alumno[] alumnos;
    private int cuantos;

    public Grupo(int capacidad) {
        alumnos = new Alumno[capacidad];
    }

    public void anadir(Alumno a) {
        alumnos[cuantos] = a;
        cuantos++;
    }

    // Añade aquí el método mejor

}
`,
    hint: 'Empieza con `Alumno mejor = alumnos[0];` y recorre el resto: si `alumnos[i].getNota() > mejor.getNota()`, ese pasa a ser el mejor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Grupo grupo = new Grupo(n);

        for (int i = 0; i < n; i++) {
            grupo.anadir(new Alumno(teclado.next(), teclado.nextDouble()));
        }

        Alumno m = grupo.mejor();
        System.out.printf("%s: %.2f%n", m.getNombre(), m.getNota());
    }
}

class Alumno {
    private String nombre;
    private double nota;

    public Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    public String getNombre() {
        return nombre;
    }

    public double getNota() {
        return nota;
    }
}

class Grupo {
    private Alumno[] alumnos;
    private int cuantos;

    public Grupo(int capacidad) {
        alumnos = new Alumno[capacidad];
    }

    public void anadir(Alumno a) {
        alumnos[cuantos] = a;
        cuantos++;
    }

    public Alumno mejor() {
        Alumno mejor = alumnos[0];
        for (int i = 1; i < cuantos; i++) {
            if (alumnos[i].getNota() > mejor.getNota()) {
                mejor = alumnos[i];
            }
        }
        return mejor;
    }
}
`,
    require: [{ pattern: 'Alumno\\s+mejor\\s*\\(\\s*\\)', message: 'Define el método `Alumno mejor()`.' }],
    tests: [
      { name: 'El mejor está en medio', stdin: '3 Ada 8,5 Alan 9,25 Grace 7\n', expected: 'Alan: 9,25\n' },
      { name: 'Un solo alumno', stdin: '1 Linus 6\n', expected: 'Linus: 6,00\n' },
      { name: 'Empate: gana el primero', stdin: '3 Ada 9 Alan 9 Grace 5\n', expected: 'Ada: 9,00\n' },
      { name: 'El mejor es el último', stdin: '4 A 1 B 2 C 3 D 10\n', expected: 'D: 10,00\n' },
    ],
  },
  {
    id: 'composicion-5',
    type: 'quiz',
    title: 'Composición o agregación',
    prompt: 'Una clase `Factura` hace `this.lineas = new LineaFactura[20];` y crea ella misma cada `LineaFactura` dentro de sus métodos. Las líneas no tienen sentido fuera de su factura. ¿Qué relación es?',
    options: ['Agregación', 'Composición', 'Herencia', 'Ninguna: son clases independientes'],
    answer: 1,
    explanation: 'El todo crea sus partes y estas no existen por su cuenta: es composición.',
  },
  {
    id: 'composicion-6',
    type: 'quiz',
    title: 'Referencias compartidas',
    prompt: '¿Qué imprime este código? (`Punto` tiene `getX()` y `setX(int)`, y `Circulo` guarda el punto recibido sin copiarlo.)\n\n```java\nPunto centro = new Punto(0, 0);\nCirculo a = new Circulo(centro, 5);\nCirculo b = new Circulo(centro, 9);\na.getCentro().setX(7);\nSystem.out.println(b.getCentro().getX());\n```',
    options: ['`0`', '`7`', '`9`', 'Lanza una excepción'],
    answer: 1,
    explanation: 'Los dos círculos guardan una referencia al mismo `Punto`: al moverlo a través de `a`, también cambia para `b`.',
  },
];
