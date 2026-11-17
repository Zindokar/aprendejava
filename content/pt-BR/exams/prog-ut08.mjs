import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT8 · Controle de exceções',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'O que este código imprime?\n\n```java\ntry {\n    System.out.print("1");\n    Integer.parseInt("dois");\n    System.out.print("2");\n} catch (NumberFormatException e) {\n    System.out.print("3");\n}\nSystem.out.print("4");\n```',
      options: ['`1234`', '`134`', '`13`', '`124`'],
      answer: 1,
      explanation: 'Depois da exceção, o resto do `try` é pulado, o `catch` é executado e o programa continua.',
    },
    {
      id: 'q2',
      prompt: 'Quando o bloco `finally` é executado?',
      options: [
        'Só se ocorrer uma exceção',
        'Só se não ocorrer nenhuma exceção',
        'Sempre, tanto se houver exceção como se não, e até se houver um `return`',
        'Só se a exceção não for capturada',
      ],
      answer: 2,
      explanation: 'Por isso ele é o lugar para o código de limpeza.',
    },
    {
      id: 'q3',
      prompt: 'Por que este código não compila?\n\n```java\ntry {\n    int x = 10 / 0;\n} catch (RuntimeException e) {\n    System.out.println("A");\n} catch (ArithmeticException e) {\n    System.out.println("B");\n}\n```',
      options: [
        'Porque `10 / 0` não compila',
        'Porque o segundo `catch` é inalcançável: `ArithmeticException` já é capturada pelo primeiro',
        'Porque não é possível colocar dois `catch` seguidos',
        'Porque falta um `finally`',
      ],
      answer: 1,
      explanation: 'Os tipos mais concretos devem vir antes das suas superclasses.',
    },
    {
      id: 'q4',
      prompt: 'Qual destas exceções é **unchecked**?',
      options: ['`IOException`', '`InterruptedException`', '`IllegalArgumentException`', '`FileNotFoundException`'],
      answer: 2,
      explanation: '`IllegalArgumentException` herda de `RuntimeException`.',
    },
    {
      id: 'q5',
      prompt: 'Um método chama outro que pode lançar uma exceção **checked**. O que o compilador exige?',
      options: [
        'Nada',
        'Capturá-la com `try-catch` ou declará-la com `throws`',
        'Capturá-la sempre com `catch (Exception e)`',
        'Declarar o método como `static`',
      ],
      answer: 1,
      explanation: 'Com as checked é preciso escolher: tratá-la ou passá-la para quem chama.',
    },
    {
      id: 'q6',
      prompt: 'Que diferença há entre `throw` e `throws`?',
      options: [
        'Nenhuma, são sinônimos',
        '`throw` lança uma exceção; `throws` declara no cabeçalho que um método pode lançá-la',
        '`throws` lança uma exceção; `throw` a captura',
        '`throw` é para unchecked e `throws` para checked',
      ],
      answer: 1,
      explanation: '`throw new X()` é uma instrução; `throws X` faz parte do cabeçalho.',
    },
    {
      id: 'q7',
      prompt: 'Em um rastreamento, o que indica a primeira linha que começa com `at`?',
      options: ['Onde o programa começou', 'O método e a linha onde a exceção ocorreu', 'Onde a exceção foi capturada', 'O último método que terminou bem'],
      answer: 1,
      explanation: 'O rastreamento se lê de cima para baixo: primeiro onde ela ocorreu, depois a cadeia de chamadas.',
    },
    {
      id: 'q8',
      prompt: 'O que uma classe deve fazer para ser uma exceção checked própria?',
      options: ['Herdar de `RuntimeException`', 'Herdar de `Exception` (e não de `RuntimeException`)', 'Implementar `AutoCloseable`', 'Herdar de `Error`'],
      answer: 1,
      explanation: 'As subclasses de `Exception` são checked, exceto as do ramo `RuntimeException`.',
    },
    {
      id: 'q9',
      prompt: 'O que acontece com o recurso `r` se dentro de `try (Recurso r = new Recurso()) { ... }` for lançada uma exceção?',
      options: ['Fica aberto', 'É fechado automaticamente antes de passar ao `catch`', 'Só é fechado se houver um `finally`', 'O programa não compila'],
      answer: 1,
      explanation: 'O try-with-resources garante que `close()` seja sempre executado.',
    },
    {
      id: 'q10',
      prompt: 'O que é melhor fazer para evitar uma `ArrayIndexOutOfBoundsException` quando o índice é calculado pelo seu próprio código?',
      options: [
        'Capturá-la com `catch` e não fazer nada',
        'Verificar o índice com um `if` (ou corrigir o cálculo)',
        'Declarar `throws ArrayIndexOutOfBoundsException`',
        'Usar um array maior por via das dúvidas',
      ],
      answer: 1,
      explanation: 'As unchecked costumam ser erros de programação: são corrigidas, não escondidas.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut08-p1',
      type: 'code',
      title: 'A calculadora robusta',
      prompt:
        'O programa lê operações no formato `número operador número` (operador `+`, `-`, `*` ou `/`), uma por linha, e mostra o resultado inteiro de cada uma. Ele nunca deve parar:\n\n- Se algum dos números não for um inteiro, mostre `Erro: número inválido`.\n- Se houver divisão por 0, mostre `Erro: divisão por zero`.\n- Se o operador não for um dos quatro, o método `calcular` deve **lançar** uma `IllegalArgumentException` com a mensagem `operador desconhecido`, e o `main` mostra `Erro: ` seguido da mensagem.\n\nO `main` lê quantas operações há.\n\nPara a entrada:\n\n```text\n4\n7 * 6\n8 / 0\nx + 1\n5 % 2\n```\n\nA saída é:\n\n```text\n42\nErro: divisão por zero\nErro: número inválido\nErro: operador desconhecido\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] partes = teclado.nextLine().trim().split(" ");
            // Complete: converta, calcule e trate os erros
        }
    }

    static int calcular(int a, String op, int b) {
        // Complete
        return 0;
    }
}
`,
      hint: 'Em `calcular`, um `switch` com um `default -> throw new IllegalArgumentException("operador desconhecido");`. No `main`, um `try` com três `catch`: `NumberFormatException`, `ArithmeticException` e `IllegalArgumentException` (nessa ordem: `NumberFormatException` é subclasse de `IllegalArgumentException`).',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = Integer.parseInt(teclado.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] partes = teclado.nextLine().trim().split(" ");
            try {
                int a = Integer.parseInt(partes[0]);
                int b = Integer.parseInt(partes[2]);
                System.out.println(calcular(a, partes[1], b));
            } catch (NumberFormatException e) {
                System.out.println("Erro: número inválido");
            } catch (ArithmeticException e) {
                System.out.println("Erro: divisão por zero");
            } catch (IllegalArgumentException e) {
                System.out.println("Erro: " + e.getMessage());
            }
        }
    }

    static int calcular(int a, String op, int b) {
        return switch (op) {
            case "+" -> a + b;
            case "-" -> a - b;
            case "*" -> a * b;
            case "/" -> a / b;
            default -> throw new IllegalArgumentException("operador desconhecido");
        };
    }
}
`,
      require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException', message: '`calcular` deve lançar `IllegalArgumentException` se o operador for inválido.' }],
      tests: [
        { name: 'Exemplo', stdin: '4\n7 * 6\n8 / 0\nx + 1\n5 % 2\n', expected: '42\nErro: divisão por zero\nErro: número inválido\nErro: operador desconhecido\n' },
        { name: 'Tudo certo', stdin: '3\n10 - 15\n9 / 2\n-3 + 3\n', expected: '-5\n4\n0\n' },
        { name: 'Segundo número errado', stdin: '2\n4 + 2.5\n1 ^ 1\n', expected: 'Erro: número inválido\nErro: operador desconhecido\n' },
      ],
    },
    {
      id: 'exam-prog-ut08-p2',
      type: 'code',
      title: 'Matrícula com exceção própria',
      prompt:
        'Crie a exceção **checked** `VagasEsgotadasException`, que guarda o nome do **curso** (com seu getter `getCurso()`) e passa à superclasse a mensagem `Não há mais vagas em ` seguida do curso.\n\nDepois complete o método `matricular` da classe `Curso`: se não houver mais vagas, lance a exceção; se houver, subtraia uma.\n\nO `main` lê o nome do curso, o número de vagas e quantos alunos tentam se matricular. Mostra cada matrícula e, quando as vagas se esgotam, a mensagem e o nome do curso separadamente, e para de matricular.\n\nPara a entrada `DAM 2 4`:\n\n```text\nAluno 1 matriculado\nAluno 2 matriculado\nNão há mais vagas em DAM\nCurso lotado: DAM\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Curso curso = new Curso(teclado.next(), teclado.nextInt());
        int alunos = teclado.nextInt();

        try {
            for (int i = 1; i <= alunos; i++) {
                curso.matricular();
                System.out.println("Aluno " + i + " matriculado");
            }
        } catch (VagasEsgotadasException e) {
            System.out.println(e.getMessage());
            System.out.println("Curso lotado: " + e.getCurso());
        }
    }
}

