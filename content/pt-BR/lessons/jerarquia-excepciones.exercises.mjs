import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jerarquia-1',
    type: 'code',
    title: 'A ordem importa',
    prompt:
      'Este programa não compila porque o `catch` geral está antes do concreto. Reordene-os para que compile e mostre uma mensagem diferente conforme o caso.\n\nPara a entrada `x 0`:\n\n```text\nNão é um número\nOutro erro: ArithmeticException\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        for (int i = 0; i < 2; i++) {
            String texto = teclado.next();
            try {
                System.out.println(100 / Integer.parseInt(texto));
            } catch (Exception e) {
                System.out.println("Outro erro: " + e.getClass().getSimpleName());
            } catch (NumberFormatException e) {
                System.out.println("Não é um número");
            }
        }
    }
}
`,
    hint: 'Coloque primeiro `catch (NumberFormatException e)` e depois `catch (Exception e)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        for (int i = 0; i < 2; i++) {
            String texto = teclado.next();
            try {
                System.out.println(100 / Integer.parseInt(texto));
            } catch (NumberFormatException e) {
                System.out.println("Não é um número");
            } catch (Exception e) {
                System.out.println("Outro erro: " + e.getClass().getSimpleName());
            }
        }
    }
}
`,
    tests: [
      { name: 'Formato e divisão', stdin: 'x 0\n', expected: 'Não é um número\nOutro erro: ArithmeticException\n' },
      { name: 'Tudo certo', stdin: '4 -50\n', expected: '25\n-2\n' },
    ],
  },
  {
    id: 'jerarquia-2',
    type: 'code',
    title: 'Uma exceção checked',
    prompt:
      'O método `esperar` usa `Thread.sleep`, que lança a exceção **checked** `InterruptedException`, e por isso o programa não compila. Capture-a dentro de `esperar`; se ela ocorrer, imprima `Interrompido`.\n\n```text\nPreparar\nApontar\nJá\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Preparar");
        esperar(100);
        System.out.println("Apontar");
        esperar(100);
        System.out.println("Já");
    }

    static void esperar(int milissegundos) {
        Thread.sleep(milissegundos);
    }
}
`,
    hint: '`try { Thread.sleep(milissegundos); } catch (InterruptedException e) { System.out.println("Interrompido"); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Preparar");
        esperar(100);
        System.out.println("Apontar");
        esperar(100);
        System.out.println("Já");
    }

    static void esperar(int milissegundos) {
        try {
            Thread.sleep(milissegundos);
        } catch (InterruptedException e) {
            System.out.println("Interrompido");
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*InterruptedException\\b', message: 'Capture `InterruptedException`.' }],
    tests: [{ name: 'Compila e espera', expected: 'Preparar\nApontar\nJá\n' }],
  },
  {
    id: 'jerarquia-3',
    type: 'code',
    title: 'Um catch para a família',
    prompt:
      'O método `valorEm` pode falhar de duas formas: com `StringIndexOutOfBoundsException` (posição fora do texto) ou com `ArrayIndexOutOfBoundsException` (posição fora do array). As duas herdam de **`IndexOutOfBoundsException`**. Capture-as com **um único `catch`** dessa superclasse e devolva `-1`.\n\nO `main` lê um texto e uma posição.\n\nPara a entrada `ola 7`:\n\n```text\n-1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        int posicao = teclado.nextInt();
        System.out.println(valorEm(texto, posicao));
    }

    static int valorEm(String texto, int posicao) {
        int[] pesos = { 1, 2, 3, 4, 5 };
        char c = texto.charAt(posicao);
        return pesos[posicao] * c;
    }
}
`,
    hint: 'Envolva o corpo em `try { ... } catch (IndexOutOfBoundsException e) { return -1; }`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        int posicao = teclado.nextInt();
        System.out.println(valorEm(texto, posicao));
    }

    static int valorEm(String texto, int posicao) {
        int[] pesos = { 1, 2, 3, 4, 5 };
        try {
            char c = texto.charAt(posicao);
            return pesos[posicao] * c;
        } catch (IndexOutOfBoundsException e) {
            return -1;
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*IndexOutOfBoundsException\\b', message: 'Capture a superclasse `IndexOutOfBoundsException`.' }],
    forbid: [{ pattern: 'catch\\s*\\([^)]*(String|Array)IndexOutOfBoundsException', message: 'Use um único `catch` da superclasse, não as subclasses.' }],
    tests: [
      { name: 'Fora do texto', stdin: 'ola 7\n', expected: '-1\n' },
      { name: 'Fora do array', stdin: 'abcdefgh 6\n', expected: '-1\n' },
      { name: 'Válida', stdin: 'abc 1\n', expected: '196\n' },
    ],
  },
  {
    id: 'jerarquia-4',
    type: 'quiz',
    title: 'Checked ou unchecked',
    prompt: 'Qual destas exceções é **checked** (o compilador obriga a tratá-la)?',
    options: ['`NullPointerException`', '`IOException`', '`ArithmeticException`', '`NumberFormatException`'],
    answer: 1,
    explanation: '`IOException` herda de `Exception`, mas não de `RuntimeException`. As outras três são subclasses de `RuntimeException`.',
  },
  {
    id: 'jerarquia-5',
    type: 'quiz',
    title: 'O que ele captura',
    prompt: 'Qual destas exceções um `catch (RuntimeException e)` **não** captura?',
    options: ['`ClassCastException`', '`IllegalArgumentException`', '`InterruptedException`', '`ArrayIndexOutOfBoundsException`'],
    answer: 2,
    explanation: '`InterruptedException` herda diretamente de `Exception`: é checked e não faz parte do ramo `RuntimeException`.',
  },
  {
    id: 'jerarquia-6',
    type: 'quiz',
    title: 'Para que servem as checked',
    prompt: 'Por que Java obriga a tratar as exceções checked e não as unchecked?',
    options: [
      'Porque as checked são mais graves que os `Error`',
      'Porque as checked representam problemas externos que podem ocorrer mesmo com o código correto',
      'Porque as unchecked não podem ser capturadas',
      'Por compatibilidade com versões antigas, sem nenhum motivo de projeto',
    ],
    answer: 1,
    explanation: 'Um arquivo que não existe ou uma rede fora do ar não dependem de você; um índice mal calculado sim, e o que cabe é corrigi-lo.',
  },
];
