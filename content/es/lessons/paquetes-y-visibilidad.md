Un programa real tiene decenas o cientos de clases. Dejarlas todas juntas sería como guardar todos los ficheros del ordenador en una sola carpeta. Los **paquetes** las organizan, y los **modificadores de acceso** deciden qué se ve desde fuera de cada paquete. En la UT4 usaste paquetes ajenos con `import`; ahora vas a organizar los tuyos.

## Un fichero por clase

Hasta ahora, en este playground, has escrito todas las clases en un solo fichero. En un proyecto real la norma es otra:

- Cada clase pública va en **su propio fichero**, llamado exactamente como la clase: `Alumno.java`, `Cuenta.java`.
- En un fichero solo puede haber **una** clase `public`.

Por eso las clases que escribías debajo de `Main` no llevaban `public`.

## Declarar un paquete

Un **paquete** agrupa clases relacionadas. Para meter una clase en un paquete, la **primera línea** del fichero es la sentencia `package`:

```java
package tienda.modelo;

public class Producto {
    private String nombre;
    private double precio;
    // ...
}
```

El paquete se corresponde con **carpetas** del disco: `tienda.modelo` es la carpeta `tienda/modelo`, y dentro está `Producto.java`. Un proyecto típico queda así:

```text
src/
└── tienda/
    ├── Main.java                 package tienda;
    ├── modelo/
    │   ├── Producto.java         package tienda.modelo;
    │   └── Cliente.java          package tienda.modelo;
    └── util/
        └── Formato.java          package tienda.util;
```

El nombre completo de la clase incluye su paquete: `tienda.modelo.Producto`. Así pueden convivir dos clases que se llamen igual en paquetes distintos, como `java.util.Date` y `java.sql.Date`.

## Usar clases de otro paquete

Las clases del **mismo paquete** se ven entre sí sin hacer nada. Para usar una de **otro paquete** hay que importarla, igual que hacías con `Scanner`:

```java
package tienda;

import tienda.modelo.Producto;
import tienda.util.Formato;

public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Teclado", 30);
        System.out.println(Formato.euros(p.getPrecio()));
    }
}
```

`import tienda.modelo.*;` importa todas las clases de ese paquete (pero no las de sus subpaquetes).

## Cómo se nombran

- En **minúsculas**, sin espacios ni guiones.
- Las empresas usan su dominio de internet al revés, para que sea único en el mundo: `com.google.gson`, `org.junit.jupiter`, `es.aleprofe.tienda`.
- Los paquetes que empiezan por `java` y `javax` están reservados para la biblioteca de Java.

Es habitual separar por función: `modelo` (las clases de datos), `util` (ayudas), `vista` o `ui` (la interfaz), `datos` o `persistencia` (ficheros y bases de datos).

## Los cuatro niveles de visibilidad

Con los paquetes cobra sentido el nivel de acceso que se obtiene al **no escribir ningún modificador**:

| Modificador | Misma clase | Mismo paquete | Subclases | Cualquier clase |
| --- | --- | --- | --- | --- |
| `private` | Sí | No | No | No |
| *(ninguno)* | Sí | Sí | No | No |
| `protected` | Sí | Sí | Sí | No |
| `public` | Sí | Sí | Sí | Sí |

- El nivel sin modificador se llama **de paquete** (*package-private*): accesible para las clases del mismo paquete e invisible para el resto.
- `protected` lo verás en la unidad de herencia.

También se aplica a las **clases**: una clase `public` se puede usar desde cualquier paquete; una clase sin modificador, solo dentro del suyo.

```java
package tienda.modelo;

public class Pedido {             // visible para todos
    private int id;               // solo Pedido
    double descuento;             // solo el paquete tienda.modelo
    public double total() {       // todos
        return 0;
    }
}

class CalculadoraImpuestos {      // solo el paquete tienda.modelo
    // ...
}
```

Desde `tienda.Main`, `pedido.total()` funciona, pero `pedido.descuento` y `new CalculadoraImpuestos()` no compilan.

## Probarlo en el playground

Aquí todo va en un fichero, y todas las clases de un fichero están en el mismo paquete. Aun así se ve la diferencia entre `private` y los demás niveles:

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido p = new Pedido();

        p.descuento = 0.1;                // sin modificador: mismo paquete, permitido
        System.out.println(p.total());    // public: permitido
        System.out.println(p.id);         // private: no compila
    }
}

class Pedido {
    private int id = 7;
    double descuento;

    public double total() {
        return 100 * (1 - descuento);
    }
}
```

Borra la última línea del `main` y verás que lo demás funciona. Si `Main` estuviera en otro paquete, tampoco compilaría `p.descuento`.

## Qué visibilidad elegir

La regla es dar **el mínimo acceso que funcione**:

1. Empieza por `private`.
2. Abre a `public` solo lo que forma parte de lo que la clase ofrece a los demás.
3. Deja sin modificador las clases y métodos auxiliares que solo usa su propio paquete.

Cuanto menos se ve desde fuera, más libertad tienes para cambiar el interior sin romper nada. Es la misma idea de la encapsulación, aplicada ahora a grupos de clases.

## Importar miembros estáticos

`import static` permite usar métodos y constantes estáticos sin escribir el nombre de la clase:

```java-run
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {
    public static void main(String[] args) {
        System.out.println(sqrt(16));
        System.out.println(PI);
    }
}
```

Úsalo con moderación: si abusas, deja de estar claro de dónde viene cada nombre.

## Compilar y ejecutar con paquetes

Desde la terminal, situado en la carpeta `src`, el nombre de la clase principal se escribe completo, con su paquete:

```text
javac tienda/Main.java
java tienda.Main
```

En la práctica, de esto se encarga el entorno de desarrollo: al crear una clase te pregunta en qué paquete va, crea las carpetas y escribe la línea `package` por ti.

> **Ojo:** La línea `package` debe coincidir con la carpeta en la que está el fichero. Si mueves el fichero a mano y no cambias la línea, el programa deja de compilar. Mueve las clases desde el entorno de desarrollo, que actualiza también los `import`.

> **Moka:** Un buen nombre de paquete dice qué hay dentro antes de abrirlo. Si no sabes cómo llamar a un paquete, quizá estás mezclando en él cosas que no tienen que ver.
