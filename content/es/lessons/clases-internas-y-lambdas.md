Hasta ahora cada clase era independiente y tenía nombre. Pero hay clases que solo tienen sentido dentro de otra, o que solo se usan una vez. Java permite declararlas **dentro de otra clase**, o incluso **sin nombre**, en el mismo sitio donde se usan. Y cuando esa clase solo tiene un método, una **expresión lambda** lo dice en una línea.

## Clases internas

Una **clase interna** se declara dentro de otra. Tiene acceso a todo lo de la clase que la contiene, incluso a lo privado, y sirve para modelar partes que no tienen sentido fuera:

```java-run
public class Main {
    public static void main(String[] args) {
        Coche c = new Coche("Seat");
        c.arrancar();
    }
}

class Coche {
    private String marca;
    private Motor motor;

    Coche(String marca) {
        this.marca = marca;
        this.motor = new Motor();
    }

    void arrancar() {
        motor.encender();
    }

    class Motor {                          // clase interna
        void encender() {
            System.out.println("Arranca el motor del " + marca);   // ve el atributo privado
        }
    }
}
```

Cada `Motor` está ligado al `Coche` que lo creó, y por eso puede usar su `marca`.

## Clases anidadas estáticas

Si la clase de dentro **no necesita** acceder a los atributos del objeto exterior, se declara `static`. Es una clase normal que simplemente vive dentro de otra para dejar claro a quién pertenece:

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido.Linea l = new Pedido.Linea("Teclado", 2, 30);
        System.out.println(l.total());
    }
}

class Pedido {
    static class Linea {
        private String articulo;
        private int unidades;
        private double precio;

        Linea(String articulo, int unidades, double precio) {
            this.articulo = articulo;
            this.unidades = unidades;
            this.precio = precio;
        }

        double total() {
            return unidades * precio;
        }
    }
}
```

Desde fuera se nombra como `Pedido.Linea`. Ya conoces un ejemplo de la biblioteca: `Map.Entry`, que verás en colecciones.

## Clases anónimas

A veces hace falta un objeto que implemente una interfaz **una sola vez**, y escribir una clase con nombre para eso es mucho trabajo. Una **clase anónima** se declara y se instancia en la misma expresión:

```java-run
public class Main {
    public static void main(String[] args) {
        Saludo formal = new Saludo() {                 // una clase sin nombre que implementa Saludo
            @Override
            public String saludar(String nombre) {
                return "Buenos días, " + nombre;
            }
        };

        Saludo informal = new Saludo() {
            @Override
            public String saludar(String nombre) {
                return "¡Hola, " + nombre + "!";
            }
        };

        System.out.println(formal.saludar("Ada"));
        System.out.println(informal.saludar("Alan"));
    }
}

interface Saludo {
    String saludar(String nombre);
}
```

Parece que se está haciendo `new Saludo()` de una interfaz, pero no: las llaves que siguen definen una clase nueva, sin nombre, que la implementa.

## Interfaces funcionales

Fíjate en `Saludo`: tiene **un solo método abstracto**. A las interfaces así se les llama **interfaces funcionales**, porque en el fondo representan una función. Se pueden marcar con `@FunctionalInterface` para que el compilador lo compruebe:

```java
@FunctionalInterface
interface Saludo {
    String saludar(String nombre);
}
```

Para ellas, Java ofrece una sintaxis mucho más corta que la clase anónima.

## Expresiones lambda

Una **expresión lambda** es la implementación de una interfaz funcional escrita como una función: parámetros, flecha `->` y cuerpo.

```java-run
public class Main {
    public static void main(String[] args) {
        Saludo formal = nombre -> "Buenos días, " + nombre;
        Saludo informal = nombre -> "¡Hola, " + nombre + "!";

        System.out.println(formal.saludar("Ada"));
        System.out.println(informal.saludar("Alan"));
    }
}

@FunctionalInterface
interface Saludo {
    String saludar(String nombre);
}
```

Hace exactamente lo mismo que el ejemplo anterior. Del bloque de seis líneas solo queda lo importante: qué recibe y qué devuelve. El compilador deduce el resto (el método, los tipos) a partir de la interfaz.

## La sintaxis de las lambdas

| Forma | Ejemplo |
| --- | --- |
| Un parámetro | `x -> x * 2` |
| Varios parámetros | `(a, b) -> a + b` |
| Sin parámetros | `() -> System.out.println("Hola")` |
| Con tipos explícitos | `(int a, int b) -> a + b` |
| Cuerpo con varias sentencias | `x -> { int y = x * 2; return y + 1; }` |

Si el cuerpo es una sola expresión, su valor se devuelve sin escribir `return`. Si lleva llaves, hace falta `return` (salvo que el método sea `void`).

## Pasar comportamiento como parámetro

La gran utilidad de las lambdas es pasar **un trozo de código** a un método, igual que se pasa un dato:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] numeros = { 3, 8, 15, 4, 23, 42 };

        mostrarSi(numeros, n -> n % 2 == 0);     // los pares
        mostrarSi(numeros, n -> n > 10);         // los mayores que 10
        mostrarSi(numeros, n -> n % 3 == 0);     // los múltiplos de 3
    }

    static void mostrarSi(int[] datos, Condicion c) {
        for (int n : datos) {
            if (c.cumple(n)) {
                System.out.print(n + " ");
            }
        }
        System.out.println();
    }
}

@FunctionalInterface
interface Condicion {
    boolean cumple(int n);
}
```

Un único método `mostrarSi` sirve para cualquier filtro: el criterio se le pasa desde fuera.

## Interfaces funcionales de la biblioteca

No hace falta inventar una interfaz para cada caso: el paquete `java.util.function` trae las más comunes.

| Interfaz | Método | Para qué |
| --- | --- | --- |
| `Predicate<T>` | `boolean test(T t)` | Una condición |
| `Function<T, R>` | `R apply(T t)` | Transformar un valor en otro |
| `Consumer<T>` | `void accept(T t)` | Hacer algo con un valor |
| `Supplier<T>` | `T get()` | Producir un valor |
| `BinaryOperator<T>` | `T apply(T a, T b)` | Combinar dos valores |

```java-run
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<String> esLarga = s -> s.length() > 5;
        Function<String, String> gritar = s -> s.toUpperCase() + "!";

        System.out.println(esLarga.test("Java"));
        System.out.println(esLarga.test("Programación"));
        System.out.println(gritar.apply("hola"));
    }
}
```

Las verás constantemente en la unidad de colecciones, con la Stream API.

## Referencias a métodos

Cuando una lambda solo llama a un método que ya existe, se puede escribir aún más corta con `::`:

```java
Function<String, String> mayus = s -> s.toUpperCase();
Function<String, String> mayus2 = String::toUpperCase;      // lo mismo
```

> **Ojo:** Una lambda solo puede usar variables locales de fuera si son **efectivamente finales**: que no cambien después de asignarse. Si intentas modificar un contador desde dentro de una lambda, no compila.

> **Moka:** Una lambda es un método sin nombre que puedes guardar en una variable o pasar a otro método. Cuando le cojas el truco, verás bucles enteros convertirse en una línea.
