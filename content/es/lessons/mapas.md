Un diccionario relaciona cada palabra con su definición; una agenda, cada nombre con un teléfono; un boletín, cada alumno con su nota. En todos los casos se busca **por una clave** para obtener **un valor**. Esa estructura es un **mapa** (`Map`), y es probablemente la colección más útil de todas.

## Clave → valor

Un `Map<K, V>` guarda pares **clave → valor**. Las claves no se repiten; los valores sí pueden repetirse.

```java-run
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> edades = new HashMap<>();

        edades.put("Ada", 36);
        edades.put("Alan", 41);
        edades.put("Grace", 85);

        System.out.println(edades.get("Alan"));       // 41
        System.out.println(edades.get("Linus"));      // null: no existe
        System.out.println(edades.size());

        edades.put("Ada", 37);                         // misma clave: sustituye
        System.out.println(edades.get("Ada"));
    }
}
```

- `put(clave, valor)` añade el par. Si la clave ya existía, **sustituye** el valor anterior.
- `get(clave)` devuelve el valor, o **`null`** si la clave no está.

## Operaciones principales

| Método | Qué hace |
| --- | --- |
| `put(k, v)` | Guarda el par (o sustituye el valor) |
| `get(k)` | Valor asociado a `k`, o `null` |
| `getOrDefault(k, d)` | Valor asociado a `k`, o `d` si no está |
| `containsKey(k)` | ¿Existe la clave? |
| `containsValue(v)` | ¿Algún par tiene ese valor? |
| `remove(k)` | Borra el par con esa clave |
| `size()`, `isEmpty()`, `clear()` | Como en el resto de colecciones |
| `putIfAbsent(k, v)` | Solo guarda si la clave no existía |

## Recorrer un mapa

Un mapa no es una `Collection`, así que no se recorre directamente. Ofrece tres «vistas»:

```java-run
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Double> notas = new TreeMap<>();
        notas.put("Grace", 9.5);
        notas.put("Ada", 8.0);
        notas.put("Alan", 7.25);

        // Solo las claves
        for (String nombre : notas.keySet()) {
            System.out.println(nombre);
        }

        // Solo los valores
        double suma = 0;
        for (double n : notas.values()) {
            suma += n;
        }
        System.out.println("Suma: " + suma);

        // Los pares completos
        for (Map.Entry<String, Double> e : notas.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }
    }
}
```

Cada `Map.Entry` es un par con `getKey()` y `getValue()`. Recorrer `entrySet()` es la forma más eficiente cuando necesitas las dos cosas.

## HashMap, TreeMap y LinkedHashMap

Las tres implementaciones se corresponden con las de los conjuntos (de hecho, un `HashSet` es por dentro un `HashMap` que solo usa las claves):

| Implementación | Orden de las claves al recorrer | Velocidad |
| --- | --- | --- |
| `HashMap` | Ninguno garantizado | La más rápida |
| `LinkedHashMap` | Orden de inserción | Casi igual |
| `TreeMap` | Ordenadas | Algo más lenta |

`TreeMap` ofrece además `firstKey()`, `lastKey()`, `headMap(k)`, `tailMap(k)`… como `TreeSet`.

## El patrón contador

El uso estrella de los mapas: **contar** cuántas veces aparece cada cosa.

```java-run
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String texto = "el perro y el gato y el loro";
        Map<String, Integer> cuenta = new TreeMap<>();

        for (String palabra : texto.split(" ")) {
            int anterior = cuenta.getOrDefault(palabra, 0);
            cuenta.put(palabra, anterior + 1);
        }
        System.out.println(cuenta);
    }
}
```

`getOrDefault(palabra, 0)` evita el `null` la primera vez que aparece una palabra. Hay una forma aún más corta: `cuenta.merge(palabra, 1, Integer::sum);`, que significa «si no está, pon 1; si está, suma 1».

## Mapas con listas como valor

El valor puede ser cualquier cosa, también una colección. Así se **agrupa**:

```java-run
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String[] alumnos = { "Ada:DAM", "Alan:ASIR", "Grace:DAM", "Linus:ASIR", "Margaret:DAW" };
        Map<String, List<String>> porCiclo = new TreeMap<>();

        for (String a : alumnos) {
            String[] partes = a.split(":");
            porCiclo.computeIfAbsent(partes[1], c -> new ArrayList<>()).add(partes[0]);
        }

        for (Map.Entry<String, List<String>> e : porCiclo.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
```

`computeIfAbsent(clave, función)` devuelve la lista de esa clave y, si aún no existe, la crea primero. Sin él habría que escribir:

```java
if (!porCiclo.containsKey(ciclo)) {
    porCiclo.put(ciclo, new ArrayList<>());
}
porCiclo.get(ciclo).add(nombre);
```

## Claves de clases propias

Como en `HashSet`, un `HashMap` usa `hashCode` y `equals` de las **claves**. Si usas objetos tuyos como clave, deben redefinir los dos métodos (o ser records, que ya los traen). Lo más habitual es usar como clave un `String`, un número o un `enum`.

> **Ojo:** `get` devuelve `null` si la clave no está, y desempaquetar ese `null` en un `int` lanza `NullPointerException`: `int n = mapa.get("x");` falla si `"x"` no existe. Usa `getOrDefault` o comprueba antes con `containsKey`.

> **Moka:** Cuando un problema dice «para cada X, Y», piensa en un mapa de X a Y. Para cada palabra, cuántas veces; para cada ciclo, sus alumnos; para cada producto, su precio.
