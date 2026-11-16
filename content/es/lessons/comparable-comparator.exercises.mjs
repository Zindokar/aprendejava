import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ordenar-1',
    type: 'code',
    title: 'El orden natural de un producto',
    prompt:
      'Haz que `Producto` implemente **`Comparable<Producto>`** de modo que su orden natural sea por **precio, de menor a mayor**. El `main` ya ordena la lista con `Collections.sort`.\n\nPara la entrada `3 teclado 30 cable 4,5 monitor 150`:\n\n```text\ncable 4,50\nteclado 30,00\nmonitor 150,00\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Producto> productos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            productos.add(new Producto(teclado.next(), teclado.nextDouble()));
        }

        Collections.sort(productos);
        for (Producto p : productos) {
            System.out.println(p);
        }
    }
}

class Producto {
    private String nombre;
    private double precio;

    Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        return String.format("%s %.2f", nombre, precio);
    }
}
`,
    hint: '`class Producto implements Comparable<Producto>` y `public int compareTo(Producto otro) { return Double.compare(precio, otro.precio); }`',
    solution: java`
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Producto> productos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            productos.add(new Producto(teclado.next(), teclado.nextDouble()));
        }

        Collections.sort(productos);
        for (Producto p : productos) {
            System.out.println(p);
        }
    }
}

class Producto implements Comparable<Producto> {
    private String nombre;
    private double precio;

    Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public int compareTo(Producto otro) {
        return Double.compare(precio, otro.precio);
    }

    @Override
    public String toString() {
        return String.format("%s %.2f", nombre, precio);
    }
}
`,
    require: [
      { pattern: 'implements\\s+Comparable\\s*<\\s*Producto\\s*>', message: '`Producto` debe implementar `Comparable<Producto>`.' },
      { pattern: 'int\\s+compareTo\\s*\\(\\s*Producto\\s+\\w+\\s*\\)', message: 'Implementa `compareTo(Producto otro)`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: '3 teclado 30 cable 4,5 monitor 150\n', expected: 'cable 4,50\nteclado 30,00\nmonitor 150,00\n' },
      { name: 'Ya ordenados', stdin: '2 a 1 b 2\n', expected: 'a 1,00\nb 2,00\n' },
      { name: 'Decimales cercanos', stdin: '3 x 0,3 y 0,1 z 0,2\n', expected: 'y 0,10\nz 0,20\nx 0,30\n' },
    ],
  },
  {
    id: 'ordenar-2',
    type: 'code',
    title: 'El ranking',
    prompt:
      'Ordena la lista de jugadores con un **`Comparator`** (una lambda o `Comparator.comparing...`) por **puntos de mayor a menor**; si empatan, por **nombre** alfabéticamente. Muestra la posición, el nombre y los puntos.\n\nPara la entrada `4 Ada 120 Alan 95 Grace 120 Linus 200`:\n\n```text\n1. Linus 200\n2. Ada 120\n3. Grace 120\n4. Alan 95\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Jugador> jugadores = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            jugadores.add(new Jugador(teclado.next(), teclado.nextInt()));
        }

        // Ordena la lista

        for (int i = 0; i < jugadores.size(); i++) {
            Jugador j = jugadores.get(i);
            System.out.println((i + 1) + ". " + j.getNombre() + " " + j.getPuntos());
        }
    }
}

class Jugador {
    private String nombre;
    private int puntos;

    Jugador(String nombre, int puntos) {
        this.nombre = nombre;
        this.puntos = puntos;
    }

