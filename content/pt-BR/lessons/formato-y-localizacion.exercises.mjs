import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'formato-1',
    type: 'code',
    title: 'Uma tabela alinhada',
    prompt:
      'Leia produtos com o seu preço e mostre-os em uma tabela: o nome alinhado à **esquerda** em 10 caracteres e o preço alinhado à **direita** em 8, com duas casas decimais. Use `printf` com larguras (`%-10s` e `%8.2f`).\n\nPara a entrada `3 pão 1,2 azeite 7,95 queijo 12`:\n\n```text\npão           1,20\nazeite        7,95\nqueijo       12,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String nome = teclado.next();
            double preco = teclado.nextDouble();
            System.out.println(nome + " " + preco);
        }
    }
}
`,
    hint: '`System.out.printf("%-10s%8.2f%n", nome, preco);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String nome = teclado.next();
            double preco = teclado.nextDouble();
            System.out.printf("%-10s%8.2f%n", nome, preco);
        }
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '3 pão 1,2 azeite 7,95 queijo 12\n', expected: 'pão           1,20\nazeite        7,95\nqueijo       12,00\n' },
      { name: 'Preço grande', stdin: '1 notebook 1499,5\n', expected: 'notebook   1499,50\n' },
    ],
  },
  {
    id: 'formato-2',
    type: 'code',
    title: 'O preço em três países',
    prompt:
      'Leia um valor e mostre-o como **moeda** com `NumberFormat.getCurrencyInstance` em três configurações: Brasil (`pt-BR`), Estados Unidos (`Locale.US`) e Reino Unido (`Locale.UK`), uma por linha, precedida do código do `Locale`.\n\nPara a entrada `1234,5`:\n\n```text\npt_BR: R$ 1.234,50\nen_US: $1,234.50\nen_GB: £1,234.50\n```',
    starter: java`
import java.text.NumberFormat;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double valor = teclado.nextDouble();
        Locale[] paises = { Locale.of("pt", "BR"), Locale.US, Locale.UK };

    }
}
`,
    hint: '`for (Locale l : paises) { System.out.println(l + ": " + NumberFormat.getCurrencyInstance(l).format(valor)); }`',
    solution: java`
import java.text.NumberFormat;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double valor = teclado.nextDouble();
        Locale[] paises = { Locale.of("pt", "BR"), Locale.US, Locale.UK };

        for (Locale l : paises) {
            System.out.println(l + ": " + NumberFormat.getCurrencyInstance(l).format(valor));
        }
    }
}
`,
    require: [{ pattern: 'getCurrencyInstance\\s*\\(', message: 'Use `NumberFormat.getCurrencyInstance`.' }],
    tests: [
      { name: 'Exemplo', stdin: '1234,5\n', expected: 'pt_BR: R$ 1.234,50\nen_US: $1,234.50\nen_GB: £1,234.50\n' },
      { name: 'Pequeno', stdin: '0,99\n', expected: 'pt_BR: R$ 0,99\nen_US: $0.99\nen_GB: £0.99\n' },
    ],
  },
  {
    id: 'formato-3',
    type: 'code',
    title: 'Mudar o formato de uma data',
    prompt:
      'Leia uma data no formato `aaaa-mm-dd` (o padrão ISO, que `LocalDate.parse` entende sem padrão de formato) e mostre-a em dois formatos com `DateTimeFormatter.ofPattern`:\n\n1. `dd/MM/yyyy`\n2. O dia da semana, o dia, o mês por extenso e o ano, em português: `EEEE, d \'de\' MMMM \'de\' yyyy`.\n\nPara a entrada `2025-03-05`:\n\n```text\n05/03/2025\nquarta-feira, 5 de março de 2025\n```',
    starter: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate data = LocalDate.parse(teclado.next());

        System.out.println(data);
    }
}
`,
    hint: '`DateTimeFormatter.ofPattern("EEEE, d \'de\' MMMM \'de\' yyyy", Locale.of("pt", "BR"))` e `data.format(...)`.',
    solution: java`
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        LocalDate data = LocalDate.parse(teclado.next());

        System.out.println(data.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
        System.out.println(data.format(DateTimeFormatter.ofPattern("EEEE, d 'de' MMMM 'de' yyyy", Locale.of("pt", "BR"))));
    }
}
`,
    require: [{ pattern: 'DateTimeFormatter\\s*\\.\\s*ofPattern\\s*\\(', message: 'Use `DateTimeFormatter.ofPattern`.' }],
    tests: [
      { name: 'Exemplo', stdin: '2025-03-05\n', expected: '05/03/2025\nquarta-feira, 5 de março de 2025\n' },
      { name: 'Fim de ano', stdin: '2024-12-31\n', expected: '31/12/2024\nterça-feira, 31 de dezembro de 2024\n' },
    ],
  },
  {
    id: 'formato-4',
    type: 'code',
    title: 'Salvar com ponto, mostrar com vírgula',
    prompt:
      'O método `paraTextoDeArquivo(double x)` deve devolver o número com **duas casas decimais e ponto decimal**, seja qual for a configuração regional, para salvá-lo em um arquivo. Use `String.format` com `Locale.ROOT`. O `main` mostra também o número com o formato local.\n\nPara a entrada `3,14159`:\n\n```text\nArquivo: 3.14\nTela: 3,14\n```',
    starter: java`
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double x = teclado.nextDouble();

        System.out.println("Arquivo: " + paraTextoDeArquivo(x));
        System.out.printf("Tela: %.2f%n", x);
    }

    static String paraTextoDeArquivo(double x) {
        return String.format("%.2f", x);
    }
}
`,
    hint: '`return String.format(Locale.ROOT, "%.2f", x);`',
    solution: java`
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double x = teclado.nextDouble();

        System.out.println("Arquivo: " + paraTextoDeArquivo(x));
        System.out.printf("Tela: %.2f%n", x);
    }

    static String paraTextoDeArquivo(double x) {
        return String.format(Locale.ROOT, "%.2f", x);
    }
}
`,
    require: [{ pattern: 'Locale\\s*\\.\\s*ROOT', message: 'Use `Locale.ROOT` para o formato do arquivo.' }],
    tests: [
      { name: 'Exemplo', stdin: '3,14159\n', expected: 'Arquivo: 3.14\nTela: 3,14\n' },
      { name: 'Grande', stdin: '1234,5\n', expected: 'Arquivo: 1234.50\nTela: 1234,50\n' },
    ],
  },
  {
    id: 'formato-5',
    type: 'quiz',
    title: 'Um especificador',
    prompt: 'O que `System.out.printf("[%5d]", 42);` imprime?',
    options: ['`[42]`', '`[   42]`', '`[42   ]`', '`[00042]`'],
    answer: 1,
    explanation: 'Largura 5 alinhada à direita: três espaços e o número. Com `%-5d` ficaria à esquerda e com `%05d`, preenchido com zeros.',
  },
  {
    id: 'formato-6',
    type: 'quiz',
    title: 'Padrões de data',
    prompt: 'Qual padrão de `DateTimeFormatter` produz `07/03/25` para 7 de março de 2025?',
    options: ['`d/M/yy`', '`dd/MM/yy`', '`dd/mm/yy`', '`DD/MM/YY`'],
    answer: 1,
    explanation: '`dd` e `MM` preenchem com zero e `yy` dá o ano com dois dígitos. Atenção: `mm` minúsculo são os **minutos**.',
  },
];
