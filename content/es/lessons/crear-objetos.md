Los objetos no aparecen solos: hay que **crearlos**. Ya lo has hecho muchas veces sin detenerte en ello, en cada `new Scanner(System.in)`. En esta lección verás qué ocurre exactamente en esa línea.

## El operador new

Un objeto se crea con el operador **`new`** seguido del nombre de la clase y unos paréntesis:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder texto = new StringBuilder("Hola");

        texto.append(", Java");
        System.out.println(texto);
    }
}
```

En la línea `StringBuilder texto = new StringBuilder("Hola");` pasan **tres cosas distintas**:

| Parte | Qué hace |
| --- | --- |
| `StringBuilder texto` | **Declara** una variable capaz de referirse a un `StringBuilder` |
| `new StringBuilder("Hola")` | **Crea** un objeto nuevo en memoria y lo inicializa |
| `=` | Guarda en la variable la **referencia** al objeto recién creado |

Crear un objeto se llama también **instanciar** la clase.

## Constructores

Lo que va después de `new` es una llamada a un **constructor**: un método especial que se llama igual que la clase y cuya misión es dejar el objeto recién creado en un estado inicial válido. Los argumentos del constructor son los datos con los que nace el objeto.

Una clase puede ofrecer **varios constructores** (están sobrecargados), para crear objetos de distintas formas:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder vacio = new StringBuilder();          // sin argumentos
        StringBuilder conTexto = new StringBuilder("abc");  // con un texto inicial

        System.out.println(vacio.length());
        System.out.println(conTexto.length());
    }
}
```

Otro ejemplo: la clase `Random` genera números al azar. Su constructor sin argumentos produce una secuencia distinta cada vez; el que recibe un número (la *semilla*) produce siempre la misma secuencia, lo que viene muy bien para hacer pruebas:

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random dado = new Random(7);

        System.out.println(dado.nextInt(6) + 1);
        System.out.println(dado.nextInt(6) + 1);
        System.out.println(dado.nextInt(6) + 1);
    }
}
```

Ejecútalo varias veces: salen siempre los mismos tres números. Quita el `7` del constructor y volverán a ser aleatorios de verdad.

## Cada objeto, su propio estado

Con una misma clase se pueden crear todos los objetos que hagan falta, y cada uno es **independiente**: tiene su propia copia de los atributos.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("uno");
        StringBuilder b = new StringBuilder("dos");

        a.append("!!!");

        System.out.println(a);
        System.out.println(b);
    }
}
```

Modificar `a` no afecta a `b`: son dos objetos distintos.

## Variables que guardan referencias

Una variable de tipo objeto **no contiene el objeto**: contiene una **referencia**, la información necesaria para encontrarlo en memoria. Imagina que el objeto es un globo y la variable es la cuerda que lo sujeta.

```text
   variable                objeto en memoria
  ┌────────┐             ┌──────────────────┐
  │  texto ├────────────▶│  StringBuilder   │
  └────────┘             │  "Hola, Java"    │
                         └──────────────────┘
```

Esto explica por qué se puede **declarar** una variable sin crear ningún objeto: se tiene la cuerda, pero aún no hay globo.

```java
StringBuilder texto;                 // solo la variable: todavía no hay objeto
texto = new StringBuilder("Hola");   // ahora sí
```

## Objetos sin new

Hay tres situaciones en las que consigues un objeto sin escribir `new`:

- Los **literales de texto**: `"Hola"` ya es un objeto `String`. Es un atajo del lenguaje por lo muchísimo que se usan.
- Los métodos que **devuelven** un objeto: `texto.toUpperCase()` devuelve un `String` nuevo.
- Los **métodos de fábrica**: algunas clases no ofrecen constructores públicos, sino métodos estáticos que crean el objeto, como `LocalDate.of(2025, 1, 15)` o `LocalDate.now()`, que verás en la lección de fechas.

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate fecha = LocalDate.of(2025, 12, 25);
        System.out.println(fecha);
        System.out.println(fecha.getDayOfWeek());
    }
}
```

## Los tipos primitivos no se crean

Los tipos primitivos **no son objetos**: no se instancian, no tienen constructor y la variable guarda el valor directamente.

```java
int edad = 18;                                // primitivo: no hay new
StringBuilder sb = new StringBuilder("18");   // objeto: se crea
```

> **Ojo:** Declarar no es crear. `Scanner teclado;` solo reserva la variable; si la usas antes de asignarle un objeto, el programa no compila («variable might not have been initialized»).

> **Moka:** Cada `new` fabrica un objeto nuevo y distinto, aunque le pases los mismos datos. Dos `new StringBuilder("hola")` son dos globos diferentes con el mismo dibujo.
