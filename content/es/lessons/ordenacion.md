Una lista de notas, un ranking, un listín telefónico: los datos ordenados se leen mejor y, como viste con la búsqueda binaria, se consultan mucho más deprisa. **Ordenar** es uno de los problemas más estudiados de la informática. En el día a día usarás el método que trae Java, pero conviene que sepas escribir a mano un par de algoritmos sencillos: es un ejercicio clásico y enseña a pensar con arrays.

## Intercambiar dos elementos

Todos los algoritmos de ordenación se basan en la misma operación: **intercambiar** dos elementos del array. Hace falta una variable auxiliar para no perder un valor por el camino:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] datos = {10, 20, 30};

        int aux = datos[0];
        datos[0] = datos[2];
        datos[2] = aux;

        System.out.println(datos[0] + " " + datos[1] + " " + datos[2]);
    }
}
```

## Ordenación por burbuja

La idea de la **burbuja** (*bubble sort*): recorrer el array comparando cada elemento con el **siguiente** y, si están en el orden equivocado, intercambiarlos. En cada pasada el valor más grande «flota» hasta el final, como una burbuja. Se repite hasta que todo queda ordenado.

Con `{5, 2, 8, 1}`, la primera pasada hace esto:

| Comparación | ¿Intercambio? | Array |
| --- | --- | --- |
| 5 y 2 | Sí | `2 5 8 1` |
| 5 y 8 | No | `2 5 8 1` |
| 8 y 1 | Sí | `2 5 1 8` |

El 8 ya está en su sitio. La segunda pasada colocará el 5, y así sucesivamente.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] datos = {5, 2, 8, 1, 9, 3};

        for (int pasada = 0; pasada < datos.length - 1; pasada++) {
            for (int i = 0; i < datos.length - 1 - pasada; i++) {
                if (datos[i] > datos[i + 1]) {
                    int aux = datos[i];
                    datos[i] = datos[i + 1];
                    datos[i + 1] = aux;
                }
            }
        }

        for (int d : datos) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
```

Dos detalles de los límites:

- El bucle interior llega hasta `length - 1` porque compara `datos[i]` con `datos[i + 1]`: si `i` llegara al último índice, `i + 1` se saldría del array.
- Se le resta además `pasada` porque los últimos elementos ya están colocados y no hace falta volver a mirarlos.

## Ordenación por selección

La **selección** (*selection sort*) razona de otra manera: busca el elemento **más pequeño** de todo el array y lo pone en la primera posición; después busca el más pequeño de lo que queda y lo pone en la segunda; y así hasta el final.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] datos = {5, 2, 8, 1, 9, 3};

        for (int i = 0; i < datos.length - 1; i++) {
            int posMinimo = i;
            for (int j = i + 1; j < datos.length; j++) {
                if (datos[j] < datos[posMinimo]) {
                    posMinimo = j;
                }
            }

            int aux = datos[i];
            datos[i] = datos[posMinimo];
            datos[posMinimo] = aux;
        }

        for (int d : datos) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
```

El bucle interior es el algoritmo de «posición del mínimo» que ya conoces, aplicado a la parte del array que queda por ordenar. Hace muchos menos intercambios que la burbuja: uno por pasada.

## Orden descendente

Para ordenar de mayor a menor basta con **invertir la comparación**: en la burbuja, intercambiar cuando `datos[i] < datos[i + 1]`; en la selección, buscar el máximo en lugar del mínimo.

## Ordenar textos

Los `String` no se comparan con `<` ni `>`, sino con `compareTo`, que devuelve un número negativo si el primer texto va antes en orden alfabético:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] nombres = {"Marta", "Ana", "Zoe", "Luis"};

        for (int pasada = 0; pasada < nombres.length - 1; pasada++) {
            for (int i = 0; i < nombres.length - 1 - pasada; i++) {
                if (nombres[i].compareTo(nombres[i + 1]) > 0) {
                    String aux = nombres[i];
                    nombres[i] = nombres[i + 1];
                    nombres[i + 1] = aux;
                }
            }
        }

        System.out.println(String.join(", ", nombres));
    }
}
```

`compareTo` distingue mayúsculas de minúsculas (todas las mayúsculas van antes que las minúsculas); para ignorarlo existe `compareToIgnoreCase`.

## En la práctica: Arrays.sort

Burbuja y selección son fáciles de entender pero **lentas**: con el doble de datos tardan cuatro veces más. Para un millón de elementos harían del orden de un billón de comparaciones. Los algoritmos profesionales (quicksort, mergesort) hacen el mismo trabajo en unos veinte millones.

No tienes que programarlos: ya están en la biblioteca. El método estático **`Arrays.sort`** ordena un array de menor a mayor:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] datos = {5, 2, 8, 1, 9, 3};
        String[] nombres = {"Marta", "Ana", "Zoe", "Luis"};

        Arrays.sort(datos);
        Arrays.sort(nombres);

        System.out.println(Arrays.toString(datos));
        System.out.println(Arrays.toString(nombres));
    }
}
```

`Arrays.sort` **modifica el propio array** (no devuelve una copia), y `Arrays.toString` lo convierte en un texto listo para imprimir. La clase `Arrays` tiene su propia lección un poco más adelante.

| | Burbuja / selección | `Arrays.sort` |
| --- | --- | --- |
| ¿Cuándo? | Para aprender, en ejercicios y exámenes | En cualquier programa real |
| Velocidad | Lenta con muchos datos | Muy rápida |
| Código | Lo escribes tú | Una línea |

> **Ojo:** En la burbuja, el error típico es dejar que `i + 1` se salga del array. Si aparece un `ArrayIndexOutOfBoundsException`, revisa el límite del bucle interior: tiene que ser `length - 1`, no `length`.

> **Moka:** Saber escribir una burbuja no te hará mejor programador por sí solo; saber **por qué** es lenta, sí. Elegir bien el algoritmo importa más que escribir rápido.
