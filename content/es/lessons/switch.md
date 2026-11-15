Una cadena de `else if` que compara **la misma variable** con una lista de valores fijos se lee mal y se escribe peor. Para ese caso concreto Java tiene una estructura específica: `switch`.

## switch con flechas

Desde Java 14 existe una forma moderna de `switch`, con flechas `->`. Se evalúa la expresión entre paréntesis y se ejecuta **solo** el caso (`case`) cuyo valor coincide:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int dia = teclado.nextInt();

        switch (dia) {
            case 1 -> System.out.println("Lunes");
            case 2 -> System.out.println("Martes");
            case 3 -> System.out.println("Miércoles");
            case 4 -> System.out.println("Jueves");
            case 5 -> System.out.println("Viernes");
            case 6, 7 -> System.out.println("Fin de semana");
            default -> System.out.println("Día no válido");
        }
    }
}
```
```stdin
3
```

Tres detalles:

- Un `case` puede agrupar **varios valores** separados por comas (`case 6, 7`).
- `default` es el caso «para todo lo demás», como el `else` final. Es opcional, pero conviene ponerlo.
- Si un caso necesita más de una sentencia, se encierran entre llaves: `case 1 -> { ...; ...; }`.

## Sobre qué se puede hacer switch

La expresión de un `switch` puede ser un entero (`int`, `byte`, `short`), un `char`, un `String` o un tipo enumerado (los verás más adelante). **No** vale un `double`, ni un `boolean`, ni una condición como `nota >= 5`: `switch` compara con valores concretos, no con rangos.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String comando = teclado.next();

        switch (comando) {
            case "norte" -> System.out.println("Avanzas hacia el bosque");
            case "sur" -> System.out.println("Vuelves a la aldea");
            case "este", "oeste" -> System.out.println("Hay un muro");
            default -> System.out.println("No entiendo esa orden");
        }
    }
}
```
```stdin
norte
```

## switch como expresión

El `switch` con flechas puede **devolver un valor**, que se guarda en una variable. En ese caso termina en punto y coma y tiene que cubrir todos los valores posibles (por eso necesita `default`):

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int mes = teclado.nextInt();

        int dias = switch (mes) {
            case 2 -> 28;
            case 4, 6, 9, 11 -> 30;
            default -> 31;
        };

        System.out.println("El mes " + mes + " tiene " + dias + " días");
    }
}
```
```stdin
4
```

Compáralo con lo que harías con `if`: declarar la variable, tres bloques y tres asignaciones. Cuando lo que quieres es **elegir un valor**, la expresión `switch` es la forma más clara.

## El switch clásico y el break

En código antiguo (y en muchos exámenes) verás la forma clásica, con dos puntos:

```java-run
public class Main {
    public static void main(String[] args) {
        int opcion = 2;

        switch (opcion) {
            case 1:
                System.out.println("Uno");
                break;
            case 2:
                System.out.println("Dos");
            case 3:
                System.out.println("Tres");
                break;
            default:
                System.out.println("Otro");
        }
    }
}
```

Ejecútalo: imprime «Dos» **y** «Tres». En el `switch` clásico, al entrar por un `case` la ejecución **sigue hacia abajo** por los casos siguientes hasta encontrar un `break`. Se llama *fall-through* (caída), y olvidar un `break` es uno de los errores más clásicos de Java.

> **Ojo:** En el `switch` clásico cada caso debe terminar en `break`, salvo que quieras la caída a propósito. La forma con flechas no tiene este problema: úsala siempre que escribas código nuevo.

## ¿switch o if?

| Situación | Mejor |
| --- | --- |
| Comparar una variable con valores concretos (menú, día, mes, letra) | `switch` |
| Rangos (`nota >= 5`), condiciones con `&&` o `\|\|`, decimales | `if` / `else if` |
| Solo dos casos | `if` / `else` |

> **Moka:** Si te descubres escribiendo `if (x == 1) ... else if (x == 2) ... else if (x == 3) ...`, es que estabas pidiendo un `switch` a gritos.
