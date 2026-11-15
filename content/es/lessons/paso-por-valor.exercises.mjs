import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'valor-1',
    type: 'code',
    title: 'El descuento que no se aplica',
    prompt:
      'El método `aplicarDescuento` intenta rebajar 10 euros el precio, pero como recibe una copia, `main` sigue viendo el precio original. Corrígelo haciendo que el método **devuelva** el precio nuevo y que `main` lo guarde.\n\nPara la entrada `50`:\n\n```text\nPrecio final: 40\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int precio = teclado.nextInt();

        aplicarDescuento(precio);

        System.out.println("Precio final: " + precio);
    }

    static void aplicarDescuento(int precio) {
        precio = precio - 10;
    }
}
`,
    hint: 'Cambia `void` por `int`, devuelve `precio - 10` y en `main` escribe `precio = aplicarDescuento(precio);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int precio = teclado.nextInt();

        precio = aplicarDescuento(precio);

        System.out.println("Precio final: " + precio);
    }

    static int aplicarDescuento(int precio) {
        return precio - 10;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+aplicarDescuento\\s*\\(', message: 'El método `aplicarDescuento` debe devolver un `int`.' },
      { pattern: '=\\s*aplicarDescuento\\s*\\(', message: 'Guarda en `main` el valor que devuelve el método.' },
    ],
    tests: [
      { name: 'De 50 a 40', stdin: '50\n', expected: 'Precio final: 40\n' },
      { name: 'De 10 a 0', stdin: '10\n', expected: 'Precio final: 0\n' },
    ],
  },
  {
    id: 'valor-2',
    type: 'code',
    title: 'Subir de nivel',
    prompt:
      'Define el método `static int subirNivel(int nivel)`, que devuelve el nivel siguiente, **con un máximo de 10** (si ya está en 10, se queda en 10). El `main` lo llama tres veces seguidas.\n\nPara la entrada `8`:\n\n```text\n9\n10\n10\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nivel = teclado.nextInt();

        for (int i = 0; i < 3; i++) {
            nivel = subirNivel(nivel);
            System.out.println(nivel);
        }
    }

    // Define aquí el método subirNivel

}
`,
    hint: 'Si `nivel` es menor que 10, devuelve `nivel + 1`; si no, devuelve 10.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nivel = teclado.nextInt();

        for (int i = 0; i < 3; i++) {
            nivel = subirNivel(nivel);
            System.out.println(nivel);
        }
    }

    static int subirNivel(int nivel) {
        if (nivel < 10) {
            return nivel + 1;
        }
        return 10;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+subirNivel\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Define `static int subirNivel(int nivel)`.' }],
    tests: [
      { name: 'Desde 8', stdin: '8\n', expected: '9\n10\n10\n' },
      { name: 'Desde 1', stdin: '1\n', expected: '2\n3\n4\n' },
      { name: 'Desde 10', stdin: '10\n', expected: '10\n10\n10\n' },
    ],
  },
  {
    id: 'valor-3',
    type: 'quiz',
    title: 'Primitivo por valor',
    prompt:
      '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        triplicar(n);\n        System.out.println(n);\n    }\n\n    static void triplicar(int n) {\n        n = n * 3;\n    }\n}\n```',
    options: ['`15`', '`5`', '`8`', 'No compila'],
    answer: 1,
    explanation: 'El parámetro `n` es una copia: se triplica la copia, que desaparece al terminar el método. La variable de `main` no cambia.',
  },
  {
    id: 'valor-4',
    type: 'quiz',
    title: 'Dentro del objeto',
    prompt:
      '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int[] datos = {1, 2, 3};\n        cambiar(datos);\n        System.out.println(datos[0]);\n    }\n\n    static void cambiar(int[] lista) {\n        lista[0] = 10;\n    }\n}\n```',
    options: ['`1`', '`10`', '`3`', 'No compila'],
    answer: 1,
    explanation: 'Se copia la referencia, pero las dos apuntan al mismo array. El método modifica el contenido, y eso sí lo ve quien llama.',
  },
  {
    id: 'valor-5',
    type: 'quiz',
    title: 'Reasignar la referencia',
    prompt:
      '¿Qué imprime este programa?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int[] datos = {1, 2, 3};\n        cambiar(datos);\n        System.out.println(datos[0]);\n    }\n\n    static void cambiar(int[] lista) {\n        lista = new int[] {7, 8, 9};\n    }\n}\n```',
    options: ['`1`', '`7`', '`9`', 'No compila'],
    answer: 0,
    explanation: 'El método hace que **su copia** de la referencia apunte a un array nuevo. La variable `datos` de `main` sigue apuntando al array original.',
  },
  {
    id: 'valor-6',
    type: 'quiz',
    title: 'La frase correcta',
    prompt: '¿Cuál de estas afirmaciones sobre Java es cierta?',
    options: [
      'Los primitivos se pasan por valor y los objetos por referencia',
      'Todo se pasa por valor; con los objetos, el valor que se copia es la referencia',
      'Todo se pasa por referencia',
      'Depende de si el método es `static` o no',
    ],
    answer: 1,
    explanation: 'Java solo tiene paso por valor. Con los tipos referencia se copia la referencia, y por eso el método puede modificar el contenido del objeto, pero no cambiar a qué apunta la variable original.',
  },
];
