Tener los datos en un array permite hacerles preguntas: ¿cuál es el mayor?, ¿cuánto suman?, ¿está este valor?, ¿en qué posición? Las respuestas son siempre variaciones de los patrones que aprendiste con los bucles, aplicados ahora a los elementos de un array. Son **algoritmos** que todo programador conoce de memoria.

## Sumar y calcular la media

Un acumulador y un recorrido:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};
        int suma = 0;

        for (int nota : notas) {
            suma += nota;
        }

        double media = (double) suma / notas.length;
        System.out.println("Suma: " + suma);
        System.out.printf("Media: %.2f%n", media);
    }
}
```

## Máximo y mínimo

Se toma el **primer elemento** como candidato y se compara con los demás:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] temperaturas = {-3, -8, -1, -12, -5};

        int maxima = temperaturas[0];
        for (int i = 1; i < temperaturas.length; i++) {
            if (temperaturas[i] > maxima) {
                maxima = temperaturas[i];
            }
        }

        System.out.println("Máxima: " + maxima);
    }
}
```

Si te interesa **dónde** está el máximo y no solo cuánto vale, guarda el **índice** en lugar del valor:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] ciudades = {"Soria", "Sevilla", "Bilbao", "Córdoba"};
        int[] temperaturas = {22, 38, 25, 41};

        int posicion = 0;
        for (int i = 1; i < temperaturas.length; i++) {
            if (temperaturas[i] > temperaturas[posicion]) {
                posicion = i;
            }
        }

        System.out.println("La más calurosa: " + ciudades[posicion] + " (" + temperaturas[posicion] + ")");
    }
}
```

Dos arrays que comparten índice (la ciudad `i` y su temperatura `i`) se llaman **arrays paralelos**. Son un apaño útil hasta que aprendas a crear tus propias clases.

## Contar

¿Cuántos elementos cumplen una condición? Un contador dentro del recorrido:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] edades = {15, 22, 17, 30, 18, 12};
        int mayores = 0;

        for (int edad : edades) {
            if (edad >= 18) {
                mayores++;
            }
        }

        System.out.println("Mayores de edad: " + mayores);
    }
}
```

## Búsqueda lineal

Para saber si un valor está en el array (y dónde) se revisan los elementos **uno a uno** hasta dar con él. Se llama **búsqueda lineal** o secuencial. El convenio es devolver el índice, o **`-1` si no está**:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] codigos = {104, 250, 87, 311, 42};

        System.out.println(buscar(codigos, 311));
        System.out.println(buscar(codigos, 999));
    }

    static int buscar(int[] datos, int buscado) {
        for (int i = 0; i < datos.length; i++) {
            if (datos[i] == buscado) {
                return i;        // encontrado: se deja de buscar
            }
        }
        return -1;               // se ha recorrido todo sin encontrarlo
    }
}
```

El `return` dentro del bucle hace de `break`: en cuanto aparece el valor, no tiene sentido seguir. El `return -1` solo puede ir **después** del bucle; un error muy frecuente es ponerlo en un `else` dentro, con lo que el método se rinde tras mirar solo el primer elemento.

Para buscar textos, recuerda comparar con `equals`:

```java
if (nombres[i].equals(buscado)) { ... }
```

## Búsqueda binaria

Si el array está **ordenado**, se puede buscar muchísimo más rápido. Es lo que haces al buscar una palabra en un diccionario: abres por la mitad, miras si la palabra va antes o después y descartas la otra mitad. Y repites.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] ordenado = {3, 8, 15, 21, 34, 47, 52, 68, 79, 90};

        System.out.println(busquedaBinaria(ordenado, 52));
        System.out.println(busquedaBinaria(ordenado, 50));
    }

    static int busquedaBinaria(int[] datos, int buscado) {
        int izquierda = 0;
        int derecha = datos.length - 1;

        while (izquierda <= derecha) {
            int medio = (izquierda + derecha) / 2;

            if (datos[medio] == buscado) {
                return medio;
            } else if (datos[medio] < buscado) {
                izquierda = medio + 1;    // está en la mitad derecha
            } else {
                derecha = medio - 1;      // está en la mitad izquierda
            }
        }
        return -1;
    }
}
```

Cada paso descarta la mitad de lo que queda. La diferencia de velocidad es enorme:

| Elementos | Búsqueda lineal (peor caso) | Búsqueda binaria (peor caso) |
| --- | --- | --- |
| 100 | 100 comparaciones | 7 |
| 1 000 000 | 1 000 000 | 20 |
| 1 000 000 000 | 1 000 000 000 | 30 |

> **Ojo:** La búsqueda binaria **solo funciona si el array está ordenado**. Sobre datos desordenados da resultados incorrectos sin avisar.

## Comprobar si todos o alguno cumplen algo

Dos patrones con bandera que se confunden con facilidad:

- **¿Alguno cumple?** Se empieza suponiendo que no (`false`) y se cambia a `true` al encontrar uno.
- **¿Todos cumplen?** Se empieza suponiendo que sí (`true`) y se cambia a `false` al encontrar uno que **no** cumple.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 5, 9, 6};

        boolean todosAprobados = true;
        for (int nota : notas) {
            if (nota < 5) {
                todosAprobados = false;
                break;
            }
        }

        System.out.println(todosAprobados ? "Aprueban todos" : "Hay algún suspenso");
    }
}
```

> **Moka:** Suma, máximo, conteo, búsqueda. Antes de escribir código, pregúntate cuál de estos algoritmos necesitas: nueve de cada diez problemas con arrays son uno de ellos, o dos combinados.
