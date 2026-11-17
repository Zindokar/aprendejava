import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'nio-1',
    type: 'code',
    title: 'Ida e volta em duas linhas',
    prompt:
      'Leia uma linha da entrada, salve-a no arquivo `nota.txt` com **`Files.writeString`** e leia-a de novo com **`Files.readString`**. Mostre o que foi lido em maiúsculas e o tamanho do arquivo em bytes com `Files.size`.\n\nPara a entrada `ola java`:\n\n```text\nOLA JAVA\n8 bytes\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        Path arquivo = Path.of("nota.txt");

    }
}
`,
    hint: '`Files.writeString(arquivo, texto);`, `String lido = Files.readString(arquivo);` e `Files.size(arquivo)`.',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        Path arquivo = Path.of("nota.txt");

        Files.writeString(arquivo, texto);
        String lido = Files.readString(arquivo);
        System.out.println(lido.toUpperCase());
        System.out.println(Files.size(arquivo) + " bytes");
    }
}
`,
    require: [
      { pattern: 'Files\\s*\\.\\s*writeString\\s*\\(', message: 'Escreva com `Files.writeString`.' },
      { pattern: 'Files\\s*\\.\\s*readString\\s*\\(', message: 'Leia com `Files.readString`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: 'ola java\n', expected: 'OLA JAVA\n8 bytes\n' },
      { name: 'Com til (2 bytes em UTF-8)', stdin: 'pão\n', expected: 'PÃO\n4 bytes\n' },
    ],
  },
  {
    id: 'nio-2',
    type: 'code',
    title: 'A linha mais longa',
    prompt:
      'O programa salva a entrada em `texto.txt`. Leia-o com **`Files.readAllLines`** e mostre quantas linhas ele tem e a linha **mais longa** (se houver empate, a primeira).\n\nPara a entrada:\n\n```text\num\ntrês tigres tristes\ndois\n```\n\nA saída é:\n\n```text\n3 linhas\nMais longa: três tigres tristes\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("texto.txt"), new String(System.in.readAllBytes()).lines().toList());

        // Leia texto.txt com readAllLines

    }
}
`,
    hint: '`List<String> linhas = Files.readAllLines(Path.of("texto.txt"));` e percorra procurando a de maior `length()`.',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("texto.txt"), new String(System.in.readAllBytes()).lines().toList());

        List<String> linhas = Files.readAllLines(Path.of("texto.txt"));
        String longa = "";
        for (String l : linhas) {
            if (l.length() > longa.length()) {
                longa = l;
            }
        }
        System.out.println(linhas.size() + " linhas");
        System.out.println("Mais longa: " + longa);
    }
}
`,
    require: [{ pattern: 'Files\\s*\\.\\s*readAllLines\\s*\\(', message: 'Leia o arquivo com `Files.readAllLines`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'um\ntrês tigres tristes\ndois\n', expected: '3 linhas\nMais longa: três tigres tristes\n' },
      { name: 'Empate', stdin: 'abc\nxyz\n', expected: '2 linhas\nMais longa: abc\n' },
    ],
  },
  {
    id: 'nio-3',
    type: 'code',
    title: 'Organizar uma pasta',
    prompt:
      'O programa cria vários arquivos vazios na pasta de trabalho com os nomes da entrada. Mova-os para subpastas segundo a sua **extensão** (o que vem depois do último ponto): `foto.png` deve terminar em `png/foto.png`. Crie cada pasta com `Files.createDirectories` e mova com `Files.move`.\n\nNo final, o programa (já escrito) lista o que há em cada pasta.\n\nPara a entrada `foto.png notas.txt logo.png lista.txt`:\n\n```text\npng: [foto.png, logo.png]\ntxt: [lista.txt, notas.txt]\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;
import java.util.TreeSet;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] nomes = teclado.nextLine().split(" ");
        for (String n : nomes) {
            Files.createFile(Path.of(n));
        }

        for (String n : nomes) {
            // Mova o arquivo n para a pasta da sua extensão

        }

        TreeSet<String> pastas = new TreeSet<>();
        for (String n : nomes) {
            pastas.add(n.substring(n.lastIndexOf('.') + 1));
        }
        for (String p : pastas) {
            TreeSet<String> dentro = new TreeSet<>();
            if (Files.isDirectory(Path.of(p))) {
                try (Stream<Path> s = Files.list(Path.of(p))) {
                    s.forEach(x -> dentro.add(x.getFileName().toString()));
                }
            }
            System.out.println(p + ": " + dentro);
        }
    }
}
`,
    hint: '`String ext = n.substring(n.lastIndexOf(\'.\') + 1);`, `Path pasta = Path.of(ext); Files.createDirectories(pasta); Files.move(Path.of(n), pasta.resolve(n));`',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;
import java.util.TreeSet;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] nomes = teclado.nextLine().split(" ");
        for (String n : nomes) {
            Files.createFile(Path.of(n));
        }

        for (String n : nomes) {
            String ext = n.substring(n.lastIndexOf('.') + 1);
            Path pasta = Path.of(ext);
            Files.createDirectories(pasta);
            Files.move(Path.of(n), pasta.resolve(n));
        }

        TreeSet<String> pastas = new TreeSet<>();
        for (String n : nomes) {
            pastas.add(n.substring(n.lastIndexOf('.') + 1));
        }
        for (String p : pastas) {
            TreeSet<String> dentro = new TreeSet<>();
            if (Files.isDirectory(Path.of(p))) {
                try (Stream<Path> s = Files.list(Path.of(p))) {
                    s.forEach(x -> dentro.add(x.getFileName().toString()));
                }
            }
            System.out.println(p + ": " + dentro);
        }
    }
}
`,
    require: [
      { pattern: 'Files\\s*\\.\\s*createDirector(y|ies)\\s*\\(', message: 'Crie as pastas com `Files.createDirectories`.' },
      { pattern: 'Files\\s*\\.\\s*move\\s*\\(', message: 'Mova os arquivos com `Files.move`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: 'foto.png notas.txt logo.png lista.txt\n', expected: 'png: [foto.png, logo.png]\ntxt: [lista.txt, notas.txt]\n' },
      { name: 'Ponto duplo', stdin: 'copia.tar.gz app.java\n', expected: 'gz: [copia.tar.gz]\njava: [app.java]\n' },
    ],
  },
  {
    id: 'nio-4',
    type: 'code',
    title: 'Contar com Files.lines',
    prompt:
      'O programa salva a entrada em `registro.log`. Use **`Files.lines`** (em um try-with-resources) para contar quantas linhas contêm a palavra `ERROR`.\n\nPara a entrada:\n\n```text\nINFO inicialização\nERROR disco cheio\nINFO usuário entra\nERROR sem rede\n```\n\nA saída é:\n\n```text\nErros: 2\n```',
    starter: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("registro.log"), new String(System.in.readAllBytes()).lines().toList());

        long erros = 0;
        // Conte com Files.lines

        System.out.println("Erros: " + erros);
    }
}
`,
    hint: '`try (Stream<String> s = Files.lines(Path.of("registro.log"))) { erros = s.filter(l -> l.contains("ERROR")).count(); }`',
    solution: java`
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("registro.log"), new String(System.in.readAllBytes()).lines().toList());

        long erros = 0;
        try (Stream<String> s = Files.lines(Path.of("registro.log"))) {
            erros = s.filter(l -> l.contains("ERROR")).count();
        }

        System.out.println("Erros: " + erros);
    }
}
`,
    require: [{ pattern: 'Files\\s*\\.\\s*lines\\s*\\(', message: 'Use `Files.lines`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'INFO inicialização\nERROR disco cheio\nINFO usuário entra\nERROR sem rede\n', expected: 'Erros: 2\n' },
      { name: 'Sem erros', stdin: 'INFO tudo bem\n', expected: 'Erros: 0\n' },
    ],
  },
  {
    id: 'nio-5',
    type: 'quiz',
    title: 'Caminhos relativos',
    prompt: 'A partir de onde é resolvido um caminho relativo como `Path.of("dados/notas.csv")`?',
    options: ['A partir da raiz do disco', 'A partir da pasta pessoal do usuário', 'A partir da pasta de trabalho do programa', 'A partir da pasta onde está o `.java`'],
    answer: 2,
    explanation: 'Os caminhos relativos partem do diretório de trabalho, que é de onde o programa foi iniciado (em um IDE, normalmente a pasta do projeto).',
  },
  {
    id: 'nio-6',
    type: 'quiz',
    title: 'Arquivos enormes',
    prompt: 'Você precisa contar as linhas de um arquivo de 20 GB. Qual método é o adequado?',
    options: ['`Files.readString`', '`Files.readAllLines`', '`Files.lines` dentro de um try-with-resources', 'Qualquer um: todos leem igual'],
    answer: 2,
    explanation: 'Os dois primeiros carregam o arquivo inteiro na memória. `Files.lines` vai lendo conforme a necessidade.',
  },
];
