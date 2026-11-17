Com os fluxos entendidos, guardar e recuperar texto de um arquivo é questão de escolher as classes adequadas. Nesta lição você vai usar as clássicas de `java.io`: **`FileWriter`** e **`BufferedWriter`** para escrever, **`FileReader`** e **`BufferedReader`** para ler.

> **Neste playground** cada execução dispõe de uma pasta de trabalho vazia e temporária: você pode criar arquivos com caminhos relativos (`"notas.txt"`), lê-los e modificá-los, mas tudo desaparece quando o programa termina. Por isso os exemplos escrevem o arquivo e o leem na mesma execução.

## Escrever um arquivo de texto

```java-run
import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (BufferedWriter out = new BufferedWriter(new FileWriter("compras.txt"))) {
            out.write("pão");
            out.newLine();
            out.write("leite");
            out.newLine();
            out.write("ovos");
            out.newLine();
            System.out.println("Arquivo salvo");
        } catch (IOException e) {
            System.out.println("Não foi possível escrever: " + e.getMessage());
        }
    }
}
```

- `new FileWriter("compras.txt")` **cria** o arquivo, ou o **esvazia** se ele já existia.
- `write` escreve o texto tal como está; `newLine` acrescenta a quebra de linha do sistema.
- O try-with-resources fecha o fluxo, e ao fechar o buffer é descarregado no disco.

Se você preferir `println` e `printf`, envolva o `FileWriter` em um **`PrintWriter`**:

```java
try (PrintWriter out = new PrintWriter(new FileWriter("notas.txt"))) {
    out.printf("%s;%.2f%n", "Ada", 9.5);
}
```

## Ler um arquivo de texto

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        // Preparamos o arquivo
        try (PrintWriter out = new PrintWriter(new FileWriter("compras.txt"))) {
            out.println("pão");
            out.println("leite");
            out.println("ovos");
        }

        // Lemos linha por linha
        try (BufferedReader in = new BufferedReader(new FileReader("compras.txt"))) {
            String linha;
            while ((linha = in.readLine()) != null) {
                System.out.println("- " + linha);
            }
        }
    }
}
```

Se o arquivo não existir, o construtor de `FileReader` lança **`FileNotFoundException`** (uma subclasse de `IOException`).

## Acrescentar no final

Para **acrescentar** sem apagar o que já existe, passa-se `true` como segundo argumento de `FileWriter` (modo *append*):

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        registrar("O programa inicia");
        registrar("O usuário faz login");
        registrar("O usuário sai");

        try (BufferedReader in = new BufferedReader(new FileReader("registro.log"))) {
            in.lines().forEach(System.out::println);
        }
    }

    static void registrar(String mensagem) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("registro.log", true))) {
            out.println(mensagem);
        }
    }
}
```

Cada chamada abre o arquivo, acrescenta uma linha no final e o fecha. Sem o `true`, só restaria a última mensagem. Repare também em `in.lines()`, que converte as linhas do arquivo em um stream da UT9.

## A codificação

`FileReader` e `FileWriter` usam a codificação padrão da plataforma (desde o Java 18, UTF-8 em todas). Se você precisar ler um arquivo com outra codificação, por exemplo um antigo do Windows, indique-a:

```java
new FileReader("antigo.txt", StandardCharsets.ISO_8859_1)
```

Se um texto aparece com símbolos estranhos onde deveria haver acentos (`caminhÃ£o` em vez de `caminhão`), quase sempre é porque ele foi lido com uma codificação diferente da usada para escrevê-lo.

## Arquivos com estrutura: CSV

Muitos arquivos de texto guardam **registros**: uma linha por elemento e os campos separados por um caractere. É o formato **CSV** (*comma-separated values*), que qualquer planilha abre. No Brasil costuma-se usar `;` como separador, porque a vírgula é o separador decimal.

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("alunos.csv"))) {
            out.println("nome;curso;nota");
            out.println("Ada;DAM;9.5");
            out.println("Alan;ASIR;7");
            out.println("Grace;DAM;8.25");
        }

        double soma = 0;
        int quantos = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("alunos.csv"))) {
            in.readLine();                              // pular o cabeçalho
            String linha;
            while ((linha = in.readLine()) != null) {
                String[] campos = linha.split(";");
                String nome = campos[0];
                double nota = Double.parseDouble(campos[2]);
                System.out.println(nome + " (" + campos[1] + "): " + nota);
                soma += nota;
                quantos++;
            }
        }
        System.out.printf("Média: %.2f%n", soma / quantos);
    }
}
```

O esquema é sempre o mesmo: ler uma linha, parti-la com `split` e converter cada campo para o seu tipo. O natural é criar um objeto com cada linha (um `Aluno`) e guardá-lo em uma lista.

## Verificar antes de ler

A classe **`File`** representa um caminho e permite consultar informações sem abrir o arquivo:

```java
File f = new File("dados.txt");
if (f.exists() && f.isFile()) {
    System.out.println(f.getName() + ": " + f.length() + " bytes");
}
```

Na próxima lição você verá `Path` e `Files`, que fazem tudo isso (e mais) de forma mais moderna.

> **Atenção:** Abrir um `FileWriter` sem `true` **apaga** o conteúdo do arquivo nesse mesmo momento, mesmo que depois você não escreva nada. Pense duas vezes antes de abrir para escrita um arquivo que você quer conservar.

> **Moka:** Ler um arquivo é sempre o mesmo laço: abrir com try-with-resources, `readLine` até `null`, processar cada linha. Decore-o: você vai escrevê-lo centenas de vezes.
