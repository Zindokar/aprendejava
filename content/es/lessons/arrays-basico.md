Cuatro ejercicios para practicar lo esencial de los arrays: crearlos, rellenarlos con un bucle, recorrerlos para acumular valores y trabajar con arrays de dos dimensiones.

## Cómo están planteados

En casi todos vas a escribir **un método** que recibe un array (o los datos para crearlo) y devuelve un resultado. El `main` ya está hecho: lee los datos de la entrada, llama a tu método y muestra lo que devuelve. Tú solo tienes que completar la parte marcada con `// Tu código aquí`.

> **Moka:** pulsa **Ejecutar** antes de empezar. El programa compila y muestra un resultado incorrecto (ceros, un array vacío...): así ves qué hace el `main` y qué te toca a ti.

## Repaso: recorrer un array

Hay dos formas de recorrer un array. Con un `for` clásico tienes la **posición** de cada elemento, y la necesitas si vas a escribir en el array o a mirar el elemento anterior. Con un `for` mejorado (*for-each*) tienes directamente cada **valor**, y es más cómodo si solo vas a leer:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] v = new int[4];          // cuatro posiciones, de la 0 a la 3, todas a 0

        for (int i = 0; i < v.length; i++) {
            v[i] = i * 10;             // escribir: hace falta la posición
        }

        int suma = 0;
        for (int x : v) {              // leer: basta con el valor
            suma += x;
        }

        System.out.println(Arrays.toString(v) + " suman " + suma);
    }
}
```

`Arrays.toString(v)` convierte el array en un texto como `[0, 10, 20, 30]`: es lo que usan los ejercicios para mostrar los arrays que devuelves.

## Repaso: arrays de dos dimensiones

Un array bidimensional es un array de filas, y cada fila es a su vez un array. `mat.length` es el número de filas, y `mat[f].length` el número de columnas de la fila `f`:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
        };

        for (int f = 0; f < mat.length; f++) {
            int sumaFila = 0;
            for (int c = 0; c < mat[f].length; c++) {
                sumaFila += mat[f][c];
            }
            System.out.println("Fila " + f + ": " + sumaFila);
        }
    }
}
```

> **Ojo:** en los ejercicios con decimales, la entrada se escribe con **coma** (`1,5`), como en los ordenadores del aula, pero `println` siempre escribe los `float` con **punto** (`1.5`).
