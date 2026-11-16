import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'estados-1',
    type: 'code',
    title: 'Una máquina de estados',
    prompt:
      'Implementa la máquina de estados de un **reproductor de música** según este diagrama:\n\n```plantuml\n@startuml\n[*] --> Parado\nParado --> Reproduciendo : play\nReproduciendo --> Pausado : pause\nPausado --> Reproduciendo : play\nReproduciendo --> Parado : stop\nPausado --> Parado : stop\n@enduml\n```\n\nCompleta el `enum Estado` y el método `procesar(String evento)`: si la transición existe, cambia de estado y devuelve `true`; si no, no cambia nada y devuelve `false`. El `main` procesa los eventos de la entrada y muestra el resultado de cada uno.\n\nPara la entrada `play pause stop pause play`:\n\n```text\nplay: PARADO -> REPRODUCIENDO\npause: REPRODUCIENDO -> PAUSADO\nstop: PAUSADO -> PARADO\npause: no permitido en PARADO\nplay: PARADO -> REPRODUCIENDO\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Reproductor r = new Reproductor();
        while (teclado.hasNext()) {
            String evento = teclado.next();
            Estado antes = r.getEstado();
            if (r.procesar(evento)) {
                System.out.println(evento + ": " + antes + " -> " + r.getEstado());
            } else {
                System.out.println(evento + ": no permitido en " + antes);
            }
        }
    }
}

enum Estado {
    PARADO
    // Completa
}

class Reproductor {
    private Estado estado = Estado.PARADO;

    Estado getEstado() {
        return estado;
    }

