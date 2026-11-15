Una lista guarda todo lo que le des, en orden y con repeticiones. Pero muchas veces lo que importa es **qué elementos hay**, sin repetidos: las etiquetas de un artículo, los alumnos que han entregado una práctica, las palabras distintas de un texto. Para eso existen los **conjuntos** (`Set`).

## Un conjunto no admite repetidos

```java-run
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> entregadas = new HashSet<>();

        System.out.println(entregadas.add("Ada"));      // true: añadido
        System.out.println(entregadas.add("Alan"));     // true
        System.out.println(entregadas.add("Ada"));      // false: ya estaba

        System.out.println(entregadas.size());
        System.out.println(entregadas.contains("Alan"));
    }
}
```

`add` devuelve `false` cuando el elemento ya estaba, y el conjunto no cambia. No hace falta comprobar antes con `contains`: el propio conjunto se encarga.

Los conjuntos **no tienen posiciones**: no existe `get(i)`. Se recorren con for-each o con un iterador.

## HashSet: rápido, sin orden

**`HashSet`** es la implementación más usada. Es muy rápido para añadir, borrar y comprobar si algo está, incluso con millones de elementos. A cambio, **no garantiza ningún orden** al recorrerlo:

```java-run
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> frutas = new HashSet<>();
        frutas.add("pera");
        frutas.add("manzana");
        frutas.add("uva");
        frutas.add("kiwi");

        System.out.println(frutas);      // en un orden que no controlas
    }
}
```

El orden depende del `hashCode` de cada elemento y puede cambiar de una versión de Java a otra. No escribas nunca un programa que dependa de él.

## TreeSet: siempre ordenado

**`TreeSet`** mantiene los elementos **ordenados** de forma natural: los números de menor a mayor, los textos alfabéticamente. Es algo más lento que `HashSet`, pero ofrece métodos que aprovechan el orden:

```java-run
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> notas = new TreeSet<>();
        notas.add(7);
        notas.add(3);
        notas.add(10);
        notas.add(5);
        notas.add(7);

        System.out.println(notas);
        System.out.println("Menor: " + notas.first());
        System.out.println("Mayor: " + notas.last());
        System.out.println("Menores que 7: " + notas.headSet(7));
        System.out.println("Desde 5: " + notas.tailSet(5));
        System.out.println("Primero mayor que 5: " + notas.higher(5));
    }
}
```

## LinkedHashSet: el orden de llegada

Hay una tercera opción, **`LinkedHashSet`**, que conserva el **orden en que se añadieron** los elementos. Es perfecta para quitar repetidos de una lista sin desordenarla:

```java-run
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        List<String> visitas = List.of("inicio", "tienda", "inicio", "carrito", "tienda", "pago");

        Set<String> paginas = new LinkedHashSet<>(visitas);
        System.out.println(paginas);

        List<String> sinRepetidos = new ArrayList<>(paginas);
        System.out.println(sinRepetidos.get(2));
    }
}
```

Todas las colecciones tienen un constructor que recibe otra colección y copia sus elementos. Así se pasa de lista a conjunto y viceversa.

| Implementación | Orden al recorrer | Velocidad |
| --- | --- | --- |
| `HashSet` | Ninguno garantizado | La más rápida |
| `LinkedHashSet` | Orden de inserción | Casi igual |
| `TreeSet` | Ordenado (natural o con `Comparator`) | Algo más lenta |

## Operaciones de conjuntos

Las operaciones de la teoría de conjuntos se hacen con métodos de `Collection`. Como **modifican** el conjunto sobre el que se llaman, se suele trabajar sobre una copia:

```java-run
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Set<String> programacion = new TreeSet<>(Set.of("Ada", "Alan", "Grace", "Linus"));
        Set<String> entornos = new TreeSet<>(Set.of("Alan", "Linus", "Margaret"));

        Set<String> union = new TreeSet<>(programacion);
        union.addAll(entornos);
        System.out.println("En alguna: " + union);

        Set<String> interseccion = new TreeSet<>(programacion);
        interseccion.retainAll(entornos);
        System.out.println("En las dos: " + interseccion);

        Set<String> diferencia = new TreeSet<>(programacion);
        diferencia.removeAll(entornos);
        System.out.println("Solo en Programación: " + diferencia);
    }
}
```

| Operación | Método |
| --- | --- |
| Unión A ∪ B | `a.addAll(b)` |
| Intersección A ∩ B | `a.retainAll(b)` |
| Diferencia A − B | `a.removeAll(b)` |
| ¿B ⊆ A? | `a.containsAll(b)` |

## Conjuntos de objetos propios

Para saber si un elemento ya está, un `HashSet` usa **`hashCode` y `equals`**. Si guardas objetos de una clase tuya que no los redefine, dos objetos con los mismos datos se considerarán distintos y entrarán los dos:

```java-run
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<Alumno> grupo = new HashSet<>();
        grupo.add(new Alumno("111A", "Ada"));
        grupo.add(new Alumno("111A", "Ada Lovelace"));    // mismo DNI: no entra
        grupo.add(new Alumno("222B", "Alan"));

        System.out.println(grupo.size());
    }
}

class Alumno {
    private String dni;
    private String nombre;

    Alumno(String dni, String nombre) {
        this.dni = dni;
        this.nombre = nombre;
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof Alumno a && dni.equals(a.dni);
    }

    @Override
    public int hashCode() {
        return Objects.hash(dni);
    }
}
```

Borra los dos métodos y verás que el tamaño pasa a 3. Esta es la razón práctica de la regla de la UT6: **si redefines `equals`, redefine `hashCode`**.

Un `TreeSet`, en cambio, no usa `hashCode`: necesita saber **comparar** los elementos, como verás en la lección de ordenación.

> **Ojo:** No modifiques un objeto que está dentro de un `HashSet` de forma que cambie su `hashCode`: el conjunto lo buscará en el sitio equivocado y dejará de encontrarlo. Lo más seguro es guardar en conjuntos objetos inmutables (textos, números, records).

> **Moka:** Si te encuentras haciendo `if (!lista.contains(x)) lista.add(x);`, lo que necesitas es un conjunto.