    String getNombre() { return nombre; }
    int getPuntos() { return puntos; }
}
`,
    hint: '`jugadores.sort(Comparator.comparingInt(Jugador::getPuntos).reversed().thenComparing(Jugador::getNombre));`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Jugador> jugadores = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            jugadores.add(new Jugador(teclado.next(), teclado.nextInt()));
        }

        jugadores.sort(Comparator.comparingInt(Jugador::getPuntos).reversed()
                .thenComparing(Jugador::getNombre));

        for (int i = 0; i < jugadores.size(); i++) {
            Jugador j = jugadores.get(i);
            System.out.println((i + 1) + ". " + j.getNombre() + " " + j.getPuntos());
        }
    }
}

class Jugador {
    private String nombre;
    private int puntos;

    Jugador(String nombre, int puntos) {
        this.nombre = nombre;
        this.puntos = puntos;
    }

    String getNombre() { return nombre; }
    int getPuntos() { return puntos; }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '4 Ada 120 Alan 95 Grace 120 Linus 200\n', expected: '1. Linus 200\n2. Ada 120\n3. Grace 120\n4. Alan 95\n' },
      { name: 'Todos empatados', stdin: '3 Zoe 10 Ana 10 Mia 10\n', expected: '1. Ana 10\n2. Mia 10\n3. Zoe 10\n' },
      { name: 'Uno', stdin: '1 Solo 0\n', expected: '1. Solo 0\n' },
    ],
  },
  {
    id: 'ordenar-3',
    type: 'code',
    title: 'Palabras por longitud',
    prompt:
      'Lee una frase y ordena sus palabras por **longitud, de más corta a más larga**; a igual longitud, en orden **alfabético**. Muestra la lista.\n\nPara la entrada `java es un lenguaje de programación muy usado`:\n\n```text\n[de, es, un, muy, java, usado, lenguaje, programación]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palabras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        // Ordena

        System.out.println(palabras);
    }
}
`,
    hint: '`palabras.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palabras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        palabras.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));

        System.out.println(palabras);
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'java es un lenguaje de programación muy usado\n', expected: '[de, es, un, muy, java, usado, lenguaje, programación]\n' },
      { name: 'Misma longitud', stdin: 'sol mar ola\n', expected: '[mar, ola, sol]\n' },
    ],
  },
  {
    id: 'ordenar-4',
    type: 'code',
    title: 'Un TreeSet de objetos propios',
    prompt:
      'El `main` guarda fechas en un `TreeSet`, que necesita saber compararlas. Haz que el **record** `Fecha` implemente `Comparable<Fecha>`: primero por año, después por mes y después por día. Las fechas repetidas solo deben aparecer una vez.\n\nPara la entrada `4 15/3/2025 1/12/2024 15/3/2025 2/3/2025`:\n\n```text\n1/12/2024\n2/3/2025\n15/3/2025\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        TreeSet<Fecha> fechas = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            String[] p = teclado.next().split("/");
            fechas.add(new Fecha(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2])));
        }
        for (Fecha f : fechas) {
            System.out.println(f.dia() + "/" + f.mes() + "/" + f.anio());
        }
    }
}

record Fecha(int dia, int mes, int anio) {
}
`,
    hint: 'En `compareTo`: si los años son distintos, `return Integer.compare(anio, otra.anio);`; si no, compara meses; si tampoco, días.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        TreeSet<Fecha> fechas = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            String[] p = teclado.next().split("/");
            fechas.add(new Fecha(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2])));
        }
        for (Fecha f : fechas) {
            System.out.println(f.dia() + "/" + f.mes() + "/" + f.anio());
        }
    }
}

record Fecha(int dia, int mes, int anio) implements Comparable<Fecha> {
    @Override
    public int compareTo(Fecha otra) {
        if (anio != otra.anio) {
            return Integer.compare(anio, otra.anio);
        }
        if (mes != otra.mes) {
            return Integer.compare(mes, otra.mes);
        }
        return Integer.compare(dia, otra.dia);
    }
}
`,
    require: [{ pattern: 'implements\\s+Comparable\\s*<\\s*Fecha\\s*>', message: '`Fecha` debe implementar `Comparable<Fecha>`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 15/3/2025 1/12/2024 15/3/2025 2/3/2025\n', expected: '1/12/2024\n2/3/2025\n15/3/2025\n' },
      { name: 'Mismo año y mes', stdin: '3 30/1/2020 1/1/2020 15/1/2020\n', expected: '1/1/2020\n15/1/2020\n30/1/2020\n' },
    ],
  },
  {
    id: 'ordenar-5',
    type: 'quiz',
    title: 'El resultado de compareTo',
    prompt: 'Si `a.compareTo(b)` devuelve un número **negativo**, ¿qué significa?',
    options: ['Que `a` va antes que `b`', 'Que `a` va después que `b`', 'Que son iguales', 'Que ha habido un error'],
    answer: 0,
    explanation: 'Negativo: `a` antes; cero: equivalentes; positivo: `a` después.',
  },
  {
    id: 'ordenar-6',
    type: 'quiz',
    title: 'Comparable o Comparator',
    prompt: 'Necesitas ordenar una lista de objetos `String` por su longitud. ¿Qué haces?',
    options: [
      'Modificar la clase `String` para que implemente otro `compareTo`',
      'Usar un `Comparator`, por ejemplo `Comparator.comparingInt(String::length)`',
      'No se puede: los `String` solo se ordenan alfabéticamente',
      'Convertirlos a `int` antes de ordenar',
    ],
    answer: 1,
    explanation: 'El orden natural de `String` es alfabético y la clase no es tuya. Para cualquier otro orden se usa un `Comparator`.',
  },
];
