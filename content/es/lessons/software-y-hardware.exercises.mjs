import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sw-hw-1',
    type: 'code',
    title: 'Ver los bits',
    prompt:
      'Lee un número entero no negativo y muestra su representación en **binario**, en **hexadecimal** y cuántos bits a `1` tiene. Usa `Integer.toBinaryString`, `Integer.toHexString` e `Integer.bitCount`.\n\nPara la entrada `42`:\n\n```text\nBinario: 101010\nHexadecimal: 2a\nBits a 1: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: '`System.out.println("Binario: " + Integer.toBinaryString(n));` y lo mismo con los otros dos métodos.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        System.out.println("Binario: " + Integer.toBinaryString(n));
        System.out.println("Hexadecimal: " + Integer.toHexString(n));
        System.out.println("Bits a 1: " + Integer.bitCount(n));
    }
}
`,
    tests: [
      { name: '42', stdin: '42\n', expected: 'Binario: 101010\nHexadecimal: 2a\nBits a 1: 3\n' },
      { name: '255', stdin: '255\n', expected: 'Binario: 11111111\nHexadecimal: ff\nBits a 1: 8\n' },
      { name: '0', stdin: '0\n', expected: 'Binario: 0\nHexadecimal: 0\nBits a 1: 0\n' },
    ],
  },
  {
    id: 'sw-hw-2',
    type: 'quiz',
    title: 'La idea de Von Neumann',
    prompt: '¿Cuál es la característica principal de la arquitectura de Von Neumann?',
    options: [
      'Que el procesador tiene varios núcleos',
      'Que el programa y los datos se guardan juntos en la misma memoria',
      'Que no necesita memoria RAM',
      'Que cada programa tiene su propio procesador',
    ],
    answer: 1,
    explanation: 'El programa es también un dato almacenado en memoria, que la CPU va leyendo instrucción a instrucción.',
  },
  {
    id: 'sw-hw-3',
    type: 'quiz',
    title: 'Partes de la CPU',
    prompt: '¿Qué parte de la CPU realiza las operaciones aritméticas y lógicas?',
    options: ['La unidad de control', 'La ALU', 'El bus de datos', 'La memoria RAM'],
    answer: 1,
    explanation: 'La ALU (unidad aritmético-lógica) calcula; la unidad de control dirige la búsqueda y ejecución de instrucciones.',
  },
  {
    id: 'sw-hw-4',
    type: 'quiz',
    title: 'Tipos de software',
    prompt: 'Un compilador, un depurador y un IDE son ejemplos de software…',
    options: ['De sistema', 'De aplicación', 'De programación', 'Firmware'],
    answer: 2,
    explanation: 'Son herramientas para crear otros programas.',
  },
  {
    id: 'sw-hw-5',
    type: 'quiz',
    title: 'Libre y gratis',
    prompt: '¿Cuál de estas afirmaciones es correcta?',
    options: [
      'Todo software gratuito es software libre',
      'El software libre permite estudiar, modificar y redistribuir el programa, y puede venderse',
      'El software libre no puede usarse en empresas',
      'El *freeware* da acceso al código fuente',
    ],
    answer: 1,
    explanation: 'Libre se refiere a las libertades del usuario, no al precio. El *freeware* es gratuito pero cerrado.',
  },
  {
    id: 'sw-hw-6',
    type: 'quiz',
    title: 'Más que código',
    prompt: 'Además del programa, ¿qué forma parte del software?',
    options: ['Solo el código ejecutable', 'Los datos, la configuración y la documentación', 'El procesador', 'Los cables de red'],
    answer: 1,
    explanation: 'Un programa sin datos de configuración ni documentación es software incompleto.',
  },
];
