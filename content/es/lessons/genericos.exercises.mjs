import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'genericos-1',
    type: 'code',
    title: 'Una caja para cualquier cosa',
    prompt:
      'Escribe la clase genérica `Caja<T>` con:\n\n- Un atributo privado de tipo `T`.\n- `void guardar(T cosa)`.\n- `T sacar()`: devuelve lo que hay y deja la caja vacía (a `null`).\n- `boolean estaVacia()`.\n\n```text\ntrue\nfalse\nlibro\ntrue\n42\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Caja<String> c = new Caja<>();
        System.out.println(c.estaVacia());
        c.guardar("libro");
        System.out.println(c.estaVacia());
        System.out.println(c.sacar());
        System.out.println(c.estaVacia());

        Caja<Integer> n = new Caja<>();
        n.guardar(41);
        System.out.println(n.sacar() + 1);
    }
}

// Escribe aquí la clase Caja<T>
`,
    hint: 'En `sacar`: guarda el contenido en una variable local `T cosa = contenido;`, pon `contenido = null;` y devuelve `cosa`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Caja<String> c = new Caja<>();
        System.out.println(c.estaVacia());
        c.guardar("libro");
        System.out.println(c.estaVacia());
        System.out.println(c.sacar());
        System.out.println(c.estaVacia());

        Caja<Integer> n = new Caja<>();
        n.guardar(41);
        System.out.println(n.sacar() + 1);
    }
}

class Caja<T> {
    private T contenido;

    void guardar(T cosa) {
        contenido = cosa;
    }

    T sacar() {
        T cosa = contenido;
        contenido = null;
        return cosa;
    }

    boolean estaVacia() {
        return contenido == null;
    }
}
`,
    require: [{ pattern: 'class\\s+Caja\\s*<\\s*T\\s*>', message: 'Declara la clase genérica `Caja<T>`.' }],
    tests: [{ name: 'Funciona con textos y números', expected: 'true\nfalse\nlibro\ntrue\n42\n' }],
  },
  {
    id: 'genericos-2',
    type: 'code',
    title: 'Contar apariciones de lo que sea',
    prompt:
      'Escribe el método genérico estático `<T> int contar(T[] datos, T buscado)`, que devuelve cuántas veces aparece `buscado` en el array. Compara con `equals`.\n\nEl `main` lo usa con textos y con números. Lee una frase y una palabra a buscar.\n\nPara la entrada:\n\n```text\nel perro y el gato y el loro\nel\n```\n\nLa salida es:\n\n```text\n3\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");
        String buscada = teclado.nextLine();

        System.out.println(contar(palabras, buscada));

        Integer[] numeros = { 1, 5, 2, 5, 3 };
        System.out.println(contar(numeros, 5));
    }

    // Escribe aquí el método contar

}
`,
    hint: '`static <T> int contar(T[] datos, T buscado) { int n = 0; for (T d : datos) { if (d.equals(buscado)) n++; } return n; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palabras = teclado.nextLine().split(" ");
        String buscada = teclado.nextLine();

        System.out.println(contar(palabras, buscada));

        Integer[] numeros = { 1, 5, 2, 5, 3 };
        System.out.println(contar(numeros, 5));
    }

    static <T> int contar(T[] datos, T buscado) {
        int n = 0;
        for (T d : datos) {
            if (d.equals(buscado)) {
                n++;
            }
        }
        return n;
    }
}
`,
    require: [{ pattern: 'static\\s+<\\s*T\\s*>\\s+int\\s+contar\\s*\\(', message: 'Declara el método genérico `static <T> int contar(...)`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'el perro y el gato y el loro\nel\n', expected: '3\n2\n' },
      { name: 'No aparece', stdin: 'uno dos tres\ncuatro\n', expected: '0\n2\n' },
    ],
  },
  {
    id: 'genericos-3',
    type: 'code',
    title: 'El mayor de una lista',
    prompt:
      'Escribe el método genérico estático `<T extends Comparable<T>> T maximo(List<T> lista)`, que devuelve el elemento mayor de la lista usando `compareTo`. La lista no estará vacía.\n\nEl `main` lee números y palabras.\n\nPara la entrada:\n\n```text\n3 17 -2 9\npera manzana uva kiwi\n```\n\nLa salida es:\n\n```text\n17\nuva\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }
        List<String> palabras = List.of(teclado.nextLine().split(" "));

        System.out.println(maximo(numeros));
        System.out.println(maximo(palabras));
    }

    // Escribe aquí el método maximo

}
`,
    hint: 'Empieza con `T mayor = lista.get(0);` y recorre la lista: si `x.compareTo(mayor) > 0`, `mayor = x`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }
        List<String> palabras = List.of(teclado.nextLine().split(" "));

        System.out.println(maximo(numeros));
        System.out.println(maximo(palabras));
    }

    static <T extends Comparable<T>> T maximo(List<T> lista) {
        T mayor = lista.get(0);
        for (T x : lista) {
            if (x.compareTo(mayor) > 0) {
                mayor = x;
            }
        }
        return mayor;
    }
}
`,
    require: [{ pattern: '<\\s*T\\s+extends\\s+Comparable\\s*<\\s*T\\s*>\\s*>', message: 'Acota el tipo: `<T extends Comparable<T>>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '3 17 -2 9\npera manzana uva kiwi\n', expected: '17\nuva\n' },
      { name: 'Un elemento', stdin: '-5\nsolo\n', expected: '-5\nsolo\n' },
      { name: 'Mayúsculas antes', stdin: '1 1\nzeta Alfa\n', expected: '1\nzeta\n' },
    ],
  },
  {
    id: 'genericos-4',
    type: 'code',
    title: 'Un par de valores',
    prompt:
      'Escribe la clase genérica `Par<A, B>`, inmutable, con un constructor, los getters `getPrimero()` y `getSegundo()` y un `toString()` con el formato `primero = segundo`. Después completa el método `invertir`, que recibe un `Par<A, B>` y devuelve un `Par<B, A>` con los valores intercambiados.\n\n```text\nAda = 36\n36 = Ada\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Par<String, Integer> p = new Par<>("Ada", 36);
        Par<Integer, String> q = invertir(p);

        System.out.println(p);
        System.out.println(q);
    }

    static <A, B> Par<B, A> invertir(Par<A, B> par) {
        // Completa
        return null;
    }
}

