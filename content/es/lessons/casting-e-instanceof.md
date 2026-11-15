Con el polimorfismo guardas un `Perro` en una variable `Animal` y lo tratas como un animal más. Pero a veces necesitas recuperar al perro: llamar a un método que solo tienen los perros. Para eso hay que **convertir** la referencia (hacer un *cast*) y, antes, **comprobar** que de verdad es un perro.

## Upcasting: hacia arriba, siempre seguro

Guardar un objeto en una variable de su superclase (o de una interfaz que implementa) se llama **upcasting**. Es automático y nunca falla, porque un perro siempre es un animal:

```java
Perro p = new Perro();
Animal a = p;            // upcasting implícito
Object o = p;            // también
```

Lo que se pierde es **acceso**: a través de `a` solo se ven los métodos de `Animal`.

## Downcasting: hacia abajo, con riesgo

Recuperar el tipo más concreto se llama **downcasting**, y hay que pedirlo **explícitamente** con el tipo entre paréntesis, como con los tipos primitivos:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Perro();

        Perro p = (Perro) a;     // downcasting explícito
        p.traerPelota();          // ahora sí se ve el método
    }
}

class Animal {
    void comer() {
        System.out.println("Ñam");
    }
}

class Perro extends Animal {
    void traerPelota() {
        System.out.println("Toma la pelota");
    }
}

class Gato extends Animal {
    void ronronear() {
        System.out.println("Rrrr");
    }
}
```

El cast no transforma el objeto: el objeto **ya era** un perro. Solo cambia el tipo con el que lo mira el compilador.

## ClassCastException

¿Y si el animal no era un perro? El compilador no puede saberlo y deja pasar el cast, pero al ejecutar falla:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Gato();
        Perro p = (Perro) a;      // compila... pero el objeto es un Gato
        p.traerPelota();
    }
}

class Animal { }

class Perro extends Animal {
    void traerPelota() {
        System.out.println("Toma la pelota");
    }
}

class Gato extends Animal { }
```

`ClassCastException: class Gato cannot be cast to class Perro`. Un downcasting solo es seguro si antes se ha comprobado el tipo real.

Los casts imposibles sí los detecta el compilador: `(String) new Perro()` no compila, porque un `Perro` nunca podría ser un `String`.

## instanceof

El operador **`instanceof`** pregunta si un objeto es de un tipo (o de una de sus subclases). Devuelve un `boolean`:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal[] animales = { new Perro(), new Gato(), new Perro() };

        for (Animal a : animales) {
            if (a instanceof Perro) {
                Perro p = (Perro) a;
                p.traerPelota();
            } else if (a instanceof Gato) {
                Gato g = (Gato) a;
                g.ronronear();
            }
        }
    }
}

class Animal { }

class Perro extends Animal {
    void traerPelota() {
        System.out.println("Toma la pelota");
    }
}

class Gato extends Animal {
    void ronronear() {
        System.out.println("Rrrr");
    }
}
```

Algunas reglas:

- `x instanceof Tipo` es `true` si el objeto es de ese tipo **o de una subclase**: un `Perro` es `instanceof Animal` y `instanceof Object`.
- Con interfaces también funciona: `a instanceof Volador`.
- Si `x` es `null`, el resultado es **`false`**, sin excepción.

## Pattern matching: comprobar y convertir a la vez

Comprobar y después convertir es tan habitual que desde Java 16 se puede hacer en un paso. Se añade un nombre de variable detrás del tipo:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal[] animales = { new Perro(), new Gato() };

        for (Animal a : animales) {
            if (a instanceof Perro p) {      // si es un Perro, p ya es de tipo Perro
                p.traerPelota();
            } else if (a instanceof Gato g) {
                g.ronronear();
            }
        }
    }
}

class Animal { }

class Perro extends Animal {
    void traerPelota() {
        System.out.println("Toma la pelota");
    }
}

class Gato extends Animal {
    void ronronear() {
        System.out.println("Rrrr");
    }
}
```

La variable `p` solo existe donde el compilador sabe que la comprobación se ha cumplido. Es la forma recomendada hoy, y es la que se usa en los `equals` modernos:

```java
@Override
public boolean equals(Object otro) {
    return otro instanceof Punto p && x == p.x && y == p.y;
}
```

## Cuándo no usar instanceof

Compara estos dos diseños:

```java
// Con instanceof: hay que tocarlo cada vez que aparece una figura nueva
double area(Figura f) {
    if (f instanceof Circulo c) return Math.PI * c.getRadio() * c.getRadio();
    if (f instanceof Cuadrado q) return q.getLado() * q.getLado();
    return 0;
}

// Con polimorfismo: cada figura sabe calcular su área
double area = f.area();
```

Si `instanceof` sirve para **elegir qué hacer según el tipo**, casi siempre es mejor un método sobrescrito. Úsalo cuando de verdad necesites algo que solo tiene una subclase, en `equals`, o cuando las clases no son tuyas y no puedes añadirles métodos.

## Resumen

| Conversión | Ejemplo | Cómo | ¿Puede fallar? |
| --- | --- | --- | --- |
| Upcasting | `Animal a = perro;` | Automática | No |
| Downcasting | `Perro p = (Perro) a;` | Explícita | Sí: `ClassCastException` |
| Comprobación | `a instanceof Perro` | Devuelve `boolean` | No (con `null`, `false`) |
| Comprobar y convertir | `a instanceof Perro p` | Java 16+ | No |

> **Ojo:** El cast se aplica a lo que va justo detrás. `(Perro) a.traerPelota()` intenta convertir el resultado del método, no `a`. Escribe `((Perro) a).traerPelota()`.

> **Moka:** Cada `instanceof` es una pregunta: «¿quién eres?». Si te encuentras haciéndola mucho, quizá deberías dejar que los objetos respondan por sí mismos con un método sobrescrito.
