Ya te has encontrado con muchas: `ArrayIndexOutOfBoundsException` al salirte de un array, `NullPointerException` al usar una referencia vacía, `InputMismatchException` cuando el usuario escribe letras donde esperabas un número. Hasta ahora, cuando aparecían, el programa terminaba de golpe. En esta unidad aprenderás a **controlarlas**.

## Qué es una excepción

Una **excepción** es un suceso que ocurre durante la ejecución e **interrumpe el flujo normal** del programa: una división entre cero, un fichero que no existe, un dato con formato incorrecto. En Java, una excepción es además un **objeto** que describe lo que ha pasado.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Antes");
        int[] datos = new int[3];
        datos[5] = 10;                        // aquí salta la excepción
        System.out.println("Después");        // nunca se ejecuta
    }
}
```

La salida muestra `Antes` y, después, un mensaje de error. `Después` no aparece: en cuanto se produce la excepción, el programa abandona lo que estaba haciendo.

## Errores de compilación y excepciones

No hay que confundir dos tipos de fallo:

| | Error de compilación | Excepción |
| --- | --- | --- |
| Cuándo | Antes de ejecutar | Durante la ejecución |
| Quién lo detecta | El compilador | La JVM |
| Ejemplo | Falta un `;`, un tipo incorrecto | Dividir entre 0, índice fuera de rango |
| ¿Se puede ejecutar? | No | Sí, hasta el momento del fallo |

Un programa que compila puede fallar al ejecutar con unos datos y funcionar perfectamente con otros. Por eso las excepciones son tan traicioneras: muchas veces aparecen solo con la entrada que no probaste.

## Leer el mensaje de una excepción

Cuando una excepción no se controla, la JVM imprime un informe. Aprender a leerlo es la mitad del trabajo de depuración:

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.dividir(Main.java:9)
	at Main.calcularMedia(Main.java:5)
	at Main.main(Main.java:2)
```

- **Tipo**: `java.lang.ArithmeticException`. Dice qué clase de problema es.
- **Mensaje**: `/ by zero`. El detalle.
- **Traza de la pila** (*stack trace*): las líneas `at ...`. Dicen **dónde** ocurrió y **cómo se llegó allí**.

## La pila de llamadas

Cuando `main` llama a un método, y ese método llama a otro, la JVM va apilando las llamadas pendientes, como platos: cada llamada nueva se pone encima, y cuando termina se quita. Esa estructura es la **pila de llamadas** (*call stack*).

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(calcularMedia(10, 0));
    }

    static int calcularMedia(int suma, int cuantos) {
        return dividir(suma, cuantos);
    }

    static int dividir(int a, int b) {
        return a / b;
    }
}
```

La traza se lee **de arriba abajo**: la primera línea `at` es donde explotó (`dividir`), y las siguientes, quién lo llamó (`calcularMedia`) y quién llamó a este (`main`). El número de línea te lleva directo al sitio. Casi siempre el fallo hay que buscarlo en la primera línea que pertenece a **tu** código.

## Cómo se propaga

Cuando se produce una excepción en un método, Java busca quién la controle:

1. Si el propio método la controla, se trata allí.
2. Si no, el método termina inmediatamente y la excepción **sube** al método que lo llamó.
3. Así sucesivamente, bajando por la pila.
4. Si llega hasta `main` y nadie la controla, el programa termina e imprime la traza.

En el ejemplo anterior, la excepción nace en `dividir`, atraviesa `calcularMedia` y sale por `main`. Ninguno la controla, así que el programa muere.

## Las excepciones más frecuentes

| Excepción | Cuándo se produce |
| --- | --- |
| `ArithmeticException` | División entera entre cero |
| `ArrayIndexOutOfBoundsException` | Índice fuera del array |
| `StringIndexOutOfBoundsException` | Posición fuera del texto (`charAt`, `substring`) |
| `NullPointerException` | Usar una referencia que vale `null` |
| `NumberFormatException` | `Integer.parseInt("hola")` |
| `InputMismatchException` | `nextInt()` cuando el usuario no escribe un número |
| `ClassCastException` | Un cast a un tipo que el objeto no es |
| `IllegalArgumentException` | Un método recibe un argumento no válido |

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "12a";
        int n = Integer.parseInt(texto);
        System.out.println(n * 2);
    }
}
```

## ¿Error o excepción?

En Java hay dos grandes familias de problemas, las dos descienden de la clase `Throwable`:

- **`Exception`**: situaciones que un programa puede prever y de las que puede recuperarse. Son las que aprenderás a controlar.
- **`Error`**: fallos graves de la máquina virtual, como quedarse sin memoria (`OutOfMemoryError`) o una recursión infinita (`StackOverflowError`). No se deben capturar: el programa no puede hacer nada razonable.

```java-run
public class Main {
    public static void main(String[] args) {
        infinito(1);
    }

    static int infinito(int n) {
        return infinito(n + 1);       // nunca termina: la pila se desborda
    }
}
```

> **Ojo:** Que tu programa no lance excepciones con los datos de prueba no significa que esté bien. Pregúntate siempre qué pasa con un 0, con un texto vacío, con un array de tamaño 0 o con un `null`.

> **Moka:** La traza de una excepción no es un castigo: es un mapa con una equis que marca el sitio. Léela entera antes de tocar el código.
