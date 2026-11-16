import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'reto-fizzbuzz-1',
    type: 'code',
    title: 'Classic FizzBuzz',
    prompt:
      'Read a number *n* and write the FizzBuzz sequence from 1 to *n*, one element per line.\n\nFor the input `15`, the output ends like this:\n\n```text\n13\n14\nFizzBuzz\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

    }
}
`,
    hint: 'First check the case of multiples of both 3 and 5; otherwise, 15 would be left as "Fizz".',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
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
      { name: 'Up to 15', stdin: '15\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
      { name: 'Up to 5', stdin: '5\n', expected: '1\n2\nFizz\n4\nBuzz\n' },
      { name: 'Up to 1', stdin: '1\n', expected: '1\n' },
    ],
  },
  {
    id: 'reto-fizzbuzz-2',
    type: 'code',
    title: 'FizzBuzz with custom rules',
    prompt:
      'Generalize the game: the rules are read from the input. The first line has *n*; each of the following, a divisor and a word. For each number from 1 to *n*, you write **together, in the order they were given**, the words of all the divisors that divide it; if none divides it, you write the number.\n\nWith the rules `3 Fizz` and `5 Buzz` you get the classic FizzBuzz, but you can add more.\n\nFor the input:\n\n```text\n7\n2 Ping\n3 Pong\n```\n\nThe output is:\n\n```text\n1\nPing\nPong\nPing\n5\nPingPong\n7\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Integer> divisors = new ArrayList<>();
        List<String> words = new ArrayList<>();
        while (keyboard.hasNextInt()) {
            divisors.add(keyboard.nextInt());
            words.add(keyboard.next());
        }

    }
}
`,
    hint: 'For each number, build an empty text and add to it the word of each divisor that divides it. If it is still empty at the end, write the number.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Integer> divisors = new ArrayList<>();
        List<String> words = new ArrayList<>();
        while (keyboard.hasNextInt()) {
            divisors.add(keyboard.nextInt());
            words.add(keyboard.next());
        }

        for (int i = 1; i <= n; i++) {
            StringBuilder output = new StringBuilder();
            for (int j = 0; j < divisors.size(); j++) {
                if (i % divisors.get(j) == 0) {
                    output.append(words.get(j));
                }
            }
            System.out.println(output.length() == 0 ? String.valueOf(i) : output.toString());
        }
    }
}
`,
    tests: [
      { name: 'Ping Pong', stdin: '7\n2 Ping\n3 Pong\n', expected: '1\nPing\nPong\nPing\n5\nPingPong\n7\n' },
      { name: 'FizzBuzz', stdin: '15\n3 Fizz\n5 Buzz\n', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n' },
      { name: 'Three rules', stdin: '6\n2 A\n3 B\n6 C\n', expected: '1\nA\nB\nA\n5\nABC\n' },
    ],
  },
];
