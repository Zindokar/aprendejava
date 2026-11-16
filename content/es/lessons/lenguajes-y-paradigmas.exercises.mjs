import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'paradigmas-1',
    type: 'code',
    title: 'De imperativo a funcional',
    prompt:
      'El método `palabrasLargas` está escrito en estilo **imperativo**: crea una lista vacía y la va rellenando en un bucle. Reescríbelo en estilo **funcional**, con un único stream y sin modificar variables: las palabras de más de 4 letras, en mayúsculas.\n\nPara la entrada `el sol brilla sobre la montaña`:\n\n```text\n[BRILLA, SOBRE, MONTAÑA]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palabras = List.of(teclado.nextLine().split(" "));
        System.out.println(palabrasLargas(palabras));
    }

    static List<String> palabrasLargas(List<String> palabras) {
        List<String> resultado = new ArrayList<>();
        for (String p : palabras) {
            if (p.length() > 4) {
                resultado.add(p.toUpperCase());
            }
        }
        return resultado;
    }
}
`,
    hint: '`return palabras.stream().filter(p -> p.length() > 4).map(String::toUpperCase).toList();`',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palabras = List.of(teclado.nextLine().split(" "));
        System.out.println(palabrasLargas(palabras));
    }

    static List<String> palabrasLargas(List<String> palabras) {
        return palabras.stream()
                .filter(p -> p.length() > 4)
                .map(String::toUpperCase)
                .toList();
    }
}
`,
    require: [{ pattern: '\\.\\s*stream\\s*\\(\\s*\\)', message: 'Usa un stream.' }],
    forbid: [{ pattern: '\\.\\s*add\\s*\\(', message: 'En estilo funcional no se modifica una lista con `add`.' }],
    tests: [
      { name: 'Ejemplo', stdin: 'el sol brilla sobre la montaña\n', expected: '[BRILLA, SOBRE, MONTAÑA]\n' },
      { name: 'Ninguna', stdin: 'yo y tu\n', expected: '[]\n' },
    ],
  },
  {
    id: 'paradigmas-2',
    type: 'quiz',
    title: 'Sintaxis y semántica',
    prompt: 'Un programa compila sin errores, pero calcula mal la media porque divide entre el número equivocado. ¿Qué tipo de error es?',
    options: ['Léxico', 'Sintáctico', 'Semántico (de lógica)', 'De compilación'],
    answer: 2,
    explanation: 'La sintaxis es correcta (compila), pero el significado no es el que se quería. Estos errores se detectan con pruebas.',
  },
  {
    id: 'paradigmas-3',
    type: 'quiz',
    title: 'Niveles',
    prompt: '¿Qué afirmación sobre el lenguaje ensamblador es correcta?',
    options: [
      'Es un lenguaje de alto nivel independiente del procesador',
      'Representa las instrucciones máquina con mnemónicos y depende del procesador',
      'Es el lenguaje que ejecuta directamente la JVM',
      'Es un lenguaje declarativo',
    ],
    answer: 1,
    explanation: 'Cada instrucción de ensamblador corresponde a una instrucción máquina de un procesador concreto.',
  },
  {
    id: 'paradigmas-4',
    type: 'quiz',
    title: 'Declarativo',
    prompt: '¿Cuál de estos lenguajes es **declarativo**?',
    options: ['C', 'Ensamblador', 'SQL', 'Java en estilo imperativo'],
    answer: 2,
    explanation: 'En SQL se describe qué datos se quieren; el gestor de base de datos decide cómo obtenerlos.',
  },
  {
    id: 'paradigmas-5',
    type: 'quiz',
    title: 'Pilares de la POO',
    prompt: '¿Cuál de estos **no** es un pilar de la programación orientada a objetos?',
    options: ['Encapsulación', 'Herencia', 'Polimorfismo', 'Recursividad'],
    answer: 3,
    explanation: 'La recursividad es una técnica que se usa en cualquier paradigma; los pilares de la POO son encapsulación, herencia, polimorfismo y abstracción.',
  },
  {
    id: 'paradigmas-6',
    type: 'quiz',
    title: 'Tipado',
    prompt: 'En Java, `int x = "hola";` no compila. ¿Qué característica del lenguaje lo explica?',
    options: ['Que es interpretado', 'Que tiene tipado estático: los tipos se comprueban al compilar', 'Que es funcional', 'Que es de bajo nivel'],
    answer: 1,
    explanation: 'En un lenguaje de tipado dinámico, como Python, el error aparecería al ejecutar esa línea.',
  },
];
