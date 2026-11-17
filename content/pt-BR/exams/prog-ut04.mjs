import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT4 · Uso de objetos e classes da biblioteca',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Qual é a relação entre uma classe e um objeto?',
      options: [
        'São dois nomes para a mesma coisa',
        'A classe é o molde que define atributos e métodos; o objeto é um exemplar concreto criado a partir dela',
        'O objeto é o molde e a classe é cada exemplar',
        'Uma classe só pode ter um objeto',
      ],
      answer: 1,
      explanation: 'De uma mesma classe é possível criar muitos objetos (instâncias), cada um com seu próprio estado.',
    },
    {
      id: 'q2',
      prompt: 'O que o operador `new` faz?',
      options: ['Declara uma variável', 'Cria um objeto chamando um construtor da classe', 'Importa uma classe', 'Copia um objeto que já existe'],
      answer: 1,
      explanation: '`new` reserva memória para um objeto novo e executa o construtor que o inicializa.',
    },
    {
      id: 'q3',
      prompt: 'O que este código imprime?\n\n```java\nStringBuilder a = new StringBuilder("1");\nStringBuilder b = a;\nb.append("2");\nSystem.out.println(a);\n```',
      options: ['`1`', '`12`', '`2`', '`21`'],
      answer: 1,
      explanation: '`b = a` copia a referência: as duas variáveis apontam para o mesmo objeto.',
    },
    {
      id: 'q4',
      prompt: 'Qual é a forma correta de verificar se duas variáveis `String`, `a` e `b`, contêm o mesmo texto?',
      options: ['`a == b`', '`a.equals(b)`', '`a = b`', '`a.compare(b)`'],
      answer: 1,
      explanation: '`equals` compara o conteúdo. `==` compara se são o mesmo objeto.',
    },
    {
      id: 'q5',
      prompt: 'O que este código imprime?\n\n```java\nString s = "java";\ns.toUpperCase();\nSystem.out.println(s);\n```',
      options: ['`JAVA`', '`java`', '`Java`', 'Não compila'],
      answer: 1,
      explanation: 'As `String` são imutáveis: `toUpperCase()` devolve outro texto, que aqui não é guardado.',
    },
    {
      id: 'q6',
      prompt: 'O que acontece ao executar este código?\n\n```java\nString nome = null;\nSystem.out.println(nome.length());\n```',
      options: ['Imprime `0`', 'Imprime `null`', 'Ocorre uma `NullPointerException`', 'Não compila'],
      answer: 2,
      explanation: 'Não é possível chamar um método por meio de uma referência que vale `null`.',
    },
    {
      id: 'q7',
      prompt: 'O que `"Programar".indexOf("gra")` devolve?',
      options: ['`2`', '`3`', '`4`', '`-1`'],
      answer: 1,
      explanation: 'As posições começam em 0: P(0) r(1) o(2) g(3). O fragmento começa na 3.',
    },
    {
      id: 'q8',
      prompt: 'Qual destas chamadas usa corretamente a classe `Math`?',
      options: ['`Math m = new Math(); m.sqrt(9);`', '`Math.sqrt(9)`', '`9.sqrt()`', '`sqrt.Math(9)`'],
      answer: 1,
      explanation: 'Os métodos de `Math` são estáticos: são chamados sobre a classe, sem criar nenhum objeto.',
    },
    {
      id: 'q9',
      prompt: 'Que classe empacotadora corresponde ao tipo primitivo `int`?',
      options: ['`Int`', '`Integer`', '`Number`', '`Inteiro`'],
      answer: 1,
      explanation: 'Quase todas têm o mesmo nome do primitivo com maiúscula; as exceções são `Integer` e `Character`.',
    },
    {
      id: 'q10',
      prompt: 'Onde se escrevem as instruções `import`?',
      options: ['Dentro de `main`', 'No começo do arquivo, antes da classe', 'No final do arquivo', 'Dentro da classe, antes do primeiro método'],
      answer: 1,
      explanation: 'Os `import` vão no começo do arquivo, antes da declaração da classe.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut04-p1',
      title: 'Problema 1 · Iniciais',
      prompt:
        'Leia um nome completo formado por várias palavras separadas por um espaço e mostre suas **iniciais em maiúsculas**, cada uma seguida de um ponto. Depois, em outra linha, o número de palavras.\n\nPara a entrada `ada augusta lovelace`:\n\n```text\nA.A.L.\n3 palavras\n```',
      starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nome = teclado.nextLine();

    }
}
`,
      hint: null,
      solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nome = teclado.nextLine();
        String[] palavras = nome.trim().split(" ");
        StringBuilder iniciais = new StringBuilder();
        for (int i = 0; i < palavras.length; i++) {
            iniciais.append(Character.toUpperCase(palavras[i].charAt(0))).append(".");
        }
        System.out.println(iniciais);
        System.out.println(palavras.length + " palavras");
    }
}
`,
      tests: [
        { name: 'Exemplo do enunciado', stdin: 'ada augusta lovelace\n', expected: 'A.A.L.\n3 palavras\n' },
        { name: 'Já em maiúsculas', stdin: 'Alan Turing\n', expected: 'A.T.\n2 palavras\n' },
        { name: 'Quatro palavras', stdin: 'grace brewster murray hopper\n', expected: 'G.B.M.H.\n4 palavras\n' },
      ],
    },
    {
      id: 'exam-prog-ut04-p2',
      title: 'Problema 2 · A idade',
      prompt:
        'Leia duas datas, cada uma como três inteiros (ano, mês e dia): a de nascimento de uma pessoa e a data atual. Imprima quantos **anos completos** ela tem e se é **maior de idade** (18 anos ou mais).\n\nPara a entrada `2007 6 20 2025 6 19`:\n\n```text\nIdade: 17\nMaior de idade: false\n```',
      starter: java`
import java.time.LocalDate;
import java.time.Period;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate nascimento = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate hoje = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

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
        LocalDate nascimento = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate hoje = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        int idade = Period.between(nascimento, hoje).getYears();
        System.out.println("Idade: " + idade);
        System.out.println("Maior de idade: " + (idade >= 18));
    }
}
`,
      tests: [
        { name: 'A véspera do aniversário', stdin: '2007 6 20 2025 6 19\n', expected: 'Idade: 17\nMaior de idade: false\n' },
        { name: 'O dia do aniversário', stdin: '2007 6 20 2025 6 20\n', expected: 'Idade: 18\nMaior de idade: true\n' },
        { name: 'Nascida em 29 de fevereiro', stdin: '2004 2 29 2025 2 28\n', expected: 'Idade: 20\nMaior de idade: true\n' },
        { name: 'Um bebê', stdin: '2025 1 1 2025 6 1\n', expected: 'Idade: 0\nMaior de idade: false\n' },
      ],
    },
  ],
};
