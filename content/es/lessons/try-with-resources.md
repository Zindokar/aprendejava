Muchos objetos ocupan **recursos** del sistema que hay que devolver al terminar: un fichero abierto, una conexión a una base de datos, un `Scanner` sobre un flujo de datos. Si no se cierran, el programa los va acumulando hasta que el sistema se queda sin ellos. Cerrar bien, incluso cuando algo falla, es más difícil de lo que parece, y para eso existe **try-with-resources**.

## El problema de cerrar

Un recurso se abre, se usa y se cierra con `close()`. Lo ingenuo sería esto:

```java
Recurso r = new Recurso();
r.usar();         // si esto lanza una excepción...
r.close();        // ...esto no se ejecuta nunca
```

Si `usar()` falla, `close()` no llega a ejecutarse y el recurso queda abierto. La solución clásica era `finally`:

```java
Recurso r = null;
try {
    r = new Recurso();
    r.usar();
} finally {
    if (r != null) {
        r.close();
    }
}
```

Funciona, pero es largo, fácil de escribir mal y se complica mucho cuando hay dos o tres recursos.

## try-with-resources

Desde Java 7, los recursos se declaran **entre paréntesis** justo después de `try`. Java los cierra **automáticamente** al salir del bloque, haya excepción o no:

```java-run
public class Main {
    public static void main(String[] args) {
        try (Conexion c = new Conexion("servidor-1")) {
            c.enviar("Hola");
            c.enviar("Adiós");
        }
        System.out.println("Fin del programa");
    }
}

class Conexion implements AutoCloseable {
    private String nombre;

    Conexion(String nombre) {
        this.nombre = nombre;
        System.out.println("Abriendo " + nombre);
    }

    void enviar(String mensaje) {
        System.out.println("  " + nombre + " <- " + mensaje);
    }

    @Override
    public void close() {
        System.out.println("Cerrando " + nombre);
    }
}
```

No hay ninguna llamada a `close()` en el `main`, y sin embargo se ejecuta. El recurso solo existe dentro del bloque: fuera, la variable `c` ya no se puede usar.

## AutoCloseable

Para poder usarse en un try-with-resources, la clase debe implementar la interfaz **`AutoCloseable`** (o su subinterfaz `Closeable`), que tiene un único método: `close()`. Todos los recursos de la biblioteca de Java la implementan: `Scanner`, los lectores y escritores de ficheros, las conexiones JDBC…

## Se cierra aunque haya excepción

La gran ventaja: si algo falla dentro del bloque, el recurso **se cierra antes** de que la excepción llegue al `catch`:

```java-run
public class Main {
    public static void main(String[] args) {
        try (Conexion c = new Conexion("servidor-2")) {
            c.enviar("Primer mensaje");
            c.enviar(null);                   // provoca una excepción
            c.enviar("Nunca llega");
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class Conexion implements AutoCloseable {
    private String nombre;

    Conexion(String nombre) {
        this.nombre = nombre;
        System.out.println("Abriendo " + nombre);
    }

    void enviar(String mensaje) {
        if (mensaje == null) {
            throw new IllegalArgumentException("mensaje vacío");
        }
        System.out.println("  " + nombre + " <- " + mensaje);
    }

    @Override
    public void close() {
        System.out.println("Cerrando " + nombre);
    }
}
```

Observa el orden de la salida: primero `Cerrando`, después `Error`. Cuando se ejecuta el `catch`, el recurso ya está cerrado.

## Varios recursos

Se pueden declarar varios, separados por `;`. Se cierran **en orden inverso** al de apertura: el último en abrirse es el primero en cerrarse, porque puede depender de los anteriores.

```java-run
public class Main {
    public static void main(String[] args) {
        try (Conexion a = new Conexion("base de datos");
             Conexion b = new Conexion("registro")) {
            a.enviar("consulta");
            b.enviar("consulta hecha");
        }
    }
}

class Conexion implements AutoCloseable {
    private String nombre;

    Conexion(String nombre) {
        this.nombre = nombre;
        System.out.println("Abriendo " + nombre);
    }

    void enviar(String mensaje) {
        System.out.println("  " + nombre + " <- " + mensaje);
    }

    @Override
    public void close() {
        System.out.println("Cerrando " + nombre);
    }
}
```

## Con un Scanner

`Scanner` es un recurso. Aquí lee de un texto en lugar del teclado, y try-with-resources lo cierra al terminar:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String datos = "Ada 9\nAlan 7\nGrace 10";
        int suma = 0;

        try (Scanner sc = new Scanner(datos)) {
            while (sc.hasNext()) {
                String nombre = sc.next();
                int nota = sc.nextInt();
                System.out.println(nombre + ": " + nota);
                suma += nota;
            }
        }
        System.out.println("Total: " + suma);
    }
}
```

Es exactamente el esquema que usarás en la unidad de ficheros, cambiando el texto por un fichero del disco.

> **Ojo:** No cierres un `Scanner` que lee de `System.in` si después vas a volver a leer del teclado: al cerrarlo se cierra también la entrada estándar, y ya no se puede reabrir. Los `Scanner` sobre ficheros o textos, en cambio, ciérralos siempre.

## Cuándo usarlo

**Siempre** que trabajes con algo que tenga un método `close()`. Es más corto, más claro y más seguro que `finally`. Si `close()` lanza una excepción checked (como ocurre con los ficheros, que lanzan `IOException`), habrá que capturarla o declararla igual que cualquier otra.

| | `try-finally` | `try-with-resources` |
| --- | --- | --- |
| Cerrar | A mano en `finally` | Automático |
| Con varios recursos | Muy enrevesado | Separados por `;` |
| Si cerrar también falla | Se pierde la excepción original | Se conserva la original |
| Requisito | Ninguno | El recurso implementa `AutoCloseable` |

> **Moka:** Abre lo más tarde posible, cierra lo antes posible. Y si puedes, deja que sea Java quien cierre.
