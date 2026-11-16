A program used in several countries has to adapt to each one: in Spain people write `1.234,56 €` and `15/03/2025`; in the United States, `$1,234.56` and `3/15/2025`. This adaptation is called **localization**, and Java handles it with the **`Locale`** class. You've already noticed it without knowing: in this course, `printf("%.2f")` writes a decimal point because the program runs with the US English regional settings; in the Spanish version of the course, the same code writes a comma.

## Locale

A **`Locale`** represents a regional setting: a language and, optionally, a country.

```java-run
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Locale current = Locale.getDefault();
        System.out.println("Default: " + current + " (" + current.getDisplayName() + ")");

        Locale es = Locale.of("es", "ES");        // Spanish from Spain
        Locale mx = Locale.of("es", "MX");        // Spanish from Mexico
        Locale us = Locale.US;                    // US English (constant)
        Locale br = Locale.forLanguageTag("pt-BR");

        System.out.println(es.getDisplayName());
        System.out.println(mx.getDisplayCountry());
        System.out.println(us.getDisplayName(es));    // the name, in Spanish
        System.out.println(br.getDisplayLanguage(br)); // the language, in its own language
    }
}
```

(`Locale.of` exists since Java 19; in earlier versions `new Locale("es", "ES")` was used.)

## Formatted numbers: printf and String.format

`printf` and `String.format` use the default `Locale`, but they accept another one as the first argument:

```java-run
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        double price = 1234567.891;

        System.out.println(String.format("%.2f", price));
        System.out.println(String.format("%,.2f", price));                 // with thousands separator
        System.out.println(String.format(Locale.of("es", "ES"), "%,.2f", price));
        System.out.println(String.format(Locale.GERMANY, "%,.2f", price));

        System.out.printf("|%10.2f|%-10s|%05d|%n", 3.14159, "left", 42);
    }
}
```

A reminder of the most useful specifiers:

| Format | Meaning | Example |
| --- | --- | --- |
| `%d` | Integer | `42` |
| `%.2f` | Decimal with 2 digits | `3.14` |
| `%,d` / `%,.2f` | With thousands separator | `1,234,567` |
| `%10s` / `%-10s` | Width 10, aligned right / left | `"     hello"` |
| `%05d` | Width 5, padded with zeros | `00042` |
| `%e` | Scientific notation | `1.23e+06` |
| `%%` | A `%` sign | `%` |
| `%n` | Line break | |

Widths are very useful for showing aligned **tables** in the console.

## NumberFormat: currency and percentages

For amounts and percentages, **`NumberFormat`** knows the rules of each country, including the position of the currency symbol:

```java-run
import java.text.NumberFormat;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        double amount = 1234.5;
        double rate = 0.075;

        for (Locale l : new Locale[] { Locale.of("es", "ES"), Locale.US, Locale.JAPAN, Locale.UK }) {
            NumberFormat currency = NumberFormat.getCurrencyInstance(l);
            NumberFormat percent = NumberFormat.getPercentInstance(l);
            percent.setMaximumFractionDigits(1);
            System.out.println(l + ": " + currency.format(amount) + "  " + percent.format(rate));
        }
    }
}
```

`NumberFormat` also works the other way round: `parse("1,234.5")` turns a text formatted the US way into a number, something `Double.parseDouble` can't do because of the thousands separator.

## Formatted dates

The dates from unit 4 are formatted with **`DateTimeFormatter`**, with a pattern of your own or with each country's styles:

```java-run
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2025, 3, 15);
        LocalDateTime moment = LocalDateTime.of(2025, 3, 15, 18, 30);

        DateTimeFormatter own = DateTimeFormatter.ofPattern("MM/dd/yyyy");
        System.out.println(date.format(own));

        DateTimeFormatter longOne = DateTimeFormatter.ofPattern("EEEE, MMMM d, yyyy", Locale.US);
        System.out.println(date.format(longOne));

        DateTimeFormatter withTime = DateTimeFormatter.ofPattern("MM/dd/yyyy HH:mm");
        System.out.println(moment.format(withTime));

        for (Locale l : new Locale[] { Locale.of("es", "ES"), Locale.US, Locale.FRANCE }) {
            DateTimeFormatter f = DateTimeFormatter.ofLocalizedDate(FormatStyle.LONG).withLocale(l);
            System.out.println(l + ": " + date.format(f));
        }

        LocalDate read = LocalDate.parse("12/01/2024", own);    // from text to date
        System.out.println(read.plusDays(31));
    }
}
```

| Pattern letter | Meaning | Example |
| --- | --- | --- |
| `d` / `dd` | Day of the month | `5` / `05` |
| `M` / `MM` / `MMMM` | Month | `3` / `03` / `March` |
| `yyyy` | Year | `2025` |
| `EEEE` | Day of the week | `Saturday` |
| `HH:mm` | Hour (0-23) and minutes | `18:30` |
| `'text'` | Literal text | `'of'` |

## Translated texts: ResourceBundle

To translate the **messages** of a program, instead of writing them in the code they are stored in properties files, one per language:

```text
messages.properties          greeting=Hola, {0}
messages_en.properties       greeting=Hello, {0}
messages_pt_BR.properties    greeting=Olá, {0}
```

And the program asks for the one of the right language:

```java
ResourceBundle texts = ResourceBundle.getBundle("messages", Locale.of("en"));
String greeting = MessageFormat.format(texts.getString("greeting"), "Ada");    // Hello, Ada
```

If there is no file for a language, the general one is used. It is exactly what this website does to show itself in Spanish, English or Portuguese.

> **Watch out:** The files a program reads or writes (CSV, XML, configuration) must **not** depend on the `Locale`: if a program saves `3,5` in Spain and another reads it in the United States, it will fail. For data, always use the decimal point, with `Locale.ROOT` or `Double.toString`; leave the local format for what is shown to the user.

> **Moka:** The user wants to see their currency, their date format and their language. The file wants a fixed format everyone understands. Format when showing, not when saving.
