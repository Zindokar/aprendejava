import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'math-1',
    type: 'code',
    title: 'A hipotenusa',
    prompt:
      'Leia os dois catetos de um triângulo retângulo (inteiros) e calcule a hipotenusa com o teorema de Pitágoras, usando `Math.sqrt` e `Math.pow`. Mostre-a com **duas casas decimais**.\n\nPara a entrada `3 4`:\n\n```text\nHipotenusa: 5,00\n```',
    starter,
    hint: '`Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2))` e um `printf` com `%.2f`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        double h = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
        System.out.printf("Hipotenusa: %.2f%n", h);
    }
}
`,
    require: [{ pattern: 'Math\\s*\\.\\s*sqrt', message: 'Use `Math.sqrt`.' }],
    tests: [
      { name: '3 e 4', stdin: '3 4\n', expected: 'Hipotenusa: 5,00\n' },
      { name: '1 e 1', stdin: '1 1\n', expected: 'Hipotenusa: 1,41\n' },
      { name: '5 e 12', stdin: '5 12\n', expected: 'Hipotenusa: 13,00\n' },
    ],
  },
  {
    id: 'math-2',
    type: 'code',
    title: 'Latas de tinta',
    prompt:
      'Uma lata de tinta cobre 12 metros quadrados. Leia a área a pintar (um inteiro, em m²) e calcule quantas latas **inteiras** é preciso comprar: não se vendem meias latas, então é preciso arredondar **para cima**.\n\nPara a entrada `30`:\n\n```text\nLatas: 3\n```',
    starter,
    hint: '`Math.ceil(area / 12.0)` arredonda para cima (atenção: divida por `12.0` para não fazer divisão inteira) e devolve um `double`: converta-o para `int`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int area = teclado.nextInt();
        int latas = (int) Math.ceil(area / 12.0);
        System.out.println("Latas: " + latas);
    }
}
`,
    tests: [
      { name: '30 m²', stdin: '30\n', expected: 'Latas: 3\n' },
      { name: 'Exatamente 24 m²', stdin: '24\n', expected: 'Latas: 2\n' },
      { name: '1 m²', stdin: '1\n', expected: 'Latas: 1\n' },
      { name: '25 m²', stdin: '25\n', expected: 'Latas: 3\n' },
    ],
  },
  {
    id: 'math-3',
    type: 'code',
    title: 'Acaso dentro de um intervalo',
    prompt:
      'Leia dois inteiros, `min` e `max`. Gere **500 números aleatórios** entre `min` e `max` (ambos incluídos) com um objeto `Random` e verifique que nenhum sai do intervalo. Imprima o resultado da verificação.\n\nPara a entrada `10 20`:\n\n```text\nGerados: 500\nTodos entre 10 e 20: true\n```',
    starter: java`
import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int min = teclado.nextInt();
        int max = teclado.nextInt();

    }
}
`,
    hint: 'A fórmula é `acaso.nextInt(max - min + 1) + min`. Use uma flag `boolean` que passe a `false` se algum número for menor que `min` ou maior que `max`.',
    solution: java`
import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int min = teclado.nextInt();
        int max = teclado.nextInt();
        Random acaso = new Random();
        boolean dentro = true;
        int gerados = 0;
        for (int i = 0; i < 500; i++) {
            int n = acaso.nextInt(max - min + 1) + min;
            gerados++;
            if (n < min || n > max) {
                dentro = false;
            }
        }
        System.out.println("Gerados: " + gerados);
        System.out.println("Todos entre " + min + " e " + max + ": " + dentro);
    }
}
`,
    require: [
      { pattern: 'new\\s+Random\\s*\\(', message: 'Crie um objeto `Random`.' },
      { pattern: '\\.\\s*nextInt\\s*\\(', message: 'Gere os números com `nextInt`.' },
    ],
    tests: [
      { name: 'Entre 10 e 20', stdin: '10 20\n', expected: 'Gerados: 500\nTodos entre 10 e 20: true\n' },
      { name: 'Entre -5 e 5', stdin: '-5 5\n', expected: 'Gerados: 500\nTodos entre -5 e 5: true\n' },
      { name: 'Um único valor possível', stdin: '7 7\n', expected: 'Gerados: 500\nTodos entre 7 e 7: true\n' },
    ],
  },
  {
    id: 'math-4',
    type: 'code',
    title: 'Analisar uma senha',
    prompt:
      'Leia uma senha (uma palavra) e conte quantas **letras maiúsculas**, quantas **minúsculas** e quantos **dígitos** ela tem, usando os métodos de `Character`.\n\nPara a entrada `Java21Show`:\n\n```text\nMaiúsculas: 2\nMinúsculas: 6\nDígitos: 2\n```',
    starter,
    hint: 'Percorra o texto com `charAt(i)` e use `Character.isUpperCase(c)`, `Character.isLowerCase(c)` e `Character.isDigit(c)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String senha = teclado.next();
        int maiusculas = 0;
        int minusculas = 0;
        int digitos = 0;
        for (int i = 0; i < senha.length(); i++) {
            char c = senha.charAt(i);
            if (Character.isUpperCase(c)) {
                maiusculas++;
            } else if (Character.isLowerCase(c)) {
                minusculas++;
            } else if (Character.isDigit(c)) {
                digitos++;
            }
        }
        System.out.println("Maiúsculas: " + maiusculas);
        System.out.println("Minúsculas: " + minusculas);
        System.out.println("Dígitos: " + digitos);
    }
}
`,
    require: [{ pattern: 'Character\\s*\\.\\s*is', message: 'Use os métodos da classe `Character`.' }],
    tests: [
      { name: 'Java21Show', stdin: 'Java21Show\n', expected: 'Maiúsculas: 2\nMinúsculas: 6\nDígitos: 2\n' },
      { name: 'Só símbolos', stdin: '#!?\n', expected: 'Maiúsculas: 0\nMinúsculas: 0\nDígitos: 0\n' },
      { name: 'Só dígitos', stdin: '1234\n', expected: 'Maiúsculas: 0\nMinúsculas: 0\nDígitos: 4\n' },
    ],
  },
  {
    id: 'math-5',
    type: 'quiz',
    title: 'Um dado de 6 faces',
    prompt: 'Com `Random acaso = new Random();`, que expressão simula corretamente um dado (valores de 1 a 6, todos possíveis)?',
    options: ['`acaso.nextInt(6)`', '`acaso.nextInt(6) + 1`', '`acaso.nextInt(7)`', '`acaso.nextInt(5) + 1`'],
    answer: 1,
    explanation: '`nextInt(6)` dá valores de 0 a 5; somando 1 ficam de 1 a 6. As outras opções incluem o 0 ou deixam o 6 de fora.',
  },
  {
    id: 'math-6',
    type: 'quiz',
    title: 'Arredondamentos',
    prompt: 'Qual é o valor de `(int) 4.9`, de `Math.round(4.5)` e de `Math.floor(-4.2)`, nessa ordem?',
    options: ['`5`, `5` e `-4.0`', '`4`, `5` e `-5.0`', '`4`, `4` e `-4.0`', '`5`, `4` e `-5.0`'],
    answer: 1,
    explanation: 'O casting trunca (4), `round` arredonda para o mais próximo (5) e `floor` desce para o inteiro inferior, que nos negativos é -5.',
  },
];
