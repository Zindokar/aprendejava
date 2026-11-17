O código claro em grande parte se explica sozinho: bons nomes, métodos curtos. Mas há coisas que o código não consegue dizer: para que serve uma classe, o que significa cada parâmetro, que valores são aceitos, que exceções um método pode lançar. Essa informação vai na **documentação**, e em Java há uma ferramenta padrão para escrevê-la junto com o código: o **Javadoc**.

## Tipos de comentários em Java

| Sintaxe | Uso |
| --- | --- |
| `// texto` | Comentário de uma linha, para quem lê o código |
| `/* texto */` | Comentário de várias linhas, idem |
| `/** texto */` | **Comentário de documentação**: processado pelo Javadoc |

Os comentários normais explicam o **porquê** de uma decisão no código («usamos `long` porque os centavos podem ultrapassar o máximo de `int`»). Os comentários Javadoc descrevem o **quê**: como se usa uma classe ou um método, sem precisar ler o seu código.

## Escrever um comentário Javadoc

Ele é escrito logo **antes** da classe, do método, do construtor ou do atributo que documenta:

```java
/**
 * Representa uma conta bancária com um saldo que nunca pode ser negativo.
 *
 * @author Ada Lovelace
 * @version 1.2
 */
public class Conta {

    /**
     * Saca dinheiro da conta se houver saldo suficiente.
     * <p>
     * A operação não é realizada se a quantia for maior que o saldo disponível.
     *
     * @param quantia valor a sacar, em reais; deve ser positivo
     * @return {@code true} se o saque foi realizado, {@code false} se não havia saldo
     * @throws IllegalArgumentException se a quantia for zero ou negativa
     * @see #depositar(double)
     */
    public boolean sacar(double quantia) {
        // ...
    }
}
```

- A **primeira frase** é o resumo: aparece nas listas e nas sugestões da IDE. Deve ser curta e terminar em ponto.
- Depois, uma descrição mais detalhada se necessário. Pode-se usar HTML básico (`<p>`, `<ul>`, `<b>`).
- No final, as **tags**, cada uma na sua linha.

## Tags principais

| Tag | Onde | Descreve |
| --- | --- | --- |
| `@param nome descrição` | Métodos e construtores | Um parâmetro (uma tag por parâmetro, em ordem) |
| `@return descrição` | Métodos que devolvem algo | O valor devolvido |
| `@throws Tipo descrição` | Métodos e construtores | Uma exceção que pode ser lançada e quando |
| `@author nome` | Classes | Autor |
| `@version texto` | Classes | Versão |
| `@since versão` | Qualquer um | Desde que versão existe |
| `@see referência` | Qualquer um | Link para outra classe ou método relacionado |
| `@deprecated explicação` | Qualquer um | Está obsoleto e o que usar no lugar |
| `{@code texto}` | Dentro do texto | Formata como código |
| `{@link Classe#metodo}` | Dentro do texto | Link para outro elemento |

## Gerar a documentação

A ferramenta `javadoc` do JDK lê o código e gera um site em HTML, com a mesma cara da documentação oficial do Java:

```text
javadoc -d doc -author -version src/main/java/es/aleprofe/banco/*.java
```

Com Maven: `mvn javadoc:javadoc` (o resultado fica em `target/site/apidocs`). Na IDE: *Tools → Generate JavaDoc* no IntelliJ, *Project → Generate Javadoc* no Eclipse.

A IDE, além disso, mostra a documentação ao passar o mouse sobre um método ou ao autocompletar: por isso documentar bem as suas classes ajuda toda a equipe enquanto programa. Se você digitar `/**` e apertar Enter sobre um método, a IDE cria o esqueleto com os `@param`, `@return` e `@throws` necessários.

A documentação oficial do Java (a de `String`, `ArrayList`…) é gerada exatamente assim, a partir dos comentários do seu código-fonte.

## O que documentar

- **Sempre** o que é `public` ou `protected`: é o que os outros vão usar.
- As **pré-condições** (que valores são aceitos) e o que acontece se não forem cumpridas.
- Os **efeitos** que não são óbvios pelo nome.
- Não é preciso documentar o evidente: um getter `getNome()` com «Devolve o nome» não acrescenta nada.

## Outra documentação do projeto

O Javadoc documenta a API, mas um projeto precisa de mais:

- **README**: o que é o projeto, como se instala, como se executa, como contribuir. É a primeira coisa que se vê no GitHub. É escrito em **Markdown**.
- **CHANGELOG**: o que muda em cada versão.
- **Documentação do usuário**: manuais e ajuda.
- **Documentação de projeto**: diagramas UML (unidades 5 e 6), decisões de arquitetura.

## Um gerador em miniatura

O Javadoc funciona lendo o código-fonte e extraindo os comentários `/** */` e as declarações que vêm depois deles. A ideia, muito simplificada:

```java-run
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String codigo = """
                /**
                 * Soma dois números.
                 * @param a o primeiro
                 * @param b o segundo
                 */
                public int somar(int a, int b) { return a + b; }

                /** Devolve o maior de dois números. */
                public int maior(int a, int b) { return Math.max(a, b); }
                """;

        Matcher m = Pattern.compile("/\\*\\*(.*?)\\*/\\s*public\\s+(.*?)\\s*\\{", Pattern.DOTALL).matcher(codigo);
        while (m.find()) {
            String comentario = m.group(1).replaceAll("(?m)^\\s*\\*\\s?", "").trim();
            String resumo = comentario.split("\\.")[0] + ".";
            System.out.println(m.group(2) + "\n    " + resumo);
        }
    }
}
```

> **Atenção:** Uma documentação desatualizada é pior que nenhuma, porque engana. Quando você mudar o que um método faz, mude também o seu Javadoc no mesmo commit.

> **Moka:** Documente pensando em quem vai usar o seu método sem poder ler o código dele. Muitas vezes, essa pessoa será você daqui a seis meses.
