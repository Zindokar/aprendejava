Los arrays tienen un problema que ya habrás sufrido: su tamaño se fija al crearlos. En la UT6, para guardar los jugadores de un equipo, necesitabas un array, un contador y comprobar a mano si quedaba sitio. **`ArrayList`** resuelve todo eso: es una lista que **crece y encoge sola**.

## Crear una lista

`ArrayList` está en el paquete `java.util`. Al crearla se indica, entre `< >`, el **tipo de los elementos**:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> nombres = new ArrayList<>();

        nombres.add("Ada");
        nombres.add("Alan");
        nombres.add("Grace");

        System.out.println(nombres);
        System.out.println("Hay " + nombres.size() + " nombres");
    }
}
```

- `ArrayList<String>` se lee «lista de `String`». El compilador no dejará meter otra cosa.
- El `<>` vacío de la derecha (el **operador diamante**) toma el tipo de la izquierda.
- La lista empieza vacía, y `add` añade al final. No hay que preocuparse por el tamaño.
- `System.out.println` muestra la lista entera entre corchetes.

## Operaciones básicas

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> compra = new ArrayList<>();
        compra.add("pan");
        compra.add("leche");
        compra.add("huevos");

        System.out.println(compra.get(1));         // leer la posición 1
        compra.set(1, "leche sin lactosa");        // cambiar la posición 1
        compra.add(0, "café");                     // insertar al principio
        System.out.println(compra);

        compra.remove("pan");                      // borrar por valor
        compra.remove(0);                          // borrar por posición
        System.out.println(compra);

        System.out.println(compra.contains("huevos"));
        System.out.println(compra.indexOf("huevos"));
        System.out.println(compra.isEmpty());
    }
}
```

| Método | Qué hace |
| --- | --- |
| `add(e)` | Añade al final |
| `add(i, e)` | Inserta en la posición `i` y desplaza el resto |
| `get(i)` | Devuelve el elemento de la posición `i` |
| `set(i, e)` | Sustituye el elemento de la posición `i` |
| `remove(i)` / `remove(e)` | Borra por posición o por valor (la primera aparición) |
| `size()` | Número de elementos |
| `isEmpty()` | `true` si no tiene ninguno |
| `contains(e)` | `true` si está |
| `indexOf(e)` | Posición de la primera aparición, o `-1` |
| `clear()` | La vacía |

Las posiciones empiezan en 0, como en los arrays, y salirse lanza `IndexOutOfBoundsException`. Fíjate en que es `size()`, con paréntesis: ni `length` (arrays) ni `length()` (textos).

`contains`, `indexOf` y `remove(e)` usan **`equals`** para comparar. Con tus propias clases solo funcionarán bien si has redefinido `equals`, como aprendiste en la UT6.

## Recorrer una lista

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> nombres = new ArrayList<>();
        nombres.add("Ada");
        nombres.add("Alan");
        nombres.add("Grace");

        // Con índice
        for (int i = 0; i < nombres.size(); i++) {
            System.out.println(i + ": " + nombres.get(i));
        }

        // Con for-each, cuando no hace falta la posición
        for (String n : nombres) {
            System.out.println(n.toUpperCase());
        }
    }
}
```

## Listas de números: los wrappers

Entre `< >` solo pueden ir **clases**, no tipos primitivos. `ArrayList<int>` no compila. Para guardar números se usan las clases envoltorio que viste en la UT4: `Integer`, `Double`, `Character`, `Boolean`…

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> notas = new ArrayList<>();
        notas.add(7);          // autoboxing: el int 7 se convierte en Integer
        notas.add(10);
        notas.add(4);

        int suma = 0;
        for (int n : notas) {  // unboxing: cada Integer vuelve a ser int
            suma += n;
        }
        System.out.println("Media: " + (double) suma / notas.size());
    }
}
```

Java convierte automáticamente entre `int` e `Integer` (*autoboxing* y *unboxing*), así que casi no se nota. Hay una trampa: con una `ArrayList<Integer>`, `remove(2)` borra la **posición** 2, no el número 2. Para borrar el valor hay que escribir `remove(Integer.valueOf(2))`.

## Listas de objetos

Lo más habitual es guardar objetos de tus clases. El `Equipo` de la UT6 queda mucho más sencillo:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        Equipo e = new Equipo();
        e.fichar(new Jugador("Ada", 12));
        e.fichar(new Jugador("Alan", 7));
        e.fichar(new Jugador("Grace", 20));

        System.out.println(e.totalGoles());
        System.out.println(e.getJugadores());
    }
}

class Jugador {
    private String nombre;
    private int goles;

    Jugador(String nombre, int goles) {
        this.nombre = nombre;
        this.goles = goles;
    }

    int getGoles() {
        return goles;
    }

    @Override
    public String toString() {
        return nombre + " (" + goles + ")";
    }
}

class Equipo {
    private ArrayList<Jugador> jugadores = new ArrayList<>();

    void fichar(Jugador j) {
        jugadores.add(j);           // sin capacidad máxima ni contador
    }

    int totalGoles() {
        int total = 0;
        for (Jugador j : jugadores) {
            total += j.getGoles();
        }
        return total;
    }

    ArrayList<Jugador> getJugadores() {
        return jugadores;
    }
}
```

## Borrar mientras se recorre

Borrar elementos dentro de un for-each lanza `ConcurrentModificationException`. Para quitar los que cumplen una condición, lo más sencillo es `removeIf` con una lambda, como las de la UT7:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> numeros = new ArrayList<>();
        for (int i = 1; i <= 10; i++) {
            numeros.add(i);
        }

        numeros.removeIf(n -> n % 2 == 0);      // fuera los pares
        System.out.println(numeros);
    }
}
```

## Array o ArrayList

| | Array | `ArrayList` |
| --- | --- | --- |
| Tamaño | Fijo | Crece y encoge |
| Tipos primitivos | Sí (`int[]`) | No, wrappers (`ArrayList<Integer>`) |
| Leer / escribir | `a[i]`, `a[i] = x` | `get(i)`, `set(i, x)` |
| Tamaño actual | `a.length` | `lista.size()` |
| Insertar o borrar en medio | A mano | `add(i, x)`, `remove(i)` |

Usa arrays cuando el tamaño sea fijo y conocido (los días de la semana, una matriz de un tablero). Para casi todo lo demás, `ArrayList`.

> **Ojo:** Declara las variables con la interfaz `List` en lugar de la clase: `List<String> nombres = new ArrayList<>();`. Así puedes cambiar de implementación sin tocar el resto del código. Lo verás con más detalle en las próximas lecciones.

> **Moka:** Si te sorprendes escribiendo un array con un contador al lado, para: eso es un `ArrayList` hecho a mano.
