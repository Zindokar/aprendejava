import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'actividad-1',
    type: 'code',
    title: 'Programar el cajero',
    prompt:
      'Implementa el proceso del cajero del diagrama de la lección, mostrando cada acción en una línea. El PIN correcto es `1234` y el saldo, `100`. La entrada son los PIN que teclea el usuario y, si llega, la cantidad.\n\n1. `Introducir tarjeta`.\n2. `Pedir PIN` (hasta **3** intentos).\n3. Si los tres son incorrectos: `Retener tarjeta` y termina.\n4. Si no: `Pedir cantidad`. Si hay saldo: `Dar billetes`; si no, `Mostrar error`.\n5. `Devolver tarjeta`.\n\nPara la entrada `1111 1234 80`:\n\n```text\nIntroducir tarjeta\nPedir PIN\nPedir PIN\nPedir cantidad\nDar billetes\nDevolver tarjeta\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        final int PIN = 1234;
        double saldo = 100;

    }
}
`,
    hint: 'Un `while (!correcto && intentos < 3)` para pedir el PIN; después, un `if (!correcto)` con `return` (nodo final) y una decisión para el saldo.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        final int PIN = 1234;
        double saldo = 100;

        System.out.println("Introducir tarjeta");
        int intentos = 0;
        boolean correcto = false;
        while (!correcto && intentos < 3) {
            System.out.println("Pedir PIN");
            correcto = teclado.nextInt() == PIN;
            intentos++;
        }
        if (!correcto) {
            System.out.println("Retener tarjeta");
            return;
        }
        System.out.println("Pedir cantidad");
        double cantidad = teclado.nextDouble();
        if (cantidad <= saldo) {
            System.out.println("Dar billetes");
        } else {
            System.out.println("Mostrar error");
        }
        System.out.println("Devolver tarjeta");
    }
}
`,
    tests: [
      { name: 'Segundo intento', stdin: '1111 1234 80\n', expected: 'Introducir tarjeta\nPedir PIN\nPedir PIN\nPedir cantidad\nDar billetes\nDevolver tarjeta\n' },
      { name: 'Tarjeta retenida', stdin: '1 2 3\n', expected: 'Introducir tarjeta\nPedir PIN\nPedir PIN\nPedir PIN\nRetener tarjeta\n' },
      { name: 'Sin saldo', stdin: '1234 150\n', expected: 'Introducir tarjeta\nPedir PIN\nPedir cantidad\nMostrar error\nDevolver tarjeta\n' },
      { name: 'Al tercer intento, justo el saldo', stdin: '0 0 1234 100\n', expected: 'Introducir tarjeta\nPedir PIN\nPedir PIN\nPedir PIN\nPedir cantidad\nDar billetes\nDevolver tarjeta\n' },
    ],
  },
  {
    id: 'actividad-2',
    type: 'code',
    title: 'Del código al diagrama',
    prompt:
      'Escribe la descripción del diagrama de actividad del método `calificar`, en **PlantUML**, imprimiéndola con `System.out.println`. Debe contener exactamente, en este orden: `start`, la acción `:Leer nota;`, una decisión `if (nota >= 5) then (sí)` con la acción `:Aprobado;`, `else (no)`, la acción `:Suspenso;`, `endif` y `stop`. Una instrucción por línea, sin sangría.\n\n```java\nstatic void calificar(Scanner teclado) {\n    double nota = teclado.nextDouble();\n    if (nota >= 5) {\n        System.out.println("Aprobado");\n    } else {\n        System.out.println("Suspenso");\n    }\n}\n```\n\nLa salida es:\n\n```text\nstart\n:Leer nota;\nif (nota >= 5) then (sí)\n:Aprobado;\nelse (no)\n:Suspenso;\nendif\nstop\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("start");

    }
}
`,
    hint: 'Una línea `System.out.println(...)` por cada elemento del diagrama, en el orden del enunciado.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("start");
        System.out.println(":Leer nota;");
        System.out.println("if (nota >= 5) then (sí)");
        System.out.println(":Aprobado;");
        System.out.println("else (no)");
        System.out.println(":Suspenso;");
        System.out.println("endif");
        System.out.println("stop");
    }
}
`,
    tests: [{ name: 'Diagrama', expected: 'start\n:Leer nota;\nif (nota >= 5) then (sí)\n:Aprobado;\nelse (no)\n:Suspenso;\nendif\nstop\n' }],
  },
  {
    id: 'actividad-3',
    type: 'quiz',
    title: 'Rombo o barra',
    prompt: '¿Qué elemento indica que varias acciones se realizan **en paralelo**?',
    options: ['Un rombo de decisión', 'Una barra de bifurcación (*fork*)', 'Un nodo final de flujo', 'Una calle'],
    answer: 1,
    explanation: 'Todos los caminos que salen de la barra se ejecutan; la barra de unión (*join*) espera a que terminen todos.',
  },
  {
    id: 'actividad-4',
    type: 'quiz',
    title: 'Guardas',
    prompt: '¿Qué deben cumplir las guardas de las salidas de una decisión?',
    options: [
      'Ser todas verdaderas a la vez',
      'Ser mutuamente excluyentes y cubrir todos los casos (por eso se usa `[else]`)',
      'Estar escritas en Java',
      'Ninguna regla especial',
    ],
    answer: 1,
    explanation: 'Si dos guardas fueran ciertas a la vez, no se sabría qué camino seguir; si ninguna lo fuera, el proceso se quedaría bloqueado.',
  },
  {
    id: 'actividad-5',
    type: 'quiz',
    title: 'Calles',
    prompt: '¿Para qué sirven las calles (*swimlanes*) en un diagrama de actividad?',
    options: ['Para indicar el orden de las acciones', 'Para mostrar quién es responsable de cada acción', 'Para marcar los bucles', 'Para separar los diagramas de distintos casos de uso'],
    answer: 1,
    explanation: 'Cada calle es un participante: un rol, un departamento o un sistema.',
  },
  {
    id: 'actividad-6',
    type: 'quiz',
    title: 'Finales',
    prompt: '¿Qué diferencia hay entre el nodo final de actividad (◉) y el nodo final de flujo (⊗)?',
    options: [
      'Ninguna',
      'El de actividad termina todo el proceso; el de flujo solo termina ese camino, y los demás siguen',
      'El de flujo termina todo el proceso',
      'El de actividad solo se usa con calles',
    ],
    answer: 1,
    explanation: 'Es importante cuando hay caminos en paralelo.',
  },
];
