import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'referencias-1',
    type: 'code',
    title: 'Una copia de verdad',
    prompt:
      'El programa quiere conservar el texto original y trabajar con una copia, pero como `copia = original` solo copia la referencia, se modifican los dos. Arréglalo para que `copia` sea un **objeto distinto** con el mismo contenido inicial.\n\n```text\nOriginal: plan\nCopia: plan B\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder original = new StringBuilder("plan");
        StringBuilder copia = original;

        copia.append(" B");

        System.out.println("Original: " + original);
        System.out.println("Copia: " + copia);
    }
}
`,
    hint: 'Crea otro objeto a partir del primero: `new StringBuilder(original)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder original = new StringBuilder("plan");
        StringBuilder copia = new StringBuilder(original);

        copia.append(" B");

        System.out.println("Original: " + original);
        System.out.println("Copia: " + copia);
    }
}
`,
    require: [{ pattern: 'new\\s+StringBuilder[\\s\\S]*new\\s+StringBuilder', message: 'Hacen falta dos objetos: crea la copia con otro `new StringBuilder(...)`.' }],
    tests: [{ name: 'El original no cambia', expected: 'Original: plan\nCopia: plan B\n' }],
  },
  {
    id: 'referencias-2',
    type: 'code',
    title: 'Antes de usar, comprobar',
    prompt:
      'El método `longitud` falla con un `NullPointerException` cuando recibe `null`. Modifícalo para que, en ese caso, devuelva `0`. El `main` no se toca.\n\n```text\n4\n0\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(longitud("Java"));
        System.out.println(longitud(""));
        System.out.println(longitud(null));
    }

    static int longitud(String texto) {
        return texto.length();
    }
}
`,
    hint: 'Antes de llamar a `length()`, comprueba `if (texto == null) { return 0; }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(longitud("Java"));
        System.out.println(longitud(""));
        System.out.println(longitud(null));
    }

    static int longitud(String texto) {
        if (texto == null) {
            return 0;
        }
        return texto.length();
    }
}
`,
    require: [{ pattern: 'null', message: 'Comprueba si el texto es `null`.' }],
    forbid: [{ pattern: '\\btry\\b', message: 'No uses `try`: comprueba el `null` antes de usar el objeto.' }],
    tests: [{ name: 'Sin NullPointerException', expected: '4\n0\n0\n' }],
  },
  {
    id: 'referencias-3',
    type: 'quiz',
    title: 'Dos nombres, un objeto',
    prompt:
      '¿Qué imprime este código?\n\n```java\nStringBuilder a = new StringBuilder("x");\nStringBuilder b = a;\nb.append("y");\na.append("z");\nSystem.out.println(b);\n```',
    options: ['`xy`', '`xyz`', '`xz`', '`x`'],
    answer: 1,
    explanation: 'Solo hay un `new`, así que `a` y `b` son el mismo objeto: los dos `append` actúan sobre él.',
  },
  {
    id: 'referencias-4',
    type: 'quiz',
    title: 'Comparar con ==',
    prompt:
      '¿Qué imprime este código?\n\n```java\nStringBuilder a = new StringBuilder("hola");\nStringBuilder b = new StringBuilder("hola");\nSystem.out.println(a == b);\n```',
    options: ['`true`, porque tienen el mismo texto', '`false`, porque son dos objetos distintos', 'No compila', 'Depende de la JVM'],
    answer: 1,
    explanation: 'Con objetos, `==` compara referencias. Cada `new` crea un objeto distinto, aunque el contenido coincida.',
  },
  {
    id: 'referencias-5',
    type: 'quiz',
    title: 'El recolector de basura',
    prompt: '¿Cuándo puede el recolector de basura eliminar un objeto?',
    options: [
      'Cuando el programador llama a `delete`',
      'Cuando ya no queda ninguna referencia que apunte a él',
      'Justo al terminar la línea en la que se creó',
      'Nunca: los objetos viven hasta que el programa termina',
    ],
    answer: 1,
    explanation: 'Un objeto inalcanzable es candidato a ser recogido. Es automático y la JVM decide cuándo hacerlo.',
  },
  {
    id: 'referencias-6',
    type: 'quiz',
    title: 'NullPointerException',
    prompt: '¿Cuál de estas líneas provoca un `NullPointerException`?\n\n```java\nString s = null;\n```',
    options: ['`System.out.println(s);`', '`if (s == null) { ... }`', '`int n = s.length();`', '`String t = s;`'],
    answer: 2,
    explanation: 'La excepción salta al llamar a un método (o acceder a un miembro) a través de una referencia nula. Imprimir, comparar o copiar un `null` no da error.',
  },
];
