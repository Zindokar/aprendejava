En la práctica, muchas veces el código existe y el diagrama no: heredas un proyecto sin documentación, te incorporas a un equipo, o el diagrama original quedó obsoleto hace años. La **ingeniería inversa** recorre el camino contrario al de la lección anterior: **obtener el diagrama a partir del código**, para entender cómo está organizado un sistema.

## Qué es la ingeniería inversa

La **ingeniería inversa** (*reverse engineering*) consiste en analizar un sistema existente para identificar sus componentes y sus relaciones, y representarlo con un nivel de abstracción mayor. En el caso del diagrama de clases, se trata de leer el código y dibujar sus clases, atributos, métodos y relaciones.

Sirve para:

- **Entender** un sistema desconocido antes de modificarlo.
- **Documentar** un sistema que no tiene documentación.
- **Comprobar** que el código sigue el diseño previsto.
- **Detectar problemas de diseño**: dependencias circulares, clases con demasiadas relaciones, jerarquías demasiado profundas.

## Reglas de traducción del código al diagrama

Son las de la lección anterior, en sentido contrario:

| En el código | En el diagrama |
| --- | --- |
| `private int x;` | `- x : int` |
| `public static int contar()` | `+ contar() : int` subrayado |
| `abstract class` / método `abstract` | Nombre en cursiva |
| `class B extends A` | Generalización: `A <\|-- B` |
| `class C implements I` | Realización: `I <\|.. C` |
| Atributo cuyo tipo es otra clase del sistema | Asociación navegable hacia esa clase, multiplicidad `1` o `0..1` |
| Atributo `List<Otra>`, `Set<Otra>`, `Otra[]` | Asociación con multiplicidad `*` |
| La clase hace `new` de sus partes y no las comparte | Composición |
| Parámetro o variable local de otra clase | Dependencia |

Hay decisiones que el código **no** dice explícitamente y que hay que deducir: si una relación es agregación o composición, la multiplicidad mínima (¿puede el atributo ser `null`?), o el nombre de la asociación.

## Herramientas

Hacerlo a mano es útil con pocas clases, pero en un proyecto real se usan herramientas:

- **IntelliJ IDEA Ultimate**: *Diagrams → Show Diagram* sobre un paquete genera el diagrama de clases.
- **Eclipse** con plugins como ObjectAid.
- **StarUML, Visual Paradigm, Modelio**: importan el código fuente y crean el modelo.
- **Generadores de PlantUML** a partir del código, que se pueden ejecutar en la integración continua para mantener la documentación siempre al día.

Una herramienta automática dibuja **todo**, y el resultado suele ser ilegible. El trabajo del analista es **filtrar**: elegir las clases importantes, ocultar getters y setters, agrupar por paquetes y quedarse con lo que responde a la pregunta que se quiere contestar.

## Introspección: el código que se describe a sí mismo

Java permite que un programa examine sus propias clases mientras se ejecuta, mediante la **reflexión** (`java.lang.reflect`). Es exactamente lo que usan las herramientas de ingeniería inversa que trabajan con los `.class`, y también lo que usa JUnit para encontrar los métodos `@Test`:

```java-run
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;

public class Main {
    public static void main(String[] args) {
        describir(Cuenta.class);
    }

    static void describir(Class<?> c) {
        System.out.println(c.getSimpleName() + (c.getSuperclass() != Object.class ? " extends " + c.getSuperclass().getSimpleName() : ""));
        for (Field f : c.getDeclaredFields()) {
            System.out.println("  " + simbolo(f.getModifiers()) + " " + f.getName() + " : " + f.getType().getSimpleName());
        }
        for (Method m : c.getDeclaredMethods()) {
            System.out.println("  " + simbolo(m.getModifiers()) + " " + m.getName() + "() : " + m.getReturnType().getSimpleName());
        }
    }

    static String simbolo(int modificadores) {
        if (Modifier.isPublic(modificadores)) return "+";
        if (Modifier.isPrivate(modificadores)) return "-";
        if (Modifier.isProtected(modificadores)) return "#";
        return "~";
    }
}

class Producto {
    protected String nombre;
}

class Cuenta extends Producto {
    private double saldo;
    private final String iban = "ES00";

    public double getSaldo() {
        return saldo;
    }

    void bloquear() { }
}
```

(El orden en que la reflexión devuelve los atributos y métodos no está garantizado.)

## Un ejemplo de ingeniería inversa

Dado este código:

```java
public abstract class Vehiculo {
    private String matricula;
    public abstract double impuesto();
}

public class Coche extends Vehiculo implements Comparable<Coche> {
    private int plazas;
    private Motor motor = new Motor();
    private List<Revision> revisiones = new ArrayList<>();
    public double impuesto() { ... }
    public int compareTo(Coche otro) { ... }
}

public class Taller {
    public void reparar(Coche coche) { ... }
}
```

El diagrama es:

```plantuml codigo
@startuml
abstract class Vehiculo {
  - matricula : String
  + {abstract} impuesto() : double
}
class Coche {
  - plazas : int
  + impuesto() : double
  + compareTo(otro : Coche) : int
}
interface "Comparable<Coche>" as Comparable
Vehiculo <|-- Coche
Comparable <|.. Coche
Coche *-- "1" Motor
Coche --> "0..*" Revision
Taller ..> Coche : usa
@enduml
```

- `Motor` se crea dentro de `Coche`: composición.
- `revisiones` es una lista: asociación con multiplicidad `0..*`. (¿Agregación? El código no lo aclara: depende de si las revisiones existen sin el coche.)
- `Taller` recibe un `Coche` como parámetro: dependencia.

> **Ojo:** Un diagrama obtenido por ingeniería inversa refleja el código **tal como es**, no como debería ser. Si el diseño es malo, el diagrama lo mostrará con toda claridad, y eso es precisamente una de sus utilidades.

> **Moka:** Cuando llegues a un proyecto nuevo, dibuja primero las cinco o seis clases más importantes y cómo se relacionan. Entenderás el sistema mucho antes que leyendo fichero por fichero.
