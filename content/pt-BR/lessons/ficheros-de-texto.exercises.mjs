import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ftexto-1',
    type: 'code',
    title: 'Salvar e recuperar',
    prompt:
      'O programa lê palavras da entrada e chama `salvar` e depois `contarLinhas`. Complete os dois métodos:\n\n- `salvar(String arquivo, String[] palavras)`: escreve cada palavra em uma linha do arquivo, com `BufferedWriter` ou `PrintWriter`.\n- `contarLinhas(String arquivo)`: lê o arquivo com `BufferedReader` e devolve quantas linhas ele tem.\n\nPara a entrada `sol lua estrela`:\n\n```text\nSalvas 3 linhas em palavras.txt\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");

        salvar("palavras.txt", palavras);
        System.out.println("Salvas " + contarLinhas("palavras.txt") + " linhas em palavras.txt");
    }

    static void salvar(String arquivo, String[] palavras) throws IOException {
        // Complete
    }

    static int contarLinhas(String arquivo) throws IOException {
        // Complete
        return 0;
    }
}
`,
    hint: 'Para escrever: `try (PrintWriter out = new PrintWriter(new FileWriter(arquivo))) { for (String p : palavras) out.println(p); }`. Para contar: o laço de `readLine` com um contador.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");

        salvar("palavras.txt", palavras);
        System.out.println("Salvas " + contarLinhas("palavras.txt") + " linhas em palavras.txt");
    }

    static void salvar(String arquivo, String[] palavras) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter(arquivo))) {
            for (String p : palavras) {
                out.println(p);
            }
        }
    }

    static int contarLinhas(String arquivo) throws IOException {
        int n = 0;
        try (BufferedReader in = new BufferedReader(new FileReader(arquivo))) {
            while (in.readLine() != null) {
                n++;
            }
        }
        return n;
    }
}
`,
    require: [
      { pattern: 'new\\s+FileWriter\\s*\\(', message: 'Escreva o arquivo com um `FileWriter`.' },
      { pattern: 'new\\s+FileReader\\s*\\(', message: 'Leia o arquivo com um `FileReader`.' },
    ],
    tests: [
      { name: 'Três palavras', stdin: 'sol lua estrela\n', expected: 'Salvas 3 linhas em palavras.txt\n' },
      { name: 'Uma', stdin: 'olá\n', expected: 'Salvas 1 linhas em palavras.txt\n' },
    ],
  },
  {
    id: 'ftexto-2',
    type: 'code',
    title: 'Um diário que cresce',
    prompt:
      'Complete o método `anotar(String texto)` para que ele **acrescente** uma linha no final do arquivo `diario.txt` (modo *append*), sem apagar o anterior. O `main` o chama com cada linha da entrada e depois mostra o arquivo inteiro.\n\nPara a entrada:\n\n```text\nsegunda: prova\nterça: prática\n```\n\nA saída é:\n\n```text\nsegunda: prova\nterça: prática\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        String linha;
        while ((linha = teclado.readLine()) != null) {
            anotar(linha);
        }

        try (BufferedReader in = new BufferedReader(new FileReader("diario.txt"))) {
            while ((linha = in.readLine()) != null) {
                System.out.println(linha);
            }
        }
    }

    static void anotar(String texto) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diario.txt"))) {
            out.println(texto);
        }
    }
}
`,
    hint: 'Passe `true` como segundo argumento: `new FileWriter("diario.txt", true)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        String linha;
        while ((linha = teclado.readLine()) != null) {
            anotar(linha);
        }

        try (BufferedReader in = new BufferedReader(new FileReader("diario.txt"))) {
            while ((linha = in.readLine()) != null) {
                System.out.println(linha);
            }
        }
    }

    static void anotar(String texto) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("diario.txt", true))) {
            out.println(texto);
        }
    }
}
`,
    require: [{ pattern: 'new\\s+FileWriter\\s*\\(\\s*"diario\\.txt"\\s*,\\s*true\\s*\\)', message: 'Abra o arquivo no modo acrescentar: `new FileWriter("diario.txt", true)`.' }],
    tests: [
      { name: 'Duas linhas', stdin: 'segunda: prova\nterça: prática\n', expected: 'segunda: prova\nterça: prática\n' },
      { name: 'Três linhas', stdin: 'a\nb\nc\n', expected: 'a\nb\nc\n' },
    ],
  },
  {
    id: 'ftexto-3',
    type: 'code',
    title: 'Processar um CSV',
    prompt:
      'O programa copia a entrada para o arquivo `vendas.csv` (já está feito). Cada linha tem o formato `produto;unidades;preco`, e a primeira é um cabeçalho. Leia-o com `BufferedReader`, **pule o cabeçalho** e mostre o valor de cada linha (unidades × preço) e o total. Os preços usam ponto decimal.\n\nPara a entrada:\n\n```text\nproduto;unidades;preco\nteclado;2;30\ncabo;10;4.5\n```\n\nA saída é:\n\n```text\nteclado: 60,00\ncabo: 45,00\nTotal: 105,00\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("vendas.csv");

        // Leia vendas.csv e calcule os valores

    }

    static void copiarEntrada(String arquivo) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(arquivo))) {
            String linha;
            while ((linha = teclado.readLine()) != null) {
                out.println(linha);
            }
        }
    }
}
`,
    hint: 'Depois de abrir o leitor, um `in.readLine();` descarta o cabeçalho. Depois, para cada linha: `String[] c = linha.split(";");`, `int u = Integer.parseInt(c[1]);`, `double p = Double.parseDouble(c[2]);`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("vendas.csv");

        double total = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("vendas.csv"))) {
            in.readLine();
            String linha;
            while ((linha = in.readLine()) != null) {
                String[] c = linha.split(";");
                double valor = Integer.parseInt(c[1]) * Double.parseDouble(c[2]);
                System.out.printf("%s: %.2f%n", c[0], valor);
                total += valor;
            }
        }
        System.out.printf("Total: %.2f%n", total);
    }

    static void copiarEntrada(String arquivo) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(arquivo))) {
            String linha;
            while ((linha = teclado.readLine()) != null) {
                out.println(linha);
            }
        }
    }
}
`,
    require: [{ pattern: 'new\\s+FileReader\\s*\\(\\s*"vendas\\.csv"\\s*\\)', message: 'Leia o arquivo `vendas.csv` com um `FileReader`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'produto;unidades;preco\nteclado;2;30\ncabo;10;4.5\n', expected: 'teclado: 60,00\ncabo: 45,00\nTotal: 105,00\n' },
      { name: 'Só cabeçalho', stdin: 'produto;unidades;preco\n', expected: 'Total: 0,00\n' },
      { name: 'Uma linha', stdin: 'produto;unidades;preco\ncadeira;3;19.99\n', expected: 'cadeira: 59,97\nTotal: 59,97\n' },
    ],
  },
  {
    id: 'ftexto-4',
    type: 'code',
    title: 'Um arquivo que não existe',
    prompt:
      'O método `lerPrimeiraLinha` falha com uma exceção se o arquivo não existir. Capture a **`FileNotFoundException`** e, nesse caso, devolva o texto `(não existe)`. O `main` cria um arquivo com o nome `existe.txt` e depois tenta ler o indicado na entrada.\n\nPara a entrada `existe.txt`:\n\n```text\nconteúdo de teste\n```\n\nPara a entrada `falta.txt`:\n\n```text\n(não existe)\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("existe.txt"))) {
            out.println("conteúdo de teste");
        }
        Scanner teclado = new Scanner(System.in);
        System.out.println(lerPrimeiraLinha(teclado.next()));
    }

    static String lerPrimeiraLinha(String arquivo) throws IOException {
        try (BufferedReader in = new BufferedReader(new FileReader(arquivo))) {
            return in.readLine();
        }
    }
}
`,
    hint: 'Acrescente ao `try` um `catch (FileNotFoundException e) { return "(não existe)"; }`.',
    solution: java`
