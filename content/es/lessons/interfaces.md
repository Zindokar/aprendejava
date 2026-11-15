La herencia agrupa clases que **son** lo mismo. Pero a veces clases que no tienen nada que ver **saben hacer** lo mismo: un pato, un avión y un dron pueden volar, y no tiene sentido que hereden de una superclase común. Para expresar «sabe hacer esto», Java tiene las **interfaces**.

## Qué es una interfaz

Una **interfaz** es una lista de métodos que una clase se compromete a ofrecer. Se declara con `interface` y sus métodos, por defecto, son **públicos y abstractos**:

```java
interface Volador {
    void despegar();
    void aterrizar();
    int altitudMaxima();
}
```

Una interfaz es un **contrato**: no dice cómo se hacen las cosas, solo qué hay que saber hacer.

## Implementar una interfaz

Una clase firma el contrato con **`implements`** y está obligada a implementar todos sus métodos, como `public`:

```java-run
public class Main {
    public static void main(String[] args) {
        Volador[] voladores = { new Pato(), new Avion() };

        for (Volador v : voladores) {
            v.despegar();
            System.out.println("Altitud máxima: " + v.altitudMaxima() + " m");
        }
    }
}

interface Volador {
    void despegar();
    int altitudMaxima();
}

class Pato implements Volador {
    @Override
    public void despegar() {
        System.out.println("El pato aletea");
    }

    @Override
    public int altitudMaxima() {
        return 1000;
    }
}

class Avion implements Volador {
    @Override
    public void despegar() {
        System.out.println("El avión acelera por la pista");
    }

    @Override
    public int altitudMaxima() {
        return 12000;
    }
}
```

`Pato` y `Avion` no tienen ninguna relación de herencia, pero los dos son `Volador`, así que caben en el mismo array y se tratan igual. El polimorfismo funciona con interfaces exactamente igual que con superclases.

Como con las clases abstractas, **no se puede hacer `new Volador()`**, pero sí declarar variables, arrays y parámetros de tipo `Volador`.

## Varias interfaces a la vez

Una clase solo puede heredar de **una** clase, pero puede implementar **todas las interfaces que quiera**. Y puede hacer las dos cosas a la vez:

```java-run
public class Main {
    public static void main(String[] args) {
        Pato p = new Pato("Lucas");

        p.comer();
        p.despegar();
        p.nadar();
    }
}

interface Volador {
    void despegar();
}

interface Nadador {
    void nadar();
}

class Animal {
    protected String nombre;

    Animal(String nombre) {
        this.nombre = nombre;
    }

    void comer() {
        System.out.println(nombre + " come");
    }
}

class Pato extends Animal implements Volador, Nadador {
    Pato(String nombre) {
        super(nombre);
    }

    @Override
    public void despegar() {
        System.out.println(nombre + " vuela");
    }

    @Override
    public void nadar() {
        System.out.println(nombre + " nada");
    }
}
```

Un `Pato` **es un** `Animal`, y además **sabe** volar y nadar. Se puede guardar en una variable de cualquiera de los cuatro tipos: `Pato`, `Animal`, `Volador` o `Nadador`.

## Constantes en una interfaz

Los atributos de una interfaz son siempre **constantes**: `public static final`, aunque no se escriba:

```java
interface Limites {
    int VELOCIDAD_MAXIMA = 120;      // equivale a public static final int
}
```

## Métodos default

Desde Java 8 una interfaz puede incluir métodos **con cuerpo**, marcados con **`default`**. Las clases que la implementan los reciben ya hechos y pueden sobrescribirlos si quieren:

```java-run
public class Main {
    public static void main(String[] args) {
        Saludador[] todos = { new Espanol(), new Ingles() };
        for (Saludador s : todos) {
            s.saludarVariasVeces(2);
        }
    }
}

interface Saludador {
    String saludo();                         // abstracto

    default void saludarVariasVeces(int n) { // con cuerpo
        for (int i = 0; i < n; i++) {
            System.out.println(saludo());
        }
    }
}

class Espanol implements Saludador {
    @Override
    public String saludo() {
        return "Hola";
    }
}

class Ingles implements Saludador {
    @Override
    public String saludo() {
        return "Hello";
    }
}
```

Los métodos `default` nacieron para poder **añadir métodos a una interfaz ya publicada** sin romper todas las clases que la implementaban. Las interfaces también pueden tener métodos `static`, que se llaman con el nombre de la interfaz.

## Interfaces de la biblioteca

Java está lleno de interfaces que tus clases pueden implementar para encajar en la biblioteca:

| Interfaz | Método | Qué permite |
| --- | --- | --- |
| `Comparable<T>` | `int compareTo(T otro)` | Que tus objetos se puedan ordenar (lo verás en colecciones) |
| `Runnable` | `void run()` | Que tu objeto se ejecute como una tarea |
| `AutoCloseable` | `void close()` | Usarlo en un `try-with-resources` |
| `Iterable<T>` | `iterator()` | Recorrerlo con un for-each |

## ¿Clase abstracta o interfaz?

| | Clase abstracta | Interfaz |
| --- | --- | --- |
| Relación que expresa | **Es un** | **Sabe hacer** |
| Cuántas por clase | Una (`extends`) | Varias (`implements`) |
| Atributos | Cualquiera | Solo constantes |
| Constructores | Sí | No |
| Métodos con cuerpo | Sí | Solo `default` y `static` |

Una regla práctica: si las clases comparten **estado** (atributos) y código, una clase abstracta. Si solo comparten una **capacidad**, una interfaz. Y se pueden combinar: una clase abstracta puede implementar una interfaz y dejar a sus subclases los métodos que falten.

## Programar contra la interfaz

Un consejo que oirás mucho: declara las variables y los parámetros con el tipo **más general que te sirva**, normalmente una interfaz. Así el código funciona con cualquier implementación:

```java
void despegarTodos(Volador[] flota) {    // sirve para patos, aviones, drones...
    for (Volador v : flota) {
        v.despegar();
    }
}
```

> **Ojo:** Los métodos de una interfaz son `public` aunque no lo pongas. Al implementarlos hay que escribir `public`, porque no se puede reducir la visibilidad: si lo olvidas, el error es `attempting to assign weaker access privileges`.

> **Moka:** Una interfaz no te dice qué es un objeto, sino qué puedes pedirle. Y a menudo eso es lo único que necesitas saber.
