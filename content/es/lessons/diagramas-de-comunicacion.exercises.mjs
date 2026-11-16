import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'comunicacion-1',
    type: 'code',
    title: 'Ordenar los mensajes',
    prompt:
      'En un diagrama de comunicación, los mensajes aparecen dispersos por el dibujo con sus números de secuencia. Escribe un programa que los **ordene** según la numeración decimal de UML: se comparan nivel a nivel como números (`2.10` va después de `2.9`), y un mensaje va antes que sus anidados (`2` antes de `2.1`). Muestra los mensajes ordenados con una **sangría** de dos espacios por cada nivel de anidamiento.\n\nCada línea de la entrada tiene el número y el mensaje separados por `: `.\n\nPara la entrada:\n\n```text\n2.1: getSaldo()\n1: validarPin(pin)\n2.10: registrar()\n2: retirar(50)\n2.2: restar(50)\n3: imprimirRecibo()\n2.2.1: comprobarLimite()\n```\n\nLa salida es:\n\n```text\n1: validarPin(pin)\n2: retirar(50)\n  2.1: getSaldo()\n  2.2: restar(50)\n    2.2.1: comprobarLimite()\n  2.10: registrar()\n3: imprimirRecibo()\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> mensajes = new ArrayList<>();
        String linea;
        while ((linea = in.readLine()) != null) {
            if (!linea.isBlank()) mensajes.add(linea.trim());
        }

        // Ordena con un Comparator y muestra con sangría

    }

    // Devuelve un número negativo, cero o positivo, como compareTo
    static int comparar(String a, String b) {
        // Completa: compara "2.10" con "2.9" nivel a nivel
        return a.compareTo(b);
    }
}
`,
    hint: 'Separa cada número por puntos (`split("\\\\.")`) y compara las partes una a una como enteros; si todas coinciden, va antes el que tiene menos niveles. La sangría es `"  ".repeat(niveles - 1)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> mensajes = new ArrayList<>();
        String linea;
        while ((linea = in.readLine()) != null) {
            if (!linea.isBlank()) mensajes.add(linea.trim());
        }

        mensajes.sort((x, y) -> comparar(numero(x), numero(y)));
        for (String m : mensajes) {
            int niveles = numero(m).split("\\.").length;
            System.out.println("  ".repeat(niveles - 1) + m);
        }
    }

    static String numero(String mensaje) {
        return mensaje.substring(0, mensaje.indexOf(':')).trim();
    }

    static int comparar(String a, String b) {
        String[] pa = a.split("\\.");
        String[] pb = b.split("\\.");
        for (int i = 0; i < Math.min(pa.length, pb.length); i++) {
            int c = Integer.compare(Integer.parseInt(pa[i]), Integer.parseInt(pb[i]));
            if (c != 0) return c;
        }
        return Integer.compare(pa.length, pb.length);
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: '2.1: getSaldo()\n1: validarPin(pin)\n2.10: registrar()\n2: retirar(50)\n2.2: restar(50)\n3: imprimirRecibo()\n2.2.1: comprobarLimite()\n',
        expected: '1: validarPin(pin)\n2: retirar(50)\n  2.1: getSaldo()\n  2.2: restar(50)\n    2.2.1: comprobarLimite()\n  2.10: registrar()\n3: imprimirRecibo()\n',
      },
      { name: 'Del 9 al 11', stdin: '11: c()\n9: a()\n10: b()\n', expected: '9: a()\n10: b()\n11: c()\n' },
    ],
  },
  {
    id: 'comunicacion-2',
    type: 'quiz',
    title: 'Numeración',
    prompt: 'En un diagrama de comunicación, ¿qué indica el número `3.2` en un mensaje?',
    options: [
      'Que es el mensaje número 3,2 en decimal',
      'Que es el segundo mensaje enviado durante la ejecución del mensaje 3',
      'Que se envía 3 veces y media',
      'Que lo envía el objeto 3 al objeto 2',
    ],
    answer: 1,
    explanation: 'La numeración decimal refleja el anidamiento de las llamadas.',
  },
  {
    id: 'comunicacion-3',
    type: 'quiz',
    title: 'Equivalencia',
    prompt: '¿Qué relación hay entre un diagrama de secuencia y uno de comunicación?',
    options: [
      'Ninguna: describen cosas distintas',
      'Contienen la misma información sobre los mensajes, pero el de secuencia destaca el tiempo y el de comunicación los enlaces',
      'El de comunicación es un tipo de diagrama de clases',
      'El de secuencia solo sirve para actores',
    ],
    answer: 1,
    explanation: 'Las herramientas pueden convertir uno en otro.',
  },
  {
    id: 'comunicacion-4',
    type: 'quiz',
    title: 'Enlaces y clases',
    prompt: 'En un diagrama de comunicación hay un enlace entre `:Pedido` y `:Cliente` por el que se envían mensajes. ¿Qué debe existir en el diagrama de clases?',
    options: [
      'Nada',
      'Alguna relación (asociación o dependencia) que permita a un objeto llegar al otro',
      'Una herencia entre `Pedido` y `Cliente`',
      'Una interfaz común',
    ],
    answer: 1,
    explanation: 'Si un objeto envía un mensaje a otro, tiene que conocerlo: por un atributo, un parámetro o una variable local.',
  },
  {
    id: 'comunicacion-5',
    type: 'quiz',
    title: 'Orden',
    prompt: '¿En qué orden se ejecutan los mensajes `1`, `1.2`, `1.10`, `1.1` y `2`?',
    options: ['1, 1.1, 1.10, 1.2, 2', '1, 1.1, 1.2, 1.10, 2', '1.1, 1.2, 1.10, 1, 2', '1, 2, 1.1, 1.2, 1.10'],
    answer: 1,
    explanation: 'Se compara nivel a nivel como números enteros, y cada mensaje va antes que los que se envían durante su ejecución.',
  },
  {
    id: 'comunicacion-6',
    type: 'quiz',
    title: 'Cuándo usarlo',
    prompt: '¿Para qué resulta especialmente útil un diagrama de comunicación?',
    options: [
      'Para mostrar bucles y alternativas complejas',
      'Para ver de un vistazo qué objetos colaboran con cuáles y detectar objetos con demasiadas conexiones',
      'Para recoger requisitos con el cliente',
      'Para describir los estados de un objeto',
    ],
    answer: 1,
    explanation: 'Para el orden detallado y los fragmentos `alt` o `loop`, el de secuencia es más claro.',
  },
];
