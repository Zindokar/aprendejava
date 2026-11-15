En un programa real los datos cambian de tipo constantemente: un entero acaba en una media con decimales, un texto que ha escrito el usuario tiene que convertirse en número... Java es muy estricto con los tipos, así que conviene saber cuándo convierte él solo y cuándo tienes que pedírselo.

## Conversión implícita (ensanchamiento)

Cuando guardas un valor en un tipo **más grande**, no se puede perder información, así que Java lo convierte automáticamente:

```java-run
public class Main {
    public static void main(String[] args) {
        int entero = 42;
        long largo = entero;       // int → long
        double decimal = entero;   // int → double

        System.out.println(largo);
        System.out.println(decimal);
    }
}
```

El camino de las conversiones automáticas va siempre «hacia arriba»:

```text
byte → short → int → long → float → double
               ↑
              char
```

## Conversión explícita: el casting

En sentido contrario **sí** se puede perder información (los decimales, o parte del número), y Java no quiere hacerlo a tus espaldas. Si lo intentas, no compila:

```java-run
public class Main {
    public static void main(String[] args) {
        double nota = 7.89;
        int notaEntera = nota;
        System.out.println(notaEntera);
    }
}
```

Para convertir tienes que indicarlo tú con un **casting** (o *molde*): el tipo de destino entre paréntesis delante del valor. Es tu forma de decirle al compilador «sé lo que hago». Corrige el ejemplo anterior escribiendo `(int) nota` y observa el resultado.

```java-run
public class Main {
    public static void main(String[] args) {
        double nota = 7.89;
        int notaEntera = (int) nota;
        System.out.println(notaEntera);

        System.out.println((int) 9.99);
        System.out.println((int) -9.99);
    }
}
```

> **Ojo:** El casting a entero **trunca**, no redondea: `(int) 9.99` es `9`. Para redondear existe `Math.round(9.99)`.

## Promoción en las expresiones

Cuando un operador trabaja con dos tipos distintos, Java **promociona** el operando «pequeño» al tipo del «grande» antes de operar, y el resultado es de ese tipo:

- `int` con `double` → la operación se hace en `double`.
- `int` con `long` → la operación se hace en `long`.

Esto explica cómo evitar la división entera. Para calcular una media con decimales basta con convertir **uno** de los operandos:

```java-run
public class Main {
    public static void main(String[] args) {
        int suma = 17;
        int cantidad = 2;

        System.out.println(suma / cantidad);
        System.out.println((double) suma / cantidad);
        System.out.println((double) (suma / cantidad));
    }
}
```

Mira bien la tercera línea: el paréntesis hace que **primero** se divida entre enteros (8) y **después** se convierta (8.0). El casting tiene más precedencia que la división, así que en `(double) suma / cantidad` se convierte `suma` y luego se divide.

## char e int: letras que son números

Un `char` es, por dentro, el código numérico del carácter. Por eso se convierte a `int` sin casting, y de `int` a `char` con él:

```java-run
public class Main {
    public static void main(String[] args) {
        char letra = 'A';
        int codigo = letra;
        System.out.println(codigo);

        char siguiente = (char) (letra + 1);
        System.out.println(siguiente);
    }
}
```

`letra + 1` es una operación entre `char` e `int`, así que el resultado es un `int` (66). Para volver a tener una letra hace falta el casting.

## Números y texto: la concatenación

Ya has usado `+` para pegar textos. La regla es: **si alguno de los dos operandos es un `String`, el `+` concatena**; el otro operando se convierte a texto automáticamente. Como la evaluación va de izquierda a derecha, el orden importa:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Total: " + 2 + 3);
        System.out.println("Total: " + (2 + 3));
        System.out.println(2 + 3 + " es el total");
    }
}
```

En la primera línea, `"Total: " + 2` ya es un texto (`"Total: 2"`), así que el `3` también se pega. Con paréntesis obligas a que la suma se haga antes.

## De texto a número

Un `String` como `"2024"` **no es un número**: no puedes sumarle 1. Y aquí el casting no sirve, porque `String` no es un tipo primitivo. Se usan métodos de conversión:

| Conversión | Método |
| --- | --- |
| `String` → `int` | `Integer.parseInt("2024")` |
| `String` → `double` | `Double.parseDouble("7.5")` |
| `String` → `boolean` | `Boolean.parseBoolean("true")` |
| Cualquier valor → `String` | `String.valueOf(2024)` |

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "2024";
        int anio = Integer.parseInt(texto);

        System.out.println(texto + 1);
        System.out.println(anio + 1);
    }
}
```

Si el texto no contiene un número válido (`Integer.parseInt("hola")`), el programa se detiene con una excepción `NumberFormatException`. Aprenderás a controlarlo en la unidad de excepciones.

> **Moka:** Resumen de bolsillo: de pequeño a grande, Java convierte solo. De grande a pequeño, casting. De texto a número, `parse`.
