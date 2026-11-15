import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default {
  title: 'Prova UT1 · Elementos de um programa Java',
  intro:
    'Dez perguntas de teste (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Por qual método começa sempre a execução de um programa Java?',
      options: ['`public void start()`', '`public static void main(String[] args)`', '`static int main()`', 'Pela primeira linha do arquivo'],
      answer: 1,
      explanation: 'A JVM procura o método `main` com essa assinatura exata e começa por ele.',
    },
    {
      id: 'q2',
      prompt: 'O que um arquivo `.class` contém?',
      options: ['Código-fonte Java', 'Código de máquina do processador', 'Bytecode para a máquina virtual Java', 'A documentação do programa'],
      answer: 2,
      explanation: '`javac` traduz o código-fonte para bytecode, que a JVM executa em qualquer plataforma.',
    },
    {
      id: 'q3',
      prompt: 'Qual destes identificadores **não** é válido em Java?',
      options: ['`_total`', '`preco2`', '`ação`', '`2preco`'],
      answer: 3,
      explanation: 'Um identificador não pode começar por um dígito. Letras como ç e ã são permitidas.',
    },
    {
      id: 'q4',
      prompt: 'Qual é o tipo mais adequado para guardar o número de habitantes do planeta (cerca de 8,1 bilhões)?',
      options: ['`int`', '`long`', '`short`', '`char`'],
      answer: 1,
      explanation: 'Um `int` chega só até cerca de 2,147 bilhões; é preciso um `long`.',
    },
    {
      id: 'q5',
      prompt: 'O que `System.out.println(17 / 5 + 17 % 5);` imprime?',
      options: ['`5`', '`5.4`', '`3.4`', '`6`'],
      answer: 0,
      explanation: '`17 / 5` é 3 (divisão inteira) e `17 % 5` é 2. No total, 5.',
    },
    {
      id: 'q6',
      prompt: 'Qual é o valor de `x` no final?\n\n```java\nint x = 4;\nx += 3;\nx *= 2;\nx--;\n```',
      options: ['`9`', '`13`', '`14`', '`12`'],
      answer: 1,
      explanation: '4 + 3 = 7; 7 × 2 = 14; 14 − 1 = 13.',
    },
    {
      id: 'q7',
      prompt: 'O que acontece com este código?\n\n```java\nfinal int MAX = 10;\nMAX = 20;\n```',
      options: ['`MAX` passa a valer 20', 'Erro de compilação', 'Erro em tempo de execução', '`MAX` continua valendo 10 sem dar erro'],
      answer: 1,
      explanation: 'Uma variável `final` não pode ser atribuída de novo; o compilador impede.',
    },
    {
      id: 'q8',
      prompt: 'O que `System.out.println("Resultado: " + 4 + 2);` imprime?',
      options: ['`Resultado: 6`', '`Resultado: 42`', '`Resultado: 4 2`', 'Não compila'],
      answer: 1,
      explanation: 'A avaliação vai da esquerda para a direita: assim que há uma `String`, o `+` concatena.',
    },
    {
      id: 'q9',
      prompt: 'Qual é o valor de `r`?\n\n```java\nboolean r = 5 > 3 && !(10 % 2 == 0) || 7 == 7;\n```',
      options: ['`true`', '`false`', 'Não compila', 'Depende da JVM'],
      answer: 0,
      explanation: '`5 > 3 && !(true)` é `false`, mas `false || 7 == 7` é `true`.',
    },
    {
      id: 'q10',
      prompt: 'Depois de ler um inteiro com `nextInt()`, você quer ler uma linha de texto com `nextLine()`. O que deve fazer?',
      options: [
        'Nada de especial: funciona diretamente',
        'Criar um segundo `Scanner`',
        'Chamar antes um `nextLine()` adicional para consumir a quebra de linha pendente',
        'Usar `nextInt()` duas vezes',
      ],
      answer: 2,
      explanation: '`nextInt()` não consome a quebra de linha; o `nextLine()` seguinte devolveria uma linha vazia.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut01-p1',
      title: 'Problema 1 · O relógio',
      prompt:
        'Leia um número inteiro de **segundos** e decomponha-o em horas, minutos e segundos.\n\nPara a entrada `3725` a saída deve ser exatamente:\n\n```text\n1 h 2 min 5 s\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int total = teclado.nextInt();
        int horas = total / 3600;
        int minutos = total % 3600 / 60;
        int segundos = total % 60;
        System.out.println(horas + " h " + minutos + " min " + segundos + " s");
    }
}
`,
      tests: [
        { name: 'Exemplo do enunciado', stdin: '3725\n', expected: '1 h 2 min 5 s\n' },
        { name: 'Menos de um minuto', stdin: '59\n', expected: '0 h 0 min 59 s\n' },
        { name: 'Quase um dia', stdin: '86399\n', expected: '23 h 59 min 59 s\n' },
      ],
    },
    {
      id: 'exam-prog-ut01-p2',
      title: 'Problema 2 · A nota final',
      prompt:
        'Leia o nome de um aluno (uma linha) e depois as notas **inteiras** das três provas dele. Mostre a nota média com **duas casas decimais**.\n\nEntrada:\n\n```text\nAda Lovelace\n7 8 10\n```\n\nSaída:\n\n```text\nAda Lovelace: 8,33\n```',
      starter,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nome = teclado.nextLine();
        int a = teclado.nextInt();
        int b = teclado.nextInt();
        int c = teclado.nextInt();
        double media = (a + b + c) / 3.0;
        System.out.printf("%s: %.2f%n", nome, media);
    }
}
`,
      tests: [
        { name: 'Exemplo do enunciado', stdin: 'Ada Lovelace\n7 8 10\n', expected: 'Ada Lovelace: 8,33\n' },
        { name: 'Média exata', stdin: 'Linus\n5 5 5\n', expected: 'Linus: 5,00\n' },
        { name: 'Notas em linhas diferentes', stdin: 'Grace Hopper\n9\n10\n10\n', expected: 'Grace Hopper: 9,67\n' },
      ],
    },
  ],
};
