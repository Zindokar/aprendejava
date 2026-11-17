import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'reto-fizzbuzz-1',
    type: 'code',
    title: 'FizzBuzz clássico',
    prompt:
      'Leia um número *n* e escreva a sequência do FizzBuzz de 1 a *n*, um elemento por linha.\n\nPara a entrada `15`, a saída termina assim:\n\n```text\n13\n14\nFizzBuzz\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: 'Verifique primeiro o caso dos múltiplos de 3 e de 5 ao mesmo tempo; senão, o 15 ficaria em «Fizz».',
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
      { name: 'Até 15', stdin: '15\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
      { name: 'Até 5', stdin: '5\n', expected: '1\n2\nFizz\n4\nBuzz\n' },
      { name: 'Até 1', stdin: '1\n', expected: '1\n' },
    ],
  },
  {
    id: 'reto-fizzbuzz-2',
    type: 'code',
    title: 'FizzBuzz com regras sob medida',
    prompt:
      'Generalize o jogo: as regras são lidas da entrada. A primeira linha tem *n*; cada uma das seguintes, um divisor e uma palavra. Para cada número de 1 a *n*, escrevem-se **juntas, na ordem em que foram dadas**, as palavras de todos os divisores que o dividem; se nenhum o dividir, escreve-se o número.\n\nCom as regras `3 Fizz` e `5 Buzz` sai o FizzBuzz clássico, mas você pode acrescentar mais.\n\nPara a entrada:\n\n```text\n7\n2 Pim\n3 Pam\n```\n\nA saída é:\n\n```text\n1\nPim\nPam\nPim\n5\nPimPam\n7\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Integer> divisores = new ArrayList<>();
        List<String> palavras = new ArrayList<>();
        while (teclado.hasNextInt()) {
            divisores.add(teclado.nextInt());
            palavras.add(teclado.next());
        }

    }
}
`,
    hint: 'Para cada número, monte um texto vazio e acrescente a palavra de cada divisor que o divide. Se no final ele continuar vazio, escreva o número.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Integer> divisores = new ArrayList<>();
        List<String> palavras = new ArrayList<>();
        while (teclado.hasNextInt()) {
            divisores.add(teclado.nextInt());
            palavras.add(teclado.next());
        }

        for (int i = 1; i <= n; i++) {
            StringBuilder saida = new StringBuilder();
            for (int j = 0; j < divisores.size(); j++) {
                if (i % divisores.get(j) == 0) {
                    saida.append(palavras.get(j));
                }
            }
            System.out.println(saida.length() == 0 ? String.valueOf(i) : saida.toString());
        }
    }
}
`,
    tests: [
      { name: 'Pim Pam', stdin: '7\n2 Pim\n3 Pam\n', expected: '1\nPim\nPam\nPim\n5\nPimPam\n7\n' },
      { name: 'FizzBuzz', stdin: '15\n3 Fizz\n5 Buzz\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
      { name: 'Três regras', stdin: '6\n2 A\n3 B\n6 C\n', expected: '1\nA\nB\nA\n5\nABC\n' },
    ],
  },
];
