import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'fases-1',
    type: 'code',
    title: 'Implementar un requisito',
    prompt:
      'Implementa exactamente este requisito, incluidos sus casos límite:\n\n> **RF-07.** El sistema calculará la letra de control de un DNI a partir de su número (entre 0 y 99 999 999, ambos incluidos): la letra es la que ocupa la posición *número mod 23* en la cadena `TRWAGMYFPDXBNJZSQVHLCKE`. Si el número está fuera de rango, se indicará que no es válido.\n\nEl `main` lee varios números y muestra, para cada uno, el DNI completo con 8 cifras (con ceros a la izquierda) o `no válido`.\n\nPara la entrada `3 12345678 7 100000000`:\n\n```text\n12345678Z\n00000007F\nno válido\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            long numero = teclado.nextLong();
            // Completa

        }
    }
}
`,
    hint: '`"TRWAGMYFPDXBNJZSQVHLCKE".charAt((int) (numero % 23))` y, para las 8 cifras, `String.format("%08d", numero)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    static final String LETRAS = "TRWAGMYFPDXBNJZSQVHLCKE";

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            long numero = teclado.nextLong();
            if (numero < 0 || numero > 99_999_999) {
                System.out.println("no válido");
            } else {
                System.out.println(String.format("%08d", numero) + LETRAS.charAt((int) (numero % 23)));
            }
        }
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '3 12345678 7 100000000\n', expected: '12345678Z\n00000007F\nno válido\n' },
      { name: 'Límites', stdin: '3 0 99999999 -1\n', expected: '00000000T\n99999999R\nno válido\n' },
    ],
  },
  {
    id: 'fases-2',
    type: 'quiz',
    title: 'Funcional o no funcional',
    prompt: '¿Cuál de estos es un requisito **no funcional**?',
    options: [
      'El sistema permitirá al alumno consultar sus notas',
      'El profesor podrá exportar las notas a una hoja de cálculo',
      'Cualquier consulta deberá responder en menos de 2 segundos',
      'El sistema calculará la media de cada evaluación',
    ],
    answer: 2,
    explanation: 'Los no funcionales son restricciones de calidad: rendimiento, seguridad, usabilidad… Los demás describen lo que hace el sistema.',
  },
  {
    id: 'fases-3',
    type: 'quiz',
    title: 'Orden de las fases',
    prompt: '¿En qué fase se decide la arquitectura del sistema, sus clases y la estructura de la base de datos?',
    options: ['Análisis', 'Diseño', 'Codificación', 'Explotación'],
    answer: 1,
    explanation: 'El análisis define qué debe hacer el sistema; el diseño, cómo se construirá.',
  },
  {
    id: 'fases-4',
    type: 'quiz',
    title: 'Tipos de mantenimiento',
    prompt: 'Una aplicación se modifica porque ha cambiado la normativa fiscal. ¿Qué tipo de mantenimiento es?',
    options: ['Correctivo', 'Adaptativo', 'Perfectivo', 'Preventivo'],
    answer: 1,
    explanation: 'El software no tenía un error: se adapta a un cambio de su entorno.',
  },
  {
    id: 'fases-5',
    type: 'quiz',
    title: 'Verificar y validar',
    prompt: 'La aplicación hace exactamente lo que dice la especificación, pero el cliente descubre que no le sirve porque la especificación estaba mal planteada. ¿Qué ha fallado?',
    options: ['La verificación', 'La validación', 'La compilación', 'La codificación'],
    answer: 1,
    explanation: 'Se ha construido el producto correctamente (verificado), pero no el producto correcto (no validado).',
  },
  {
    id: 'fases-6',
    type: 'quiz',
    title: 'La fase más larga',
    prompt: 'A lo largo de la vida de una aplicación, ¿qué fase suele consumir más tiempo y dinero?',
    options: ['Análisis', 'Codificación', 'Pruebas', 'Mantenimiento'],
    answer: 3,
    explanation: 'Una aplicación se usa y se modifica durante años; el mantenimiento suele superar con creces al desarrollo inicial.',
  },
];
