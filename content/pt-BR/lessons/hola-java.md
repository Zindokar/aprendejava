**Java** é uma das linguagens mais usadas do mundo: está por trás dos aplicativos Android, dos bancos, dos grandes sistemas corporativos e até do Minecraft. Ela evolui há quase trinta anos e continua sendo a linguagem com a qual se aprende a programar «a sério» em cursos técnicos como DAM e DAW.

Nesta primeira lição você vai escrever e executar o seu primeiro programa. Não é preciso instalar nada: cada bloco de código com o botão **Executar** é compilado e executado de verdade.

## O que é programar?

Um **programa** é uma lista de instruções que o computador segue ao pé da letra, uma depois da outra. Programar é escrever essas instruções em uma **linguagem de programação**: um idioma com regras muito rígidas que as pessoas conseguem ler e que uma ferramenta consegue traduzir para algo que a máquina entende.

O texto que você escreve se chama **código-fonte**. Em Java ele é salvo em arquivos com a extensão `.java`.

> **Moka:** O computador não «entende» o que você quis dizer, só o que você escreveu. Se faltar um ponto e vírgula, ele reclama. Não é nada pessoal.

## Seu primeiro programa

Este é o clássico «Olá, mundo» em Java. Clique em **Executar**:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
    }
}
```

Experimente mudar o texto entre aspas e execute de novo. O editor é seu.

## A estrutura de um programa Java

Embora só imprima uma frase, o programa já tem as peças que você verá em todos os outros:

```java
public class Main {                              // 1. a classe
    public static void main(String[] args) {     // 2. o método main
        System.out.println("Olá, mundo!");       // 3. uma instrução
    }
}
```

1. **A classe.** Em Java todo o código vive dentro de uma classe. `public class Main` declara uma classe chamada `Main`. As chaves `{ }` marcam onde ela começa e onde termina.
2. **O método `main`.** É o ponto de entrada: a execução de qualquer programa Java começa sempre por `public static void main(String[] args)`. Por enquanto, escreva exatamente assim; cada palavra será explicada mais adiante.
3. **As instruções.** São os comandos. `System.out.println(...)` escreve um texto na tela e pula de linha. Toda instrução termina com **ponto e vírgula** `;`.

O texto entre aspas duplas, `"Olá, mundo!"`, é uma **cadeia de caracteres** (uma `String`).

> **Atenção:** Java diferencia maiúsculas de minúsculas. `System` não é o mesmo que `system`, nem `Main` o mesmo que `main`. É o erro mais comum dos primeiros dias.

## Blocos e indentação

Um **bloco** é um grupo de instruções entre chaves. Uns blocos ficam dentro de outros: o bloco de `main` está dentro do bloco da classe.

Por convenção, cada vez que você abre uma chave, acrescenta um nível de **indentação** (quatro espaços). Para o Java tanto faz, mas para quem lê o seu código (inclusive você, daqui a uma semana), não.

## println e print

`println` pula de linha depois de escrever; `print` não:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.print("Um, ");
        System.out.print("dois ");
        System.out.println("e três.");
        System.out.println("Esta frase vai em outra linha.");
    }
}
```

As instruções são executadas **em ordem**, de cima para baixo. Essa é a primeira estrutura de qualquer programa: a **sequência**.

## Do código-fonte ao programa em execução

O computador não consegue executar diretamente um arquivo `.java`. São necessários dois passos:

| Passo | Ferramenta | O que faz |
| --- | --- | --- |
| **Compilar** | `javac Main.java` | Verifica o código e o traduz para **bytecode** (`Main.class`) |
| **Executar** | `java Main` | A **máquina virtual Java (JVM)** executa o bytecode |

O bytecode não é o código de nenhum processador específico: é uma linguagem intermediária que a JVM entende. Como existe uma JVM para Windows, outra para Linux e outra para macOS, o mesmo `.class` funciona em todo lugar. É o famoso lema do Java: *«escreva uma vez, execute em qualquer lugar»*.

As duas ferramentas vêm no **JDK** (*Java Development Kit*), o pacote que você vai instalar no seu computador para programar. Neste curso usamos **Java 21**.

## Quando o compilador reclama

Se o código não segue as regras da linguagem, o compilador não gera nada e mostra um **erro de compilação** indicando a linha. Execute este programa, leia a mensagem e corrija:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Está faltando algo")
    }
}
```

Ler com calma as mensagens de erro é uma das habilidades mais valiosas de quem programa. Quase sempre elas dizem **o que** está errado e **onde**.

> **Moka:** Um erro de compilação não é um fracasso: é o compilador fazendo o trabalho dele antes que a falha chegue a mais alguém.
