El nombre de una clase dice qué es; sus atributos y operaciones dicen qué sabe y qué sabe hacer. UML tiene una sintaxis precisa para escribirlos, con la **visibilidad**, el **tipo**, la **multiplicidad** y otros detalles, que se corresponde casi uno a uno con el código Java.

## Atributos

La sintaxis completa de un atributo es:

```text
visibilidad nombre : tipo [multiplicidad] = valorInicial {propiedades}
```

| UML | Java |
| --- | --- |
| `- nombre : String` | `private String nombre;` |
| `- notas : double[0..*]` | `private double[] notas;` (o una lista) |
| `+ MAX_ALUMNOS : int = 30 {readOnly}` (subrayado) | `public static final int MAX_ALUMNOS = 30;` |
| `# saldo : double = 0` | `protected double saldo = 0;` |
| `- / edad : int` | Atributo **derivado**: se calcula a partir de otros (la fecha de nacimiento) |

Solo el nombre es obligatorio; el resto se añade según el nivel de detalle.

## Visibilidad

| Símbolo UML | Visibilidad | Java |
| --- | --- | --- |
| `+` | Pública | `public` |
| `-` | Privada | `private` |
| `#` | Protegida | `protected` |
| `~` | De paquete | sin modificador |

La regla de diseño es la misma de la UT6 de Programación: atributos privados (`-`) y operaciones públicas (`+`) salvo que haya un motivo.

## Operaciones

```text
visibilidad nombre(parámetro : tipo, ...) : tipoRetorno {propiedades}
```

| UML | Java |
| --- | --- |
| `+ getSaldo() : double` | `public double getSaldo()` |
| `+ ingresar(cantidad : double)` | `public void ingresar(double cantidad)` (sin tipo = `void`) |
| `+ transferir(destino : Cuenta, cantidad : double) : boolean` | `public boolean transferir(Cuenta destino, double cantidad)` |
| `+ Cuenta(titular : String)` | Constructor |
| `+ getTotal() : int` (subrayado) | `public static int getTotal()` |
| *`+ area() : double`* (cursiva) | `public abstract double area()` |

Los parámetros pueden llevar una dirección (`in`, `out`, `inout`), aunque en Java todos son de entrada.

## Multiplicidad

La **multiplicidad** indica cuántos valores puede tener un atributo (o, como verás en la próxima lección, cuántos objetos participan en una relación):

| Multiplicidad | Significado |
| --- | --- |
| `1` | Exactamente uno (por defecto) |
| `0..1` | Cero o uno (opcional) |
| `*` o `0..*` | Cualquier número, incluido ninguno |
| `1..*` | Al menos uno |
| `2..5` | Entre dos y cinco |

En Java, una multiplicidad mayor que uno se implementa con un **array** o, mejor, con una **colección** (`List`, `Set`).

## Un ejemplo completo

```text
┌────────────────────────────────────────────┐
│                  Alumno                    │
├────────────────────────────────────────────┤
│ - dni : String {readOnly}                  │
│ - nombre : String                          │
│ - notas : double [0..*]                    │
│ - totalAlumnos : int = 0          (static) │
├────────────────────────────────────────────┤
│ + Alumno(dni : String, nombre : String)    │
│ + getNombre() : String                     │
│ + anadirNota(nota : double)                │
│ + media() : double                         │
│ + getTotalAlumnos() : int         (static) │
└────────────────────────────────────────────┘
```

Que en Java es:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("111A", "Ada");
        a.anadirNota(8);
        a.anadirNota(9.5);
        new Alumno("222B", "Alan");

        System.out.println(a.getNombre() + ": " + a.media());
        System.out.println("Alumnos: " + Alumno.getTotalAlumnos());
    }
}

class Alumno {
    private final String dni;                           // {readOnly} → final
    private String nombre;
    private List<Double> notas = new ArrayList<>();     // [0..*] → colección
    private static int totalAlumnos = 0;                // subrayado → static

    public Alumno(String dni, String nombre) {
        this.dni = dni;
        this.nombre = nombre;
        totalAlumnos++;
    }

    public String getNombre() {
        return nombre;
    }

    public void anadirNota(double nota) {               // sin tipo de retorno → void
        notas.add(nota);
    }

    public double media() {
        return notas.stream().mapToDouble(Double::doubleValue).average().orElse(0);
    }

    public static int getTotalAlumnos() {
        return totalAlumnos;
    }
}
```

## Nivel de detalle

No hace falta poner todo en todos los diagramas:

- En un diagrama de **análisis** (para entender el problema con el cliente): clases, atributos principales sin tipos y relaciones.
- En un diagrama de **diseño** (para programar): visibilidades, tipos, parámetros, multiplicidades.
- Los getters y setters triviales se suelen **omitir** para no saturar el diagrama: se sobreentienden.

> **Ojo:** En UML el tipo va **detrás** del nombre (`saldo : double`) y en Java **delante** (`double saldo`). Es el error más habitual al pasar de uno a otro.

> **Moka:** La visibilidad en el diagrama no es un detalle estético: es una decisión de diseño. Cada `+` es una promesa que la clase tendrá que mantener.
