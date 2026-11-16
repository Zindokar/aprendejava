import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'reto-fizzbuzz-1',
    type: 'code',
    title: 'FizzBuzz clásico',
    prompt:
      'Lee un número *n* y escribe la secuencia de FizzBuzz del 1 al *n*, un elemento por línea.\n\nPara la entrada `15`, la salida termina así:\n\n```text\n13\n14\nFizzBuzz\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Comprueba primero el caso de los múltiplos de 3 y de 5 a la vez; si no, el 15 se quedaría en «Fizz».',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) {
                System.out.println("FizzBuzz");
            } else if (i % 3 == 0) {
                System.out.println("Fizz");
            } else if (i % 5 == 0) {
                System.out.println("Buzz");
            } else {
                System.out.println(i);
            }
        }
    }
}
`,
    tests: [
      { name: 'Hasta 15', stdin: '15\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
      { name: 'Hasta 5', stdin: '5\n', expected: '1\n2\nFizz\n4\nBuzz\n' },
      { name: 'Hasta 1', stdin: '1\n', expected: '1\n' },
    ],
  },
  {
    id: 'reto-fizzbuzz-2',
    type: 'code',
    title: 'FizzBuzz con reglas a la carta',
    prompt:
      'Generaliza el juego: las reglas se leen de la entrada. La primera línea tiene *n*; cada una de las siguientes, un divisor y una palabra. Para cada número del 1 al *n*, se escriben **juntas, en el orden en que se dieron**, las palabras de todos los divisores que lo dividen; si no lo divide ninguno, se escribe el número.\n\nCon las reglas `3 Fizz` y `5 Buzz` sale el FizzBuzz clásico, pero puedes añadir más.\n\nPara la entrada:\n\n```text\n7\n2 Pim\n3 Pam\n```\n\nLa salida es:\n\n```text\n1\nPim\nPam\nPim\n5\nPimPam\n7\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Integer> divisores = new ArrayList<>();
        List<String> palabras = new ArrayList<>();
        while (teclado.hasNextInt()) {
            divisores.add(teclado.nextInt());
            palabras.add(teclado.next());
        }

    }
}
`,
    hint: 'Para cada número, construye un texto vacío y añádele la palabra de cada divisor que lo divida. Si al final sigue vacío, escribe el número.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Integer> divisores = new ArrayList<>();
        List<String> palabras = new ArrayList<>();
        while (teclado.hasNextInt()) {
            divisores.add(teclado.nextInt());
            palabras.add(teclado.next());
        }

        for (int i = 1; i <= n; i++) {
            StringBuilder salida = new StringBuilder();
            for (int j = 0; j < divisores.size(); j++) {
                if (i % divisores.get(j) == 0) {
                    salida.append(palabras.get(j));
                }
            }
            System.out.println(salida.length() == 0 ? String.valueOf(i) : salida.toString());
        }
    }
}
`,
    tests: [
      { name: 'Pim Pam', stdin: '7\n2 Pim\n3 Pam\n', expected: '1\nPim\nPam\nPim\n5\nPimPam\n7\n' },
      { name: 'FizzBuzz', stdin: '15\n3 Fizz\n5 Buzz\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
      { name: 'Tres reglas', stdin: '6\n2 A\n3 B\n6 C\n', expected: '1\nA\nB\nA\n5\nABC\n' },
    ],
  },
];
