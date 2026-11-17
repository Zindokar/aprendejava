import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'paquetes-1',
    type: 'code',
    title: 'Os import que faltam',
    prompt:
      'Este programa não compila: ele usa três classes da biblioteca sem importá-las. Acrescente os `import` necessários (sem mudar mais nada).\n\nPara a entrada `2025 3 1`:\n\n```text\n2025-03-01\nSATURDAY\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate data = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        DayOfWeek dia = data.getDayOfWeek();

        System.out.println(data);
        System.out.println(dia);
    }
}
`,
    hint: '`Scanner` está em `java.util`; `LocalDate` e `DayOfWeek`, em `java.time`.',
    solution: java`
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate data = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        DayOfWeek dia = data.getDayOfWeek();

        System.out.println(data);
        System.out.println(dia);
    }
}
`,
    require: [{ pattern: '\\bimport\\s+java\\.', message: 'Acrescente as instruções `import`.' }],
    tests: [
      { name: '1º de março de 2025', stdin: '2025 3 1\n', expected: '2025-03-01\nSATURDAY\n' },
      { name: '25 de dezembro de 2025', stdin: '2025 12 25\n', expected: '2025-12-25\nTHURSDAY\n' },
    ],
  },
  {
    id: 'paquetes-2',
    type: 'code',
    title: 'Ler a documentação',
    prompt:
      'Estas são três linhas da documentação de `String`:\n\n```text\nString   strip()                 Tira os espaços do começo e do final\nboolean  endsWith(String suffix) Verifica se o texto termina com esse sufixo\nString   repeat(int count)       Devolve o texto repetido count vezes\n```\n\nO programa lê uma linha. Usando **esses três métodos**, imprima o texto sem espaços nas pontas, se ele termina em `.java` e o texto (já sem espaços) repetido duas vezes.\n\nPara a entrada `  Main.java  `:\n\n```text\nMain.java\ntrue\nMain.javaMain.java\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

    }
}
`,
    hint: 'Guarde primeiro `String limpo = texto.strip();` e trabalhe com `limpo`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String limpo = texto.strip();
        System.out.println(limpo);
        System.out.println(limpo.endsWith(".java"));
        System.out.println(limpo.repeat(2));
    }
}
`,
    require: [
      { pattern: '\\.\\s*strip\\s*\\(\\s*\\)', message: 'Use o método `strip()`.' },
      { pattern: '\\.\\s*endsWith\\s*\\(', message: 'Use o método `endsWith()`.' },
      { pattern: '\\.\\s*repeat\\s*\\(', message: 'Use o método `repeat()`.' },
    ],
    tests: [
      { name: 'Um arquivo Java', stdin: '  Main.java  \n', expected: 'Main.java\ntrue\nMain.javaMain.java\n' },
      { name: 'Outro arquivo', stdin: 'notas.txt\n', expected: 'notas.txt\nfalse\nnotas.txtnotas.txt\n' },
    ],
  },
  {
    id: 'paquetes-3',
    type: 'quiz',
    title: 'O pacote automático',
    prompt: 'Por que é possível usar `String` ou `Math` sem escrever nenhum `import`?',
    options: [
      'Porque são tipos primitivos',
      'Porque estão em `java.lang`, que é importado automaticamente',
      'Porque estão no mesmo arquivo',
      'Porque `import` só é necessário para os métodos estáticos',
    ],
    answer: 1,
    explanation: '`java.lang` é o único pacote que Java importa em todos os arquivos sem que seja preciso pedir.',
  },
  {
    id: 'paquetes-4',
    type: 'quiz',
    title: 'O asterisco',
    prompt: 'Que classes ficam importadas com `import java.time.*;`?',
    options: [
      'Todas as do pacote `java.time` e as dos seus subpacotes, como `java.time.format`',
      'Só as do pacote `java.time`, sem seus subpacotes',
      'Todas as classes de Java',
      'Nenhuma: o asterisco não é válido',
    ],
    answer: 1,
    explanation: 'O asterisco importa as classes desse pacote, mas não as dos subpacotes: `DateTimeFormatter` (de `java.time.format`) teria que ser importada à parte.',
  },
  {
    id: 'paquetes-5',
    type: 'quiz',
    title: 'Ler um cabeçalho',
    prompt: 'Na documentação de `String` aparece esta linha. Como o método é usado?\n\n```text\nstatic String   join(CharSequence delimiter, CharSequence... elements)\n```',
    options: ['`texto.join("-")`', '`String.join("-", "a", "b", "c")`', '`new String().join("-")`', '`join.String("-")`'],
    answer: 1,
    explanation: 'A palavra `static` indica que ele é chamado sobre a classe, não sobre um objeto: `String.join(...)`. Ele devolve uma `String`.',
  },
  {
    id: 'paquetes-6',
    type: 'quiz',
    title: 'cannot find symbol',
    prompt: 'Ao compilar aparece `error: cannot find symbol ... class Random`. Qual é a causa mais provável?',
    options: [
      'A classe `Random` não existe no Java 21',
      'Falta `import java.util.Random;` no começo do arquivo',
      'É preciso instalar uma biblioteca adicional',
      'O nome deveria estar em minúsculas',
    ],
    answer: 1,
    explanation: 'O compilador não sabe a que classe você se refere porque ela não está importada nem escrita com seu nome completo.',
  },
];
