import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'trycatch-1',
    type: 'code',
    title: 'Converter sem quebrar',
    prompt:
      'O programa lê várias palavras e soma as que são números inteiros. Agora mesmo, assim que encontra uma que não é, ele é interrompido com uma `NumberFormatException`. Capture a exceção para que ele **ignore** as palavras que não são números e continue somando.\n\nPara a entrada `5 3 ola 10 x2`:\n\n```text\nIgnorada: ola\nIgnorada: x2\nSoma: 18\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");
        int soma = 0;

        for (String p : palavras) {
            soma += Integer.parseInt(p);
        }
        System.out.println("Soma: " + soma);
    }
}
`,
    hint: 'Coloque `soma += Integer.parseInt(p);` em um `try` e, em `catch (NumberFormatException e)`, imprima `"Ignorada: " + p`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");
        int soma = 0;

        for (String p : palavras) {
            try {
                soma += Integer.parseInt(p);
            } catch (NumberFormatException e) {
                System.out.println("Ignorada: " + p);
            }
        }
        System.out.println("Soma: " + soma);
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*NumberFormatException\\b', message: 'Capture `NumberFormatException`.' }],
    tests: [
      { name: 'Com palavras não numéricas', stdin: '5 3 ola 10 x2\n', expected: 'Ignorada: ola\nIgnorada: x2\nSoma: 18\n' },
      { name: 'Só números', stdin: '1 2 3\n', expected: 'Soma: 6\n' },
      { name: 'Nada numérico', stdin: 'a b\n', expected: 'Ignorada: a\nIgnorada: b\nSoma: 0\n' },
      { name: 'Negativos', stdin: '-4 10 3.5\n', expected: 'Ignorada: 3.5\nSoma: 6\n' },
    ],
  },
  {
    id: 'trycatch-2',
    type: 'code',
    title: 'Pedir até ser um número',
    prompt:
      'Complete o método `lerInteiro`: ele deve ler com `nextInt()` e, se o usuário digitar algo que não é um número, mostrar `Inválido: ` seguido do que ele digitou e tentar de novo até conseguir um inteiro.\n\nPara a entrada `tres 3,5 3`:\n\n```text\nInválido: tres\nInválido: 3,5\nVocê digitou 3\n```',
    starter: java`
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = lerInteiro(teclado);
        System.out.println("Você digitou " + n);
    }

    static int lerInteiro(Scanner teclado) {
        // Complete
        return teclado.nextInt();
    }
}
`,
    hint: 'Um laço `while (true)` com um `try { return teclado.nextInt(); }` e um `catch (InputMismatchException e)` que faça `System.out.println("Inválido: " + teclado.next());`',
    solution: java`
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = lerInteiro(teclado);
        System.out.println("Você digitou " + n);
    }

    static int lerInteiro(Scanner teclado) {
        while (true) {
            try {
                return teclado.nextInt();
            } catch (InputMismatchException e) {
                System.out.println("Inválido: " + teclado.next());
            }
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*InputMismatchException\\b', message: 'Capture `InputMismatchException`.' }],
    tests: [
      { name: 'Duas tentativas erradas', stdin: 'tres 3,5 3\n', expected: 'Inválido: tres\nInválido: 3,5\nVocê digitou 3\n' },
      { name: 'De primeira', stdin: '42\n', expected: 'Você digitou 42\n' },
      { name: 'Negativo depois de erro', stdin: 'menos -7\n', expected: 'Inválido: menos\nVocê digitou -7\n' },
    ],
  },
  {
    id: 'trycatch-3',
    type: 'code',
    title: 'Cada erro, sua mensagem',
    prompt:
      'O programa lê pares de valores: um texto com uma **posição** e um texto com um **divisor**. Para cada par, mostra `tabela[posição] / divisor`. Acrescente os `catch` necessários para mostrar:\n\n- `Formato incorreto` se algum não for um número.\n- `Posição inexistente` se a posição estiver fora da tabela.\n- `Divisão por zero` se o divisor for 0.\n\nO `main` lê quantos pares há e os pares.\n\nPara a entrada `4 1 5 9 2 x 3 0 0`:\n\n```text\n4\nPosição inexistente\nFormato incorreto\nDivisão por zero\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] tabela = { 10, 20, 30 };
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            String pos = teclado.next();
            String div = teclado.next();
            int p = Integer.parseInt(pos);
            int d = Integer.parseInt(div);
            System.out.println(tabela[p] / d);
        }
    }
}
`,
    hint: 'Envolva as três linhas do cálculo em um `try` e acrescente três `catch`: `NumberFormatException`, `ArrayIndexOutOfBoundsException` e `ArithmeticException`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int[] tabela = { 10, 20, 30 };
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            String pos = teclado.next();
            String div = teclado.next();
            try {
                int p = Integer.parseInt(pos);
                int d = Integer.parseInt(div);
                System.out.println(tabela[p] / d);
            } catch (NumberFormatException e) {
                System.out.println("Formato incorreto");
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("Posição inexistente");
            } catch (ArithmeticException e) {
                System.out.println("Divisão por zero");
            }
        }
    }
}
`,
    require: [
      { pattern: 'catch\\s*\\([^)]*NumberFormatException', message: 'Capture `NumberFormatException`.' },
      { pattern: 'catch\\s*\\([^)]*ArrayIndexOutOfBoundsException', message: 'Capture `ArrayIndexOutOfBoundsException`.' },
      { pattern: 'catch\\s*\\([^)]*ArithmeticException', message: 'Capture `ArithmeticException`.' },
    ],
    tests: [
      { name: 'Um caso de cada', stdin: '4 1 5 9 2 x 3 0 0\n', expected: '4\nPosição inexistente\nFormato incorreto\nDivisão por zero\n' },
      { name: 'Tudo certo', stdin: '2 0 10 2 -3\n', expected: '1\n-10\n' },
      { name: 'Posição negativa', stdin: '1 -1 1\n', expected: 'Posição inexistente\n' },
    ],
  },
  {
    id: 'trycatch-4',
    type: 'code',
    title: 'Aconteça o que acontecer',
    prompt:
      'Acrescente um bloco **`finally`** ao método `processar` que imprima `Processado: ` seguido do texto, tanto se a conversão funcionar como se não.\n\nPara a entrada `8 oito`:\n\n```text\n16\nProcessado: 8\nErro: oito\nProcessado: oito\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        processar(teclado.next());
        processar(teclado.next());
    }

    static void processar(String texto) {
        try {
            System.out.println(Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Erro: " + texto);
        }
    }
}
`,
    hint: '`finally { System.out.println("Processado: " + texto); }` logo depois do `catch`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        processar(teclado.next());
        processar(teclado.next());
    }

    static void processar(String texto) {
        try {
            System.out.println(Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Erro: " + texto);
        } finally {
            System.out.println("Processado: " + texto);
        }
    }
}
`,
    require: [{ pattern: '\\bfinally\\s*\\{', message: 'Acrescente um bloco `finally`.' }],
    tests: [
      { name: 'Um certo e outro errado', stdin: '8 oito\n', expected: '16\nProcessado: 8\nErro: oito\nProcessado: oito\n' },
      { name: 'Os dois errados', stdin: 'a b\n', expected: 'Erro: a\nProcessado: a\nErro: b\nProcessado: b\n' },
    ],
  },
  {
    id: 'trycatch-5',
    type: 'quiz',
    title: 'O que é impresso',
    prompt: 'O que este código imprime?\n\n```java\ntry {\n    System.out.print("A");\n    int x = 5 / 0;\n    System.out.print("B");\n} catch (ArithmeticException e) {\n    System.out.print("C");\n} finally {\n    System.out.print("D");\n}\nSystem.out.print("E");\n```',
    options: ['`ABCDE`', '`ACDE`', '`ACD`', '`ABDE`'],
    answer: 1,
    explanation: 'Imprime-se A; a divisão lança a exceção e B é pulado; executa-se o catch (C), o finally (D) e o programa continua (E).',
  },
  {
    id: 'trycatch-6',
    type: 'quiz',
    title: 'O catch vazio',
    prompt: 'Por que é má prática escrever `catch (Exception e) { }` sem nada dentro?',
    options: [
      'Porque não compila',
      'Porque deixa o programa mais lento',
      'Porque esconde o erro: o programa continua com dados incorretos e ninguém fica sabendo',
      'Porque `Exception` não pode ser capturada',
    ],
    answer: 2,
    explanation: 'Transforma um erro visível em um invisível. Se uma exceção for capturada, é preciso fazer algo com ela.',
  },
];
