En la lección anterior, la clase `Figura` tenía un método `area()` que devolvía `0`. Era un apaño: ¿cuál es el área de una figura cualquiera? No tiene sentido. Y tampoco tiene sentido hacer `new Figura()`: en el mundo real nadie dibuja «una figura», sino un círculo o un rectángulo. Las **clases abstractas** expresan exactamente esto.

## Métodos abstractos

Un **método abstracto** es un método que se declara pero **no se implementa**: tiene cabecera y termina en `;`, sin cuerpo. Se marca con `abstract`:

```java
abstract double area();
```

Significa: «toda figura tiene un área, pero cómo se calcula lo dirá cada subclase».

## Clases abstractas

Una clase que tiene algún método abstracto debe declararse **`abstract`** también:

```java-run
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = { new Circulo(1), new Rectangulo(4, 3) };

        for (Figura f : figuras) {
            f.describir();
        }
    }
}

abstract class Figura {
    abstract double area();          // sin cuerpo
    abstract String nombre();

    void describir() {               // un método normal, que usa los abstractos
        System.out.printf("%s de área %.2f%n", nombre(), area());
    }
}

class Circulo extends Figura {
    private double radio;

    Circulo(double radio) {
        this.radio = radio;
    }

    @Override
    double area() {
        return Math.PI * radio * radio;
    }

    @Override
    String nombre() {
        return "Círculo";
    }
}

class Rectangulo extends Figura {
    private double base;
    private double altura;

    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura;
    }

    @Override
    String nombre() {
        return "Rectángulo";
    }
}
```

Una clase abstracta puede mezclar métodos abstractos con métodos normales, atributos y constructores. Fíjate en `describir()`: está implementado en `Figura` y llama a `area()` y `nombre()`, que no sabe cómo funcionan. Al ejecutar, se usan los de la subclase.

## No se pueden crear objetos

De una clase abstracta **no se pueden crear objetos**:

```java-run
public class Main {
    public static void main(String[] args) {
        Figura f = new Figura();
    }
}

abstract class Figura {
    abstract double area();
}
```

`Figura is abstract; cannot be instantiated`. Pero sí se pueden declarar **variables** de ese tipo (`Figura f = new Circulo(1);`), arrays y parámetros. Es justo lo que permite el polimorfismo.

## Las subclases están obligadas

Una subclase de una clase abstracta **debe implementar todos los métodos abstractos**, o declararse abstracta ella también. Si se olvida uno, no compila:

```java-run
public class Main {
    public static void main(String[] args) {
        new Cuadrado(3);
    }
}

abstract class Figura {
    abstract double area();
    abstract double perimetro();
}

class Cuadrado extends Figura {
    private double lado;

    Cuadrado(double lado) {
        this.lado = lado;
    }

    @Override
    double area() {
        return lado * lado;
    }
    // falta perimetro()
}
```

`Cuadrado is not abstract and does not override abstract method perimetro() in Figura`. Esa obligación es la gran ventaja: con el `area()` que devolvía `0`, una subclase podía olvidarse de sobrescribirlo y el programa daba resultados erróneos sin avisar. Ahora el olvido es un error de compilación.

## Constructores en una clase abstracta

Aunque no se puedan crear objetos de ella, una clase abstracta puede tener **constructores**: los llaman las subclases con `super(...)` para inicializar la parte común.

```java-run
public class Main {
    public static void main(String[] args) {
        Empleado[] plantilla = {
            new Fijo("Ada", 2000),
            new PorHoras("Alan", 80, 15)
        };

        for (Empleado e : plantilla) {
            System.out.println(e.getNombre() + ": " + e.sueldo());
        }
    }
}

abstract class Empleado {
    private String nombre;

    protected Empleado(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }

    public abstract double sueldo();
}

class Fijo extends Empleado {
    private double mensual;

    public Fijo(String nombre, double mensual) {
        super(nombre);
        this.mensual = mensual;
    }

    @Override
    public double sueldo() {
        return mensual;
    }
}

class PorHoras extends Empleado {
    private int horas;
    private double precio;

    public PorHoras(String nombre, int horas, double precio) {
        super(nombre);
        this.horas = horas;
        this.precio = precio;
    }

    @Override
    public double sueldo() {
        return horas * precio;
    }
}
```

## El método plantilla

El patrón de `describir()` es muy habitual y tiene nombre: **método plantilla** (*template method*). La clase abstracta fija los pasos de un proceso y deja que las subclases rellenen los huecos:

```java
abstract class Informe {
    public final void generar() {        // final: el orden de los pasos no se toca
        cabecera();
        cuerpo();                         // cada informe, el suyo
        pie();
    }

    private void cabecera() { System.out.println("=== INFORME ==="); }
    private void pie() { System.out.println("=== FIN ==="); }

    protected abstract void cuerpo();
}
```

## Resumen

| | Clase normal | Clase abstracta |
| --- | --- | --- |
| `new` | Sí | **No** |
| Métodos abstractos | No puede tener | Puede tener (cero o más) |
| Métodos con cuerpo, atributos, constructores | Sí | Sí |
| Variables de su tipo | Sí | Sí |

Haz abstracta una clase cuando represente un **concepto general** del que solo tienen sentido sus versiones concretas: `Figura`, `Empleado`, `Animal`, `Vehiculo`.

> **Ojo:** `abstract` y `final` son contrarios: una clase abstracta existe para que la hereden, y una `final` lo prohíbe. Un método abstracto tampoco puede ser `private` ni `static`, porque nadie podría sobrescribirlo.

> **Moka:** Un método abstracto es una promesa que la clase hace en nombre de todas sus hijas: «todas sabremos hacer esto». El compilador se encarga de que la cumplan.
