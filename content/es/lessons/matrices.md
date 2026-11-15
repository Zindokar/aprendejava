Un array guarda una fila de datos. Pero muchos datos tienen dos dimensiones: un tablero de ajedrez, las notas de cada alumno en cada asignatura, los píxeles de una imagen, una hoja de cálculo. Para ellos existen los **arrays bidimensionales**, o **matrices**.

## Filas y columnas

Una matriz es una tabla en la que cada elemento se identifica con **dos índices**: primero la **fila**, después la **columna**. Los dos empiezan en 0.

```text
              columna 0   columna 1   columna 2
   fila 0         7           4           9
   fila 1         6           8           5

   notas[1][2] vale 5   (fila 1, columna 2)
```

## Declarar y crear

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = new int[2][3];     // 2 filas, 3 columnas

        notas[0][0] = 7;
        notas[1][2] = 5;

        System.out.println(notas[0][0]);
        System.out.println(notas[1][2]);
        System.out.println(notas[0][1]);   // valor por defecto: 0
    }
}
```

El tipo lleva dos pares de corchetes, `int[][]`. Igual que con los arrays, se puede crear con los valores ya puestos, una lista entre llaves por cada fila:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        System.out.println(notas[1][0]);
    }
}
```

## Una matriz es un array de arrays

En Java no existen matrices «de verdad»: una matriz es **un array cuyos elementos son arrays**. `notas` es un array de 2 elementos, y cada uno (`notas[0]`, `notas[1]`) es un array de 3 enteros. De ahí salen las dos longitudes:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        System.out.println(notas.length);      // número de filas
        System.out.println(notas[0].length);   // número de columnas (de la fila 0)
    }
}
```

## Recorrer una matriz

Dos dimensiones, **dos bucles anidados**: el exterior recorre las filas y el interior, las columnas de cada fila.

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] tabla = {
            {1, 2, 3, 4},
            {5, 6, 7, 8},
            {9, 10, 11, 12}
        };

        for (int fila = 0; fila < tabla.length; fila++) {
            for (int col = 0; col < tabla[fila].length; col++) {
                System.out.printf("%4d", tabla[fila][col]);
            }
            System.out.println();
        }
    }
}
```

El límite del bucle interior es `tabla[fila].length`: la longitud **de esa fila**. Si solo vas a leer, también vale un doble for-each:

```java
for (int[] fila : tabla) {
    for (int valor : fila) {
        System.out.print(valor + " ");
    }
    System.out.println();
}
```

## Sumar por filas y por columnas

Para procesar **fila a fila**, el acumulador se reinicia al empezar cada fila:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        for (int fila = 0; fila < notas.length; fila++) {
            int suma = 0;
            for (int col = 0; col < notas[fila].length; col++) {
                suma += notas[fila][col];
            }
            System.out.println("Alumno " + fila + ": suma " + suma);
        }
    }
}
```

Para procesar **columna a columna**, se intercambian los bucles: el exterior recorre las columnas y el interior, las filas.

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        for (int col = 0; col < notas[0].length; col++) {
            int suma = 0;
            for (int fila = 0; fila < notas.length; fila++) {
                suma += notas[fila][col];
            }
            System.out.println("Asignatura " + col + ": suma " + suma);
        }
    }
}
```

En los dos casos el acceso es `notas[fila][col]`: lo que cambia es **qué bucle va fuera**.

> **Ojo:** El orden de los índices es siempre `[fila][columna]`. Confundirlos no da error de compilación: da un `ArrayIndexOutOfBoundsException` o, peor, resultados equivocados si la matriz es cuadrada.

## Leer una matriz

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int filas = teclado.nextInt();
        int columnas = teclado.nextInt();

        int[][] m = new int[filas][columnas];
        for (int f = 0; f < filas; f++) {
            for (int c = 0; c < columnas; c++) {
                m[f][c] = teclado.nextInt();
            }
        }

        System.out.println("Esquina inferior derecha: " + m[filas - 1][columnas - 1]);
    }
}
```
```stdin
2 3
1 2 3
4 5 6
```

## Matrices cuadradas y diagonales

Una matriz con el mismo número de filas que de columnas es **cuadrada**. En ella tiene sentido hablar de la **diagonal principal**, formada por los elementos en los que la fila coincide con la columna:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        int suma = 0;
        for (int i = 0; i < m.length; i++) {
            suma += m[i][i];
        }
        System.out.println("Diagonal principal: " + suma);
    }
}
```

Para la diagonal no hacen falta dos bucles: basta un índice que sirve de fila y de columna.

## Filas de distinta longitud

Como cada fila es un array independiente, las filas **no tienen por qué medir lo mismo**. Es una *matriz irregular* (o dentada):

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] triangulo = {
            {1},
            {1, 1},
            {1, 2, 1},
            {1, 3, 3, 1}
        };

        for (int[] fila : triangulo) {
            for (int valor : fila) {
                System.out.print(valor + " ");
            }
            System.out.println();
        }
    }
}
```

Por eso conviene usar siempre `m[fila].length` en el bucle interior, y no dar por hecho que todas las filas son iguales.

> **Moka:** Si te lías con los índices, dibuja la tabla en un papel y escribe los números de fila a la izquierda y los de columna arriba. Treinta segundos de lápiz ahorran media hora de depuración.
