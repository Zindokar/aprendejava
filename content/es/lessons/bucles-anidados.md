Dentro de un bucle puede ir cualquier sentencia, incluido **otro bucle**. Los bucles anidados son la herramienta para trabajar con todo lo que tiene filas y columnas: tablas, tableros, combinaciones. En esta lección verás también dos sentencias que alteran el curso normal de un bucle: `break` y `continue`.

## Un bucle dentro de otro

Por **cada** vuelta del bucle exterior, el bucle interior da **todas** sus vueltas:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int fila = 1; fila <= 3; fila++) {
            for (int columna = 1; columna <= 4; columna++) {
                System.out.print("(" + fila + "," + columna + ") ");
            }
            System.out.println();
        }
    }
}
```

El `println()` vacío va **fuera** del bucle interior pero **dentro** del exterior: salta de línea al terminar cada fila. En total el `print` se ejecuta 3 × 4 = 12 veces. Piensa en un reloj: por cada vuelta de la aguja de las horas, el minutero da una vuelta completa.

## Dibujar con bucles

El bucle exterior decide cuántas filas hay; el interior, qué se dibuja en cada una. Si el límite del bucle interior **depende de la fila**, la figura deja de ser un rectángulo:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int fila = 1; fila <= 5; fila++) {
            for (int i = 1; i <= fila; i++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}
```

En la fila 1 el bucle interior da una vuelta; en la fila 2, dos; y así sucesivamente.

## Tablas de multiplicar

Las tablas del 1 al 3, cada una con sus diez líneas:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int tabla = 1; tabla <= 3; tabla++) {
            System.out.println("Tabla del " + tabla);
            for (int i = 1; i <= 10; i++) {
                System.out.println("  " + tabla + " x " + i + " = " + tabla * i);
            }
        }
    }
}
```

> **Ojo:** Cada bucle necesita **su propia variable** de control. Si usas `i` en los dos, el interior estropea la cuenta del exterior. Usa nombres con significado (`fila`, `columna`) o la pareja clásica `i`, `j`.

## break: salir del bucle

`break` termina el bucle **inmediatamente**, aunque la condición siga siendo cierta. Sirve para dejar de buscar en cuanto encuentras lo que querías. ¿Cuál es el primer divisor de un número (distinto de 1)?

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();

        for (int i = 2; i <= numero; i++) {
            if (numero % i == 0) {
                System.out.println("El primer divisor de " + numero + " es " + i);
                break;
            }
        }
    }
}
```
```stdin
91
```

Sin el `break` se imprimirían todos los divisores, no solo el primero.

## continue: saltar a la siguiente vuelta

`continue` no sale del bucle: **abandona la vuelta actual** y pasa directamente a la siguiente (en un `for`, ejecutando antes la actualización).

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 3 == 0) {
                continue;
            }
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

Los múltiplos de 3 no se imprimen porque el `continue` salta el `print`.

## break y continue en bucles anidados

Las dos sentencias afectan **solo al bucle más interno** que las contiene. Un `break` en el bucle interior no detiene el exterior:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int fila = 1; fila <= 3; fila++) {
            for (int columna = 1; columna <= 5; columna++) {
                if (columna == 3) {
                    break;
                }
                System.out.print(columna + " ");
            }
            System.out.println("<- fin de la fila " + fila);
        }
    }
}
```

## Con moderación

`break` y `continue` rompen la regla de que un bucle termina cuando su condición es falsa, y un bucle con varios puntos de salida cuesta más de entender. Casi siempre hay una alternativa igual de clara: un `if` que envuelva el código en lugar de un `continue`, o una condición más completa en lugar de un `break`.

> **Moka:** Regla práctica: un `break` para dejar de buscar es perfectamente razonable. Tres `break` y dos `continue` en el mismo bucle son una señal de que hay que replantearlo.
