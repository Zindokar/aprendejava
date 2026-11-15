El constructor garantiza que un objeto **nace** bien. Pero si cualquiera puede escribir `cuenta.saldo = -5000;` desde fuera, esa garantía dura muy poco. La **encapsulación** consiste en esconder los atributos y permitir que el estado solo cambie a través de los métodos de la clase, que son los que saben qué cambios tienen sentido.

## El problema de los atributos abiertos

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta("Ada", 100);

        c.saldo = -5000;          // nadie lo impide
        System.out.println(c.saldo);
    }
}

class Cuenta {
    String titular;
    double saldo;

    Cuenta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
}
```

La clase no puede defenderse: su estado se modifica desde cualquier parte del programa, sin pasar por ninguna comprobación.

## private

El modificador **`private`** hace que un miembro solo sea accesible **desde dentro de su propia clase**. Los atributos se declaran casi siempre así:

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta("Ada", 100);
        c.saldo = -5000;
    }
}

class Cuenta {
    private String titular;
    private double saldo;

    Cuenta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
}
```

Ahora no compila: `saldo has private access in Cuenta`. El error ya no ocurre al ejecutar, sino antes: el compilador protege el objeto.

Lo contrario de `private` es **`public`**: accesible desde cualquier sitio. La regla habitual es **atributos `private`, métodos `public`**.

## Getters: consultar

Si los atributos son privados, hace falta alguna forma de consultarlos. Un **getter** es un método público que devuelve el valor de un atributo. Por convenio se llama `get` + el nombre del atributo (`is` + nombre si es `boolean`):

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta("Ada", 100);
        System.out.println(c.getTitular() + ": " + c.getSaldo());
    }
}

class Cuenta {
    private String titular;
    private double saldo;

    public Cuenta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public double getSaldo() {
        return saldo;
    }
}
```

Desde fuera se puede **leer** el saldo, pero no cambiarlo: no hay ningún método que lo permita.

## Setters: modificar con control

Un **setter** es un método público que cambia un atributo. Se llama `set` + nombre, recibe el nuevo valor y no devuelve nada. Su ventaja frente al atributo abierto es que **puede validar**:

```java-run
public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Teclado", 30);

        p.setPrecio(45);
        System.out.println(p.getPrecio());

        p.setPrecio(-10);                 // se ignora
        System.out.println(p.getPrecio());
    }
}

class Producto {
    private String nombre;
    private double precio;

    public Producto(String nombre, double precio) {
        this.nombre = nombre;
        setPrecio(precio);                // el constructor aprovecha la validación
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        if (precio >= 0) {
            this.precio = precio;
        }
    }
}
```

La comprobación está en **un solo sitio**. Sea quien sea el que cambie el precio, pasa por ella.

## No todo necesita getter y setter

Generar un getter y un setter para cada atributo, sin pensar, es casi lo mismo que dejarlos públicos. Decide atributo por atributo:

- **Solo getter**: el dato se puede consultar pero no cambiar (el DNI de una persona, el titular de una cuenta).
- **Ni getter ni setter**: es un detalle interno que a nadie le importa.
- **Métodos con significado** en lugar de setter: una cuenta no tiene `setSaldo`; tiene `ingresar` y `retirar`.

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta("Ada");

        c.ingresar(200);
        System.out.println(c.retirar(50));     // true
        System.out.println(c.retirar(500));    // false: no hay saldo
        System.out.println(c.getSaldo());
    }
}

class Cuenta {
    private String titular;
    private double saldo;

    public Cuenta(String titular) {
        this.titular = titular;
    }

    public double getSaldo() {
        return saldo;
    }

    public void ingresar(double cantidad) {
        if (cantidad > 0) {
            saldo += cantidad;
        }
    }

    public boolean retirar(double cantidad) {
        if (cantidad <= 0 || cantidad > saldo) {
            return false;
        }
        saldo -= cantidad;
        return true;
    }
}
```

Con este diseño es **imposible** que el saldo quede negativo. No depende de que quien use la clase se acuerde de comprobarlo: la clase mantiene sola su propia coherencia. A esa condición que siempre se cumple se le llama **invariante**.

## Métodos privados

`private` también sirve para los métodos. Un método privado es un ayudante interno: lo usan otros métodos de la clase, pero no forma parte de lo que se ofrece al exterior.

```java
class Fecha {
    private int dia, mes, anio;

    public boolean esValida() {
        return mes >= 1 && mes <= 12 && dia >= 1 && dia <= diasDelMes();
    }

    private int diasDelMes() {        // detalle interno
        // ...
        return 31;
    }
}
```

## Interfaz e implementación

Lo público de una clase es su **interfaz**: lo que promete a quien la usa. Lo privado es su **implementación**: cómo lo consigue. La gran ventaja de separarlas es que la implementación **se puede cambiar** sin romper el resto del programa. Si mañana `Cuenta` guarda el saldo en céntimos (un `long`) en vez de en euros, basta con adaptar `getSaldo`, `ingresar` y `retirar`; el código que usa la clase no se entera.

| Modificador | Quién puede acceder |
| --- | --- |
| `private` | Solo la propia clase |
| *(ninguno)* | Las clases del mismo paquete |
| `public` | Cualquier clase |

(Hay un cuarto, `protected`, que verás con la herencia.)

> **Ojo:** `private` protege a nivel de **clase**, no de objeto: un método de `Cuenta` puede leer los atributos privados de **otra** `Cuenta` que reciba como parámetro. Es lo que permite escribir `transferir(Cuenta destino, double cantidad)`.

> **Moka:** Pregúntate siempre qué pasaría si un atributo fuera público y alguien le pusiera el peor valor posible. Si la respuesta es «el objeto dejaría de tener sentido», ese atributo es `private`.
