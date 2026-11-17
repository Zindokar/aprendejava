Um programa usado em vários países precisa se adaptar a cada um: no Brasil escreve-se `R$ 1.234,56` e `15/03/2025`; nos Estados Unidos, `$1,234.56` e `3/15/2025`. Essa adaptação se chama **localização**, e Java a gerencia com a classe **`Locale`**. Você já a notou sem saber: neste curso, `printf("%.2f")` escreve uma vírgula decimal porque o programa é executado com a configuração regional brasileira.

## Locale

Um **`Locale`** representa uma configuração regional: um idioma e, opcionalmente, um país.

```java-run
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Locale atual = Locale.getDefault();
        System.out.println("Padrão: " + atual + " (" + atual.getDisplayName() + ")");

        Locale br = Locale.of("pt", "BR");        // português do Brasil
        Locale pt = Locale.of("pt", "PT");        // português de Portugal
        Locale us = Locale.US;                    // inglês dos EUA (constante)
        Locale es = Locale.forLanguageTag("es-ES");

        System.out.println(br.getDisplayName());
        System.out.println(pt.getDisplayCountry());
        System.out.println(us.getDisplayName(br));    // o nome, em português
        System.out.println(es.getDisplayLanguage(es)); // o idioma, no seu próprio idioma
    }
}
```

(`Locale.of` existe desde o Java 19; em versões anteriores usava-se `new Locale("pt", "BR")`.)

## Números com formato: printf e String.format

`printf` e `String.format` usam o `Locale` padrão, mas aceitam outro como primeiro argumento:

```java-run
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        double preco = 1234567.891;

        System.out.println(String.format("%.2f", preco));
        System.out.println(String.format("%,.2f", preco));                  // com separador de milhar
        System.out.println(String.format(Locale.US, "%,.2f", preco));
        System.out.println(String.format(Locale.GERMANY, "%,.2f", preco));

        System.out.printf("|%10.2f|%-10s|%05d|%n", 3.14159, "esq", 42);
    }
}
```

Lembrete dos especificadores mais úteis:

| Formato | Significado | Exemplo |
| --- | --- | --- |
| `%d` | Inteiro | `42` |
| `%.2f` | Decimal com 2 casas | `3,14` |
| `%,d` / `%,.2f` | Com separador de milhar | `1.234.567` |
| `%10s` / `%-10s` | Largura 10, alinhado à direita / esquerda | `"       olá"` |
| `%05d` | Largura 5, preenchido com zeros | `00042` |
| `%e` | Notação científica | `1,23e+06` |
| `%%` | Um sinal `%` | `%` |
| `%n` | Quebra de linha | |

As larguras são muito úteis para mostrar **tabelas** alinhadas no console.

## NumberFormat: moeda e porcentagens

Para valores em dinheiro e porcentagens, **`NumberFormat`** conhece as regras de cada país, inclusive a posição do símbolo da moeda:

```java-run
import java.text.NumberFormat;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        double valor = 1234.5;
        double taxa = 0.075;

        for (Locale l : new Locale[] { Locale.of("pt", "BR"), Locale.US, Locale.JAPAN, Locale.UK }) {
            NumberFormat moeda = NumberFormat.getCurrencyInstance(l);
            NumberFormat porcentagem = NumberFormat.getPercentInstance(l);
            porcentagem.setMaximumFractionDigits(1);
            System.out.println(l + ": " + moeda.format(valor) + "  " + porcentagem.format(taxa));
        }
    }
}
```

`NumberFormat` também serve para o caminho inverso: `parse("1.234,5")` converte um texto com formato brasileiro em um número, algo que `Double.parseDouble` não sabe fazer.

## Datas com formato

As datas da UT4 são formatadas com **`DateTimeFormatter`**, com um padrão próprio ou com os estilos de cada país:

```java-run
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate data = LocalDate.of(2025, 3, 15);
        LocalDateTime momento = LocalDateTime.of(2025, 3, 15, 18, 30);

        DateTimeFormatter proprio = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        System.out.println(data.format(proprio));

        DateTimeFormatter longo = DateTimeFormatter.ofPattern("EEEE, d 'de' MMMM 'de' yyyy", Locale.of("pt", "BR"));
        System.out.println(data.format(longo));

        DateTimeFormatter comHora = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
        System.out.println(momento.format(comHora));

        for (Locale l : new Locale[] { Locale.of("pt", "BR"), Locale.US, Locale.FRANCE }) {
            DateTimeFormatter f = DateTimeFormatter.ofLocalizedDate(FormatStyle.LONG).withLocale(l);
            System.out.println(l + ": " + data.format(f));
        }

        LocalDate lida = LocalDate.parse("01/12/2024", proprio);    // de texto para data
        System.out.println(lida.plusDays(31));
    }
}
```

| Letra do padrão | Significado | Exemplo |
| --- | --- | --- |
| `d` / `dd` | Dia do mês | `5` / `05` |
| `M` / `MM` / `MMMM` | Mês | `3` / `03` / `março` |
| `yyyy` | Ano | `2025` |
| `EEEE` | Dia da semana | `sábado` |
| `HH:mm` | Hora (0-23) e minutos | `18:30` |
| `'texto'` | Texto literal | `'de'` |

## Textos traduzidos: ResourceBundle

Para traduzir as **mensagens** de um programa, em vez de escrevê-las no código elas são guardadas em arquivos de propriedades, um por idioma:

```text
mensagens.properties          saudacao=Hola, {0}
mensagens_en.properties       saudacao=Hello, {0}
mensagens_pt_BR.properties    saudacao=Olá, {0}
```

E o programa pede o do idioma correspondente:

```java
ResourceBundle textos = ResourceBundle.getBundle("mensagens", Locale.of("en"));
String saudacao = MessageFormat.format(textos.getString("saudacao"), "Ada");    // Hello, Ada
```

Se não existir o arquivo de um idioma, usa-se o geral. É exatamente o que este site faz para aparecer em espanhol, inglês ou português.

> **Atenção:** Os arquivos que um programa lê ou escreve (CSV, XML, configuração) **não** devem depender do `Locale`: se um programa salva `3,5` no Brasil e outro o lê nos Estados Unidos, vai falhar. Para dados, use sempre o ponto decimal, com `Locale.ROOT` ou `Double.toString`; deixe o formato local para o que é mostrado ao usuário.

> **Moka:** O usuário quer ver a sua moeda, o seu formato de data e o seu idioma. O arquivo quer um formato fixo que todos entendam. Formate ao mostrar, não ao salvar.
