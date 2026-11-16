Ordenar números o textos es fácil: Java sabe que 3 va antes que 7 y que «Ada» va antes que «Alan». Pero ¿cómo se ordena una lista de alumnos? ¿Por nombre, por nota, por edad? Java no puede adivinarlo: hay que decírselo. Para eso existen dos interfaces, **`Comparable`** y **`Comparator`**.

## Ordenar una lista

`Collections.sort` y el método `sort` de las listas ordenan los elementos **en la propia lista**:

```java-run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = new ArrayList<>(List.of(42, 7, 15, 3));
        Collections.sort(numeros);
        System.out.println(numeros);

        List<String> nombres = new ArrayList<>(List.of("Grace", "Ada", "Linus", "Alan"));
        Collections.sort(nombres);
        System.out.println(nombres);

        Collections.reverse(nombres);
        System.out.println(nombres);
    }
}
```

Funciona porque `Integer` y `String` implementan `Comparable`: saben compararse entre sí. Con una clase tuya, `Collections.sort` no compila hasta que le enseñes.

## Comparable: el orden natural

Una clase que implementa **`Comparable<T>`** define su **orden natural** con el método `compareTo`:

```java
int compareTo(T otro)
```

Debe devolver:

| Resultado | Significado |
| --- | --- |
| Negativo | `this` va **antes** que `otro` |
| Cero | Son equivalentes para el orden |
| Positivo | `this` va **después** que `otro` |

```java-run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Alumno> grupo = new ArrayList<>();
        grupo.add(new Alumno("Grace", 9.5));
        grupo.add(new Alumno("Ada", 8.0));
        grupo.add(new Alumno("Alan", 7.25));

        Collections.sort(grupo);
        System.out.println(grupo);
    }
}

class Alumno implements Comparable<Alumno> {
    private String nombre;
    private double nota;

    Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    String getNombre() { return nombre; }
    double getNota() { return nota; }

    @Override
    public int compareTo(Alumno otro) {
        return nombre.compareTo(otro.nombre);       // orden natural: por nombre
    }

    @Override
    public String toString() {
        return nombre + " (" + nota + ")";
    }
}
```

Para comparar atributos se aprovechan los métodos que ya existen: `String.compareTo` para textos, `Integer.compare(a, b)` y `Double.compare(a, b)` para números.

```java
return Double.compare(nota, otro.nota);     // por nota, de menor a mayor
```

No restes los números (`return edad - otro.edad;`): con valores muy grandes la resta se desborda y da el signo equivocado. `Integer.compare` siempre es correcto.

Con el orden natural definido, la clase funciona automáticamente en un **`TreeSet`** o como clave de un **`TreeMap`**, que es lo que les faltaba en la lección de conjuntos.

## Comparator: otros órdenes

Una clase solo tiene un orden natural, pero a veces se necesitan varios: el listado del boletín por nombre, el ranking por nota. Un **`Comparator<T>`** es un objeto externo que sabe comparar dos elementos con `compare(a, b)`. Como es una interfaz funcional, se escribe con una **lambda**:

```java-run
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Alumno> grupo = new ArrayList<>();
        grupo.add(new Alumno("Grace", 9.5));
        grupo.add(new Alumno("Ada", 8.0));
        grupo.add(new Alumno("Alan", 7.25));

        grupo.sort((a, b) -> Double.compare(a.getNota(), b.getNota()));
        System.out.println("Por nota: " + grupo);

        grupo.sort((a, b) -> Double.compare(b.getNota(), a.getNota()));
        System.out.println("Ranking: " + grupo);
    }
}

class Alumno {
    private String nombre;
    private double nota;

    Alumno(String nombre, double nota) {
        this.nombre = nombre;
        this.nota = nota;
    }

    String getNombre() { return nombre; }
    double getNota() { return nota; }

    @Override
    public String toString() {
        return nombre + " (" + nota + ")";
    }
}
```

Para invertir el orden basta con intercambiar `a` y `b`.

## Comparator.comparing

Escribir lambdas de comparación es tan habitual que `Comparator` trae métodos para construirlas a partir de un getter:

```java-run
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Alumno> grupo = new ArrayList<>();
        grupo.add(new Alumno("Grace", 9.5, 2));
        grupo.add(new Alumno("Ada", 8.0, 1));
        grupo.add(new Alumno("Alan", 9.5, 1));
        grupo.add(new Alumno("Linus", 7.0, 2));

        grupo.sort(Comparator.comparing(Alumno::getNombre));
        System.out.println(grupo);

        grupo.sort(Comparator.comparingDouble(Alumno::getNota).reversed());
        System.out.println(grupo);

        // Por curso y, dentro de cada curso, por nota de mayor a menor
        grupo.sort(Comparator.comparingInt(Alumno::getCurso)
                .thenComparing(Comparator.comparingDouble(Alumno::getNota).reversed()));
        System.out.println(grupo);
    }
}

class Alumno {
    private String nombre;
    private double nota;
    private int curso;

    Alumno(String nombre, double nota, int curso) {
        this.nombre = nombre;
        this.nota = nota;
        this.curso = curso;
    }

    String getNombre() { return nombre; }
    double getNota() { return nota; }
    int getCurso() { return curso; }

    @Override
    public String toString() {
        return curso + "º " + nombre + " (" + nota + ")";
    }
}
```

| Método | Qué construye |
| --- | --- |
| `Comparator.comparing(getter)` | Ordena por ese atributo (que debe ser `Comparable`) |
| `comparingInt`, `comparingDouble` | Igual, para números primitivos |
| `.reversed()` | El mismo orden, al revés |
| `.thenComparing(otro)` | Criterio de desempate |
| `Comparator.reverseOrder()` | Orden natural invertido |

## Ordenar arrays y colecciones ordenadas

Lo mismo sirve para arrays de objetos y para dar un orden a un `TreeSet` o `TreeMap`:

```java
Arrays.sort(arrayDeAlumnos, Comparator.comparing(Alumno::getNombre));

TreeSet<String> porLongitud = new TreeSet<>(Comparator.comparingInt(String::length));
```

## Comparable o Comparator

| | `Comparable` | `Comparator` |
| --- | --- | --- |
| Dónde se escribe | Dentro de la clase | Fuera, donde se necesita |
| Método | `compareTo(otro)` | `compare(a, b)` |
| Cuántos | Uno: el orden natural | Tantos como quieras |
| Cuándo | Hay un orden obvio (fechas, números, códigos) | Ordenaciones puntuales o clases que no son tuyas |

> **Ojo:** El orden natural debería ser coherente con `equals`: si `compareTo` devuelve 0, los objetos deberían ser iguales. Un `TreeSet` considera **repetidos** dos elementos cuyo `compareTo` dé 0, aunque `equals` diga que son distintos: si ordenas alumnos solo por nota, dos alumnos con la misma nota no cabrán juntos en el conjunto.

> **Moka:** `Comparable` es lo que un objeto opina de sí mismo; `Comparator`, lo que tú opinas de él en cada momento.