// Escreva aqui VagasEsgotadasException

class Curso {
    private String nome;
    private int vagas;

    Curso(String nome, int vagas) {
        this.nome = nome;
        this.vagas = vagas;
    }

    void matricular() throws VagasEsgotadasException {
        // Complete
    }
}
`,
      hint: 'A exceção: `class VagasEsgotadasException extends Exception` com um atributo `curso` e um construtor que chame `super("Não há mais vagas em " + curso)`.',
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Curso curso = new Curso(teclado.next(), teclado.nextInt());
        int alunos = teclado.nextInt();

        try {
            for (int i = 1; i <= alunos; i++) {
                curso.matricular();
                System.out.println("Aluno " + i + " matriculado");
            }
        } catch (VagasEsgotadasException e) {
            System.out.println(e.getMessage());
            System.out.println("Curso lotado: " + e.getCurso());
        }
    }
}

class VagasEsgotadasException extends Exception {
    private final String curso;

    VagasEsgotadasException(String curso) {
        super("Não há mais vagas em " + curso);
        this.curso = curso;
    }

    String getCurso() {
        return curso;
    }
}

class Curso {
    private String nome;
    private int vagas;

    Curso(String nome, int vagas) {
        this.nome = nome;
        this.vagas = vagas;
    }

    void matricular() throws VagasEsgotadasException {
        if (vagas == 0) {
            throw new VagasEsgotadasException(nome);
        }
        vagas--;
    }
}
`,
      require: [
        { pattern: 'class\\s+VagasEsgotadasException\\s+extends\\s+Exception\\b', message: '`VagasEsgotadasException` deve herdar de `Exception`.' },
        { pattern: 'throw\\s+new\\s+VagasEsgotadasException', message: 'Lance `VagasEsgotadasException` em `matricular`.' },
      ],
      tests: [
        { name: 'Exemplo', stdin: 'DAM 2 4\n', expected: 'Aluno 1 matriculado\nAluno 2 matriculado\nNão há mais vagas em DAM\nCurso lotado: DAM\n' },
        { name: 'Sobram vagas', stdin: 'DAW 30 2\n', expected: 'Aluno 1 matriculado\nAluno 2 matriculado\n' },
        { name: 'Sem vagas', stdin: 'ASIR 0 1\n', expected: 'Não há mais vagas em ASIR\nCurso lotado: ASIR\n' },
      ],
    },
  ],
};
