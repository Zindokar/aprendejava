Muchos bucles sobre colecciones repiten el mismo esquema: recorrer, quedarse con algunos elementos, transformarlos y acumular un resultado. La **Stream API**, combinada con las lambdas de la UT7, permite escribir esas operaciones como una **cadena de pasos**, diciendo *qué* quieres en lugar de *cómo* recorrer.

## Del bucle al stream

Calcular la suma de los cuadrados de los números pares, con un bucle:

```java
int suma = 0;
for (int n : numeros) {
    if (n % 2 == 0) {
        suma += n * n;
    }
}
```

Con un stream:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = List.of(1, 2, 3, 4, 5, 6);

        int suma = numeros.stream()
                .filter(n -> n % 2 == 0)      // quédate con los pares
                .mapToInt(n -> n * n)         // conviértelos en su cuadrado
                .sum();                       // súmalos

        System.out.println(suma);
    }
}
```

Se lee casi como una frase: «de los números, filtra los pares, pásalos a su cuadrado y súmalos».

## Cómo funciona un stream

Un **stream** es una secuencia de elementos que fluye por una cadena de operaciones. Tiene siempre tres partes:

1. **Origen**: de dónde salen los datos. `lista.stream()`, `Arrays.stream(array)`, `Stream.of(a, b, c)`.
2. **Operaciones intermedias**: transforman el stream y devuelven otro stream. Se pueden encadenar tantas como quieras: `filter`, `map`, `sorted`, `distinct`, `limit`…
3. **Operación terminal**: produce el resultado y cierra el stream: `collect`, `count`, `sum`, `forEach`…

Un stream **no modifica** la colección original, y **solo se puede usar una vez**. Además, las operaciones intermedias no se ejecutan hasta que llega la terminal (son *perezosas*).

## filter, map y collect

Las tres operaciones más importantes:

```java-run
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> nombres = List.of("Ada", "Alan", "Grace", "Linus", "Al");

        List<String> resultado = nombres.stream()
                .filter(n -> n.length() > 3)            // solo los de más de 3 letras
                .map(String::toUpperCase)               // a mayúsculas
                .collect(Collectors.toList());          // recoger en una lista

        System.out.println(resultado);
        System.out.println(nombres);                    // la original no cambia
    }
}
```

| Operación | Recibe | Qué hace |
| --- | --- | --- |
| `filter(condición)` | Un `Predicate` | Deja pasar solo los que la cumplen |
| `map(función)` | Una `Function` | Transforma cada elemento en otro (puede ser de otro tipo) |
| `collect(colector)` | Un `Collector` | Reúne el resultado en una colección |

Desde Java 16, en lugar de `.collect(Collectors.toList())` se puede escribir simplemente **`.toList()`**, que devuelve una lista inmutable.

## Más operaciones intermedias

```java-run
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> datos = List.of(5, 3, 8, 3, 1, 8, 9, 2);

        System.out.println(datos.stream().distinct().toList());              // sin repetidos
        System.out.println(datos.stream().sorted().toList());                // ordenados
        System.out.println(datos.stream()
                .sorted(Comparator.reverseOrder()).limit(3).toList());       // los 3 mayores
        System.out.println(datos.stream().skip(5).toList());                 // saltar 5
    }
}
```

## Operaciones terminales

```java-run
import java.util.List;
import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        List<Integer> notas = List.of(7, 4, 9, 5, 10, 3);

        System.out.println(notas.stream().count());                          // cuántos
        System.out.println(notas.stream().filter(n -> n >= 5).count());      // aprobados
        System.out.println(notas.stream().anyMatch(n -> n == 10));           // ¿alguno es 10?
        System.out.println(notas.stream().allMatch(n -> n >= 0));            // ¿todos ≥ 0?

        System.out.println(notas.stream().mapToInt(n -> n).sum());
        System.out.println(notas.stream().mapToInt(n -> n).average().orElse(0));
        System.out.println(notas.stream().mapToInt(n -> n).max().getAsInt());

        Optional<Integer> primerSuspenso = notas.stream().filter(n -> n < 5).findFirst();
        System.out.println(primerSuspenso.orElse(-1));
    }
}
```

- `mapToInt` convierte el stream en un **`IntStream`**, que tiene `sum`, `average`, `max`, `min`.
- Las operaciones que pueden no tener resultado (`average`, `max`, `findFirst` en un stream vacío) devuelven un **`Optional`**: una caja que puede estar vacía. Con `orElse(valor)` obtienes su contenido o un valor por defecto.

## Streams de objetos

Donde más lucen es con listas de objetos:

```java-run
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Alumno> grupo = List.of(
                new Alumno("Ada", "DAM", 9.5),
                new Alumno("Alan", "ASIR", 4.0),
                new Alumno("Grace", "DAM", 7.0),
                new Alumno("Linus", "ASIR", 8.5),
                new Alumno("Margaret", "DAM", 3.5));

        // Nombres de los aprobados de DAM, ordenados por nota de mayor a menor
        List<String> dam = grupo.stream()
                .filter(a -> a.ciclo().equals("DAM"))
                .filter(a -> a.nota() >= 5)
                .sorted(Comparator.comparingDouble(Alumno::nota).reversed())
                .map(Alumno::nombre)
                .toList();
        System.out.println(dam);

        // Media de todo el grupo
        double media = grupo.stream().mapToDouble(Alumno::nota).average().orElse(0);
        System.out.printf("Media: %.2f%n", media);
    }
}

record Alumno(String nombre, String ciclo, double nota) { }
```

## Agrupar y unir

`Collectors` ofrece colectores más potentes que `toList`:

```java-run
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> palabras = List.of("sol", "mar", "luna", "cielo", "nube", "río");

        // Unir en un texto
        System.out.println(palabras.stream().collect(Collectors.joining(", ", "[", "]")));

        // Agrupar por longitud (en un TreeMap para que salga ordenado)
        Map<Integer, List<String>> porLongitud = palabras.stream()
                .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.toList()));
        System.out.println(porLongitud);

        // Contar por longitud
        Map<Integer, Long> cuantas = palabras.stream()
                .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));
        System.out.println(cuantas);
    }
}
```

Compara `groupingBy` con el `computeIfAbsent` de la lección de mapas: hace lo mismo en una línea.

## ¿Bucle o stream?

Los streams no sustituyen a todos los bucles. Úsalos cuando el problema sea **filtrar, transformar y resumir** una colección: quedan más cortos y más claros. Si el proceso tiene mucha lógica, varios resultados a la vez o necesitas salir a mitad con `break`, un bucle sigue siendo la mejor opción.

> **Ojo:** No modifiques variables externas desde dentro de un stream (`forEach(n -> suma += n)` no compila: la variable debe ser efectivamente final). Si necesitas un resultado, usa la operación terminal adecuada: `sum`, `count`, `collect`…

> **Moka:** Un stream bien escrito se lee de arriba abajo como una receta: de dónde salen los datos, qué les haces y qué obtienes al final.
