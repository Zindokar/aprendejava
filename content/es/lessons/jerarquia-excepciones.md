Las excepciones son objetos, y sus clases forman una **jerarquía de herencia** como las que construiste en la unidad anterior. Entenderla explica dos cosas importantes: por qué un `catch` captura excepciones que no nombra, y por qué con algunos métodos el compilador te **obliga** a usar `try-catch`.

## El árbol de las excepciones

```text
                       Throwable
                      /         \
                 Error           Exception
                   |            /    |     \
     OutOfMemoryError    IOException  ...  RuntimeException
     StackOverflowError       |              /      |       \
                    FileNotFoundException  Arithmetic  NullPointer  IllegalArgument
                                                                      |
                                                              NumberFormatException
```

- **`Throwable`** es la raíz: solo los objetos de esta clase (o sus subclases) se pueden lanzar y capturar.
- **`Error`**: problemas graves de la máquina virtual. No se capturan.
- **`Exception`**: situaciones de las que el programa puede recuperarse.
- **`RuntimeException`**: una subclase especial de `Exception`, que agrupa los errores de programación.

## Capturar por la superclase

Un `catch` captura su tipo **y todas sus subclases**. Es polimorfismo puro: una `NumberFormatException` *es una* `IllegalArgumentException`, que *es una* `RuntimeException`, que *es una* `Exception`.

```java-run
public class Main {
    public static void main(String[] args) {
        String[] casos = { "abc", "-5" };

        for (String c : casos) {
            try {
                int n = Integer.parseInt(c);
                int[] datos = new int[n];
            } catch (RuntimeException e) {
                System.out.println("Capturada: " + e.getClass().getSimpleName());
            }
        }
    }
}
```

Un solo `catch (RuntimeException e)` ha capturado una `NumberFormatException` y una `NegativeArraySizeException`. Y un `catch (Exception e)` capturaría casi todo.

## El orden de los catch

Por eso, cuando hay varios `catch`, los tipos **más concretos van primero**. Si el general va antes, se quedaría con todo y los siguientes no se alcanzarían nunca:

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            Integer.parseInt("x");
        } catch (Exception e) {
            System.out.println("General");
        } catch (NumberFormatException e) {       // inalcanzable
            System.out.println("Formato");
        }
    }
}
```

No compila: `exception NumberFormatException has already been caught`. El compilador detecta el `catch` muerto. Al revés, primero `NumberFormatException` y después `Exception`, es correcto.

## Checked y unchecked

Aquí está la gran diferencia entre ramas del árbol:

| | Unchecked (no comprobadas) | Checked (comprobadas) |
| --- | --- | --- |
| Clases | `RuntimeException`, `Error` y sus subclases | Todas las demás subclases de `Exception` |
| ¿Obliga el compilador a tratarlas? | **No** | **Sí** |
| Qué suelen indicar | Un error de programación | Un problema externo que puede ocurrir aunque el código esté bien |
| Ejemplos | `NullPointerException`, `ArithmeticException`, `IndexOutOfBounds` | `IOException`, `FileNotFoundException`, `SQLException`, `InterruptedException` |

La idea es esta:

- Las **unchecked** se deben a fallos de tu código: un índice mal calculado, una referencia sin inicializar. La solución no es capturarlas, sino **corregir el código**. Por eso el compilador no insiste.
- Las **checked** se deben a cosas que no controlas: el disco está lleno, el fichero no existe, la red se cae. Pueden pasar aunque tu programa sea perfecto, así que el compilador **te obliga a pensar en ellas**.

## Lo que exige el compilador

Si llamas a un método que puede lanzar una excepción checked, tienes dos opciones, y el compilador no te deja seguir sin elegir una:

1. **Capturarla** con `try-catch`.
2. **Declarar** que tu método también puede lanzarla, con `throws` (lo verás en la próxima lección).

`Thread.sleep`, que pausa el programa, lanza la excepción checked `InterruptedException`:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Espera...");
        Thread.sleep(500);
        System.out.println("¡Ya!");
    }
}
```

No compila: `unreported exception InterruptedException; must be caught or declared to be thrown`. Con `try-catch` sí:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Espera...");
        try {
            Thread.sleep(500);
        } catch (InterruptedException e) {
            System.out.println("Me han interrumpido");
        }
        System.out.println("¡Ya!");
    }
}
```

Lo mismo te pasará en la unidad de ficheros con `IOException`: todo lo que lee o escribe en disco puede fallar, y Java no te deja olvidarlo.

## Cómo saber qué lanza un método

La documentación de cada método (el Javadoc) lista sus excepciones en la sección *Throws*. En el entorno de desarrollo, al pasar el ratón sobre un método lo verás. Y si es checked y no la tratas, el compilador te lo dirá.

## ¿Capturar Exception?

Capturar `Exception` a lo bruto es tentador, pero suele ser un error: atrapa también las unchecked, que señalan fallos de programación que deberías ver y corregir. Captura los tipos concretos que esperas. El `catch (Exception e)` tiene sentido en sitios muy concretos, como el nivel más alto de un programa, para registrar cualquier fallo inesperado antes de terminar.

> **Ojo:** `Error` no hereda de `Exception`, así que `catch (Exception e)` no captura un `StackOverflowError`. Y está bien que sea así: no deberías intentar recuperarte de algo así.

> **Moka:** Si el compilador te obliga a tratar una excepción, no te está molestando: te está recordando que el mundo exterior falla, y te pregunta qué quieres hacer cuando pase.
