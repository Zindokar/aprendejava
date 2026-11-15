Muchísimos bucles siguen el mismo patrón: un contador que empieza en un valor, avanza de uno en uno y se detiene al llegar a un límite. Para ese caso existe un bucle que reúne los tres ingredientes en una sola línea: `for`.

## Anatomía de un for

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println("Vuelta " + i);
        }
    }
}
```

Entre los paréntesis hay tres partes separadas por punto y coma:

| Parte | En el ejemplo | Cuándo se ejecuta |
| --- | --- | --- |
| **Inicialización** | `int i = 1` | Una sola vez, al empezar |
| **Condición** | `i <= 5` | Antes de cada vuelta; si es falsa, el bucle termina |
| **Actualización** | `i++` | Al final de cada vuelta |

Es exactamente lo mismo que este `while`, pero con todo a la vista en la cabecera:

```java
int i = 1;
while (i <= 5) {
    System.out.println("Vuelta " + i);
    i++;
}
```

La variable `i` (de *índice*) solo existe dentro del `for`: su ámbito es el bucle.

## Contar de otras maneras

La actualización no tiene por qué ser `i++`. Puedes contar hacia atrás, de dos en dos o como necesites:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 10; i >= 0; i -= 2) {
            System.out.print(i + " ");
        }
        System.out.println();

        for (int i = 1; i <= 100; i *= 3) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

## Empezar en 0 o en 1

Los programadores suelen contar desde cero. Estos dos bucles dan **las mismas diez vueltas**:

```java
for (int i = 0; i < 10; i++) { ... }    // i vale 0, 1, 2 ... 9
for (int i = 1; i <= 10; i++) { ... }   // i vale 1, 2, 3 ... 10
```

La forma `i = 0; i < n` es la más habitual (y será imprescindible cuando llegues a los arrays). Lo importante es no mezclarlas: `i = 0; i <= 10` da **once** vueltas. Ese fallo, dar una vuelta de más o de menos, es tan frecuente que tiene nombre: **error por uno** (*off-by-one*).

## Usar el contador dentro del bucle

El contador no solo cuenta vueltas: es un dato más con el que trabajar. La tabla de multiplicar de un número se obtiene multiplicándolo por el contador:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();

        for (int i = 1; i <= 10; i++) {
            System.out.println(numero + " x " + i + " = " + numero * i);
        }
    }
}
```
```stdin
7
```

## Un límite que decide el usuario

El límite puede ser una variable. Así el mismo bucle sirve para cualquier cantidad:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 1; i <= n; i++) {
            if (i % 3 == 0) {
                System.out.println(i + " es múltiplo de 3");
            }
        }
    }
}
```
```stdin
10
```

Dentro de un bucle puede ir cualquier sentencia: un `if`, un `switch`, otro bucle...

## ¿for o while?

Cualquier bucle se puede escribir de las dos formas. La elección es cuestión de claridad:

| Situación | Bucle |
| --- | --- |
| Sabes cuántas vueltas hay que dar (o hay un contador claro) | `for` |
| Se repite mientras se cumpla una condición, sin contador evidente | `while` |
| Hay que ejecutar el bloque al menos una vez | `do-while` |

> **Ojo:** No modifiques el contador dentro del cuerpo de un `for`. La actualización está en la cabecera; si además la tocas dentro, el bucle hace cosas que nadie espera al leerlo.

> **Moka:** Para comprobar un `for`, pregúntate cuánto vale el contador en la **primera** vuelta, cuánto en la **última** y cuántas vueltas hay entre medias. Los errores por uno viven en esos tres números.
