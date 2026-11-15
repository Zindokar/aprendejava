Toda variable de Java tiene un **tipo**, y el tipo decide tres cosas: qué valores puede guardar, cuánta memoria ocupa y qué operaciones se pueden hacer con ella. Elegir bien el tipo es la primera decisión de diseño que tomas en cualquier programa.

## Los ocho tipos primitivos

Java tiene ocho **tipos primitivos**: los más básicos, los que el lenguaje trae «de serie».

| Tipo | Qué guarda | Tamaño | Rango o ejemplo |
| --- | --- | --- | --- |
| `byte` | Entero | 8 bits | de -128 a 127 |
| `short` | Entero | 16 bits | de -32 768 a 32 767 |
| `int` | Entero | 32 bits | ±2 147 483 647 aprox. |
| `long` | Entero | 64 bits | ±9,2 trillones aprox. |
| `float` | Decimal | 32 bits | unas 7 cifras significativas |
| `double` | Decimal | 64 bits | unas 15 cifras significativas |
| `char` | Un carácter | 16 bits | `'A'`, `'ñ'`, `'7'` |
| `boolean` | Verdadero o falso | — | `true`, `false` |

En la práctica usarás cuatro casi siempre: **`int`** para enteros, **`double`** para decimales, **`boolean`** para condiciones y **`char`** para caracteres sueltos.

> **Moka:** `String` no está en la tabla porque no es un tipo primitivo: es una **clase**. Por eso se escribe con mayúscula. La estudiaremos a fondo en la unidad de objetos.

## Literales: los valores escritos en el código

Un **literal** es un valor escrito directamente en el código fuente. Cada tipo tiene su forma de escribirlos:

```java-run
public class Main {
    public static void main(String[] args) {
        int alumnos = 30;
        long poblacionMundial = 8_100_000_000L;   // la L indica long
        double nota = 7.5;                        // punto decimal, nunca coma
        float temperatura = 36.6f;                // la f indica float
        char letra = 'J';                         // comillas simples
        boolean aprobado = true;
        String modulo = "Programación";           // comillas dobles

        System.out.println(alumnos);
        System.out.println(poblacionMundial);
        System.out.println(nota);
        System.out.println(temperatura);
        System.out.println(letra);
        System.out.println(aprobado);
        System.out.println(modulo);
    }
}
```

Detalles que conviene grabarse:

- Un literal entero es `int` por defecto. Si no cabe en un `int`, necesita el sufijo **`L`**.
- Un literal con decimales es `double` por defecto. Para `float` hay que añadir **`f`**.
- Los guiones bajos (`8_100_000_000L`) solo sirven para que los números largos se lean mejor.
- **`'J'`** (comillas simples) es un `char`; **`"J"`** (comillas dobles) es un `String`. No son intercambiables.

## Enteros que se desbordan

Cada tipo tiene un rango limitado. ¿Qué ocurre si te pasas? Java no avisa: el valor **da la vuelta**, como el cuentakilómetros de un coche antiguo. Se llama **desbordamiento** (*overflow*):

```java-run
public class Main {
    public static void main(String[] args) {
        int maximo = Integer.MAX_VALUE;
        System.out.println(maximo);
        System.out.println(maximo + 1);

        long sinProblema = maximo + 1L;
        System.out.println(sinProblema);
    }
}
```

`Integer.MAX_VALUE` es el mayor valor que cabe en un `int`. Al sumarle 1 aparece el número más negativo posible. Si prevés que un cálculo puede superar los dos mil millones, usa `long`.

## Decimales: precisos, pero no exactos

`double` y `float` almacenan los números en binario, y muchos decimales corrientes (como 0,1) no tienen representación exacta en binario. El resultado sorprende la primera vez:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        System.out.println(0.1 + 0.2 == 0.3);
    }
}
```

No es un fallo de Java: pasa en casi todos los lenguajes. La lección práctica es doble: **no compares decimales con `==`** y no uses `double` para dinero en aplicaciones reales (existe la clase `BigDecimal` para eso).

## char: un carácter es un número

Un `char` guarda un único carácter, pero internamente es un número: su código **Unicode**. Por eso admite algunos caracteres especiales mediante **secuencias de escape**:

| Escape | Significado |
| --- | --- |
| `\n` | Salto de línea |
| `\t` | Tabulador |
| `\"` | Comillas dobles dentro de un `String` |
| `\\` | Una barra invertida |

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Línea 1\nLínea 2");
        System.out.println("Nombre:\tAda");
        System.out.println("Ella dijo: \"Hola\"");
    }
}
```

## boolean: sí o no

Un `boolean` solo puede valer `true` o `false`. Parece poca cosa, pero todas las decisiones de un programa («¿ha aprobado?», «¿quedan vidas?») acaban siendo un `boolean`.

```java
boolean esMayorDeEdad = true;
boolean tieneBeca = false;
```

Por convenio, sus nombres suelen empezar por `es`, `tiene`, `esta`, `puede`...

## ¿Qué tipo elijo?

- ¿Se puede contar con los dedos (unidades, edades, cantidades)? → **`int`**.
- ¿Puede superar los dos mil millones? → **`long`**.
- ¿Tiene decimales (medias, precios, medidas)? → **`double`**.
- ¿Es un sí o un no? → **`boolean`**.
- ¿Es una sola letra o símbolo? → **`char`**.
- ¿Es un texto? → **`String`**.

> **Ojo:** Un número de teléfono o un código postal no son números con los que vayas a operar, y pueden empezar por cero. Guárdalos como `String`.
