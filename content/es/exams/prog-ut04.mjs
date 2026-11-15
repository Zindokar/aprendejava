import { java } from '../../_helpers.mjs';

export default {
  title: 'Examen UT4 · Uso de objetos y clases de la biblioteca',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Cuál es la relación entre una clase y un objeto?',
      options: [
        'Son dos nombres para lo mismo',
        'La clase es el molde que define atributos y métodos; el objeto es un ejemplar concreto creado a partir de ella',
        'El objeto es el molde y la clase es cada ejemplar',
        'Una clase solo puede tener un objeto',
      ],
      answer: 1,
      explanation: 'De una misma clase se pueden crear muchos objetos (instancias), cada uno con su propio estado.',
    },
    {
      id: 'q2',
      prompt: '¿Qué hace el operador `new`?',
      options: ['Declara una variable', 'Crea un objeto llamando a un constructor de la clase', 'Importa una clase', 'Copia un objeto que ya existe'],
      answer: 1,
      explanation: '`new` reserva memoria para un objeto nuevo y ejecuta el constructor que lo inicializa.',
    },
    {
      id: 'q3',
      prompt: '¿Qué imprime este código?\n\n```java\nStringBuilder a = new StringBuilder("1");\nStringBuilder b = a;\nb.append("2");\nSystem.out.println(a);\n```',
      options: ['`1`', '`12`', '`2`', '`21`'],
      answer: 1,
      explanation: '`b = a` copia la referencia: las dos variables apuntan al mismo objeto.',
    },
    {
      id: 'q4',
      prompt: '¿Cuál es la forma correcta de comprobar si dos variables `String`, `a` y `b`, contienen el mismo texto?',
      options: ['`a == b`', '`a.equals(b)`', '`a = b`', '`a.compare(b)`'],
      answer: 1,
      explanation: '`equals` compara el contenido. `==` compara si son el mismo objeto.',
    },
    {
      id: 'q5',
      prompt: '¿Qué imprime este código?\n\n```java\nString s = "java";\ns.toUpperCase();\nSystem.out.println(s);\n```',
      options: ['`JAVA`', '`java`', '`Java`', 'No compila'],
      answer: 1,
      explanation: 'Los `String` son inmutables: `toUpperCase()` devuelve otro texto, que aquí no se guarda.',
    },
    {
      id: 'q6',
      prompt: '¿Qué ocurre al ejecutar este código?\n\n```java\nString nombre = null;\nSystem.out.println(nombre.length());\n```',
      options: ['Imprime `0`', 'Imprime `null`', 'Se produce un `NullPointerException`', 'No compila'],
      answer: 2,
      explanation: 'No se puede llamar a un método a través de una referencia que vale `null`.',
    },
    {
      id: 'q7',
      prompt: '¿Qué devuelve `"Programar".indexOf("gra")`?',
      options: ['`2`', '`3`', '`4`', '`-1`'],
      answer: 1,
      explanation: 'Las posiciones empiezan en 0: P(0) r(1) o(2) g(3). El fragmento empieza en la 3.',
    },
    {
      id: 'q8',
      prompt: '¿Cuál de estas llamadas usa correctamente la clase `Math`?',
      options: ['`Math m = new Math(); m.sqrt(9);`', '`Math.sqrt(9)`', '`9.sqrt()`', '`sqrt.Math(9)`'],
      answer: 1,
      explanation: 'Los métodos de `Math` son estáticos: se llaman sobre la clase, sin crear ningún objeto.',
    },
    {
      id: 'q9',
      prompt: '¿Qué clase envoltorio corresponde al tipo primitivo `int`?',
      options: ['`Int`', '`Integer`', '`Number`', '`Entero`'],
      answer: 1,
      explanation: 'Casi todas se llaman igual que el primitivo con mayúscula; las excepciones son `Integer` y `Character`.',
    },
    {
      id: 'q10',
      prompt: '¿Dónde se escriben las sentencias `import`?',
      options: ['Dentro de `main`', 'Al principio del fichero, antes de la clase', 'Al final del fichero', 'Dentro de la clase, antes del primer método'],
      answer: 1,
      explanation: 'Los `import` van al principio del fichero, antes de la declaración de la clase.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut04-p1',
      title: 'Problema 1 · Iniciales',
      prompt:
        'Lee un nombre completo formado por varias palabras separadas por un espacio y muestra sus **iniciales en mayúsculas**, cada una seguida de un punto. Después, en otra línea, el número de palabras.\n\nPara la entrada `ada augusta lovelace`:\n\n```text\nA.A.L.\n3 palabras\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();
        String[] palabras = nombre.trim().split(" ");
        StringBuilder iniciales = new StringBuilder();
        for (int i = 0; i < palabras.length; i++) {
            iniciales.append(Character.toUpperCase(palabras[i].charAt(0))).append(".");
        }
        System.out.println(iniciales);
        System.out.println(palabras.length + " palabras");
    }
}
`,
      tests: [
        { name: 'Ejemplo del enunciado', stdin: 'ada augusta lovelace\n', expected: 'A.A.L.\n3 palabras\n' },
        { name: 'Ya en mayúsculas', stdin: 'Alan Turing\n', expected: 'A.T.\n2 palabras\n' },
        { name: 'Cuatro palabras', stdin: 'grace brewster murray hopper\n', expected: 'G.B.M.H.\n4 palabras\n' },
      ],
    },
    {
      id: 'exam-prog-ut04-p2',
      title: 'Problema 2 · La edad',
      prompt:
        'Lee dos fechas, cada una como tres enteros (año, mes y día): la de nacimiento de una persona y la fecha actual. Imprime cuántos **años cumplidos** tiene y si es **mayor de edad** (18 años o más).\n\nPara la entrada `2007 6 20 2025 6 19`:\n\n```text\nEdad: 17\nMayor de edad: false\n```',
      starter: java`
import java.time.LocalDate;
import java.time.Period;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate nacimiento = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate hoy = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

    }
}
`,
      hint: null,
      solution: java`
import java.time.LocalDate;
import java.time.Period;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate nacimiento = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate hoy = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        int edad = Period.between(nacimiento, hoy).getYears();
        System.out.println("Edad: " + edad);
        System.out.println("Mayor de edad: " + (edad >= 18));
    }
}
`,
      tests: [
        { name: 'La víspera del cumpleaños', stdin: '2007 6 20 2025 6 19\n', expected: 'Edad: 17\nMayor de edad: false\n' },
        { name: 'El día del cumpleaños', stdin: '2007 6 20 2025 6 20\n', expected: 'Edad: 18\nMayor de edad: true\n' },
        { name: 'Nacida un 29 de febrero', stdin: '2004 2 29 2025 2 28\n', expected: 'Edad: 20\nMayor de edad: true\n' },
        { name: 'Un bebé', stdin: '2025 1 1 2025 6 1\n', expected: 'Edad: 0\nMayor de edad: false\n' },
      ],
    },
  ],
};
