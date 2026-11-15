Además de `class`, Java ofrece dos formas especializadas de definir tipos, que ahorran mucho código en dos situaciones muy comunes: cuando un dato solo puede tomar **unos pocos valores fijos** (un `enum`) y cuando una clase solo sirve para **agrupar datos** que no cambian (un `record`).

## El problema de los valores sueltos

¿Cómo se guarda el estado de un pedido? Con lo visto hasta ahora, con un `String` o un `int`:

```java
String estado = "enviado";
// ...
if (estado.equals("Enviado")) { ... }     // nunca se cumple: la E mayúscula
```

Nada impide escribir `"envaido"`, `"ENVIADO"` o `"patata"`. El compilador no puede ayudar, porque para él cualquier texto es válido.

## Enumerados

Un **`enum`** define un tipo cuyos únicos valores posibles son los de una lista cerrada:

```java-run
public class Main {
    public static void main(String[] args) {
        Estado e = Estado.ENVIADO;

        System.out.println(e);
        System.out.println(e == Estado.ENVIADO);
        System.out.println(e == Estado.ENTREGADO);
    }
}

enum Estado {
    PENDIENTE, ENVIADO, ENTREGADO, CANCELADO
}
```

Una variable de tipo `Estado` solo puede valer uno de esos cuatro valores (o `null`). Si escribes `Estado.ENVAIDO`, el programa no compila: el error se detecta antes de ejecutar.

- Los valores son **constantes**: se escriben en mayúsculas.
- Se comparan con **`==`**, sin miedo: de cada valor existe un único objeto.
- Al imprimirlos sale su nombre.

## Enumerados y switch

`enum` y `switch` encajan perfectamente. Dentro de los `case` se escribe el valor sin el nombre del tipo:

```java-run
public class Main {
    public static void main(String[] args) {
        Semaforo luz = Semaforo.AMBAR;

        String orden = switch (luz) {
            case VERDE -> "Pasa";
            case AMBAR -> "Frena";
            case ROJO -> "Para";
        };
        System.out.println(orden);
    }
}

enum Semaforo {
    VERDE, AMBAR, ROJO
}
```

Como el `switch` cubre todos los valores, no hace falta `default`. Y si algún día se añade un color nuevo al `enum`, el compilador avisará de que este `switch` está incompleto.

## Métodos que trae todo enum

```java-run
public class Main {
    public static void main(String[] args) {
        // values(): un array con todos los valores, en orden
        for (Dia d : Dia.values()) {
            System.out.println(d.ordinal() + " " + d.name());
        }

        // valueOf(): de texto a valor del enum
        Dia elegido = Dia.valueOf("MIERCOLES");
        System.out.println(elegido);
    }
}

enum Dia {
    LUNES, MARTES, MIERCOLES, JUEVES, VIERNES
}
```

| Método | Qué hace |
| --- | --- |
| `Dia.values()` | Array con todos los valores |
| `Dia.valueOf("LUNES")` | El valor con ese nombre exacto (si no existe, lanza `IllegalArgumentException`) |
| `d.name()` | Su nombre, como `String` |
| `d.ordinal()` | Su posición en la lista, empezando en 0 |
| `d.compareTo(otro)` | Compara posiciones |

`valueOf` es la forma de convertir en `enum` un texto leído por teclado; combínalo con `toUpperCase()` para aceptar minúsculas.

## Enumerados con datos

Un `enum` es una clase: puede tener atributos, constructor y métodos. Cada valor pasa sus datos entre paréntesis:

```java-run
public class Main {
    public static void main(String[] args) {
        Talla t = Talla.L;
        System.out.println(t + ": " + t.getCentimetros() + " cm");

        for (Talla talla : Talla.values()) {
            if (talla.esGrande()) {
                System.out.println(talla);
            }
        }
    }
}

enum Talla {
    S(46), M(50), L(54), XL(58);        // ; antes de los atributos

    private final int centimetros;

    Talla(int centimetros) {             // el constructor es privado siempre
        this.centimetros = centimetros;
    }

    public int getCentimetros() {
        return centimetros;
    }

    public boolean esGrande() {
        return centimetros >= 54;
    }
}
```

No se puede hacer `new Talla(...)`: los únicos objetos que existen son los de la lista.

## Un enum como atributo

Lo habitual es que el `enum` sea el tipo de un atributo de otra clase:

```java
class Pedido {
    private String articulo;
    private Estado estado = Estado.PENDIENTE;

    public void enviar() {
        if (estado == Estado.PENDIENTE) {
            estado = Estado.ENVIADO;
        }
    }
}
```

## Records

Muchas clases solo existen para transportar datos: un punto, un rango de fechas, una línea de un fichero. Escribirlas a mano obliga a repetir siempre lo mismo: atributos privados, constructor, getters, `toString`, `equals` y `hashCode`. Un **`record`** lo genera todo a partir de una sola línea:

```java-run
public class Main {
    public static void main(String[] args) {
        Punto a = new Punto(3, 7);
        Punto b = new Punto(3, 7);

        System.out.println(a.x() + ", " + a.y());   // accesores
        System.out.println(a);                       // toString
        System.out.println(a.equals(b));             // equals por contenido
    }
}

record Punto(int x, int y) { }
```

Con `record Punto(int x, int y) { }`, el compilador crea:

- Dos atributos `private final`: `x` e `y`.
- Un constructor con los dos parámetros.
- Un método de consulta por atributo, **con el mismo nombre**: `x()` e `y()` (no `getX()`).
- `toString`, `equals` y `hashCode` basados en todos los atributos.

## Los records son inmutables

Los atributos de un record son `final`: **no hay setters** ni forma de cambiarlos. Para «modificar» un record se crea otro nuevo:

```java-run
public class Main {
    public static void main(String[] args) {
        Punto p = new Punto(3, 7);
        Punto movido = p.desplazar(2, -1);

        System.out.println(p);
        System.out.println(movido);
        System.out.println(movido.distanciaAlOrigen());
    }
}

record Punto(int x, int y) {

    Punto desplazar(int dx, int dy) {
        return new Punto(x + dx, y + dy);     // un punto nuevo
    }

    double distanciaAlOrigen() {
        return Math.sqrt(x * x + y * y);
    }
}
```

Un record puede tener métodos propios, como ves. También puede validar sus datos con un **constructor compacto**, que se escribe sin paréntesis ni asignaciones:

```java
record Nota(String alumno, double valor) {
    Nota {
        if (valor < 0 || valor > 10) {
            throw new IllegalArgumentException("Nota fuera de rango");
        }
    }
}
```

## ¿Clase, enum o record?

| Necesitas… | Usa |
| --- | --- |
| Un conjunto cerrado de valores (días, estados, palos de la baraja) | `enum` |
| Agrupar datos que no cambian (un punto, una coordenada, un resultado) | `record` |
| Un objeto con estado que cambia y reglas propias (una cuenta, un carrito) | `class` |

> **Ojo:** No guardes en ningún sitio el `ordinal()` de un enum para reconstruirlo después: si alguien inserta un valor nuevo en mitad de la lista, todos los números cambian. Guarda el nombre.

> **Moka:** Cada vez que vayas a escribir `String tipo` o `int estado` con dos o tres valores posibles, piensa en un `enum`. Los errores de tecleo pasan a ser errores de compilación.