// Escribe aquí la clase Par<A, B>
`,
    hint: '`return new Par<>(par.getSegundo(), par.getPrimero());`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Par<String, Integer> p = new Par<>("Ada", 36);
        Par<Integer, String> q = invertir(p);

        System.out.println(p);
        System.out.println(q);
    }

    static <A, B> Par<B, A> invertir(Par<A, B> par) {
        return new Par<>(par.getSegundo(), par.getPrimero());
    }
}

class Par<A, B> {
    private final A primero;
    private final B segundo;

    Par(A primero, B segundo) {
        this.primero = primero;
        this.segundo = segundo;
    }

    A getPrimero() {
        return primero;
    }

    B getSegundo() {
        return segundo;
    }

    @Override
    public String toString() {
        return primero + " = " + segundo;
    }
}
`,
    require: [{ pattern: 'class\\s+Par\\s*<\\s*A\\s*,\\s*B\\s*>', message: 'Declara la clase genérica `Par<A, B>`.' }],
    tests: [{ name: 'Par e invertido', expected: 'Ada = 36\n36 = Ada\n' }],
  },
  {
    id: 'genericos-5',
    type: 'quiz',
    title: 'La ventaja',
    prompt: '¿Cuál es la principal ventaja de usar `ArrayList<String>` en lugar de un `ArrayList` sin tipo?',
    options: [
      'Que la lista ocupa menos memoria',
      'Que el compilador impide meter algo que no sea un `String` y no hacen falta casts al sacar',
      'Que la lista se ordena sola',
      'Que permite guardar tipos primitivos',
    ],
    answer: 1,
    explanation: 'Los errores de tipo se detectan al compilar en lugar de convertirse en `ClassCastException` al ejecutar.',
  },
  {
    id: 'genericos-6',
    type: 'quiz',
    title: 'Tipos acotados',
    prompt: 'Dado `static <T extends Number> double doble(T x) { return x.doubleValue() * 2; }`, ¿qué llamada **no** compila?',
    options: ['`doble(5)`', '`doble(2.5)`', '`doble("3")`', '`doble(7L)`'],
    answer: 2,
    explanation: '`T` debe ser `Number` o una subclase. `Integer`, `Double` y `Long` lo son; `String` no.',
  },
];