    boolean procesar(String evento) {
        // Completa
        return false;
    }
}
`,
    hint: 'Calcula el estado siguiente con un `switch` sobre el estado actual y, dentro de cada caso, mira el evento; si no hay transición, devuelve `null`. Si el siguiente no es `null`, cámbialo y devuelve `true`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Reproductor r = new Reproductor();
        while (teclado.hasNext()) {
            String evento = teclado.next();
            Estado antes = r.getEstado();
            if (r.procesar(evento)) {
                System.out.println(evento + ": " + antes + " -> " + r.getEstado());
            } else {
                System.out.println(evento + ": no permitido en " + antes);
            }
        }
    }
}

enum Estado {
    PARADO, REPRODUCIENDO, PAUSADO
}

class Reproductor {
    private Estado estado = Estado.PARADO;

    Estado getEstado() {
        return estado;
    }

    boolean procesar(String evento) {
        Estado siguiente = switch (estado) {
            case PARADO -> evento.equals("play") ? Estado.REPRODUCIENDO : null;
            case REPRODUCIENDO -> evento.equals("pause") ? Estado.PAUSADO
                    : evento.equals("stop") ? Estado.PARADO : null;
            case PAUSADO -> evento.equals("play") ? Estado.REPRODUCIENDO
                    : evento.equals("stop") ? Estado.PARADO : null;
        };
        if (siguiente == null) {
            return false;
        }
        estado = siguiente;
        return true;
    }
}
`,
    require: [{ pattern: 'enum\\s+Estado\\s*\\{[^}]*REPRODUCIENDO[^}]*PAUSADO|enum\\s+Estado\\s*\\{[^}]*PAUSADO[^}]*REPRODUCIENDO', message: 'Añade los estados `REPRODUCIENDO` y `PAUSADO` al `enum`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'play pause stop pause play\n', expected: 'play: PARADO -> REPRODUCIENDO\npause: REPRODUCIENDO -> PAUSADO\nstop: PAUSADO -> PARADO\npause: no permitido en PARADO\nplay: PARADO -> REPRODUCIENDO\n' },
      { name: 'Eventos no permitidos', stdin: 'stop play play pause pause stop\n', expected: 'stop: no permitido en PARADO\nplay: PARADO -> REPRODUCIENDO\nplay: no permitido en REPRODUCIENDO\npause: REPRODUCIENDO -> PAUSADO\npause: no permitido en PAUSADO\nstop: PAUSADO -> PARADO\n' },
    ],
  },
  {
    id: 'estados-2',
    type: 'code',
    title: 'Una máquina definida por tabla',
    prompt:
      'En lugar de programar las transiciones a mano, se pueden leer de una **tabla**. La entrada tiene primero las transiciones, una por línea, con el formato `Origen evento Destino`; después una línea `---`; después, el **estado inicial**; y por último, los eventos a procesar (uno por línea). Muestra el estado tras cada evento; si un evento no tiene transición desde el estado actual, muestra `ignorado: evento` y el estado no cambia. Al final, `Estado final: X`.\n\nPara la entrada:\n\n```text\nBorrador enviar Revision\nRevision aprobar Publicado\nRevision rechazar Borrador\nPublicado retirar Borrador\n---\nBorrador\nenviar\naprobar\naprobar\nretirar\n```\n\nLa salida es:\n\n```text\nRevision\nPublicado\nignorado: aprobar\nBorrador\nEstado final: Borrador\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        // Clave: "Origen evento" → Destino
        Map<String, String> transiciones = new HashMap<>();

    }
}
`,
    hint: 'Guarda cada transición con la clave `origen + " " + evento`. Para procesar un evento, busca `transiciones.get(estado + " " + evento)`: si es `null`, se ignora.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, String> transiciones = new HashMap<>();

        String linea;
        while (!(linea = in.readLine().trim()).equals("---")) {
            String[] p = linea.split("\\s+");
            transiciones.put(p[0] + " " + p[1], p[2]);
        }
        String estado = in.readLine().trim();
        while ((linea = in.readLine()) != null) {
            String evento = linea.trim();
            if (evento.isEmpty()) continue;
            String siguiente = transiciones.get(estado + " " + evento);
            if (siguiente == null) {
                System.out.println("ignorado: " + evento);
            } else {
                estado = siguiente;
                System.out.println(estado);
            }
        }
        System.out.println("Estado final: " + estado);
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: 'Borrador enviar Revision\nRevision aprobar Publicado\nRevision rechazar Borrador\nPublicado retirar Borrador\n---\nBorrador\nenviar\naprobar\naprobar\nretirar\n',
        expected: 'Revision\nPublicado\nignorado: aprobar\nBorrador\nEstado final: Borrador\n',
      },
      {
        name: 'Semáforo',
        stdin: 'Rojo tic Verde\nVerde tic Ambar\nAmbar tic Rojo\n---\nRojo\ntic\ntic\ntic\ntic\n',
        expected: 'Verde\nAmbar\nRojo\nVerde\nEstado final: Verde\n',
      },
    ],
  },
  {
    id: 'estados-3',
    type: 'quiz',
    title: 'La etiqueta de una transición',
    prompt: 'En la transición `pagar [importe > 0] / emitirFactura()`, ¿qué es cada parte?',
    options: [
      'Estado, evento y acción',
      'Evento, guarda (condición) y acción',
      'Acción, evento y estado',
      'Método, parámetro y retorno',
    ],
    answer: 1,
    explanation: 'El evento provoca la transición, la guarda debe cumplirse y la acción se ejecuta al cambiar de estado.',
  },
  {
    id: 'estados-4',
    type: 'quiz',
    title: 'Transiciones que no existen',
    prompt: 'En el diagrama de estados de un pedido no hay ninguna flecha de *Entregado* a *Cancelado*. ¿Qué significa?',
    options: [
      'Que se olvidó dibujarla',
      'Que un pedido entregado no se puede cancelar',
      'Que la cancelación es automática',
      'Que cancelar no es un evento',
    ],
    answer: 1,
    explanation: 'Los eventos sin transición desde el estado actual no están permitidos: el diagrama define también lo que no se puede hacer.',
  },
  {
    id: 'estados-5',
    type: 'quiz',
    title: 'Estados o actividad',
    prompt: '¿Qué diferencia hay entre una caja de un diagrama de estados y una de un diagrama de actividad?',
    options: [
      'Ninguna',
      'En el de estados, la caja es una situación en la que el objeto permanece; en el de actividad, una acción que se realiza',
      'En el de estados, la caja es una clase',
      'En el de actividad, la caja es un actor',
    ],
    answer: 1,
    explanation: 'Un estado espera eventos; una acción se ejecuta y termina.',
  },
  {
    id: 'estados-6',
    type: 'quiz',
    title: 'Implementación',
    prompt: '¿Cuál es la forma más directa de implementar en Java un diagrama de estados sencillo?',
    options: [
      'Una clase por cada transición',
      'Un `enum` con los estados, un atributo con el estado actual y un método por evento que comprueba las transiciones válidas',
      'Un array de booleanos',
      'Una excepción por estado',
    ],
    answer: 1,
    explanation: 'Con muchos estados y comportamientos distintos se usa el patrón Estado, con una clase por estado.',
  },
];
