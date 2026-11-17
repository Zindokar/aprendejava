import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'flujos-1',
    type: 'code',
    title: 'Numerar linhas',
    prompt:
      'O programa lê tudo o que chega pela entrada padrão envolvendo `System.in` em um `BufferedReader`. Use `readLine()` em um laço até que devolva `null` e mostre cada linha precedida do seu número e de `: `.\n\nPara a entrada:\n\n```text\nolá\nmundo\n\nfim\n```\n\nA saída é:\n\n```text\n1: olá\n2: mundo\n3: \n4: fim\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: '`String linha; int n = 1; while ((linha = entrada.readLine()) != null) { System.out.println(n + ": " + linha); n++; }`',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

        String linha;
        int n = 1;
        while ((linha = entrada.readLine()) != null) {
            System.out.println(n + ": " + linha);
            n++;
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*readLine\\s*\\(', message: 'Leia as linhas com `readLine()`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'olá\nmundo\n\nfim\n', expected: '1: olá\n2: mundo\n3: \n4: fim\n' },
      { name: 'Uma linha', stdin: 'sozinha\n', expected: '1: sozinha\n' },
      { name: 'Vazio', stdin: '', expected: '' },
    ],
  },
  {
    id: 'flujos-2',
    type: 'code',
    title: 'Escrever em um PrintWriter',
    prompt:
      'Complete o método `tabuada(int n)`: ele deve escrever a tabuada de `n` (de 1 a 5) em um `PrintWriter` que envolve um `StringWriter`, e devolver o texto resultante. O `main` o imprime.\n\nPara a entrada `7`:\n\n```text\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n```',
    starter: java`
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print(tabuada(teclado.nextInt()));
    }

    static String tabuada(int n) {
        StringWriter destino = new StringWriter();
        // Escreva com um PrintWriter sobre destino

        return destino.toString();
    }
}
`,
    hint: '`try (PrintWriter out = new PrintWriter(destino)) { for (int i = 1; i <= 5; i++) { out.println(n + " x " + i + " = " + n * i); } }`',
    solution: java`
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.print(tabuada(teclado.nextInt()));
    }

    static String tabuada(int n) {
        StringWriter destino = new StringWriter();
        try (PrintWriter out = new PrintWriter(destino)) {
            for (int i = 1; i <= 5; i++) {
                out.println(n + " x " + i + " = " + n * i);
            }
        }
        return destino.toString();
    }
}
`,
    require: [{ pattern: 'new\\s+PrintWriter\\s*\\(\\s*destino\\s*\\)', message: 'Crie um `PrintWriter` sobre `destino`.' }],
    tests: [
      { name: 'Tabuada do 7', stdin: '7\n', expected: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n' },
      { name: 'Tabuada do 0', stdin: '0\n', expected: '0 x 1 = 0\n0 x 2 = 0\n0 x 3 = 0\n0 x 4 = 0\n0 x 5 = 0\n' },
    ],
  },
  {
    id: 'flujos-3',
    type: 'code',
    title: 'Saída normal e saída de erro',
    prompt:
      'Leia números inteiros, um por linha, até o final da entrada. Escreva em **`System.out`** o dobro de cada número válido, e em **`System.err`** um aviso para cada linha que não for um número. No final, mostre em `System.out` quantas linhas eram válidas.\n\n(Só a saída padrão é verificada.)\n\nPara a entrada:\n\n```text\n4\nolá\n10\n```\n\nA saída padrão é:\n\n```text\n8\n20\nVálidas: 2\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Dentro do laço de `readLine`, um `try { int n = Integer.parseInt(linha.trim()); ... } catch (NumberFormatException e) { System.err.println("Não é um número: " + linha); }`',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader entrada = new BufferedReader(new InputStreamReader(System.in));

        String linha;
        int validas = 0;
        while ((linha = entrada.readLine()) != null) {
            try {
                int n = Integer.parseInt(linha.trim());
                System.out.println(n * 2);
                validas++;
            } catch (NumberFormatException e) {
                System.err.println("Não é um número: " + linha);
            }
        }
        System.out.println("Válidas: " + validas);
    }
}
`,
    require: [{ pattern: 'System\\s*\\.\\s*err\\s*\\.\\s*print', message: 'Escreva os avisos em `System.err`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4\nolá\n10\n', expected: '8\n20\nVálidas: 2\n' },
      { name: 'Nenhuma válida', stdin: 'a\nb\n', expected: 'Válidas: 0\n' },
    ],
  },
  {
    id: 'flujos-4',
    type: 'quiz',
    title: 'Bytes ou caracteres',
    prompt: 'Que tipo de fluxo é o adequado para ler um arquivo de texto com acentos e cedilhas?',
    options: ['Um fluxo de bytes (`InputStream`)', 'Um fluxo de caracteres (`Reader`)', '`System.out`', 'Tanto faz: são equivalentes'],
    answer: 1,
    explanation: 'Os fluxos de caracteres convertem os bytes em letras segundo a codificação; lendo bytes, os caracteres que ocupam mais de um se quebram.',
  },
  {
    id: 'flujos-5',
    type: 'quiz',
    title: 'O final do arquivo',
    prompt: 'O que `BufferedReader.readLine()` devolve quando não restam mais linhas?',
    options: ['Uma string vazia `""`', '`null`', 'Lança `EOFException`', '`-1`'],
    answer: 1,
    explanation: 'Por isso o laço típico é `while ((linha = leitor.readLine()) != null)`. Uma linha vazia devolve `""`, que é diferente.',
  },
  {
    id: 'flujos-6',
    type: 'quiz',
    title: 'Fluxos que envolvem',
    prompt: 'Em `new BufferedReader(new FileReader("a.txt"))`, qual é o papel de cada objeto?',
    options: [
      '`FileReader` acrescenta o buffer e `BufferedReader` abre o arquivo',
      '`FileReader` lê caracteres do arquivo e `BufferedReader` o envolve para acrescentar um buffer e a leitura por linhas',
      'Os dois abrem o arquivo duas vezes',
      '`BufferedReader` converte o arquivo em binário',
    ],
    answer: 1,
    explanation: 'Os fluxos são encadeados como camadas: um se conecta à origem e os demais lhe acrescentam capacidades.',
  },
];
