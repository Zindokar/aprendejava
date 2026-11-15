La herencia y la sobrescritura preparan el terreno para la idea más potente de la programación orientada a objetos: el **polimorfismo**. Significa «muchas formas»: una misma variable puede referirse a objetos de clases distintas, y una misma llamada hace cosas distintas según el objeto que haya detrás.

## Una variable de la superclase

Si un `Perro` **es un** `Animal`, entonces se puede guardar un perro en una variable de tipo `Animal`:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Perro();      // un Perro guardado como Animal
        a.hacerSonido();

        a = new Gato();              // la misma variable, ahora un Gato
        a.hacerSonido();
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

La variable es de tipo `Animal`, pero cada vez se ejecuta el método del objeto que contiene en ese momento. Al revés no se puede: `Perro p = new Animal();` no compila, porque no todo animal es un perro.

## Tipo de la variable y tipo del objeto

En `Animal a = new Perro();` hay dos tipos en juego:

| | Cuál es | Qué decide |
| --- | --- | --- |
| **Tipo de la variable** (estático) | `Animal` | Qué métodos se **pueden llamar**. Lo comprueba el compilador. |
| **Tipo del objeto** (dinámico) | `Perro` | Qué versión del método **se ejecuta**. Se decide al ejecutar. |

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Perro();

        a.hacerSonido();     // existe en Animal: se puede llamar; se ejecuta la de Perro
        a.traerPelota();     // no existe en Animal: no compila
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

    void traerPelota() {
        System.out.println("Toma la pelota");
    }
}
```

El compilador solo sabe que `a` es un `Animal`, y los animales no traen pelotas. Aunque en realidad haya un perro dentro, no deja llamar al método.

## Enlace dinámico

La decisión de qué método ejecutar se toma **al ejecutar el programa**, mirando el objeto real. Se llama **enlace dinámico** (*dynamic binding*). Es lo que permite escribir código que trabaja con la superclase sin conocer las subclases:

```java-run
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = {
            new Circulo(1),
            new Rectangulo(4, 3),
            new Circulo(2),
            new Rectangulo(1, 1)
        };

        double total = 0;
        for (Figura f : figuras) {
            System.out.printf("%s: %.2f%n", f.nombre(), f.area());
            total += f.area();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

class Figura {
    String nombre() {
        return "Figura";
    }

    double area() {
        return 0;
    }
}

class Circulo extends Figura {
    private double radio;

    Circulo(double radio) {
        this.radio = radio;
    }

    @Override
    String nombre() {
        return "Círculo";
    }

    @Override
    double area() {
        return Math.PI * radio * radio;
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
    String nombre() {
        return "Rectángulo";
    }

    @Override
    double area() {
        return base * altura;
    }
}
```

Un único array guarda círculos y rectángulos, y el bucle trata a todos por igual: `f.area()`. Cada figura sabe calcular la suya. No hay ni un `if` preguntando qué tipo de figura es.

## La ventaja: código abierto a lo nuevo

Imagina que mañana hace falta un `Triangulo`. Basta con escribir la clase nueva:

```java
class Triangulo extends Figura {
    // ... nombre() y area() propios
}
```

El bucle que suma áreas **no cambia**: funciona con triángulos sin haberlos visto nunca. Sin polimorfismo habría que buscar todos los sitios del programa que preguntan «¿es un círculo? ¿es un rectángulo?» y añadir un caso más.

## Parámetros polimórficos

Lo mismo vale para los parámetros. Un método que recibe un `Animal` acepta cualquier subclase:

```java-run
public class Main {
    public static void main(String[] args) {
        Veterinario v = new Veterinario();
        v.revisar(new Perro());
        v.revisar(new Gato());
    }
}

class Veterinario {
    void revisar(Animal a) {
        System.out.print("Revisando... ");
        a.hacerSonido();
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

Es lo que ya hacía `System.out.println(Object x)`: acepta cualquier objeto porque todos son `Object`, y llama a su `toString()`, que cada clase sobrescribe a su manera.

## Lo que no es polimórfico

Solo los **métodos de instancia** se enlazan dinámicamente. Los atributos y los métodos `static` se eligen según el tipo de la **variable**:

```java-run
public class Main {
    public static void main(String[] args) {
        A x = new B();
        System.out.println(x.nombre);     // atributo: el de A
        System.out.println(x.quien());    // método: el de B
    }
}

class A {
    String nombre = "atributo de A";

    String quien() {
        return "método de A";
    }
}

class B extends A {
    String nombre = "atributo de B";      // no sobrescribe: oculta

    @Override
    String quien() {
        return "método de B";
    }
}
```

Es una razón más para tener los atributos `private` y acceder a ellos con métodos.

> **Ojo:** Si en un programa ves una cadena de `if` que pregunta por el tipo de un objeto para decidir qué hacer, casi siempre es un método que debería estar sobrescrito en cada subclase.

> **Moka:** El polimorfismo permite decir «haz lo tuyo» sin saber con quién hablas. Quien llama no cambia; lo que cambia es quién responde.