import java.io.BufferedReader;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("existe.txt"))) {
            out.println("conteúdo de teste");
        }
        Scanner teclado = new Scanner(System.in);
        System.out.println(lerPrimeiraLinha(teclado.next()));
    }

    static String lerPrimeiraLinha(String arquivo) throws IOException {
        try (BufferedReader in = new BufferedReader(new FileReader(arquivo))) {
            return in.readLine();
        } catch (FileNotFoundException e) {
            return "(não existe)";
        }
    }
}
`,
    require: [{ pattern: 'catch\\s*\\(\\s*FileNotFoundException\\b', message: 'Capture `FileNotFoundException`.' }],
    tests: [
      { name: 'Existe', stdin: 'existe.txt\n', expected: 'conteúdo de teste\n' },
      { name: 'Não existe', stdin: 'falta.txt\n', expected: '(não existe)\n' },
    ],
  },
  {
    id: 'ftexto-5',
    type: 'quiz',
    title: 'Abrir para escrever',
    prompt: 'O arquivo `notas.txt` tem 20 linhas. O que ele contém depois de executar isto?\n\n```java\ntry (FileWriter f = new FileWriter("notas.txt")) {\n    f.write("nova\\n");\n}\n```',
    options: ['As 20 linhas e «nova» no final', 'Só «nova»', '«nova» e depois as 20 linhas', 'Nada: falha porque o arquivo já existe'],
    answer: 1,
    explanation: 'Sem o segundo argumento `true`, `FileWriter` esvazia o arquivo ao abri-lo.',
  },
  {
    id: 'ftexto-6',
    type: 'quiz',
    title: 'Um arquivo vazio',
    prompt: 'Um programa escreve várias linhas com um `BufferedWriter` mas nunca o fecha nem chama `flush()`. O que pode acontecer?',
    options: [
      'Nada: os dados são escritos na hora',
      'O arquivo ficar vazio ou incompleto, porque os dados ficam no buffer',
      'O programa não compilar',
      'Os dados serem escritos duas vezes',
    ],
    answer: 1,
    explanation: 'O buffer só é descarregado no disco quando enche, com `flush()` ou ao fechar. Com try-with-resources não é preciso se lembrar disso.',
  },
];
