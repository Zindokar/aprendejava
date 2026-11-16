import { java } from '../../_helpers.mjs';

const INFORME = `<testsuites>
  <testsuite name="CalculadoraTest">
    <testcase name="sumaDosPositivos"/>
    <testcase name="sumaConNegativo">
      <failure message="esperado -1 pero fue 5"/>
    </testcase>
    <testcase name="dividirEntreCero"/>
  </testsuite>
  <testsuite name="AgendaTest">
    <testcase name="buscarContacto"/>
    <testcase name="borrarInexistente">
      <error message="NullPointerException"/>
    </testcase>
    <testcase name="exportar">
      <skipped/>
    </testcase>
  </testsuite>
</testsuites>
`;

export default [
  {
    id: 'automatizar-1',
    type: 'code',
    title: 'Resumir un informe de pruebas',
    prompt:
      'Un servidor de integración continua genera un informe de pruebas en XML. Léelo con DOM (UT9 de Programación) y muestra, para cada `<testcase>` que **no** haya pasado, su suite, su nombre, el tipo (`FALLO` si contiene `<failure>`, `ERROR` si contiene `<error>`) y el mensaje. Los que contienen `<skipped>` no han pasado, pero tampoco han fallado: no se listan. Al final, el resumen con el formato del ejemplo y `VERDE` o `ROJO` según haya o no fallos y errores.\n\nPara la entrada:\n\n```xml\n' + INFORME + '```\n\nLa salida es:\n\n```text\nFALLO CalculadoraTest.sumaConNegativo: esperado -1 pero fue 5\nERROR AgendaTest.borrarInexistente: NullPointerException\nTotal: 6, superadas: 3, fallos: 1, errores: 1, omitidas: 1\nROJO\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList casos = doc.getElementsByTagName("testcase");

    }
}
`,
    hint: 'Para cada `testcase`, comprueba `caso.getElementsByTagName("failure").getLength() > 0` (y lo mismo con `error` y `skipped`). La suite es el padre: `((Element) caso.getParentNode()).getAttribute("name")`.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList casos = doc.getElementsByTagName("testcase");

        int fallos = 0, errores = 0, omitidas = 0;
        for (int i = 0; i < casos.getLength(); i++) {
            Element caso = (Element) casos.item(i);
            String nombre = ((Element) caso.getParentNode()).getAttribute("name") + "." + caso.getAttribute("name");
            NodeList f = caso.getElementsByTagName("failure");
            NodeList e = caso.getElementsByTagName("error");
            if (f.getLength() > 0) {
                fallos++;
                System.out.println("FALLO " + nombre + ": " + ((Element) f.item(0)).getAttribute("message"));
            } else if (e.getLength() > 0) {
                errores++;
                System.out.println("ERROR " + nombre + ": " + ((Element) e.item(0)).getAttribute("message"));
            } else if (caso.getElementsByTagName("skipped").getLength() > 0) {
                omitidas++;
            }
        }
        int total = casos.getLength();
        int superadas = total - fallos - errores - omitidas;
        System.out.println("Total: " + total + ", superadas: " + superadas + ", fallos: " + fallos
                + ", errores: " + errores + ", omitidas: " + omitidas);
        System.out.println(fallos + errores == 0 ? "VERDE" : "ROJO");
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: INFORME, expected: 'FALLO CalculadoraTest.sumaConNegativo: esperado -1 pero fue 5\nERROR AgendaTest.borrarInexistente: NullPointerException\nTotal: 6, superadas: 3, fallos: 1, errores: 1, omitidas: 1\nROJO\n' },
      {
        name: 'Todo en verde',
        stdin: '<testsuites><testsuite name="A"><testcase name="x"/><testcase name="y"/></testsuite></testsuites>\n',
        expected: 'Total: 2, superadas: 2, fallos: 0, errores: 0, omitidas: 0\nVERDE\n',
      },
    ],
  },
  {
    id: 'automatizar-2',
    type: 'quiz',
    title: 'Integración continua',
    prompt: '¿Qué hace un sistema de integración continua?',
    options: [
      'Escribe las pruebas automáticamente',
      'Cada vez que se sube código al repositorio, lo compila y ejecuta las pruebas, y avisa si algo falla',
      'Sustituye a las pruebas unitarias',
      'Une las ramas de Git sin conflictos',
    ],
    answer: 1,
    explanation: 'Detectar el fallo minutos después del cambio que lo causó hace mucho más fácil corregirlo.',
  },
  {
    id: 'automatizar-3',
    type: 'quiz',
    title: 'Fallo o error',
    prompt: 'En un informe de JUnit, ¿qué diferencia hay entre un *failure* y un *error*?',
    options: [
      'Ninguna',
      '*Failure*: una aserción no se cumple; *error*: se lanza una excepción inesperada durante la prueba',
      '*Failure*: la prueba no compila; *error*: tarda demasiado',
      '*Failure* lo produce el programador y *error* el cliente',
    ],
    answer: 1,
    explanation: 'Los dos ponen la prueba en rojo, pero indican problemas distintos.',
  },
  {
    id: 'automatizar-4',
    type: 'quiz',
    title: 'Plan de pruebas',
    prompt: '¿Qué documento describe qué se va a probar, con qué estrategia, recursos y calendario, y cuándo se darán las pruebas por terminadas?',
    options: ['El informe de incidencias', 'El plan de pruebas', 'El registro de ejecución', 'El manual de usuario'],
    answer: 1,
    explanation: 'El plan de pruebas se redacta al principio y guía todo el proceso.',
  },
  {
    id: 'automatizar-5',
    type: 'quiz',
    title: 'Informe de incidencia',
    prompt: '¿Qué es lo más importante de un informe de incidencia?',
    options: [
      'Que sea corto',
      'Que permita reproducir el fallo: pasos, datos, resultado esperado y obtenido',
      'Que proponga la solución',
      'Que indique quién tiene la culpa',
    ],
    answer: 1,
    explanation: 'Si nadie puede reproducir el fallo, nadie puede corregirlo ni comprobar que está corregido.',
  },
  {
    id: 'automatizar-6',
    type: 'quiz',
    title: 'Pruebas inestables',
    prompt: 'Una prueba falla de vez en cuando sin que el código haya cambiado. ¿Qué conviene hacer?',
    options: [
      'Ignorarla cuando falle',
      'Borrarla',
      'Investigar de qué depende (hora, orden, red…) y hacerla determinista',
      'Ejecutarla varias veces hasta que pase',
    ],
    answer: 2,
    explanation: 'Las pruebas inestables enseñan al equipo a ignorar el rojo, y entonces dejan de servir.',
  },
];
