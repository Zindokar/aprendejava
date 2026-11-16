import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ciclos-1',
    type: 'code',
    title: 'Planificar con la velocidad',
    prompt:
      'Un equipo Scrum ha completado en sus últimos sprints los puntos de historia que indica la primera línea de la entrada. Su **velocidad** es la media de esos puntos, **redondeada hacia abajo**. La segunda línea es el backlog: los puntos de cada historia, en orden de prioridad.\n\nSimula la planificación: en cada sprint se toman historias **en orden de prioridad** mientras quepan en la velocidad. En cuanto una no cabe, el sprint se cierra y esa historia pasa al siguiente (no se adelantan historias menos prioritarias). Muestra la velocidad y las historias de cada sprint. Ninguna historia supera la velocidad.\n\nPara la entrada:\n\n```text\n18 22 20\n8 5 8 3 13 2\n```\n\nLa salida es:\n\n```text\nVelocidad: 20\nSprint 1: 8 5\nSprint 2: 8 3\nSprint 3: 13 2\n```\n\n(En el sprint 1, el segundo 8 ya no cabe: 8 + 5 + 8 = 21.)',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] historicos = teclado.nextLine().split(" ");
        String[] backlog = teclado.nextLine().split(" ");

    }
}
`,
    hint: 'Calcula la velocidad con una división entera. Después recorre el backlog acumulando puntos en el sprint actual; si la siguiente historia no cabe, imprime el sprint, empieza uno nuevo y mete la historia en él.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] historicos = teclado.nextLine().split(" ");
        String[] backlog = teclado.nextLine().split(" ");

        int suma = 0;
        for (String h : historicos) {
            suma += Integer.parseInt(h);
        }
        int velocidad = suma / historicos.length;
        System.out.println("Velocidad: " + velocidad);

        int sprint = 1;
        int ocupado = 0;
        StringBuilder actual = new StringBuilder();
        for (String b : backlog) {
            int puntos = Integer.parseInt(b);
            if (ocupado + puntos > velocidad) {
                System.out.println("Sprint " + sprint + ":" + actual);
                sprint++;
                ocupado = 0;
                actual = new StringBuilder();
            }
            ocupado += puntos;
            actual.append(' ').append(puntos);
        }
        System.out.println("Sprint " + sprint + ":" + actual);
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '18 22 20\n8 5 8 3 13 2\n', expected: 'Velocidad: 20\nSprint 1: 8 5\nSprint 2: 8 3\nSprint 3: 13 2\n' },
      { name: 'Todo en un sprint', stdin: '30\n10 10 10\n', expected: 'Velocidad: 30\nSprint 1: 10 10 10\n' },
      { name: 'Redondeo hacia abajo', stdin: '10 11\n5 5 5\n', expected: 'Velocidad: 10\nSprint 1: 5 5\nSprint 2: 5\n' },
    ],
  },
  {
    id: 'ciclos-2',
    type: 'quiz',
    title: 'Cascada',
    prompt: '¿Cuál es el principal inconveniente del modelo en cascada?',
    options: [
      'Que no tiene fase de pruebas',
      'Que el cliente no ve el producto hasta el final y los cambios de requisitos son muy costosos',
      'Que no genera documentación',
      'Que solo sirve para proyectos pequeños',
    ],
    answer: 1,
    explanation: 'Cada fase depende de que la anterior esté cerrada; un error de requisitos se descubre muy tarde.',
  },
  {
    id: 'ciclos-3',
    type: 'quiz',
    title: 'Espiral',
    prompt: '¿Qué caracteriza al modelo en espiral?',
    options: [
      'No tiene iteraciones',
      'Es iterativo y pone el foco en el análisis de riesgos en cada vuelta',
      'Prohíbe la documentación',
      'Solo se usa con Kanban',
    ],
    answer: 1,
    explanation: 'Cada vuelta incluye objetivos, análisis de riesgos, desarrollo y planificación de la siguiente.',
  },
  {
    id: 'ciclos-4',
    type: 'quiz',
    title: 'Reuniones de Scrum',
    prompt: '¿En qué reunión de Scrum se muestra al cliente lo construido durante el sprint?',
    options: ['Daily scrum', 'Sprint planning', 'Sprint review', 'Sprint retrospective'],
    answer: 2,
    explanation: 'En la *review* se enseña el incremento; en la *retrospective* el equipo reflexiona sobre cómo ha trabajado.',
  },
  {
    id: 'ciclos-5',
    type: 'quiz',
    title: 'Historias de usuario',
    prompt: '¿Cuál de estas es una historia de usuario bien formulada?',
    options: [
      'Crear la tabla ALUMNOS en la base de datos',
      'Como alumno, quiero consultar mis notas desde el móvil para saber cómo voy sin esperar al boletín',
      'Arreglar el bug 342',
      'Usar Java 21',
    ],
    answer: 1,
    explanation: 'Sigue el patrón «Como [rol], quiero [funcionalidad] para [beneficio]» y describe valor para el usuario, no tareas técnicas.',
  },
  {
    id: 'ciclos-6',
    type: 'quiz',
    title: 'Kanban',
    prompt: '¿Cuál es la regla fundamental de Kanban?',
    options: [
      'Trabajar en sprints de dos semanas',
      'Limitar el trabajo en curso',
      'Programar siempre en parejas',
      'Escribir primero las pruebas',
    ],
    answer: 1,
    explanation: 'Limitar el WIP (*work in progress*) evita empezar muchas cosas y no terminar ninguna. Las parejas y el TDD son prácticas de XP.',
  },
];
