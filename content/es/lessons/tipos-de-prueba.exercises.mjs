import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tiposprueba-1',
    type: 'code',
    title: 'Ejecutar una batería de casos',
    prompt:
      'El método `esBisiesto` tiene un **defecto**. Completa `main` para que ejecute los casos de prueba que llegan por la entrada (cada uno: identificador, año y resultado esperado `true`/`false`) y muestre `id: OK` o `id: FALLO (esperado X, obtenido Y)`. Al final, muestra cuántos han fallado. **No corrijas** `esBisiesto`: el objetivo es que las pruebas lo detecten.\n\nRecuerda: un año es bisiesto si es divisible entre 4, salvo los divisibles entre 100 que no lo son entre 400.\n\nPara la entrada `3 CP1 2024 true CP2 1900 false CP3 2000 true`:\n\n```text\nCP1: OK\nCP2: OK\nCP3: FALLO (esperado true, obtenido false)\nFallos: 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int fallos = 0;

        for (int i = 0; i < n; i++) {
            String id = teclado.next();
            int anio = teclado.nextInt();
            boolean esperado = teclado.nextBoolean();
            // Completa

        }
        System.out.println("Fallos: " + fallos);
    }

    // No lo corrijas: tiene un defecto que las pruebas deben detectar
    static boolean esBisiesto(int anio) {
        return anio % 4 == 0 && anio % 100 != 0;
    }
}
`,
    hint: '`boolean obtenido = esBisiesto(anio);` y compáralo con `esperado`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int fallos = 0;

        for (int i = 0; i < n; i++) {
            String id = teclado.next();
            int anio = teclado.nextInt();
            boolean esperado = teclado.nextBoolean();
            boolean obtenido = esBisiesto(anio);
            if (obtenido == esperado) {
                System.out.println(id + ": OK");
            } else {
                System.out.println(id + ": FALLO (esperado " + esperado + ", obtenido " + obtenido + ")");
                fallos++;
            }
        }
        System.out.println("Fallos: " + fallos);
    }

    static boolean esBisiesto(int anio) {
        return anio % 4 == 0 && anio % 100 != 0;
    }
}
`,
    require: [{ pattern: 'return\\s+anio\\s*%\\s*4\\s*==\\s*0\\s*&&\\s*anio\\s*%\\s*100\\s*!=\\s*0\\s*;', message: 'No corrijas `esBisiesto`: las pruebas tienen que detectar su defecto.' }],
    tests: [
      { name: 'Ejemplo', stdin: '3 CP1 2024 true CP2 1900 false CP3 2000 true\n', expected: 'CP1: OK\nCP2: OK\nCP3: FALLO (esperado true, obtenido false)\nFallos: 1\n' },
      { name: 'Sin fallos', stdin: '2 A 2023 false B 2028 true\n', expected: 'A: OK\nB: OK\nFallos: 0\n' },
    ],
  },
  {
    id: 'tiposprueba-2',
    type: 'quiz',
    title: 'Una prueba exitosa',
    prompt: 'Según la definición clásica, ¿cuándo es exitosa una prueba?',
    options: ['Cuando no encuentra errores', 'Cuando encuentra un error', 'Cuando tarda poco', 'Cuando la hace el cliente'],
    answer: 1,
    explanation: 'Probar es ejecutar con la intención de encontrar errores: si lo consigue, la prueba ha cumplido su objetivo.',
  },
  {
    id: 'tiposprueba-3',
    type: 'quiz',
    title: 'Niveles',
    prompt: 'Se comprueba que el módulo de matrícula guarda correctamente los datos en la base de datos y que el módulo de notas puede leerlos. ¿Qué nivel de prueba es?',
    options: ['Unitaria', 'De integración', 'De aceptación', 'De usabilidad'],
    answer: 1,
    explanation: 'Se prueba la colaboración entre varias partes del sistema.',
  },
  {
    id: 'tiposprueba-4',
    type: 'quiz',
    title: 'Regresión',
    prompt: '¿Qué son las pruebas de regresión?',
    options: [
      'Pruebas que se hacen al principio del proyecto',
      'Volver a ejecutar las pruebas existentes tras un cambio para comprobar que no se ha roto nada',
      'Pruebas que miden el rendimiento',
      'Pruebas que hace el cliente',
    ],
    answer: 1,
    explanation: 'Por eso conviene automatizarlas: se repiten tras cada cambio.',
  },
  {
    id: 'tiposprueba-5',
    type: 'quiz',
    title: 'Error, defecto y fallo',
    prompt: 'Al ejecutar el programa, un usuario ve que el total de la factura es incorrecto. ¿Qué es lo que ha observado?',
    options: ['Un error', 'Un defecto', 'Un fallo', 'Una regresión'],
    answer: 2,
    explanation: 'El fallo es la manifestación visible; el defecto está en el código y el error fue la equivocación de quien lo escribió.',
  },
  {
    id: 'tiposprueba-6',
    type: 'quiz',
    title: 'El resultado esperado',
    prompt: '¿Cuándo hay que decidir el resultado esperado de un caso de prueba?',
    options: [
      'Después de ejecutarlo, copiando lo que sale',
      'Antes de ejecutarlo, a partir de la especificación',
      'No hace falta: basta con que no haya excepciones',
      'Lo decide el compilador',
    ],
    answer: 1,
    explanation: 'Si el resultado esperado se copia de la salida, la prueba confirmará los defectos en lugar de detectarlos.',
  },
];
