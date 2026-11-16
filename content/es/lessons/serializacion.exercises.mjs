import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'serial-1',
    type: 'code',
    title: 'Permiso para guardar',
    prompt:
      'El programa intenta guardar un `Producto` en un fichero y falla con `NotSerializableException`. Arregla la clase para que se pueda serializar. El resto ya funciona.\n\nPara la entrada `teclado 30`:\n\n```text\nRecuperado: teclado (30,00 €)\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Producto p = new Producto(teclado.next(), teclado.nextDouble());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("producto.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("producto.dat"))) {
            System.out.println("Recuperado: " + in.readObject());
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
        return String.format("%s (%.2f €)", nombre, precio);
    }
}
`,
    hint: '`class Producto implements Serializable`.',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Producto p = new Producto(teclado.next(), teclado.nextDouble());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("producto.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("producto.dat"))) {
            System.out.println("Recuperado: " + in.readObject());
        }
    }
}

class Producto implements Serializable {
    private String nombre;
    private double precio;

    Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        return String.format("%s (%.2f €)", nombre, precio);
    }
}
`,
    require: [{ pattern: 'class\\s+Producto\\s+implements\\s+Serializable', message: '`Producto` debe implementar `Serializable`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'teclado 30\n', expected: 'Recuperado: teclado (30,00 €)\n' },
      { name: 'Otro', stdin: 'cable 4,5\n', expected: 'Recuperado: cable (4,50 €)\n' },
    ],
  },
  {
    id: 'serial-2',
    type: 'code',
    title: 'Guardar la agenda entera',
    prompt:
      'Completa los métodos `guardar` y `cargar`: el primero escribe la lista de contactos completa en el fichero con **un solo** `writeObject`; el segundo la lee con `readObject` y la devuelve. `Contacto` es un record serializable.\n\nPara la entrada `Ada 600111222 Alan 600333444`:\n\n```text\n2 contactos recuperados\nAda: 600111222\nAlan: 600333444\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        List<Contacto> agenda = new ArrayList<>();
        while (teclado.hasNext()) {
            agenda.add(new Contacto(teclado.next(), teclado.next()));
        }

        guardar(agenda, "agenda.dat");
        List<Contacto> recuperada = cargar("agenda.dat");

        System.out.println(recuperada.size() + " contactos recuperados");
        for (Contacto c : recuperada) {
            System.out.println(c.nombre() + ": " + c.telefono());
        }
    }

    static void guardar(List<Contacto> agenda, String fichero) throws IOException {
        // Completa
    }

    @SuppressWarnings("unchecked")
    static List<Contacto> cargar(String fichero) throws IOException, ClassNotFoundException {
        // Completa
        return new ArrayList<>();
    }
}

record Contacto(String nombre, String telefono) implements Serializable { }
`,
    hint: 'En `guardar`: `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(fichero))) { out.writeObject(agenda); }`. En `cargar`: `return (List<Contacto>) in.readObject();`.',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        List<Contacto> agenda = new ArrayList<>();
        while (teclado.hasNext()) {
            agenda.add(new Contacto(teclado.next(), teclado.next()));
        }

        guardar(agenda, "agenda.dat");
        List<Contacto> recuperada = cargar("agenda.dat");

        System.out.println(recuperada.size() + " contactos recuperados");
        for (Contacto c : recuperada) {
            System.out.println(c.nombre() + ": " + c.telefono());
        }
    }

    static void guardar(List<Contacto> agenda, String fichero) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(fichero))) {
            out.writeObject(agenda);
        }
    }

    @SuppressWarnings("unchecked")
    static List<Contacto> cargar(String fichero) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(fichero))) {
            return (List<Contacto>) in.readObject();
        }
    }
}

record Contacto(String nombre, String telefono) implements Serializable { }
`,
    require: [
      { pattern: '\\.\\s*writeObject\\s*\\(', message: 'Guarda la lista con `writeObject`.' },
      { pattern: '\\.\\s*readObject\\s*\\(', message: 'Recupérala con `readObject`.' },
    ],
    tests: [
      { name: 'Ejemplo', stdin: 'Ada 600111222 Alan 600333444\n', expected: '2 contactos recuperados\nAda: 600111222\nAlan: 600333444\n' },
      { name: 'Vacía', stdin: '\n', expected: '0 contactos recuperados\n' },
    ],
  },
  {
    id: 'serial-3',
    type: 'code',
    title: 'Lo que no se guarda',
    prompt:
      'La clase `Sesion` guarda el usuario, la hora de inicio y un **token** temporal que no debe guardarse nunca en disco. Márcalo para que no se serialice. El programa guarda una sesión, la recupera y muestra sus datos.\n\nPara la entrada `ada 9 abc123`:\n\n```text\nada desde las 9, token: null\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Sesion s = new Sesion(teclado.next(), teclado.nextInt(), teclado.next());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("sesion.dat"))) {
            out.writeObject(s);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("sesion.dat"))) {
            System.out.println(in.readObject());
        }
    }
}

