En `ArrayList<String>`, ese `<String>` es un **parámetro de tipo**: la misma clase `ArrayList` sirve para guardar textos, números o alumnos, y en cada caso el compilador sabe qué hay dentro. Las clases y métodos que funcionan así se llaman **genéricos**, y tú también puedes escribirlos.

## Antes de los genéricos

Antes de Java 5 las listas guardaban `Object`, cualquier cosa. Al sacar un elemento había que hacer un cast, y nada impedía meter un tipo equivocado:

```java
ArrayList lista = new ArrayList();      // sin tipo (no lo hagas)
lista.add("hola");
lista.add(42);                          // nadie protesta
String s = (String) lista.get(1);       // ClassCastException al ejecutar
```

Con genéricos, el error aparece **al compilar**, y desaparecen los casts:

```java
ArrayList<String> lista = new ArrayList<>();
lista.add("hola");
lista.add(42);                          // no compila
String s = lista.get(0);                // sin cast
```

Esa es la ventaja de los genéricos: **seguridad de tipos** comprobada por el compilador.

## Escribir una clase genérica

Una clase genérica declara uno o más parámetros de tipo entre `< >` tras su nombre. Dentro, ese nombre se usa como si fuera un tipo cualquiera:

```java-run
public class Main {
    public static void main(String[] args) {
        Caja<String> c1 = new Caja<>("un regalo");
        Caja<Integer> c2 = new Caja<>(42);

        String s = c1.abrir();            // sin cast
        int n = c2.abrir() + 1;

        System.out.println(s);
        System.out.println(n);
    }
}

class Caja<T> {
    private T contenido;

    public Caja(T contenido) {
        this.contenido = contenido;
    }

    public T abrir() {
        return contenido;
    }
}
```

`T` es un hueco que se rellena al usar la clase: en `Caja<String>`, `T` es `String`; en `Caja<Integer>`, es `Integer`. Una sola clase sirve para cualquier tipo, y cada uso es seguro.

Por convenio, los parámetros de tipo son **una letra mayúscula**:

| Letra | Uso habitual |
| --- | --- |
| `T` | Tipo (*type*) |
| `E` | Elemento de una colección |
| `K`, `V` | Clave y valor (*key*, *value*) de un mapa |
| `R` | Resultado (*return*) |

## Varios parámetros de tipo

```java-run
public class Main {
    public static void main(String[] args) {
        Par<String, Integer> edad = new Par<>("Ada", 36);
        Par<String, Double> nota = new Par<>("Alan", 9.5);

        System.out.println(edad);
        System.out.println(nota.getPrimero() + " sacó " + nota.getSegundo());
    }
}

class Par<A, B> {
    private final A primero;
    private final B segundo;

    public Par(A primero, B segundo) {
        this.primero = primero;
        this.segundo = segundo;
    }

    public A getPrimero() {
        return primero;
    }

    public B getSegundo() {
        return segundo;
    }

    @Override
    public String toString() {
        return "(" + primero + ", " + segundo + ")";
    }
}
```

`Map<K, V>`, que verás pronto, es exactamente esto: una colección de pares clave-valor.

## Métodos genéricos

Un método también puede ser genérico, aunque su clase no lo sea. El parámetro de tipo se declara **antes del tipo de retorno**:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        String[] nombres = { "Ada", "Alan", "Grace" };
        Integer[] numeros = { 4, 8, 15 };

        System.out.println(ultimo(nombres));
        System.out.println(ultimo(numeros));

        List<String> lista = aLista(nombres);
        System.out.println(lista);
    }

    static <T> T ultimo(T[] datos) {
        return datos[datos.length - 1];
    }

    static <T> List<T> aLista(T[] datos) {
        List<T> resultado = new ArrayList<>();
        for (T d : datos) {
            resultado.add(d);
        }
        return resultado;
    }
}
```

No hace falta decir qué es `T` al llamar: el compilador lo deduce de los argumentos.

## Tipos acotados

A veces el método necesita que `T` sepa hacer algo. Por ejemplo, para buscar el mayor hay que poder **comparar**. Con `extends` se limita qué tipos se aceptan:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(mayor(3, 9));
        System.out.println(mayor("pera", "manzana"));
        System.out.println(mayor(2.5, -1.0));
    }

    static <T extends Comparable<T>> T mayor(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }
}
```

`<T extends Comparable<T>>` significa: «`T` puede ser cualquier tipo que sepa compararse con otro `T`». `Integer`, `String` y `Double` lo cumplen. En la lección de ordenación verás cómo hacer que tus propias clases también lo cumplan.

En los genéricos, `extends` sirve tanto para clases como para interfaces.

## El comodín ?

Una `List<Integer>` **no es** una `List<Number>`, aunque `Integer` herede de `Number`. Si un método debe aceptar listas de varios tipos relacionados, se usa el comodín **`?`**:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> enteros = List.of(1, 2, 3);
        List<Double> decimales = List.of(1.5, 2.5);

        System.out.println(sumar(enteros));
        System.out.println(sumar(decimales));
    }

    static double sumar(List<? extends Number> numeros) {
        double total = 0;
        for (Number n : numeros) {
            total += n.doubleValue();
        }
        return total;
    }
}
```

`List<? extends Number>` acepta una lista de `Number` o de cualquier subclase. `List.of(...)` crea una lista pequeña e **inmutable**, muy cómoda para ejemplos.

> **Ojo:** No uses colecciones «crudas», sin `< >` (`ArrayList lista = new ArrayList();`). Compilan por compatibilidad con código antiguo, pero pierdes toda la comprobación de tipos y el compilador te avisará con un *warning*.

> **Moka:** Los genéricos permiten escribir el código una vez y que el compilador vigile cada uso. Una `Caja<T>` vale para todo, y una `Caja<String>` nunca contendrá otra cosa.
