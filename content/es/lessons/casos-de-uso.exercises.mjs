import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'casosuso-1',
    type: 'code',
    title: '¿Qué se ejecuta al final?',
    prompt:
      'Un modelo de casos de uso se describe con líneas de tres tipos:\n\n- `Actor -- Caso`: el actor participa en el caso de uso.\n- `Caso include Otro`: al ejecutar `Caso` se ejecuta **siempre** también `Otro`.\n- `Caso extend Base`: `Caso` **puede** añadirse a `Base` (no se ejecuta siempre).\n\nDespués de una línea `?`, se pregunta por un actor. Muestra, en **orden alfabético**, todos los casos de uso que se ejecutan **obligatoriamente** cuando el actor usa cualquiera de los suyos: los suyos directos y, recursivamente, todos los incluidos. Los «extend» no cuentan.\n\nPara la entrada:\n\n```text\nAlumno -- Matricularse\nAlumno -- ConsultarNotas\nMatricularse include Identificarse\nConsultarNotas include Identificarse\nIdentificarse include ComprobarClave\nPagarConTarjeta extend Matricularse\nProfesor -- PonerNotas\n?\nAlumno\n```\n\nLa salida es:\n\n```text\nComprobarClave\nConsultarNotas\nIdentificarse\nMatricularse\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, List<String>> casosDeActor = new HashMap<>();
        Map<String, List<String>> incluidos = new HashMap<>();

        String linea;
        while (!(linea = in.readLine().trim()).equals("?")) {
            String[] p = linea.split("\\s+");
            // Completa: guarda las relaciones "--" e "include"

        }
        String actor = in.readLine().trim();

        TreeSet<String> resultado = new TreeSet<>();
        // Completa

        resultado.forEach(System.out::println);
    }
}
`,
    hint: 'Guarda con `computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2])`. Para recorrer, un método recursivo `visitar(caso)` que, si el caso no estaba ya en `resultado`, lo añade y visita sus incluidos.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

public class Main {
    static Map<String, List<String>> incluidos = new HashMap<>();
    static TreeSet<String> resultado = new TreeSet<>();

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, List<String>> casosDeActor = new HashMap<>();

        String linea;
        while (!(linea = in.readLine().trim()).equals("?")) {
            String[] p = linea.split("\\s+");
            if (p[1].equals("--")) {
                casosDeActor.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2]);
            } else if (p[1].equals("include")) {
                incluidos.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2]);
            }
        }
        String actor = in.readLine().trim();

        for (String caso : casosDeActor.getOrDefault(actor, List.of())) {
            visitar(caso);
        }
        resultado.forEach(System.out::println);
    }

    static void visitar(String caso) {
        if (resultado.add(caso)) {
            for (String otro : incluidos.getOrDefault(caso, List.of())) {
                visitar(otro);
            }
        }
    }
}
`,
    tests: [
      {
        name: 'Ejemplo',
        stdin: 'Alumno -- Matricularse\nAlumno -- ConsultarNotas\nMatricularse include Identificarse\nConsultarNotas include Identificarse\nIdentificarse include ComprobarClave\nPagarConTarjeta extend Matricularse\nProfesor -- PonerNotas\n?\nAlumno\n',
        expected: 'ComprobarClave\nConsultarNotas\nIdentificarse\nMatricularse\n',
      },
      {
        name: 'Otro actor',
        stdin: 'Alumno -- Matricularse\nMatricularse include Identificarse\nProfesor -- PonerNotas\nPonerNotas include Identificarse\nPonerNotas include GuardarActa\n?\nProfesor\n',
        expected: 'GuardarActa\nIdentificarse\nPonerNotas\n',
      },
    ],
  },
  {
    id: 'casosuso-2',
    type: 'quiz',
    title: 'Qué es un actor',
    prompt: '¿Cuál de estos **no** puede ser un actor en un diagrama de casos de uso?',
    options: ['Un tipo de usuario, como «Cliente»', 'Un sistema externo, como «Pasarela de pago»', 'Una clase interna del sistema, como `PedidoDAO`', 'El tiempo, como «Reloj»'],
    answer: 2,
    explanation: 'Los actores son externos al sistema; las clases internas no aparecen en este diagrama.',
  },
  {
    id: 'casosuso-3',
    type: 'quiz',
    title: 'Include',
    prompt: '*Retirar dinero* y *Consultar saldo* necesitan siempre *Validar tarjeta*. ¿Qué relación usas?',
    options: ['«extend» desde *Validar tarjeta*', '«include» hacia *Validar tarjeta*', 'Generalización', 'Una asociación con el actor'],
    answer: 1,
    explanation: '«include» se usa para el comportamiento obligatorio y común a varios casos de uso.',
  },
  {
    id: 'casosuso-4',
    type: 'quiz',
    title: 'Extend',
    prompt: 'Al *Hacer un pedido*, el cliente **puede** aplicar un cupón de descuento. ¿Cómo se modela?',
    options: [
      '*Hacer un pedido* «include» *Aplicar cupón*',
      '*Aplicar cupón* «extend» *Hacer un pedido*',
      '*Hacer un pedido* «extend» *Aplicar cupón*',
      'Con una generalización',
    ],
    answer: 1,
    explanation: 'Es opcional, así que es una extensión, y la flecha va del que extiende al caso base.',
  },
  {
    id: 'casosuso-5',
    type: 'quiz',
    title: 'Un buen caso de uso',
    prompt: '¿Cuál de estos es un caso de uso bien formulado?',
    options: ['Pulsar el botón Enviar', 'Base de datos de alumnos', 'Solicitar una beca', 'Pantalla de inicio'],
    answer: 2,
    explanation: 'Un verbo en infinitivo que describe algo con valor para el actor.',
  },
  {
    id: 'casosuso-6',
    type: 'quiz',
    title: 'Generalización de actores',
    prompt: 'En el diagrama, el actor *Administrador* hereda del actor *Usuario* (generalización). ¿Qué implica?',
    options: [
      'Que el administrador solo puede hacer sus casos de uso propios',
      'Que el administrador puede realizar todos los casos de uso de *Usuario*, además de los suyos',
      'Que *Usuario* puede hacer todo lo del administrador',
      'Que son el mismo actor',
    ],
    answer: 1,
    explanation: 'El actor especializado hereda las asociaciones del general.',
  },
];
