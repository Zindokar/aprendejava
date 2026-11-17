Tudo o que os seus programas fizeram até agora desaparece ao terminar: as variáveis vivem na memória e a memória é liberada. Para que os dados **persistam**, é preciso guardá-los fora, normalmente em arquivos. Em Java, toda a entrada e saída de dados (teclado, tela, arquivos, rede) é feita com o mesmo conceito: os **fluxos**.

## O que é um fluxo

Um **fluxo** (*stream*) é um canal pelo qual os dados viajam em uma só direção, um por um e em ordem:

- Um **fluxo de entrada** leva dados de uma origem (um arquivo, o teclado, a rede) **para** o programa.
- Um **fluxo de saída** leva dados **do** programa para um destino (um arquivo, a tela).

O interessante é que o programa não precisa saber o que há do outro lado: ler de um arquivo ou do teclado é feito com os mesmos métodos. Você já os conhece: `System.in` é um fluxo de entrada e `System.out` um de saída.

(Não confunda estes fluxos de `java.io` com os *streams* de coleções da UT9: compartilham o nome em inglês, mas não têm nada a ver.)

## Bytes e caracteres

Java distingue duas famílias de fluxos segundo a unidade de informação que transportam:

| | Fluxos de bytes | Fluxos de caracteres |
| --- | --- | --- |
| Unidade | `byte` (8 bits) | `char` (texto) |
| Classes base | `InputStream`, `OutputStream` | `Reader`, `Writer` |
| Para | Dados binários: imagens, som, objetos | Texto: `.txt`, `.csv`, `.xml`, `.java` |
| Exemplos | `FileInputStream`, `FileOutputStream` | `FileReader`, `FileWriter` |

Os fluxos de caracteres cuidam da **codificação**: traduzem os bytes do arquivo em letras segundo um conjunto de caracteres (UTF-8, ISO-8859-1…). Por isso, para texto, use sempre fluxos de caracteres; se você ler um texto byte a byte, as letras acentuadas vão se quebrar.

## A hierarquia

```plantuml
title Fluxos de bytes
left to right direction
skinparam nodesep 12
skinparam ranksep 60
abstract class InputStream
abstract class OutputStream
InputStream <|-- FileInputStream
InputStream <|-- BufferedInputStream
InputStream <|-- DataInputStream
InputStream <|-- ObjectInputStream
OutputStream <|-- FileOutputStream
OutputStream <|-- BufferedOutputStream
OutputStream <|-- DataOutputStream
OutputStream <|-- ObjectOutputStream
OutputStream <|-- PrintStream
note right of PrintStream : a classe de System.out
```

```plantuml
title Fluxos de caracteres
left to right direction
skinparam nodesep 12
skinparam ranksep 60
abstract class Reader
abstract class Writer
Reader <|-- InputStreamReader
InputStreamReader <|-- FileReader
Reader <|-- BufferedReader
Reader <|-- StringReader
Writer <|-- OutputStreamWriter
OutputStreamWriter <|-- FileWriter
Writer <|-- BufferedWriter
Writer <|-- PrintWriter
Writer <|-- StringWriter
```

São muitas classes, mas elas respondem a uma ideia simples.

## Fluxos que envolvem outros

Algumas classes se conectam diretamente com uma origem ou um destino (um arquivo, um array, um texto). Outras **envolvem** um fluxo existente para lhe acrescentar uma capacidade: um buffer, ler por linhas, escrever tipos primitivos, escrever objetos… Elas são encadeadas como camadas:

```java
BufferedReader leitor = new BufferedReader(new FileReader("dados.txt"));
//                      └─ camada: lê por linhas    └─ origem: o arquivo
```

Você já tinha feito isso com o teclado sem saber: `new Scanner(System.in)` envolve o fluxo de bytes `System.in` em um objeto que sabe ler números e palavras.

## Ler e escrever texto na memória

Para praticar sem mexer no disco, Java tem fluxos cuja origem ou destino é uma `String`. Funcionam exatamente como os de arquivo:

```java-run
import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.io.StringReader;
import java.io.StringWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        // Escrever em um fluxo de caracteres
        StringWriter destino = new StringWriter();
        try (PrintWriter saida = new PrintWriter(destino)) {
            saida.println("Primeira linha");
            saida.printf("Pi vale %.2f%n", Math.PI);
            saida.println("Última linha");
        }

        // Ler de um fluxo de caracteres, linha por linha
        String texto = destino.toString();
        try (BufferedReader entrada = new BufferedReader(new StringReader(texto))) {
            String linha;
            int n = 1;
            while ((linha = entrada.readLine()) != null) {
                System.out.println(n + ": " + linha);
                n++;
            }
        }
    }
}
```

Repare em três coisas que vão se repetir com os arquivos:

- `PrintWriter` oferece `println` e `printf`, como `System.out`.
- `BufferedReader.readLine()` devolve cada linha **sem** a quebra, e `null` quando não restam mais. O laço `while ((linha = ...) != null)` é o padrão clássico de leitura.
- Os fluxos são **recursos**: são abertos em um **try-with-resources** (UT8) para que se fechem sozinhos.

## Os fluxos padrão

Todo programa tem três fluxos abertos desde o início:

| Fluxo | Tipo | Para |
| --- | --- | --- |
| `System.in` | `InputStream` | Entrada padrão (normalmente, o teclado) |
| `System.out` | `PrintStream` | Saída padrão (normalmente, a tela) |
| `System.err` | `PrintStream` | Saída de erros |

`System.err` é uma saída independente para as mensagens de erro. No terminal elas aparecem misturadas com as de `System.out`, mas podem ser redirecionadas separadamente. Os rastros das exceções saem por ali.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Esta é a saída normal");
        System.err.println("Este é um aviso de erro");
    }
}
```

## O buffer

Escrever no disco caractere por caractere é muito lento: cada operação envolve o sistema operacional. Um **buffer** acumula os dados na memória e os envia em blocos grandes. Por isso quase sempre se envolve o fluxo de arquivo em um `BufferedReader` ou `BufferedWriter`.

A consequência: o que foi escrito pode ficar no buffer sem chegar ao destino até que se chame **`flush()`** ou se **feche** o fluxo. Se um programa escreve em um arquivo e não o fecha, o arquivo pode ficar vazio ou pela metade. Mais um motivo para usar sempre try-with-resources.

## IOException

Quase todas as operações de E/S podem lançar **`IOException`**, que é **checked**: o disco pode encher, o arquivo pode não existir ou não ter permissões. O compilador vai obrigar você a capturá-la ou a declará-la com `throws`, como você viu na UT8.

> **Atenção:** Para ler texto, não use `FileInputStream` convertendo os bytes à mão: você vai errar com os acentos e o ç. Use os leitores de caracteres indicando a codificação, ou os utilitários de `java.nio.file` que você verá nesta unidade.

> **Moka:** Um fluxo é um cano: de um lado há dados e do outro o seu programa. O bom é que todos os canos são manejados do mesmo jeito, venham de um arquivo, do teclado ou da internet.
