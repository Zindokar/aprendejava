Imprimir, ordenar, buscar, comparar, copiar... Son operaciones tan habituales con arrays que Java las trae ya programadas en una clase de utilidades: **`Arrays`**, del paquete `java.util`. Todos sus métodos son estáticos y reciben el array como argumento.

## Imprimir un array

Si imprimes un array directamente, no ves sus elementos:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] datos = {5, 2, 8};

        System.out.println(datos);
        System.out.println(Arrays.toString(datos));

        int[][] matriz = {{1, 2}, {3, 4}};
        System.out.println(Arrays.deepToString(matriz));
    }
}
```

La primera línea muestra algo como `[I@1b6d3586`: el tipo del array y un código interno, no su contenido. `Arrays.toString` lo convierte en un texto legible, y `Arrays.deepToString` hace lo mismo con las matrices. Son imprescindibles para depurar.

## Los métodos más usados

| Método | Qué hace |
| --- | --- |
| `Arrays.toString(a)` | Devuelve el array como texto: `[5, 2, 8]` |
| `Arrays.sort(a)` | Ordena el array de menor a mayor (lo modifica) |
| `Arrays.fill(a, valor)` | Rellena todo el array con ese valor |
| `Arrays.equals(a, b)` | `true` si tienen los mismos elementos en el mismo orden |
| `Arrays.copyOf(a, n)` | Devuelve una **copia** con `n` elementos |
| `Arrays.copyOfRange(a, desde, hasta)` | Copia de un trozo (`hasta` no incluido) |
| `Arrays.binarySearch(a, valor)` | Búsqueda binaria; el array **debe estar ordenado** |

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] datos = new int[5];
        Arrays.fill(datos, 7);
        System.out.println(Arrays.toString(datos));

        int[] notas = {6, 3, 9, 1, 8};
        Arrays.sort(notas);
        System.out.println(Arrays.toString(notas));

        System.out.println(Arrays.binarySearch(notas, 8));
    }
}
```

## Comparar arrays

Un array es un objeto, así que `==` compara **referencias**: solo dice si son el mismo array. Para comparar el contenido está `Arrays.equals`:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = {1, 2, 3};

        System.out.println(a == b);
        System.out.println(Arrays.equals(a, b));
    }
}
```

## Copiar un array

Ya sabes que `b = a` **no copia** el array: copia la referencia, y las dos variables comparten los datos. Para tener un array **independiente** hay que crear otro y copiar los elementos. `Arrays.copyOf` lo hace en una línea:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] original = {1, 2, 3};

        int[] alias = original;                                // el mismo array
        int[] copia = Arrays.copyOf(original, original.length); // otro array

        alias[0] = 99;
        copia[1] = 77;

        System.out.println(Arrays.toString(original));
        System.out.println(Arrays.toString(copia));
    }
}
```

El cambio hecho a través de `alias` afecta a `original`; el hecho en `copia`, no. También existe `original.clone()`, que hace lo mismo, y siempre puedes copiar a mano con un bucle.

## Cambiar de tamaño

Un array no puede crecer, pero `copyOf` permite crear una **copia más grande** (las posiciones nuevas se rellenan con el valor por defecto) o más pequeña (se recorta). Reasignando la variable se consigue el efecto de «ampliar» el array:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] datos = {1, 2, 3};

        datos = Arrays.copyOf(datos, 5);     // ahora tiene 5 posiciones
        datos[3] = 4;
        datos[4] = 5;
        System.out.println(Arrays.toString(datos));

        int[] primeros = Arrays.copyOf(datos, 2);
        int[] centro = Arrays.copyOfRange(datos, 1, 4);
        System.out.println(Arrays.toString(primeros));
        System.out.println(Arrays.toString(centro));
    }
}
```

Así es como funcionan por dentro las listas dinámicas (`ArrayList`) que verás en la unidad de colecciones: cuando se quedan sin sitio, crean un array mayor y copian los datos.

## Copia superficial

En un array de **objetos** (o en una matriz), `copyOf` copia las **referencias**, no los objetos. La copia es un array nuevo, pero sus casillas apuntan a los mismos objetos que el original. Se llama **copia superficial**:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[][] original = {{1, 2}, {3, 4}};
        int[][] copia = Arrays.copyOf(original, original.length);

        copia[0][0] = 99;     // las dos comparten la fila 0

        System.out.println(Arrays.deepToString(original));
    }
}
```

Para copiar una matriz de verdad hay que copiar **cada fila**:

```java
int[][] copia = new int[original.length][];
for (int i = 0; i < original.length; i++) {
    copia[i] = Arrays.copyOf(original[i], original[i].length);
}
```

> **Ojo:** `Arrays.binarySearch` sobre un array sin ordenar no avisa: devuelve un resultado cualquiera. Ordena primero con `Arrays.sort`.

> **Moka:** Regla general de la biblioteca de Java: las clases cuyo nombre es un plural (`Arrays`, `Collections`, `Files`, `Objects`) son cajas de herramientas con métodos estáticos para trabajar con lo que dice su nombre en singular.
