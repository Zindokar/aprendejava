import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'switch-1',
    type: 'code',
    title: 'El menú de la cafetería',
    prompt:
      'Lee un número de opción y muestra el producto con un `switch`:\n\n- `1` → `Café`\n- `2` → `Té`\n- `3` → `Zumo`\n- cualquier otro → `Opción no válida`\n\nPara la entrada `2`:\n\n```text\nTé\n```',
    starter,
    hint: 'Un `case` por opción y un `default` para el resto: `case 1 -> System.out.println("Café");`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int opcion = teclado.nextInt();
        switch (opcion) {
            case 1 -> System.out.println("Café");
            case 2 -> System.out.println("Té");
            case 3 -> System.out.println("Zumo");
            default -> System.out.println("Opción no válida");
        }
    }
}
`,
    require: [{ pattern: '\\bswitch\\b', message: 'Resuélvelo con `switch`.' }],
    tests: [
      { name: 'Opción 2', stdin: '2\n', expected: 'Té\n' },
      { name: 'Opción 1', stdin: '1\n', expected: 'Café\n' },
      { name: 'Opción 3', stdin: '3\n', expected: 'Zumo\n' },
      { name: 'Opción inexistente', stdin: '9\n', expected: 'Opción no válida\n' },
    ],
  },
  {
    id: 'switch-2',
    type: 'code',
    title: 'Días del mes',
    prompt:
      'Lee el número de un mes (1 a 12) e imprime cuántos días tiene, usando una **expresión `switch`** que devuelva el valor. Febrero tiene 28. Si el mes no existe, imprime `Mes no válido`.\n\nPara la entrada `9`:\n\n```text\n30 días\n```',
    starter,
    hint: 'Agrupa valores: `case 4, 6, 9, 11 -> 30;`. Para el mes no válido puedes devolver un 0 en `default` y comprobarlo después con un `if`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int mes = teclado.nextInt();
        int dias = switch (mes) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> 28;
            default -> 0;
        };
        if (dias == 0) {
            System.out.println("Mes no válido");
        } else {
            System.out.println(dias + " días");
        }
    }
}
`,
    require: [{ pattern: '\\bswitch\\b', message: 'Resuélvelo con `switch`.' }],
    tests: [
      { name: 'Septiembre', stdin: '9\n', expected: '30 días\n' },
      { name: 'Febrero', stdin: '2\n', expected: '28 días\n' },
      { name: 'Diciembre', stdin: '12\n', expected: '31 días\n' },
      { name: 'Mes 13', stdin: '13\n', expected: 'Mes no válido\n' },
    ],
  },
  {
    id: 'switch-3',
    type: 'code',
    title: 'El break que falta',
    prompt:
      'Este `switch` clásico tiene un fallo de *fall-through*: para la entrada `1` imprime varias líneas. Corrígelo **sin cambiarlo a la forma con flechas** para que imprima solo la medalla que corresponde:\n\n```text\nOro\n```\n\n(`2` → `Plata`, `3` → `Bronce`, otro → `Sin medalla`).',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int puesto = teclado.nextInt();

        switch (puesto) {
            case 1:
                System.out.println("Oro");
            case 2:
                System.out.println("Plata");
            case 3:
                System.out.println("Bronce");
            default:
                System.out.println("Sin medalla");
        }
    }
}
`,
    hint: 'Cada caso tiene que terminar en `break;` para que la ejecución no siga por los siguientes.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int puesto = teclado.nextInt();

        switch (puesto) {
            case 1:
                System.out.println("Oro");
                break;
            case 2:
                System.out.println("Plata");
                break;
            case 3:
                System.out.println("Bronce");
                break;
            default:
                System.out.println("Sin medalla");
        }
    }
}
`,
    require: [{ pattern: '\\bbreak\\b', message: 'Usa `break` para cortar la caída entre casos.' }],
    forbid: [{ pattern: '->', message: 'En este ejercicio mantén el `switch` clásico, con dos puntos.' }],
    tests: [
      { name: 'Primer puesto', stdin: '1\n', expected: 'Oro\n' },
      { name: 'Segundo puesto', stdin: '2\n', expected: 'Plata\n' },
      { name: 'Tercer puesto', stdin: '3\n', expected: 'Bronce\n' },
      { name: 'Cuarto puesto', stdin: '4\n', expected: 'Sin medalla\n' },
    ],
  },
  {
    id: 'switch-4',
    type: 'quiz',
    title: 'Caída libre',
    prompt:
      '¿Qué imprime este código?\n\n```java\nint n = 2;\nswitch (n) {\n    case 1: System.out.print("A");\n    case 2: System.out.print("B");\n    case 3: System.out.print("C");\n        break;\n    default: System.out.print("D");\n}\n```',
    options: ['`B`', '`BC`', '`BCD`', '`ABC`'],
    answer: 1,
    explanation: 'Entra por `case 2`, imprime B y, como no hay `break`, cae a `case 3` e imprime C. Ahí sí hay `break`.',
  },
  {
    id: 'switch-5',
    type: 'quiz',
    title: '¿Cuándo no vale?',
    prompt: '¿En cuál de estos casos **no** se puede usar un `switch` sobre la variable?',
    options: [
      'Elegir un mensaje según un `int opcion` que vale 1, 2 o 3',
      'Elegir una tarifa según un `double precio` comparado con rangos',
      'Elegir una acción según un `String comando`',
      'Elegir un texto según un `char letra`',
    ],
    answer: 1,
    explanation: '`switch` compara con valores concretos y no admite `double`. Para rangos y decimales se usa `if` / `else if`.',
  },
];
