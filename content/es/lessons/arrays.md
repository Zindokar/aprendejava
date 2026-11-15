Imagina que tienes que guardar las notas de treinta alumnos. ¿Treinta variables, `nota1`, `nota2`... `nota30`? ¿Y si mañana son trescientos? Cuando hay muchos datos del mismo tipo hace falta una estructura que los guarde **todos juntos** bajo un solo nombre. La más básica es el **array**.

## Qué es un array

Un **array** (también *vector* o *arreglo*) es un conjunto de valores **del mismo tipo**, guardados uno detrás de otro y numerados. Cada valor es un **elemento** y su número de orden es su **índice**. Los índices empiezan en **0**.

```text
 índice     0     1     2     3     4
          ┌─────┬─────┬─────┬─────┬─────┐
 notas    │  7  │  4  │  9  │  6  │  8  │      notas.length = 5
          └─────┴─────┴─────┴─────┴─────┘
```

## Declarar y crear

Un array es un objeto: se declara una variable y se crea el array con `new`, indicando **cuántos elementos** tendrá.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = new int[5];      // un array de 5 enteros

        notas[0] = 7;                  // se accede con el índice entre corchetes
        notas[1] = 4;
        notas[4] = 8;

        System.out.println(notas[0]);
        System.out.println(notas[2]);
        System.out.println(notas.length);
    }
}
```

Fíjate en tres cosas:

- El tipo se escribe con corchetes: `int[]` es «array de `int`».
- Al crearlo, todos los elementos reciben un **valor por defecto**: `0` los numéricos, `false` los `boolean` y `null` los objetos (como `String`). Por eso `notas[2]` vale 0.
- `notas.length` es el número de elementos. Es un atributo, **sin paréntesis** (no confundir con `length()` de `String`).

Si ya conoces los valores, puedes crear el array y rellenarlo de una vez:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};
        String[] dias = {"lunes", "martes", "miércoles"};

        System.out.println(notas[2]);
        System.out.println(dias[0]);
        System.out.println(dias.length);
    }
}
```

## El tamaño es fijo

El tamaño de un array se decide al crearlo y **no se puede cambiar**. Si necesitas más sitio, hay que crear otro array mayor y copiar los datos. (Las listas que crecen solas, como `ArrayList`, llegarán en la unidad de colecciones.)

## Fuera de los límites

Los índices válidos van de `0` a `length - 1`. Usar cualquier otro detiene el programa con una de las excepciones más habituales:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};
        System.out.println(notas[5]);
    }
}
```

`ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5`. El array tiene 5 elementos, pero el último es el `notas[4]`.

> **Ojo:** El último elemento de un array está en `array[array.length - 1]`, no en `array[array.length]`. Es el error por uno más repetido de la historia de la programación.

## Recorrer un array

La gracia del índice es que puede ser una **variable**. Con un `for` que vaya de `0` a `length - 1` se visitan todos los elementos:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};

        for (int i = 0; i < notas.length; i++) {
            System.out.println("Alumno " + i + ": " + notas[i]);
        }
    }
}
```

La condición es `i < notas.length`, con `<` y no con `<=`. Usar siempre `length` en lugar de escribir el número a mano hace que el bucle siga funcionando si cambia el tamaño del array.

## El bucle for-each

Cuando solo quieres **leer** todos los elementos, uno tras otro, hay una forma más cómoda: el bucle **for-each**. Se lee «para cada `nota` en `notas`»:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};

        for (int nota : notas) {
            System.out.println(nota);
        }
    }
}
```

No hay índice ni condición que equivocar. A cambio, tiene límites:

| Necesitas... | Usa |
| --- | --- |
| Solo leer todos los elementos | `for-each` |
| Conocer la posición de cada elemento | `for` con índice |
| **Modificar** los elementos | `for` con índice |
| Recorrer solo una parte, o al revés | `for` con índice |

En un for-each, la variable es una **copia** de cada elemento: asignarle un valor no cambia el array.

## Rellenar un array desde el teclado

Lo habitual es leer primero cuántos datos hay, crear el array de ese tamaño y rellenarlo con un bucle:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();

        int[] numeros = new int[cantidad];
        for (int i = 0; i < numeros.length; i++) {
            numeros[i] = teclado.nextInt();
        }

        System.out.print("Al revés:");
        for (int i = numeros.length - 1; i >= 0; i--) {
            System.out.print(" " + numeros[i]);
        }
        System.out.println();
    }
}
```
```stdin
4
10 20 30 40
```

Esto era imposible sin arrays: para imprimir los datos al revés hay que **recordarlos todos**.

## Un array es una referencia

La variable no contiene los datos, sino la referencia al array. Por eso asignar un array a otra variable **no lo copia**, y por eso un método que recibe un array puede modificar su contenido, como viste en la unidad de métodos:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;          // el mismo array, con dos nombres

        b[0] = 99;
        System.out.println(a[0]);
    }
}
```

> **Moka:** ¿Por qué se empieza a contar en 0? Porque el índice indica cuántos elementos hay que **saltarse** desde el principio para llegar al que quieres. Para llegar al primero no hay que saltarse ninguno.
