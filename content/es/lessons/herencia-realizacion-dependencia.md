Además de las asociaciones, el diagrama de clases tiene tres relaciones más, que se corresponden directamente con conceptos de Java que ya conoces: la **herencia** (`extends`), la **realización** (`implements`) y la **dependencia** (una clase que usa otra de forma puntual).

## Generalización (herencia)

La **generalización** es la relación «**es un**» entre una clase general (superclase) y otra más específica (subclase). Se dibuja con una línea continua terminada en un **triángulo hueco** que apunta a la superclase:

```text
              ┌──────────────┐
              │   Empleado   │   (abstracta: nombre en cursiva)
              ├──────────────┤
              │ # nombre     │
              ├──────────────┤
              │ + sueldo()   │   (abstracta: en cursiva)
              └──────▲───────┘
                     │
          ┌──────────┴───────────┐
   ┌──────┴──────┐        ┌──────┴──────┐
   │    Fijo     │        │  Comercial  │
   ├─────────────┤        ├─────────────┤
   │ - mensual   │        │ - ventas    │
   ├─────────────┤        ├─────────────┤
   │ + sueldo()  │        │ + sueldo()  │
   └─────────────┘        └─────────────┘
```

- La subclase **no repite** los atributos y operaciones heredados; solo muestra los suyos y los que **sobrescribe** (`sueldo()`).
- Varias subclases de la misma superclase pueden compartir una sola flecha que se ramifica, como en el dibujo.
- Una clase **abstracta** se indica con el nombre en cursiva o con `{abstract}`.

En PlantUML: `Empleado <|-- Fijo`.

## Realización (implementación de interfaces)

La **realización** indica que una clase **implementa** una interfaz: se compromete a cumplir el contrato. Se dibuja con una línea **discontinua** y un **triángulo hueco** hacia la interfaz:

```text
     ┌───────────────────┐
     │   «interface»     │
     │     Volador       │
     ├───────────────────┤
     │ + despegar()      │
     └─────────▲─────────┘
               ┆
        ┌──────┴──────┐
   ┌────┴────┐   ┌────┴────┐
   │  Pato   │   │  Avion  │
   └─────────┘   └─────────┘
```

También se usa una notación abreviada, la **piruleta** (*lollipop*): un círculo unido a la clase con el nombre de la interfaz.

En PlantUML: `Volador <|.. Pato`.

## Dependencia

Una **dependencia** indica que una clase **usa** otra de forma temporal: la recibe como parámetro de un método, la crea dentro de un método o llama a sus métodos estáticos, pero **no la guarda** como atributo. Si la clase usada cambia, la que depende de ella puede verse afectada. Se dibuja con una línea **discontinua** y una **flecha abierta**:

```text
┌──────────────────────────┐                ┌─────────────┐
│         Informe          │ - - - - - - - >│  Impresora  │
├──────────────────────────┤     «usa»      └─────────────┘
│ + imprimir(i: Impresora) │
└──────────────────────────┘
```

```java
class Informe {
    void imprimir(Impresora impresora) {   // dependencia: la usa, pero no la guarda
        impresora.enviar(this.toString());
    }
}
```

Es la relación más débil. La diferencia con la asociación está en la duración: en la asociación, el objeto se guarda en un atributo; en la dependencia, solo se usa durante un método.

## Resumen de la notación

| Relación | Línea | Extremo | Significado | Java |
| --- | --- | --- | --- | --- |
| Asociación | Continua | Nada o flecha abierta | Conoce a | Atributo |
| Agregación | Continua | Rombo blanco (en el todo) | Tiene (débil) | Atributo que viene de fuera |
| Composición | Continua | Rombo negro (en el todo) | Está formado por | Atributo creado dentro |
| Generalización | Continua | Triángulo hueco (en la superclase) | Es un | `extends` |
| Realización | Discontinua | Triángulo hueco (en la interfaz) | Implementa | `implements` |
| Dependencia | Discontinua | Flecha abierta | Usa | Parámetro, variable local |

En PlantUML:

```text
@startuml
abstract class Empleado
interface Pagable
Empleado <|-- Fijo
Empleado <|-- Comercial
Pagable <|.. Empleado
Empresa "1" *-- "1..*" Departamento : tiene
Departamento "1" o-- "0..*" Empleado
Nomina ..> Empleado : usa
@enduml
```

(`*--` composición, `o--` agregación, `<|--` herencia, `<|..` realización, `..>` dependencia.)

## Del diagrama al código y viceversa

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Pagable> pagos = List.of(new Fijo("Ada", 2000), new Comercial("Alan", 1000, 5000));
        Nomina nomina = new Nomina();
        for (Pagable p : pagos) {
            nomina.procesar(p);
        }
    }
}

interface Pagable {                                   // «interface»
    double importe();
}

abstract class Empleado implements Pagable {          // realización: Pagable <|.. Empleado
    protected final String nombre;
    Empleado(String nombre) { this.nombre = nombre; }
}

class Fijo extends Empleado {                         // generalización: Empleado <|-- Fijo
    private final double mensual;
    Fijo(String nombre, double mensual) { super(nombre); this.mensual = mensual; }
    public double importe() { return mensual; }
    public String toString() { return nombre; }
}

class Comercial extends Empleado {                    // generalización: Empleado <|-- Comercial
    private final double base, ventas;
    Comercial(String nombre, double base, double ventas) { super(nombre); this.base = base; this.ventas = ventas; }
    public double importe() { return base + ventas * 0.1; }
    public String toString() { return nombre; }
}

class Nomina {                                        // dependencia: Nomina ..> Pagable
    void procesar(Pagable p) {
        System.out.printf("Pagar %.2f € a %s%n", p.importe(), p);
    }
}
```

> **Ojo:** La flecha de la herencia y la de la realización apuntan **hacia arriba**, a la clase general. Es un error muy común dibujarlas al revés, «del padre al hijo».

> **Moka:** Fíjate en el tipo de línea antes que en el extremo: continua significa estructura (atributos, herencia); discontinua, compromiso o uso (interfaces, dependencias).
