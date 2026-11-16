Las clases no viven aisladas: un alumno se matricula en un ciclo, un pedido tiene líneas, un coche tiene un motor. Las **relaciones** son la parte más importante de un diagrama de clases, porque muestran cómo colaboran los objetos. En esta lección verás las relaciones de **asociación**, y sus formas más fuertes, la **agregación** y la **composición**.

## Asociación

Una **asociación** indica que los objetos de una clase están **conectados** con los de otra y pueden comunicarse. Se dibuja como una línea entre las dos clases:

```text
┌──────────┐  1     imparte     0..*  ┌──────────┐
│ Profesor │──────────────────────────│  Módulo  │
└──────────┘                          └──────────┘
```

Una asociación puede llevar:

- Un **nombre** (un verbo: *imparte*), a veces con una flecha que indica el sentido de lectura.
- **Multiplicidades** en cada extremo: cuántos objetos de esa clase se relacionan con **uno** de la otra. Aquí: un profesor imparte de cero a muchos módulos, y cada módulo lo imparte un profesor.
- **Roles**: el papel de cada clase en la relación (`tutor`, `alumnos`).

Se lee así: «un `Profesor` imparte `0..*` módulos; un `Módulo` es impartido por `1` profesor».

### Navegabilidad

Una flecha en un extremo indica que la relación se puede **recorrer en ese sentido**: desde un objeto se puede llegar al otro.

```text
┌──────────┐                   ┌───────────┐
│  Pedido  │──────────────────►│  Cliente  │      el pedido conoce a su cliente,
└──────────┘ 0..*            1 └───────────┘      el cliente no conoce sus pedidos
```

En Java, la navegabilidad es un **atributo**: `Pedido` tiene un atributo `Cliente cliente`. Si la asociación es bidireccional, cada clase tiene un atributo de la otra.

### De la asociación al código

La multiplicidad del extremo navegable decide el tipo del atributo:

| Multiplicidad | Atributo en Java |
| --- | --- |
| `1` | `private Cliente cliente;` (obligatorio: se suele pedir en el constructor) |
| `0..1` | `private Cliente cliente;` (puede ser `null`) |
| `0..*` o `1..*` | `private List<Modulo> modulos = new ArrayList<>();` |

### Asociación reflexiva

Una clase puede asociarse **consigo misma**: un `Empleado` tiene un `jefe` que también es un `Empleado`; un `Tema` de un foro tiene `respuestas` que son temas.

## Agregación

La **agregación** es una asociación de tipo **todo-parte** débil: el todo **contiene** partes, pero las partes **pueden existir por su cuenta** y pueden pertenecer a varios todos. Se dibuja con un **rombo blanco** en el lado del todo:

```text
┌──────────┐ 1          0..* ┌──────────┐
│  Equipo  │◇────────────────│ Jugador  │
└──────────┘                 └──────────┘
```

Un jugador existe aunque el equipo desaparezca, y puede cambiar de equipo.

## Composición

La **composición** es una relación todo-parte **fuerte**: las partes **no tienen sentido sin el todo**, pertenecen a un solo todo y **se crean y destruyen con él**. Se dibuja con un **rombo negro**:

```text
┌──────────┐ 1          1..* ┌──────────────┐
│ Factura  │◆────────────────│ LineaFactura │
└──────────┘                 └──────────────┘
```

Si se borra la factura, sus líneas desaparecen con ella; una línea no puede pasar a otra factura.

## Comparación

| | Asociación | Agregación ◇ | Composición ◆ |
| --- | --- | --- | --- |
| Relación | «usa», «conoce» | «tiene» (débil) | «está formado por» (fuerte) |
| ¿La parte vive sin el todo? | Sí | Sí | **No** |
| ¿Puede compartirse? | Sí | Sí | **No**: un solo todo |
| Multiplicidad del todo | Cualquiera | Cualquiera | `1` (o `0..1`) |
| En Java | Atributo que se recibe | Atributo que se recibe de fuera | La parte se **crea dentro** del todo |
| Ejemplo | Profesor — Módulo | Equipo ◇ Jugador | Factura ◆ LineaFactura |

En código, la diferencia está en **quién crea la parte** (lo viste en la lección de composición de la UT6 de Programación):

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Agregación: los jugadores existen fuera del equipo y se le pasan
        Jugador ada = new Jugador("Ada");
        Equipo equipo = new Equipo("Los Compiladores");
        equipo.fichar(ada);

        // Composición: las líneas las crea la propia factura
        Factura f = new Factura("F-001");
        f.anadirLinea("Teclado", 2, 30);
        f.anadirLinea("Ratón", 1, 15);

        System.out.println(equipo.getNombre() + ": " + equipo.getJugadores());
        System.out.println(f.getNumero() + ": " + f.total() + " €");
    }
}

class Jugador {
    private final String nombre;
    Jugador(String nombre) { this.nombre = nombre; }
    @Override public String toString() { return nombre; }
}

class Equipo {                                       // Equipo ◇── Jugador
    private final String nombre;
    private final List<Jugador> jugadores = new ArrayList<>();
    Equipo(String nombre) { this.nombre = nombre; }
    void fichar(Jugador j) { jugadores.add(j); }    // la parte viene de fuera
    String getNombre() { return nombre; }
    List<Jugador> getJugadores() { return jugadores; }
}

class Factura {                                      // Factura ◆── LineaFactura
    private final String numero;
    private final List<LineaFactura> lineas = new ArrayList<>();
    Factura(String numero) { this.numero = numero; }
    void anadirLinea(String producto, int unidades, double precio) {
        lineas.add(new LineaFactura(producto, unidades, precio));   // la parte se crea dentro
    }
    double total() {
        return lineas.stream().mapToDouble(LineaFactura::importe).sum();
    }
    String getNumero() { return numero; }
}

class LineaFactura {
    private final String producto;
    private final int unidades;
    private final double precio;
    LineaFactura(String producto, int unidades, double precio) {
        this.producto = producto;
        this.unidades = unidades;
        this.precio = precio;
    }
    double importe() { return unidades * precio; }
}
```

## Clase de asociación

A veces la propia relación tiene datos. La **nota** no es del alumno ni del módulo: es del alumno **en** ese módulo. Se modela con una **clase de asociación**, unida a la línea de la asociación con una línea discontinua:

```text
┌──────────┐ 0..*        0..* ┌──────────┐
│  Alumno  │──────────────────│  Módulo  │
└──────────┘        ┆         └──────────┘
              ┌─────┴──────┐
              │ Matrícula  │
              ├────────────┤
              │ - nota     │
              │ - convoc.  │
              └────────────┘
```

En Java se implementa como una clase normal, `Matricula`, con referencias al alumno y al módulo, y sus propios atributos.

> **Ojo:** No abuses de la composición. Si dudas de si la parte puede vivir sin el todo, probablemente es una agregación o una simple asociación.

> **Moka:** Lee cada relación en voz alta en los dos sentidos, con sus multiplicidades. Si alguna frase suena rara («un módulo es impartido por cero profesores»), el diagrama tiene un error.
