import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'recursos-1',
    type: 'code',
    title: 'Um recurso que se fecha sozinho',
    prompt:
      'Faça a classe `Torneira` implementar **`AutoCloseable`**, com um método `close()` que imprima `Torneira fechada`. Depois mude o `main` para usá-la com **try-with-resources**, de modo que ela seja fechada sem chamar `close()` à mão.\n\n```text\nTorneira aberta\nSai água\nTorneira fechada\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Torneira t = new Torneira();
        t.usar();
    }
}

class Torneira {
    Torneira() {
        System.out.println("Torneira aberta");
    }

    void usar() {
        System.out.println("Sai água");
    }
}
`,
    hint: '`class Torneira implements AutoCloseable` com `@Override public void close() { ... }`, e no `main`: `try (Torneira t = new Torneira()) { t.usar(); }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        try (Torneira t = new Torneira()) {
            t.usar();
        }
    }
}

class Torneira implements AutoCloseable {
    Torneira() {
        System.out.println("Torneira aberta");
    }

    void usar() {
        System.out.println("Sai água");
    }

    @Override
    public void close() {
        System.out.println("Torneira fechada");
    }
}
`,
    require: [
      { pattern: 'implements\\s+AutoCloseable', message: '`Torneira` deve implementar `AutoCloseable`.' },
      { pattern: 'try\\s*\\(\\s*Torneira\\s+\\w+\\s*=', message: 'Use try-with-resources: `try (Torneira t = new Torneira()) { ... }`.' },
    ],
    forbid: [{ pattern: '\\.\\s*close\\s*\\(', message: 'Não chame `close()` à mão: deixe o try-with-resources fazer isso.' }],
    tests: [{ name: 'É fechada automaticamente', expected: 'Torneira aberta\nSai água\nTorneira fechada\n' }],
  },
  {
    id: 'recursos-2',
    type: 'code',
    title: 'Somar a partir de um texto',
    prompt:
      'O `main` recebe uma linha com números separados por espaços. Crie um **`Scanner` sobre esse texto** (não sobre o teclado) dentro de um try-with-resources e some todos os números com `hasNextInt()` e `nextInt()`.\n\nPara a entrada `4 8 15 16 23 42`:\n\n```text\nSoma: 108\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linha = teclado.nextLine();
        int soma = 0;

        // Percorra "linha" com outro Scanner, em um try-with-resources

        System.out.println("Soma: " + soma);
    }
}
`,
    hint: '`try (Scanner sc = new Scanner(linha)) { while (sc.hasNextInt()) { soma += sc.nextInt(); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linha = teclado.nextLine();
        int soma = 0;

        try (Scanner sc = new Scanner(linha)) {
            while (sc.hasNextInt()) {
                soma += sc.nextInt();
            }
        }

        System.out.println("Soma: " + soma);
    }
}
`,
    require: [{ pattern: 'try\\s*\\(\\s*Scanner\\s+\\w+\\s*=\\s*new\\s+Scanner\\s*\\(\\s*linha\\s*\\)', message: 'Crie o `Scanner` sobre `linha` dentro dos parênteses do `try`.' }],
    tests: [
      { name: 'Seis números', stdin: '4 8 15 16 23 42\n', expected: 'Soma: 108\n' },
      { name: 'Um', stdin: '7\n', expected: 'Soma: 7\n' },
      { name: 'Com negativos', stdin: '10 -3 -7\n', expected: 'Soma: 0\n' },
    ],
  },
  {
    id: 'recursos-3',
    type: 'code',
    title: 'Fechada antes do catch',
    prompt:
      'Complete o `main` para usar a `Impressora` com try-with-resources e imprimir cada palavra da entrada. Se uma palavra estiver vazia, a impressora lança `IllegalStateException`: capture-a e imprima `Atolamento: ` seguido da mensagem. Repare que a impressora deve aparecer desligada **antes** da mensagem de atolamento.\n\nO `main` lê uma linha com palavras separadas por vírgulas.\n\nPara a entrada `um,,tres`:\n\n```text\nImpressora ligada\num\nImpressora desligada\nAtolamento: folha em branco\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(",");

        // Use a impressora com try-with-resources

    }
}

class Impressora implements AutoCloseable {
    Impressora() {
        System.out.println("Impressora ligada");
    }

    void imprimir(String texto) {
        if (texto.isEmpty()) {
            throw new IllegalStateException("folha em branco");
        }
        System.out.println(texto);
    }

    @Override
    public void close() {
        System.out.println("Impressora desligada");
    }
}
`,
    hint: '`try (Impressora imp = new Impressora()) { for (String p : palavras) { imp.imprimir(p); } } catch (IllegalStateException e) { ... }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(",");

        try (Impressora imp = new Impressora()) {
            for (String p : palavras) {
                imp.imprimir(p);
            }
        } catch (IllegalStateException e) {
            System.out.println("Atolamento: " + e.getMessage());
        }
    }
}

class Impressora implements AutoCloseable {
    Impressora() {
        System.out.println("Impressora ligada");
    }

    void imprimir(String texto) {
        if (texto.isEmpty()) {
            throw new IllegalStateException("folha em branco");
        }
        System.out.println(texto);
    }

    @Override
    public void close() {
        System.out.println("Impressora desligada");
    }
}
`,
    require: [{ pattern: 'try\\s*\\(\\s*Impressora\\s+\\w+\\s*=', message: 'Use try-with-resources com a `Impressora`.' }],
    forbid: [{ pattern: '\\.\\s*close\\s*\\(', message: 'Não chame `close()` à mão.' }],
    tests: [
      { name: 'Atolamento no meio', stdin: 'um,,tres\n', expected: 'Impressora ligada\num\nImpressora desligada\nAtolamento: folha em branco\n' },
      { name: 'Sem atolamentos', stdin: 'a,b\n', expected: 'Impressora ligada\na\nb\nImpressora desligada\n' },
    ],
  },
  {
    id: 'recursos-4',
    type: 'quiz',
    title: 'Ordem de fechamento',
    prompt: 'Em que ordem os recursos são fechados?\n\n```java\ntry (Recurso a = new Recurso("A");\n     Recurso b = new Recurso("B");\n     Recurso c = new Recurso("C")) {\n    // ...\n}\n```',
    options: ['A, B, C', 'C, B, A', 'Em qualquer ordem', 'Só C é fechado'],
    answer: 1,
    explanation: 'Eles são fechados em ordem inversa à abertura: o último aberto pode depender dos anteriores.',
  },
  {
    id: 'recursos-5',
    type: 'quiz',
    title: 'O que um recurso precisa',
    prompt: 'O que uma classe deve cumprir para poder ser declarada entre os parênteses de um try-with-resources?',
    options: ['Herdar de `Exception`', 'Implementar `AutoCloseable` (ou `Closeable`)', 'Ter um construtor sem parâmetros', 'Ser `final`'],
    answer: 1,
    explanation: 'Java precisa saber que o objeto tem um método `close()` para chamar, e é a interface que garante isso.',
  },
  {
    id: 'recursos-6',
    type: 'quiz',
    title: 'Vantagem sobre o finally',
    prompt: 'Qual é a principal vantagem do try-with-resources em relação a fechar o recurso em um `finally`?',
    options: [
      'O programa é executado mais rápido',
      'O recurso é sempre fechado, de forma automática e com menos código propenso a erros',
      'Evita que ocorram exceções',
      'Permite usar o recurso depois do bloco',
    ],
    answer: 1,
    explanation: 'Faz o mesmo que um `finally` bem escrito, mas sem precisar escrevê-lo, e lida bem com vários recursos e com falhas ao fechar.',
  },
];
