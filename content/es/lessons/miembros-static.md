Hasta ahora cada atributo pertenecía a un objeto: cada alumno tiene su nombre, cada cuenta su saldo. Pero hay datos que no son de ningún objeto en concreto, sino **de la clase entera**: cuántos alumnos se han creado, cuál es el IVA que se aplica a todos los productos. Para eso existe `static`.

## Atributos static

Un atributo **`static`** (o *de clase*) existe **una sola vez**, compartido por todos los objetos. Da igual cuántos objetos se creen, incluso si no se crea ninguno.

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Ada");
        Alumno b = new Alumno("Alan");
        Alumno c = new Alumno("Grace");

        System.out.println(Alumno.total);
    }
}

class Alumno {
    static int total;        // uno para toda la clase
    String nombre;           // uno por cada alumno

    Alumno(String nombre) {
        this.nombre = nombre;
        total++;             // cada alumno nuevo incrementa el contador común
    }
}
```

Hay tres nombres distintos en memoria, pero un único `total`. Se accede a él con el **nombre de la clase**: `Alumno.total`.

| | Atributo de instancia | Atributo `static` |
| --- | --- | --- |
| Cuántos hay | Uno por objeto | Uno por clase |
| Pertenece a | Cada objeto | La clase |
| Se accede con | `objeto.atributo` | `Clase.atributo` |
| Existe | Cuando se crea el objeto | Desde que se carga la clase |

## Un uso clásico: identificadores automáticos

Un contador estático sirve para dar a cada objeto un número único:

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido a = new Pedido("Teclado");
        Pedido b = new Pedido("Ratón");
        Pedido c = new Pedido("Monitor");

        System.out.println(b.getId() + ": " + b.getArticulo());
        System.out.println(c.getId() + ": " + c.getArticulo());
    }
}

class Pedido {
    private static int siguienteId = 1;   // compartido

    private int id;                        // propio de cada pedido
    private String articulo;

    public Pedido(String articulo) {
        this.articulo = articulo;
        this.id = siguienteId;
        siguienteId++;
    }

    public int getId() {
        return id;
    }

    public String getArticulo() {
        return articulo;
    }
}
```

## Métodos static

Un método **`static`** pertenece a la clase y se llama **sin crear ningún objeto**: `Math.sqrt(9)`, `Integer.parseInt("42")`, `LocalDate.now()`. Son los métodos que escribías en las primeras unidades.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Conversor.aFahrenheit(100));
        System.out.println(Conversor.aCelsius(32));
    }
}

class Conversor {
    static double aFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }

    static double aCelsius(double fahrenheit) {
        return (fahrenheit - 32) * 5 / 9;
    }
}
```

Tiene sentido que un método sea `static` cuando su resultado **solo depende de sus parámetros**, no del estado de ningún objeto.

## Lo que un método static no puede hacer

Un método estático no se ejecuta sobre ningún objeto, así que **no tiene `this`** y **no puede usar atributos ni métodos de instancia** directamente:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Alumno.describir());
    }
}

class Alumno {
    String nombre;

    static String describir() {
        return "Alumno " + nombre;     // ¿el nombre de quién?
    }
}
```

El error, `non-static variable nombre cannot be referenced from a static context`, es de los más frecuentes cuando se empieza. Significa justo eso: estás en un método de clase y pides un dato que solo existe dentro de un objeto. Al revés no hay problema: un método de instancia sí puede usar los miembros estáticos.

Por eso `main`, que es `static`, no podía llamar a tus métodos si no eran también `static`… o si no creabas antes un objeto.

## Constantes de clase

La combinación **`static final`** define una constante compartida: existe una vez y no cambia nunca. Se escribe en mayúsculas con guiones bajos y suele ser `public`, porque al no poder modificarse no hay peligro en mostrarla.

```java-run
public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Teclado", 100);

        System.out.println(p.precioConIva());
        System.out.println(Producto.IVA);
        System.out.println(Math.PI);
    }
}

class Producto {
    public static final double IVA = 0.21;

    private String nombre;
    private double precio;

    public Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public double precioConIva() {
        return precio * (1 + IVA);
    }
}
```

`Math.PI`, `Integer.MAX_VALUE` o `Double.MAX_VALUE` son constantes de este tipo.

## Atributos final de instancia

`final` sin `static` también es útil: un atributo `final` es propio de cada objeto, pero **solo se puede asignar una vez**, en la declaración o en el constructor. Es perfecto para datos que identifican al objeto y no deben cambiar:

```java
class Persona {
    private final String dni;       // se fija al nacer y no cambia
    private String direccion;       // esta sí puede cambiar

    Persona(String dni) {
        this.dni = dni;
    }
}
```

## Clases de utilidad

Una clase con solo métodos y constantes estáticos, como `Math` o `Arrays`, se llama **clase de utilidad**. No tiene sentido crear objetos de ella, y suele impedirse con un constructor privado:

```java
class Geometria {
    public static final double PI = 3.14159265;

    private Geometria() { }           // nadie puede hacer new Geometria()

    public static double areaCirculo(double radio) {
        return PI * radio * radio;
    }
}
```

## ¿Static o no?

Hazte esta pregunta: **¿el dato o la operación cambia de un objeto a otro?**

- El nombre de un alumno → sí cambia → **de instancia**.
- El número total de alumnos → no es de ningún alumno → **`static`**.
- `saludar()`, que usa el nombre → **de instancia**.
- `Alumno.getTotal()` → **`static`**.

> **Ojo:** Java permite escribir `a.total` con un objeto delante, pero es engañoso: parece un dato de `a` y es de toda la clase. Escribe siempre `Alumno.total`.

> **Moka:** Si te descubres poniendo `static` a todo para que el compilador deje de quejarse, para. Lo que el compilador te está diciendo es que te falta un objeto.
