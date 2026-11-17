A biblioteca padrão de Java tem mais de quatro mil classes. Ninguém as sabe de cor, nem precisa: o que distingue um bom programador não é lembrar delas, mas saber **onde estão** e **como consultar** o que fazem. É disso que trata esta lição.

## Pacotes: pastas de classes

As classes são organizadas em **pacotes** (*packages*), que funcionam como as pastas de um disco: agrupam classes relacionadas e evitam conflitos de nomes. O nome de um pacote é escrito em minúsculas, com seus níveis separados por pontos.

| Pacote | O que contém | Classes que você já conhece |
| --- | --- | --- |
| `java.lang` | O fundamental da linguagem | `String`, `Math`, `Integer`, `System`, `StringBuilder` |
| `java.util` | Utilitários e estruturas de dados | `Scanner`, `Random` |
| `java.time` | Datas e horas | `LocalDate`, `LocalTime`, `Period` |
| `java.time.format` | Formato de datas | `DateTimeFormatter` |
| `java.io`, `java.nio.file` | Arquivos e entrada/saída | (você vai vê-las mais adiante) |

O **nome completo** de uma classe inclui seu pacote: a classe `Scanner` se chama, na verdade, `java.util.Scanner`.

## import

Para usar uma classe de outro pacote você tem duas opções. A primeira é escrever seu nome completo a cada vez:

```java-run
public class Main {
    public static void main(String[] args) {
        java.util.Random acaso = new java.util.Random(1);
        System.out.println(acaso.nextInt(100));
    }
}
```

Funciona, mas é trabalhoso. A segunda é **importá-la** no começo do arquivo: a partir daí basta o nome curto.

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random acaso = new Random(1);
        System.out.println(acaso.nextInt(100));
    }
}
```

As instruções `import` vão **antes da classe**, no começo do arquivo. `import` não copia nem carrega nada: só diz ao compilador «quando eu escrever `Random`, estou me referindo a `java.util.Random`».

## Importar um pacote inteiro

Com um asterisco, todas as classes de um pacote são importadas de uma vez:

```java
import java.util.*;      // Scanner, Random e todas as outras de java.util
```

É prático, mas tem dois problemas: quem lê o código não sabe de onde vem cada classe, e o asterisco **não inclui os subpacotes** (`import java.time.*;` não importa `java.time.format.DateTimeFormatter`). O comum é importar classe por classe; os ambientes de desenvolvimento fazem isso sozinhos.

## java.lang: o pacote que não se importa

Por que você nunca importou `String`, `Math` ou `System`? Porque elas estão em `java.lang`, o único pacote que Java **importa automaticamente** em todos os arquivos.

## Quando falta um import

Se você usar uma classe sem importá-la, o compilador dá um dos erros mais comuns e mais fáceis de corrigir:

```java-run
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        System.out.println("Olá");
    }
}
```

*cannot find symbol ... class Scanner* quase sempre significa «está faltando o `import`». Acrescente `import java.util.Scanner;` na primeira linha.

## Duas classes com o mesmo nome

Os pacotes permitem que existam classes com o mesmo nome em lugares diferentes. Por exemplo, há uma classe `Date` em `java.util` e outra em `java.sql`. Se você precisar das duas no mesmo arquivo, importe uma e escreva a outra com seu nome completo. É para isso que servem os pacotes: sem eles, duas bibliotecas de autores diferentes não poderiam usar o mesmo nome de classe.

## Importar métodos estáticos

`import static` permite usar os membros estáticos de uma classe sem escrever seu nome:

```java-run
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {
    public static void main(String[] args) {
        System.out.println(sqrt(81));
        System.out.println(PI);
    }
}
```

Com moderação: se exagerar, deixa-se de saber de onde sai cada método.

## A documentação da API

Todas as classes da biblioteca estão documentadas na **API de Java**, um site oficial gerado a partir do próprio código (com uma ferramenta chamada Javadoc). Ela está em <https://docs.oracle.com/en/java/javase/21/docs/api/>, ou, mais rápido: procure na Internet «java 21 String» e o primeiro resultado costuma ser a página dela.

A página de cada classe tem sempre a mesma estrutura:

| Seção | O que ela diz |
| --- | --- |
| Cabeçalho | O **pacote** (o que é preciso importar) e uma descrição geral |
| *Field Summary* | Suas constantes e atributos públicos (`Math.PI`, `Integer.MAX_VALUE`) |
| *Constructor Summary* | As formas de criar um objeto com `new` |
| *Method Summary* | Todos os seus métodos, com o que recebem e o que devolvem |

O importante é saber ler o **cabeçalho de um método**. Esta é uma linha real da documentação de `String`:

```text
String    substring(int beginIndex, int endIndex)
          Returns a string that is a substring of this string.
```

Dali sai tudo o que é necessário: o método se chama `substring`, recebe dois `int` e devolve uma `String`. Se na primeira coluna aparecer `static`, o método é chamado sobre a classe (`Math.abs`); se não, sobre um objeto (`texto.substring`).

```java-run
public class Main {
    public static void main(String[] args) {
        // Da documentação de String:
        //   boolean  isBlank()              -> sem argumentos, devolve boolean
        //   String   repeat(int count)      -> recebe um int, devolve uma String
        //   static String valueOf(double d) -> estático: é chamado sobre a classe

        System.out.println("   ".isBlank());
        System.out.println("ja".repeat(3));
        System.out.println(String.valueOf(3.5).length());
    }
}
```

A documentação oficial está em inglês. É o idioma de trabalho da profissão: quanto antes você se acostumar a lê-la, melhor.

## Seus próprios pacotes

Suas classes também podem ficar em pacotes: basta que a primeira linha do arquivo seja `package nome.do.pacote;` e que o arquivo esteja na pasta correspondente. Até agora você trabalhou no **pacote padrão** (sem nome), que é suficiente para programas de uma só classe. Você vai organizar seu código em pacotes quando começar a escrever várias classes.

> **Atenção:** Se você não encontrar um método que «deveria existir», não o programe ainda: veja a documentação da classe. O mais provável é que ele exista com outro nome.

> **Moka:** Ninguém programa de memória. Os profissionais ficam com a documentação aberta em outra aba o dia inteiro; consultá-la não é trapaça, é o ofício.
