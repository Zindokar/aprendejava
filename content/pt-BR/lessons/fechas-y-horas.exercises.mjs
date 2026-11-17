import { java } from '../../_helpers.mjs';

const starter = java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int ano = teclado.nextInt();
        int mes = teclado.nextInt();
        int dia = teclado.nextInt();

    }
}
`;

export default [
  {
    id: 'fechas-1',
    type: 'code',
    title: 'Daqui a cem dias',
    prompt:
      'O programa lê um ano, um mês e um dia. Crie com eles um `LocalDate` e imprima a data e a que será **100 dias depois**.\n\nPara a entrada `2025 1 1`:\n\n```text\n2025-01-01\n2025-04-11\n```',
    starter,
    hint: '`LocalDate data = LocalDate.of(ano, mes, dia);` e depois `data.plusDays(100)`.',
    solution: java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int ano = teclado.nextInt();
        int mes = teclado.nextInt();
        int dia = teclado.nextInt();
        LocalDate data = LocalDate.of(ano, mes, dia);
        System.out.println(data);
        System.out.println(data.plusDays(100));
    }
}
`,
    require: [
      { pattern: 'LocalDate\\s*\\.\\s*of\\s*\\(', message: 'Crie a data com `LocalDate.of`.' },
      { pattern: '\\.\\s*plusDays\\s*\\(', message: 'Some os dias com `plusDays`.' },
    ],
    tests: [
      { name: 'A partir de 1º de janeiro', stdin: '2025 1 1\n', expected: '2025-01-01\n2025-04-11\n' },
      { name: 'Mudança de ano', stdin: '2024 12 1\n', expected: '2024-12-01\n2025-03-11\n' },
      { name: 'Ano bissexto', stdin: '2024 1 1\n', expected: '2024-01-01\n2024-04-10\n' },
    ],
  },
  {
    id: 'fechas-2',
    type: 'code',
    title: 'Dados de uma data',
    prompt:
      'Leia um ano, um mês e um dia e imprima o **dia da semana** (do jeito que `getDayOfWeek()` o devolve), o **número do dia dentro do ano** e se o ano é **bissexto**.\n\nPara a entrada `2024 2 29`:\n\n```text\nTHURSDAY\n60\ntrue\n```',
    starter,
    hint: 'Os métodos são `getDayOfWeek()`, `getDayOfYear()` e `isLeapYear()`.',
    solution: java`
import java.time.LocalDate;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int ano = teclado.nextInt();
        int mes = teclado.nextInt();
        int dia = teclado.nextInt();
        LocalDate data = LocalDate.of(ano, mes, dia);
        System.out.println(data.getDayOfWeek());
        System.out.println(data.getDayOfYear());
        System.out.println(data.isLeapYear());
    }
}
`,
    require: [{ pattern: 'LocalDate\\s*\\.\\s*of\\s*\\(', message: 'Crie a data com `LocalDate.of`.' }],
    tests: [
      { name: '29 de fevereiro de 2024', stdin: '2024 2 29\n', expected: 'THURSDAY\n60\ntrue\n' },
      { name: '1º de janeiro de 2025', stdin: '2025 1 1\n', expected: 'WEDNESDAY\n1\nfalse\n' },
      { name: '31 de dezembro de 2023', stdin: '2023 12 31\n', expected: 'SUNDAY\n365\nfalse\n' },
    ],
  },
  {
    id: 'fechas-3',
    type: 'code',
    title: 'Dias que faltam',
    prompt:
      'Leia duas datas (ano, mês e dia de cada uma): a de hoje e a de uma prova. Se a prova for depois, imprima quantos dias faltam; se for no mesmo dia, `A prova é hoje`; e se já passou, `A prova já passou`.\n\nPara a entrada `2025 5 1 2025 6 15`:\n\n```text\nFaltam 45 dias\n```',
    starter: java`
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate hoje = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate prova = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

    }
}
`,
    hint: '`long dias = ChronoUnit.DAYS.between(hoje, prova);` dá um número positivo, zero ou negativo.',
    solution: java`
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate hoje = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        LocalDate prova = LocalDate.of(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        long dias = ChronoUnit.DAYS.between(hoje, prova);
        if (dias > 0) {
            System.out.println("Faltam " + dias + " dias");
        } else if (dias == 0) {
            System.out.println("A prova é hoje");
        } else {
            System.out.println("A prova já passou");
        }
    }
}
`,
    tests: [
      { name: 'Faltam 45 dias', stdin: '2025 5 1 2025 6 15\n', expected: 'Faltam 45 dias\n' },
      { name: 'É hoje', stdin: '2025 6 15 2025 6 15\n', expected: 'A prova é hoje\n' },
      { name: 'Já passou', stdin: '2025 6 16 2025 6 15\n', expected: 'A prova já passou\n' },
      { name: 'De um ano para outro', stdin: '2024 12 25 2025 1 1\n', expected: 'Faltam 7 dias\n' },
    ],
  },
  {
    id: 'fechas-4',
    type: 'code',
    title: 'Data à brasileira',
    prompt:
      'Leia uma data escrita como `dia/mês/ano` (por exemplo `05/03/2025`), converta-a em um `LocalDate` com um `DateTimeFormatter` e mostre, nesse mesmo formato, a data **uma semana depois**.\n\nPara a entrada `28/02/2025`:\n\n```text\n07/03/2025\n```',
    starter: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();

    }
}
`,
    hint: 'O padrão é `"dd/MM/yyyy"`. Leia com `LocalDate.parse(texto, formato)` e escreva com `data.plusWeeks(1).format(formato)`.',
    solution: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        DateTimeFormatter formato = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        LocalDate data = LocalDate.parse(texto, formato);
        System.out.println(data.plusWeeks(1).format(formato));
    }
}
`,
    require: [{ pattern: 'DateTimeFormatter\\s*\\.\\s*ofPattern', message: 'Use `DateTimeFormatter.ofPattern`.' }],
    tests: [
      { name: 'Mudança de mês', stdin: '28/02/2025\n', expected: '07/03/2025\n' },
      { name: 'Mudança de ano', stdin: '29/12/2025\n', expected: '05/01/2026\n' },
      { name: 'Dentro do mês', stdin: '01/06/2025\n', expected: '08/06/2025\n' },
    ],
  },
  {
    id: 'fechas-5',
    type: 'quiz',
    title: 'Datas imutáveis',
    prompt:
      'O que este código imprime?\n\n```java\nLocalDate data = LocalDate.of(2025, 1, 10);\ndata.plusDays(5);\nSystem.out.println(data);\n```',
    options: ['`2025-01-15`', '`2025-01-10`', '`2025-01-05`', 'Não compila'],
    answer: 1,
    explanation: 'Os objetos de `java.time` são imutáveis: `plusDays` devolve uma data nova, que aqui não é guardada. `data` continua igual.',
  },
  {
    id: 'fechas-6',
    type: 'quiz',
    title: 'Fim de mês',
    prompt: 'Que data `LocalDate.of(2025, 1, 31).plusMonths(1)` devolve?',
    options: ['`2025-02-31`', '`2025-03-03`', '`2025-02-28`', 'Lança uma exceção'],
    answer: 2,
    explanation: 'Fevereiro de 2025 tem 28 dias. `plusMonths` ajusta para o último dia válido do mês em vez de falhar ou pular para março.',
  },
];
