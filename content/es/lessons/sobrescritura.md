Heredar un método está bien cuando a la subclase le sirve tal cual. Pero muchas veces la subclase necesita hacer **lo mismo de otra manera**: todos los animales hacen un sonido, pero cada uno el suyo. Sustituir un método heredado por una versión propia se llama **sobrescritura** (*overriding*).

## Sobrescribir un método

Para sobrescribir, la subclase declara un método con **la misma cabecera** que el heredado: mismo nombre, mismos parámetros y mismo tipo de retorno.

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal();
        Perro p = new Perro();
        Gato g = new Gato();

        a.hacerSonido();
        p.hacerSonido();
        g.hacerSonido();
    }
}

class Animal {
    void hacerSonido() {
        System.out.println("...");
    }
}

class Perro extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Guau!");
    }
}

class Gato extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Miau!");
    }
}
```

Cuando se llama a `hacerSonido()` sobre un `Perro`, se ejecuta la versión de `Perro`; la de `Animal` queda tapada.

Ya lo habías hecho sin darle nombre: al escribir `toString()` o `equals()` sobrescribías los métodos heredados de `Object`.

## @Override, otra vez

La anotación **`@Override`** pide al compilador que compruebe que de verdad existe en la superclase un método con esa cabecera. Sin ella, un error de tecleo crea en silencio un método nuevo:

```java-run
public class Main {
    public static void main(String[] args) {
        Perro p = new Perro();
        p.hacerSonido();
    }
}

class Animal {
    void hacerSonido() {
        System.out.println("...");
    }
}

class Perro extends Animal {
    void hacersonido() {             // con s minúscula: es OTRO método
        System.out.println("¡Guau!");
    }
}
```

Imprime `...` y nadie avisa. Añade `@Override` encima de `hacersonido` y el compilador lo detecta: `method does not override or implement a method from a supertype`.

## super: reutilizar la versión heredada

A menudo no se quiere sustituir por completo el método, sino **ampliarlo**. Con **`super.metodo()`** se llama a la versión de la superclase desde la subclase:

```java-run
public class Main {
    public static void main(String[] args) {
        Empleado e = new Empleado("Ada", 2000);
        Jefe j = new Jefe("Grace", 3000, 500);

        System.out.println(e);
        System.out.println(e.sueldoTotal());
        System.out.println(j);
        System.out.println(j.sueldoTotal());
    }
}

class Empleado {
    private String nombre;
    private double sueldo;

    public Empleado(String nombre, double sueldo) {
        this.nombre = nombre;
        this.sueldo = sueldo;
    }

    public double sueldoTotal() {
        return sueldo;
    }

    @Override
    public String toString() {
        return nombre + " (" + sueldo + ")";
    }
}

class Jefe extends Empleado {
    private double plus;

    public Jefe(String nombre, double sueldo, double plus) {
        super(nombre, sueldo);
        this.plus = plus;
    }

    @Override
    public double sueldoTotal() {
        return super.sueldoTotal() + plus;       // lo del empleado, más el plus
    }

    @Override
    public String toString() {
        return super.toString() + " + plus de " + plus;
    }
}
```

`Jefe` no repite el cálculo del sueldo ni la forma de mostrar el nombre: reutiliza lo que ya hace `Empleado` y añade lo suyo. Si mañana cambia el cálculo en `Empleado`, `Jefe` se actualiza solo.

No confundas los dos usos de `super`:

| Forma | Qué hace | Dónde |
| --- | --- | --- |
| `super(...)` | Llama a un **constructor** de la superclase | Solo como primera sentencia de un constructor |
| `super.metodo(...)` | Llama a la versión heredada de un **método** | En cualquier método de la subclase |

## Reglas de la sobrescritura

- **Misma cabecera**: nombre y lista de parámetros idénticos.
- El **tipo de retorno** debe ser el mismo (o un subtipo).
- La **visibilidad no puede reducirse**: un método `public` no puede sobrescribirse como `private`. Sí puede ampliarse.
- No se pueden sobrescribir los métodos **`private`** (la subclase no los ve), **`static`** (son de la clase) ni **`final`**.

Un método `final` es un método que la clase prohíbe modificar a sus subclases:

```java
class Cuenta {
    public final boolean validarPin(int pin) {     // ninguna subclase puede cambiarlo
        // ...
        return true;
    }
}
```

## Sobrescritura y sobrecarga

Se parecen en el nombre y no tienen nada que ver:

| | Sobrecarga (*overload*) | Sobrescritura (*override*) |
| --- | --- | --- |
| Dónde | En la misma clase (o heredando) | Entre superclase y subclase |
| Parámetros | **Distintos** | **Idénticos** |
| Efecto | Hay varios métodos con el mismo nombre | Un método sustituye a otro |
| Se decide | Al compilar, según los argumentos | Al ejecutar, según el objeto |

```java
class Impresora {
    void imprimir(String texto) { }
    void imprimir(String texto, int copias) { }     // sobrecarga: otros parámetros
}

class ImpresoraColor extends Impresora {
    @Override
    void imprimir(String texto) { }                  // sobrescritura: los mismos
}
```

## Qué versión se ejecuta

Cuando se llama a un método sobre un objeto, Java busca **de abajo arriba**: primero en la clase del objeto; si no está, en su superclase; y así hasta `Object`. Se ejecuta la primera que encuentra.

```java-run
public class Main {
    public static void main(String[] args) {
        Cachorro c = new Cachorro();
        c.hacerSonido();     // lo define Cachorro
        c.dormir();          // no está en Cachorro ni en Perro: el de Animal
    }
}

class Animal {
    void hacerSonido() {
        System.out.println("...");
    }

    void dormir() {
        System.out.println("Zzz");
    }
}

class Perro extends Animal {
    @Override
    void hacerSonido() {
        System.out.println("¡Guau!");
    }
}

class Cachorro extends Perro {
    @Override
    void hacerSonido() {
        System.out.println("¡Guau, guau, guau!");
    }
}
```

> **Ojo:** Si cambias los parámetros, no sobrescribes: sobrecargas. `boolean equals(Punto p)` no sustituye a `boolean equals(Object o)`; conviven los dos, y casi siempre se llama al que no querías.

> **Moka:** Antes de copiar y retocar el código del método heredado, pregúntate si puedes llamar a `super.metodo()` y añadir solo la diferencia.
