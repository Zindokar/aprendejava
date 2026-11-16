Un diagrama de clases de diseño contiene casi toda la información necesaria para escribir el esqueleto del código: clases, atributos con su tipo y visibilidad, cabeceras de los métodos, herencias y relaciones. Pasar del diagrama al código se llama **ingeniería directa** (*forward engineering*), y puede hacerse a mano o con herramientas que lo **generan** automáticamente.

## Reglas de traducción

| En el diagrama | En Java |
| --- | --- |
| Clase | `class Nombre { }` en su propio fichero `Nombre.java` |
| Clase abstracta (cursiva) | `abstract class` |
| «interface» | `interface` |
| «enumeration» | `enum` |
| Atributo `- x : int` | `private int x;` |
| Atributo `{readOnly}` | `final` |
| Miembro subrayado | `static` |
| Operación `+ f(a : int) : double` | `public double f(int a) { ... }` |
| Operación en cursiva | `abstract` (sin cuerpo) |
| Generalización `A <\|-- B` | `class B extends A` |
| Realización `I <\|.. C` | `class C implements I` |
| Asociación navegable con multiplicidad `1` o `0..1` | Atributo del tipo de la otra clase |
| Asociación navegable con multiplicidad `*` | Atributo `List<Otra>` (o `Set`) |
| Composición | La clase crea sus partes (`new` dentro) |
| Agregación | La clase recibe sus partes (por constructor o método) |
| Dependencia | Parámetro o variable local, sin atributo |
| Paquete | `package` y carpeta |

## Un ejemplo completo

```plantuml codigo
@startuml
enum Estado {
  PENDIENTE
  ENVIADO
  ENTREGADO
}

class Cliente {
  - nombre : String
  + Cliente(nombre : String)
  + getNombre() : String
}

class Pedido {
  - {static} siguiente : int = 1
  - numero : int {readOnly}
  - estado : Estado
  + Pedido(cliente : Cliente)
  + anadir(producto : String, precio : double)
  + enviar()
  + total() : double
}

class Linea {
  - producto : String
  - precio : double
}

Pedido "0..*" --> "1" Cliente
Pedido "1" *-- "1..*" Linea
Pedido --> "1" Estado
@enduml
```

Aplicando las reglas, el esqueleto es:

```java
enum Estado { PENDIENTE, ENVIADO, ENTREGADO }

public class Pedido {
    private static int siguiente = 1;
    private final int numero;
    private Estado estado;
    private Cliente cliente;                        // asociación 1 → atributo
    private List<Linea> lineas = new ArrayList<>(); // composición 1..* → lista, se crean dentro

    public Pedido(Cliente cliente) { }
    public void anadir(String producto, double precio) { }
    public void enviar() { }
    public double total() { return 0; }
}
```

El diagrama da la **estructura**; el **cuerpo** de los métodos lo escribe el programador a partir de los requisitos (o de los diagramas de comportamiento de la próxima unidad).

## Generación automática

Las herramientas de modelado (StarUML, Visual Paradigm, Modelio, Enterprise Architect) pueden **generar el código** a partir del diagrama: crean un fichero por clase con los atributos, las cabeceras de los métodos (vacíos o con un `TODO`), las herencias y los atributos de las asociaciones.

Ventajas:

- Ahorra el trabajo repetitivo y evita errores de transcripción.
- Garantiza que el código empieza siendo fiel al diseño.

Limitaciones:

- Solo genera el esqueleto: la lógica hay que escribirla.
- Si después se cambia el código a mano, el diagrama queda **desactualizado**. Algunas herramientas permiten la **ingeniería de ida y vuelta** (*round-trip*): regenerar el código sin perder lo escrito y actualizar el diagrama con los cambios del código.

## Desarrollo dirigido por modelos

Llevando la idea al extremo, el **desarrollo dirigido por modelos** (MDD, *Model-Driven Development*) propone que el modelo sea el producto principal y el código se genere casi por completo a partir de él. Se usa en algunos dominios (sistemas embebidos, aplicaciones de gestión muy estandarizadas), pero en la mayoría de proyectos el diagrama es una herramienta de diseño y comunicación, y el código se escribe a mano.

> **Ojo:** Un diagrama de diseño dice **qué** clases hay y **qué** métodos tienen, pero no **cómo** funcionan. Generar el código no es programar: es preparar el terreno para programar.

> **Moka:** Practica la traducción en las dos direcciones hasta que sea automática: al leer un diagrama, ver el código; al leer código, ver el diagrama.
