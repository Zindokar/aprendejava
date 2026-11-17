As classes de `java.io` estão no Java desde o começo e você vai encontrá-las em muito código. Mas desde o Java 7 existe uma API mais moderna e muito mais cômoda para trabalhar com arquivos e pastas: **`java.nio.file`**, com dois protagonistas: **`Path`**, que representa um caminho, e **`Files`**, uma classe utilitária com métodos estáticos para quase tudo.

## Path: um caminho

Um **`Path`** representa a localização de um arquivo ou pasta, exista ou não. Ele é criado com `Path.of` (ou `Paths.get`, o seu nome antigo):

```java-run
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        Path p = Path.of("dados", "2025", "notas.csv");

        System.out.println(p);                       // dados/2025/notas.csv
        System.out.println(p.getFileName());         // notas.csv
        System.out.println(p.getParent());           // dados/2025
        System.out.println(p.isAbsolute());          // false: é relativo
        System.out.println(p.toAbsolutePath());      // o caminho completo
        System.out.println(p.resolveSibling("faltas.csv"));
    }
}
```

`Path.of` junta as partes com o separador correto do sistema operacional (`/` no Linux e no macOS, `\` no Windows), então o mesmo código funciona em todos.

| Caminho | Exemplo | É resolvido a partir de |
| --- | --- | --- |
| **Absoluto** | `/home/ada/notas.csv`, `C:\dados\notas.csv` | A raiz do disco |
| **Relativo** | `notas.csv`, `dados/notas.csv` | A pasta de trabalho do programa |

## Ler e escrever em uma linha

A grande vantagem de `Files`: as operações habituais com arquivos pequenos são feitas em **uma única chamada**, sem abrir nem fechar fluxos à mão:

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path arquivo = Path.of("saudacao.txt");

        // Escrever um texto inteiro
        Files.writeString(arquivo, "Olá\nmundo\n");

        // Lê-lo inteiro
        String conteudo = Files.readString(arquivo);
        System.out.print(conteudo);

        // Escrever uma lista de linhas
        Files.write(Path.of("cidades.txt"), List.of("Salvador", "Recife", "Natal"));

        // Ler todas as linhas em uma lista
        List<String> linhas = Files.readAllLines(Path.of("cidades.txt"));
        System.out.println(linhas.size() + " cidades: " + linhas);
    }
}
```

| Método | O que faz |
| --- | --- |
| `Files.readString(p)` | Devolve todo o conteúdo como uma `String` |
| `Files.readAllLines(p)` | Devolve uma `List<String>` com as linhas |
| `Files.lines(p)` | Um `Stream<String>` de linhas (para arquivos grandes) |
| `Files.writeString(p, texto)` | Escreve o texto (cria ou substitui o arquivo) |
| `Files.write(p, linhas)` | Escreve uma coleção de linhas |

Todos usam UTF-8 por padrão e lançam `IOException`.

Para **acrescentar** no final em vez de substituir, passa-se uma opção:

```java
Files.writeString(p, "outra linha\n", StandardOpenOption.CREATE, StandardOpenOption.APPEND);
```

## Arquivos grandes: lines e streams

`readAllLines` carrega o arquivo inteiro na memória. Com arquivos enormes é melhor **`Files.lines`**, que vai lendo conforme a necessidade e devolve um stream da UT9. Como ele abre o arquivo, é usado em um try-with-resources:

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("notas.txt"), List.of("7", "4", "9", "5", "10", "3"));

        try (Stream<String> linhas = Files.lines(Path.of("notas.txt"))) {
            long aprovados = linhas.mapToInt(Integer::parseInt).filter(n -> n >= 5).count();
            System.out.println("Aprovados: " + aprovados);
        }
    }
}
```

## Consultar e gerenciar arquivos

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public class Main {
    public static void main(String[] args) throws IOException {
        Path pasta = Path.of("copias");
        Path original = Path.of("relatorio.txt");

        Files.writeString(original, "Relatório trimestral");
        Files.createDirectories(pasta);                    // cria a pasta (e as intermediárias)

        Path copia = pasta.resolve("relatorio-copia.txt"); // copias/relatorio-copia.txt
        Files.copy(original, copia, StandardCopyOption.REPLACE_EXISTING);

        System.out.println(Files.exists(copia));
        System.out.println(Files.isDirectory(pasta));
        System.out.println(Files.size(copia) + " bytes");

        Files.move(copia, pasta.resolve("relatorio-final.txt"));
        Files.delete(original);
        System.out.println(Files.exists(original));

        try (var conteudo = Files.list(pasta)) {           // listar uma pasta
            conteudo.forEach(System.out::println);
        }
    }
}
```

| Método | O que faz |
| --- | --- |
| `Files.exists(p)`, `Files.isDirectory(p)`, `Files.isRegularFile(p)` | Consultas |
| `Files.size(p)` | Tamanho em bytes |
| `Files.createDirectory(p)` / `createDirectories(p)` | Criar pasta / com as intermediárias |
| `Files.copy(origem, destino)` | Copiar |
| `Files.move(origem, destino)` | Mover ou renomear |
| `Files.delete(p)` / `deleteIfExists(p)` | Apagar (uma pasta, só se estiver vazia) |
| `Files.list(pasta)` | Stream com o conteúdo de uma pasta |
| `Files.walk(pasta)` | Stream com tudo o que há dentro, recursivamente |

`pasta.resolve("nome")` constrói o caminho de algo que está **dentro** de `pasta`.

## Erros habituais

As exceções de `Files` são mais precisas que as de `java.io`, todas subclasses de `IOException`:

| Exceção | Quando |
| --- | --- |
| `NoSuchFileException` | O arquivo ou pasta não existe |
| `FileAlreadyExistsException` | O destino já existe (`copy`, `move`, `createDirectory`) |
| `DirectoryNotEmptyException` | Tenta-se apagar uma pasta com conteúdo |
| `AccessDeniedException` | Sem permissões |

## java.io ou java.nio.file?

| Você precisa… | Use |
| --- | --- |
| Ler ou escrever um arquivo de texto pequeno de uma vez | `Files.readString`, `readAllLines`, `writeString`, `write` |
| Processar um arquivo grande linha por linha | `Files.lines` ou `Files.newBufferedReader(p)` |
| Copiar, mover, apagar, listar pastas | `Files` |
| Manter código antigo | `java.io` (`File`, `FileReader`…) |

`Files.newBufferedReader(p)` e `Files.newBufferedWriter(p)` devolvem os mesmos `BufferedReader` e `BufferedWriter` da lição anterior, então você pode misturar as duas APIs. Se encontrar um `File` antigo, `file.toPath()` o converte em `Path`.

> **Atenção:** `Files.delete` apaga **de verdade**: não passa pela lixeira. E `Files.copy` sem `REPLACE_EXISTING` falha se o destino existir, o que é uma proteção útil.

> **Moka:** No dia a dia, `Files` resolve em uma linha o que com `java.io` eram dez. Guarde os fluxos clássicos para quando você precisar de controle fino.