class Sesion implements Serializable {
    private String usuario;
    private int hora;
    private String token;

    Sesion(String usuario, int hora, String token) {
        this.usuario = usuario;
        this.hora = hora;
        this.token = token;
    }

    @Override
    public String toString() {
        return usuario + " desde las " + hora + ", token: " + token;
    }
}
`,
    hint: '`private transient String token;`',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Sesion s = new Sesion(teclado.next(), teclado.nextInt(), teclado.next());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("sesion.dat"))) {
            out.writeObject(s);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("sesion.dat"))) {
            System.out.println(in.readObject());
        }
    }
}

class Sesion implements Serializable {
    private String usuario;
    private int hora;
    private transient String token;

    Sesion(String usuario, int hora, String token) {
        this.usuario = usuario;
        this.hora = hora;
        this.token = token;
    }

    @Override
    public String toString() {
        return usuario + " desde las " + hora + ", token: " + token;
    }
}
`,
    require: [{ pattern: 'transient\\s+String\\s+token', message: 'Marca `token` como `transient`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'ada 9 abc123\n', expected: 'ada desde las 9, token: null\n' },
      { name: 'Otra', stdin: 'alan 17 zz\n', expected: 'alan desde las 17, token: null\n' },
    ],
  },
  {
    id: 'serial-4',
    type: 'quiz',
    title: 'Qué hay que implementar',
    prompt: '¿Qué métodos obliga a implementar la interfaz `Serializable`?',
    options: ['`writeObject` y `readObject`', '`serialize()`', 'Ninguno: es una interfaz marcadora', '`toString`'],
    answer: 2,
    explanation: '`Serializable` no tiene métodos: solo indica que los objetos de la clase pueden serializarse.',
  },
  {
    id: 'serial-5',
    type: 'quiz',
    title: 'Un objeto dentro de otro',
    prompt: '`Pedido` implementa `Serializable` y tiene un atributo `Cliente`, que **no** lo implementa. ¿Qué pasa al hacer `writeObject(pedido)`?',
    options: [
      'Se guarda el pedido sin el cliente',
      'Se lanza `NotSerializableException`',
      'Se guarda todo: basta con que el objeto principal sea serializable',
      'No compila',
    ],
    answer: 1,
    explanation: 'Se serializa el grafo completo, y todos sus objetos deben ser serializables (salvo los atributos `transient`).',
  },
  {
    id: 'serial-6',
    type: 'quiz',
    title: 'Un riesgo de seguridad',
    prompt: '¿Por qué no se deben deserializar con `readObject` ficheros que vienen de fuentes desconocidas?',
    options: [
      'Porque son más lentos',
      'Porque un fichero manipulado puede provocar la ejecución de código malicioso',
      'Porque ocupan demasiada memoria',
      'Porque Java no lo permite',
    ],
    answer: 1,
    explanation: 'La deserialización insegura es una vulnerabilidad clásica. Para intercambiar datos se prefieren formatos como JSON o XML.',
  },
];
