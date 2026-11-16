Un programa que se usa en varios países tiene que adaptarse a cada uno: en España se escribe `1.234,56 €` y `15/03/2025`; en Estados Unidos, `$1,234.56` y `3/15/2025`. Esta adaptación se llama **localización**, y Java la gestiona con la clase **`Locale`**. Ya la has notado sin saberlo: en este curso, `printf("%.2f")` escribe una coma decimal porque el programa se ejecuta con la configuración regional española.

## Locale

Un **`Locale`** representa una configuración regional: un idioma y, opcionalmente, un país.

```java-run
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Locale actual = Locale.getDefault();
        System.out.println("Por defecto: " + actual + " (" + actual.getDisplayName() + ")");

        Locale es = Locale.of("es", "ES");        // español de España
        Locale mx = Locale.of("es", "MX");        // español de México
        Locale us = Locale.US;                    // inglés de EE. UU. (constante)
        Locale br = Locale.forLanguageTag("pt-BR");

        System.out.println(es.getDisplayName());
        System.out.println(mx.getDisplayCountry());
        System.out.println(us.getDisplayName(es));    // el nombre, en español
        System.out.println(br.getDisplayLanguage(br)); // el idioma, en su propio idioma
    }
}
```

(`Locale.of` existe desde Java 19; en versiones anteriores se usaba `new Locale("es", "ES")`.)

## Números con formato: printf y String.format

`printf` y `String.format` usan el `Locale` por defecto, pero aceptan otro como primer argumento:

```java-run
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        double precio = 1234567.891;

        System.out.println(String.format("%.2f", precio));
        System.out.println(String.format("%,.2f", precio));                 // con separador de miles
        System.out.println(String.format(Locale.US, "%,.2f", precio));
        System.out.println(String.format(Locale.GERMANY, "%,.2f", precio));

        System.out.printf("|%10.2f|%-10s|%05d|%n", 3.14159, "izq", 42);
    }
}
```

Recordatorio de los especificadores más útiles:

| Formato | Significado | Ejemplo |
| --- | --- | --- |
| `%d` | Entero | `42` |
| `%.2f` | Decimal con 2 cifras | `3,14` |
| `%,d` / `%,.2f` | Con separador de miles | `1.234.567` |
| `%10s` / `%-10s` | Ancho 10, alineado a la derecha / izquierda | `"      hola"` |
| `%05d` | Ancho 5, relleno con ceros | `00042` |
| `%e` | Notación científica | `1,23e+06` |
| `%%` | Un signo `%` | `%` |
| `%n` | Salto de línea | |

Los anchos son muy útiles para mostrar **tablas** alineadas en consola.

## NumberFormat: moneda y porcentajes

Para importes y porcentajes, **`NumberFormat`** conoce las reglas de cada país, incluida la posición del símbolo de la moneda:

```java-run
import java.text.NumberFormat;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        double importe = 1234.5;
        double tasa = 0.075;

        for (Locale l : new Locale[] { Locale.of("es", "ES"), Locale.US, Locale.JAPAN, Locale.UK }) {
            NumberFormat moneda = NumberFormat.getCurrencyInstance(l);
            NumberFormat porcentaje = NumberFormat.getPercentInstance(l);
            porcentaje.setMaximumFractionDigits(1);
            System.out.println(l + ": " + moneda.format(importe) + "  " + porcentaje.format(tasa));
        }
    }
}
```

`NumberFormat` también sirve para el camino inverso: `parse("1.234,5")` convierte un texto con formato español en un número, algo que `Double.parseDouble` no sabe hacer.

## Fechas con formato

Las fechas de la UT4 se formatean con **`DateTimeFormatter`**, con un patrón propio o con los estilos de cada país:

```java-run
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate fecha = LocalDate.of(2025, 3, 15);
        LocalDateTime momento = LocalDateTime.of(2025, 3, 15, 18, 30);

        DateTimeFormatter propio = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        System.out.println(fecha.format(propio));

        DateTimeFormatter largo = DateTimeFormatter.ofPattern("EEEE, d 'de' MMMM 'de' yyyy", Locale.of("es", "ES"));
        System.out.println(fecha.format(largo));

        DateTimeFormatter conHora = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
        System.out.println(momento.format(conHora));

        for (Locale l : new Locale[] { Locale.of("es", "ES"), Locale.US, Locale.FRANCE }) {
            DateTimeFormatter f = DateTimeFormatter.ofLocalizedDate(FormatStyle.LONG).withLocale(l);
            System.out.println(l + ": " + fecha.format(f));
        }

        LocalDate leida = LocalDate.parse("01/12/2024", propio);    // de texto a fecha
        System.out.println(leida.plusDays(31));
    }
}
```

| Letra del patrón | Significado | Ejemplo |
| --- | --- | --- |
| `d` / `dd` | Día del mes | `5` / `05` |
| `M` / `MM` / `MMMM` | Mes | `3` / `03` / `marzo` |
| `yyyy` | Año | `2025` |
| `EEEE` | Día de la semana | `sábado` |
| `HH:mm` | Hora (0-23) y minutos | `18:30` |
| `'texto'` | Texto literal | `'de'` |

## Textos traducidos: ResourceBundle

Para traducir los **mensajes** de un programa, en lugar de escribirlos en el código se guardan en ficheros de propiedades, uno por idioma:

```text
mensajes.properties          saludo=Hola, {0}
mensajes_en.properties       saludo=Hello, {0}
mensajes_pt_BR.properties    saludo=Olá, {0}
```

Y el programa pide el del idioma que corresponda:

```java
ResourceBundle textos = ResourceBundle.getBundle("mensajes", Locale.of("en"));
String saludo = MessageFormat.format(textos.getString("saludo"), "Ada");    // Hello, Ada
```

Si no existe el fichero de un idioma, se usa el general. Es exactamente lo que hace esta web para mostrarse en español, inglés o portugués.

> **Ojo:** Los ficheros que lee o escribe un programa (CSV, XML, configuración) **no** deben depender del `Locale`: si un programa guarda `3,5` en España y otro lo lee en Estados Unidos, fallará. Para datos, usa siempre el punto decimal, con `Locale.ROOT` o `Double.toString`; deja el formato local para lo que se muestra al usuario.

> **Moka:** El usuario quiere ver su moneda, su formato de fecha y su idioma. El fichero quiere un formato fijo que entiendan todos. Formatea al mostrar, no al guardar.
