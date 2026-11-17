Um arquivo de texto guarda os dados como caracteres legíveis: o número 1500 ocupa quatro caracteres, `1`, `5`, `0` e `0`. Um **arquivo binário** guarda os dados exatamente como estão na memória: um `int` ocupa sempre 4 bytes, valha 7 ou 2 000 000. Eles não podem ser lidos com um editor de texto, mas são mais compactos, mais rápidos de processar e permitem algo que o texto não permite: **saltar diretamente** para um registro específico.

## Texto ou binário

| | Arquivo de texto | Arquivo binário |
| --- | --- | --- |
| Conteúdo | Caracteres | Bytes tal como estão |
| Abre em um editor | Sim | Não (aparece lixo) |
| Um `int` ocupa | Conforme os seus dígitos | Sempre 4 bytes |
| Exemplos | `.txt`, `.csv`, `.xml`, `.java` | `.png`, `.mp3`, `.class`, `.zip` |
| Classes | `Reader`, `Writer` | `InputStream`, `OutputStream` |

## Copiar bytes

O caso mais simples: copiar qualquer arquivo, seja do tipo que for, lendo blocos de bytes:

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileOutputStream out = new FileOutputStream("origem.bin")) {
            for (int i = 0; i < 1000; i++) {
                out.write(i % 256);              // escreve um byte
            }
        }

        long copiados = 0;
        try (FileInputStream in = new FileInputStream("origem.bin");
             FileOutputStream out = new FileOutputStream("copia.bin")) {
            byte[] bloco = new byte[256];
            int lidos;
            while ((lidos = in.read(bloco)) != -1) {    // -1: fim do arquivo
                out.write(bloco, 0, lidos);
                copiados += lidos;
            }
        }
        System.out.println("Copiados " + copiados + " bytes");
    }
}
```

`read(bloco)` preenche o array e devolve quantos bytes leu (pode ser menos que o seu tamanho no último bloco), ou **`-1`** ao chegar ao final. Por isso se escreve `bloco, 0, lidos`, e não o array inteiro.

## Tipos primitivos: DataOutputStream e DataInputStream

Para guardar números, booleanos e textos em binário, sem convertê-los para texto, envolve-se o fluxo em um **`DataOutputStream`** e lê-se com **`DataInputStream`**:

```java-run
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("alunos.dat"))) {
            out.writeUTF("Ada");     out.writeInt(19);  out.writeDouble(9.5);
            out.writeUTF("Alan");    out.writeInt(23);  out.writeDouble(7.25);
        }

        try (DataInputStream in = new DataInputStream(new FileInputStream("alunos.dat"))) {
            while (true) {
                String nome = in.readUTF();
                int idade = in.readInt();
                double nota = in.readDouble();
                System.out.println(nome + ", " + idade + " anos, " + nota);
            }
        } catch (EOFException e) {
            System.out.println("Fim do arquivo");
        }
    }
}
```

| Escrever | Ler | Ocupa |
| --- | --- | --- |
| `writeInt` | `readInt` | 4 bytes |
| `writeLong` | `readLong` | 8 bytes |
| `writeDouble` | `readDouble` | 8 bytes |
| `writeBoolean` | `readBoolean` | 1 byte |
| `writeChar` | `readChar` | 2 bytes |
| `writeUTF` | `readUTF` | 2 bytes de comprimento + o texto |

Duas regras importantes:

- É preciso ler **na mesma ordem e com os mesmos tipos** com que se escreveu. O arquivo não guarda o que é cada coisa: se você escrever um `int` e ler um `double`, vai obter um valor sem sentido, sem nenhum erro.
- Ao chegar ao final, os métodos `read...` lançam **`EOFException`** (*end of file*). É a forma de detectar o final nestes fluxos.

## Acesso aleatório

Todos os fluxos vistos até agora são **sequenciais**: para chegar ao registro 1000 é preciso ler os 999 anteriores. **`RandomAccessFile`** permite ir para **qualquer posição** do arquivo, ler e escrever nela:

```java-run
import java.io.IOException;
import java.io.RandomAccessFile;

public class Main {
    public static void main(String[] args) throws IOException {
        try (RandomAccessFile f = new RandomAccessFile("temperaturas.dat", "rw")) {
            // Sete temperaturas: 4 bytes cada uma
            int[] semana = { 18, 21, 19, 25, 24, 17, 20 };
            for (int t : semana) {
                f.writeInt(t);
            }
            System.out.println("Tamanho: " + f.length() + " bytes");

            // Ler diretamente a quinta-feira (posição 3): byte 3 * 4 = 12
            f.seek(3 * 4);
            System.out.println("Quinta: " + f.readInt());

            // Corrigir a segunda-feira sem mexer no resto
            f.seek(0);
            f.writeInt(16);

            // Ler tudo de novo
            f.seek(0);
            while (f.getFilePointer() < f.length()) {
                System.out.print(f.readInt() + " ");
            }
            System.out.println();
        }
    }
}
```

- O modo `"r"` abre só para leitura; `"rw"` para ler e escrever (e cria o arquivo se ele não existir).
- **`seek(posição)`** move o ponteiro para o byte indicado.
- **`getFilePointer()`** diz em que byte você está e **`length()`** quanto mede o arquivo.

## Registros de tamanho fixo

O acesso aleatório só funciona bem se todos os registros **ocuparem o mesmo**: então o registro número `n` começa no byte `n × tamanho`. Com números é fácil; com textos, é preciso fixar um comprimento e preencher:

```java
// Registro: código (int, 4 bytes) + nome (20 chars, 40 bytes) + preço (double, 8 bytes) = 52 bytes
static final int TAM = 4 + 20 * 2 + 8;

static void escrever(RandomAccessFile f, int n, int codigo, String nome, double preco) throws IOException {
    f.seek((long) n * TAM);
    f.writeInt(codigo);
    StringBuilder sb = new StringBuilder(nome);
    sb.setLength(20);                  // corta ou preenche até 20 caracteres
    f.writeChars(sb.toString());
    f.writeDouble(preco);
}
```

É o princípio em que se baseiam os bancos de dados: localizar um registro sem ler o arquivo inteiro.

> **Atenção:** Um arquivo binário só é entendido pelo programa que conhece o seu formato. Se você mudar a ordem ou o tipo dos campos, os arquivos antigos deixam de ser lidos corretamente, e sem nenhuma mensagem de erro.

> **Moka:** Texto para o que pessoas ou outros programas precisam ler; binário para o que só o seu programa lê e precisa ser rápido ou compacto.
