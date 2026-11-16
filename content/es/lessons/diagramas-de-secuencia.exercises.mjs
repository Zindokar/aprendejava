import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'secuencia-1',
    type: 'code',
    title: 'Implementar un diagrama de secuencia',
    prompt:
      'Implementa los métodos para que el programa siga **exactamente** este diagrama de secuencia (cada método imprime el mensaje que **envía**, con el formato `Origen -> Destino: metodo`, justo antes de hacer la llamada):\n\n```plantuml\n@startuml\nparticipant Tienda\nparticipant Almacen\nparticipant Pasarela\nTienda -> Almacen : hayStock(producto)\nAlmacen --> Tienda : boolean\nalt hay stock\n    Tienda -> Pasarela : cobrar(importe)\n    Pasarela --> Tienda : boolean\n    opt cobro aceptado\n        Tienda -> Almacen : reservar(producto)\n    end\nend\n@enduml\n```\n\n`Tienda.comprar` devuelve `"comprado"`, `"sin stock"` o `"pago rechazado"`. El almacén tiene stock de los productos que se leen en la primera línea; la pasarela acepta importes de hasta 100.\n\nPara la entrada:\n\n```text\nteclado ratón\nteclado 30\n```\n\nLa salida es:\n\n```text\nTienda -> Almacen: hayStock\nTienda -> Pasarela: cobrar\nTienda -> Almacen: reservar\ncomprado\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Almacen almacen = new Almacen(List.of(teclado.nextLine().trim().split(" ")));
        Tienda tienda = new Tienda(almacen, new Pasarela());
        String producto = teclado.next();
        double importe = teclado.nextDouble();
        System.out.println(tienda.comprar(producto, importe));
    }
}

class Tienda {
    private final Almacen almacen;
    private final Pasarela pasarela;

    Tienda(Almacen almacen, Pasarela pasarela) {
        this.almacen = almacen;
        this.pasarela = pasarela;
    }

    String comprar(String producto, double importe) {
        // Completa siguiendo el diagrama
        return "";
    }
}

class Almacen {
    private final List<String> productos;

    Almacen(List<String> productos) {
        this.productos = productos;
    }

    boolean hayStock(String producto) {
        return productos.contains(producto);
    }

    void reservar(String producto) {
        // (aquí se marcaría el producto como reservado)
    }
}

