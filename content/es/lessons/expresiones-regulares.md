¿Cómo compruebas que un texto es un código postal válido? Con lo que sabes hasta ahora: mirar que tiene cinco caracteres y que todos son dígitos, con un bucle. ¿Y un DNI, un teléfono, una matrícula? Cada formato exigiría su propio bucle. Las **expresiones regulares** resuelven todos esos casos con una sola idea: **describir la forma** que debe tener el texto.

## Qué es una expresión regular

Una **expresión regular** (o *regex*) es un **patrón**: un texto que, con unos símbolos especiales, describe un conjunto de textos posibles. «Cinco dígitos» se escribe `\d{5}`; «una o más letras minúsculas», `[a-z]+`.

El método `matches` de `String` comprueba si un texto **entero** se ajusta a un patrón:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("41001".matches("\\d{5}"));
        System.out.println("4100".matches("\\d{5}"));
        System.out.println("4100A".matches("\\d{5}"));
    }
}
```

> **Ojo:** En las expresiones regulares la barra invertida `\` tiene significado propio, y dentro de un `String` de Java también. Por eso en el código hay que escribirla **doble**: el patrón `\d` se escribe `"\\d"`.

## Los símbolos básicos

**Clases de caracteres**: describen *qué* carácter puede aparecer.

| Patrón | Coincide con |
| --- | --- |
| `a` | Exactamente el carácter `a` |
| `.` | Cualquier carácter |
| `[abc]` | Uno de esos caracteres: `a`, `b` o `c` |
| `[a-z]` | Una letra minúscula (un rango) |
| `[A-Za-z0-9]` | Una letra o un dígito |
| `[^abc]` | Cualquier carácter **excepto** esos |
| `\d` | Un dígito, igual que `[0-9]` |
| `\w` | Una letra, un dígito o un guion bajo |
| `\s` | Un espacio en blanco (espacio, tabulador, salto de línea) |

**Cuantificadores**: indican *cuántas veces* se repite lo que tienen justo delante.

| Patrón | Repeticiones |
| --- | --- |
| `x?` | Cero o una vez (opcional) |
| `x*` | Cero o más veces |
| `x+` | Una o más veces |
| `x{3}` | Exactamente tres |
| `x{2,4}` | Entre dos y cuatro |
| `x{2,}` | Dos o más |

**Otros**:

| Patrón | Significado |
| --- | --- |
| `(ab)+` | Los paréntesis agrupan: `ab` repetido una o más veces |
| `gato\|perro` | Alternativa: una cosa o la otra |
| `\.` | Un punto literal (la barra quita el significado especial) |

## Validar formatos

Con esas piezas se describen casi todos los formatos habituales:

```java-run
public class Main {
    public static void main(String[] args) {
        // DNI: ocho dígitos y una letra mayúscula
        System.out.println("12345678Z".matches("\\d{8}[A-Z]"));

        // Teléfono móvil español: empieza por 6 o 7 y tiene nueve dígitos
        System.out.println("612345678".matches("[67]\\d{8}"));

        // Matrícula: cuatro dígitos, un espacio opcional y tres letras
        System.out.println("1234 BCD".matches("\\d{4} ?[A-Z]{3}"));

        // Hora en formato hh:mm (de forma aproximada)
        System.out.println("09:45".matches("\\d{2}:\\d{2}"));
    }
}
```

Lee cada patrón de izquierda a derecha, pieza a pieza: `[67]` (un 6 o un 7), `\d{8}` (ocho dígitos).

Un programa que valida lo que escribe el usuario:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String codigo = teclado.nextLine();

        if (codigo.matches("[A-Z]{3}-\\d{4}")) {
            System.out.println("Código de producto válido");
        } else {
            System.out.println("Formato incorrecto: se esperaba algo como ABC-1234");
        }
    }
}
```
```stdin
JAV-2025
```

`matches` exige que coincida **todo** el texto: `"ABC-1234x"` no es válido.

## Sustituir: replaceAll

`replaceAll(patrón, sustituto)` cambia **todas** las partes del texto que coinciden con el patrón:

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "Tel: 612 34 56 78  (móvil)";

        System.out.println(texto.replaceAll("\\d", "#"));       // oculta los dígitos
        System.out.println(texto.replaceAll("\\s+", " "));      // varios espacios → uno
        System.out.println(texto.replaceAll("[^0-9]", ""));     // deja solo los dígitos
    }
}
```

El último es un truco muy útil: `[^0-9]` significa «todo lo que no sea un dígito», y sustituirlo por nada limpia el texto.

## Trocear: split

`split` también recibe una expresión regular, lo que permite separar por más de un símbolo o por espacios repetidos:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        String frase = "  uno   dos tres    cuatro ";
        String[] palabras = frase.trim().split("\\s+");
        System.out.println(palabras.length);
        System.out.println(Arrays.toString(palabras));

        String datos = "ana;luis,marta;pepe";
        System.out.println(Arrays.toString(datos.split("[;,]")));
    }
}
```

## Buscar todas las apariciones: Pattern y Matcher

Para localizar **cada trozo** del texto que encaja con un patrón se usan dos clases del paquete `java.util.regex`: `Pattern` (el patrón compilado) y `Matcher` (el buscador). Con `find()` se avanza de coincidencia en coincidencia, y `group()` devuelve el texto encontrado:

```java-run
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String texto = "Pedidos: A-104, B-27 y C-3301. Total: 3.";

        Pattern patron = Pattern.compile("[A-Z]-\\d+");
        Matcher buscador = patron.matcher(texto);

        while (buscador.find()) {
            System.out.println(buscador.group() + " en la posición " + buscador.start());
        }
    }
}
```

## Con cabeza

Las expresiones regulares son muy potentes y por eso mismo se abusa de ellas. Dos consejos:

- Un patrón **comprueba la forma**, no el significado: `\d{2}:\d{2}` acepta `99:99`, que no es una hora. Valida el formato con la regex y los valores con código normal.
- Si el patrón no cabe en una línea o nadie es capaz de leerlo, divídelo o resuélvelo de otro modo.

> **Moka:** Un chiste viejo de programadores: «Tenía un problema y decidí usar una expresión regular. Ahora tengo dos problemas». Úsalas para lo que son buenas, validar y trocear formatos sencillos, y te ahorrarán mucho código.