class Pasarela {
    boolean cobrar(double importe) {
        return importe <= 100;
    }
}
`,
    hint: 'Primero `System.out.println("Tienda -> Almacen: hayStock");` y la llamada. Si no hay stock, `return "sin stock";`. Después, lo mismo con `cobrar` y, si el cobro es aceptado, con `reservar`.',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Almacen almacen = new Almacen(List.of(teclado.nextLine().trim().split(" ")));
        Tienda tienda = new Tienda(almacen, new Pasarela());
        String producto = teclado.next();
        double importe = teclado.nextDouble();
        System.out.println(tienda.comprar(producto, importe));
    }
}

class Tienda {
    private final Almacen almacen;
    private final Pasarela pasarela;

    Tienda(Almacen almacen, Pasarela pasarela) {
        this.almacen = almacen;
        this.pasarela = pasarela;
    }

    String comprar(String producto, double importe) {
        System.out.println("Tienda -> Almacen: hayStock");
        if (!almacen.hayStock(producto)) {
            return "sin stock";
        }
        System.out.println("Tienda -> Pasarela: cobrar");
        if (!pasarela.cobrar(importe)) {
            return "pago rechazado";
        }
        System.out.println("Tienda -> Almacen: reservar");
        almacen.reservar(producto);
        return "comprado";
    }
}

class Almacen {
    private final List<String> productos;

    Almacen(List<String> productos) {
        this.productos = productos;
    }

    boolean hayStock(String producto) {
        return productos.contains(producto);
    }

    void reservar(String producto) {
    }
}

class Pasarela {
    boolean cobrar(double importe) {
        return importe <= 100;
    }
}
`,
    require: [
      { pattern: 'almacen\\s*\\.\\s*hayStock\\s*\\(', message: 'La tienda debe enviar el mensaje `hayStock` al almacén.' },
      { pattern: 'pasarela\\s*\\.\\s*cobrar\\s*\\(', message: 'La tienda debe enviar el mensaje `cobrar` a la pasarela.' },
      { pattern: 'almacen\\s*\\.\\s*reservar\\s*\\(', message: 'La tienda debe enviar el mensaje `reservar` al almacén.' },
    ],
    tests: [
      { name: 'Compra completa', stdin: 'teclado ratón\nteclado 30\n', expected: 'Tienda -> Almacen: hayStock\nTienda -> Pasarela: cobrar\nTienda -> Almacen: reservar\ncomprado\n' },
      { name: 'Sin stock', stdin: 'teclado\nmonitor 30\n', expected: 'Tienda -> Almacen: hayStock\nsin stock\n' },
      { name: 'Pago rechazado', stdin: 'monitor\nmonitor 250\n', expected: 'Tienda -> Almacen: hayStock\nTienda -> Pasarela: cobrar\npago rechazado\n' },
    ],
  },
  {
    id: 'secuencia-2',
    type: 'quiz',
    title: 'El eje del tiempo',
    prompt: 'En un diagrama de secuencia, ¿cómo se representa el paso del tiempo?',
    options: ['De izquierda a derecha', 'De arriba abajo', 'Con números en las flechas', 'No se representa'],
    answer: 1,
    explanation: 'Los mensajes se leen de arriba abajo en el orden en que ocurren. Los números son propios del diagrama de comunicación.',
  },
  {
    id: 'secuencia-3',
    type: 'quiz',
    title: 'Síncrono',
    prompt: '¿Qué indica un mensaje **síncrono**?',
    options: [
      'Que el emisor sigue trabajando sin esperar respuesta',
      'Que el emisor espera a que el receptor termine y responda, como en una llamada normal a un método',
      'Que el mensaje se envía a todos los objetos',
      'Que el objeto se destruye',
    ],
    answer: 1,
    explanation: 'Se dibuja con flecha de punta rellena; el asíncrono, con punta abierta.',
  },
  {
    id: 'secuencia-4',
    type: 'quiz',
    title: 'Fragmentos',
    prompt: '¿Qué fragmento combinado representa un bucle?',
    options: ['`alt`', '`opt`', '`loop`', '`par`'],
    answer: 2,
    explanation: '`alt` es una alternativa (if/else), `opt` un opcional (if) y `par`, ejecución en paralelo.',
  },
  {
    id: 'secuencia-5',
    type: 'quiz',
    title: 'Línea de vida',
    prompt: '¿Qué es la línea de vida en un diagrama de secuencia?',
    options: [
      'La flecha que une dos objetos',
      'La línea discontinua vertical que representa la existencia de un participante durante la interacción',
      'El tiempo de ejecución del programa',
      'La línea que separa dos fragmentos',
    ],
    answer: 1,
    explanation: 'Los mensajes salen de una línea de vida y llegan a otra.',
  },
  {
    id: 'secuencia-6',
    type: 'quiz',
    title: 'Un mensaje en código',
    prompt: 'En el diagrama, `:Pedido` envía el mensaje `calcularTotal()` a `:Linea`. ¿Qué significa en el código?',
    options: [
      'Que `Linea` hereda de `Pedido`',
      'Que algún método de `Pedido` llama al método `calcularTotal()` de un objeto `Linea`',
      'Que `Pedido` tiene un atributo llamado `calcularTotal`',
      'Que `Linea` llama a `Pedido`',
    ],
    answer: 1,
    explanation: 'Cada mensaje síncrono es una llamada a un método del objeto destino.',
  },
];
