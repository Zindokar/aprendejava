En la lección anterior creabas un objeto vacío y rellenabas sus atributos uno a uno. Eso tiene dos problemas: es incómodo, y durante un rato existe un objeto **a medio hacer** (un alumno sin nombre, un rectángulo de base 0). La solución es que el objeto nazca ya completo: para eso están los **constructores**.

## Qué es un constructor

Un **constructor** es un bloque de código especial que se ejecuta **al crear el objeto** con `new`. Su misión es dejarlo en un estado inicial válido. Se reconoce porque:

- Se llama **exactamente igual que la clase**.
- **No tiene tipo de retorno**, ni siquiera `void`.

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Ada", 19);
        Alumno b = new Alumno("Alan", 23);

        System.out.println(a.nombre + ", " + a.edad);
        System.out.println(b.nombre + ", " + b.edad);
    }
}

class Alumno {
    String nombre;
    int edad;

    Alumno(String nombreInicial, int edadInicial) {
        nombre = nombreInicial;
        edad = edadInicial;
    }
}
```

Los argumentos que se escriben en `new Alumno("Ada", 19)` son los que recibe el constructor. Ahora es **imposible** crear un alumno sin nombre: el compilador no lo permite.

## La palabra this

Poner a los parámetros nombres distintos de los atributos (`nombreInicial`) es incómodo. Lo natural es llamarlos igual, pero entonces el parámetro **tapa** al atributo: dentro del constructor, `nombre` sería el parámetro, y `nombre = nombre;` no haría nada.

La palabra **`this`** resuelve la ambigüedad. `this` es una referencia al **propio objeto**, el que se está creando o sobre el que se ha llamado al método. `this.nombre` es siempre el atributo:

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Ada", 19);
        a.presentarse();
    }
}

class Alumno {
    String nombre;
    int edad;

    Alumno(String nombre, int edad) {
        this.nombre = nombre;   // atributo = parámetro
        this.edad = edad;
    }

    void presentarse() {
        System.out.println("Soy " + this.nombre + " y tengo " + edad + " años");
    }
}
```

En `presentarse` no hay ningún parámetro que tape al atributo, así que `this.` es opcional: `this.nombre` y `nombre` son lo mismo. El patrón `this.atributo = parametro;` lo verás en casi todos los constructores que se escriben en Java.

## El constructor por defecto

¿Cómo funcionaba `new Alumno()` en la lección anterior, si la clase no tenía constructor? Cuando una clase **no declara ninguno**, Java le añade automáticamente un **constructor por defecto**, sin parámetros y sin código.

Pero en cuanto escribes **un** constructor, el constructor por defecto **desaparece**:

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno();
    }
}

class Alumno {
    String nombre;

    Alumno(String nombre) {
        this.nombre = nombre;
    }
}
```

No compila: ya no existe un constructor sin argumentos. Si lo necesitas, tienes que escribirlo tú.

## Varios constructores

Los constructores se pueden **sobrecargar**, igual que los métodos: varios con distinta lista de parámetros, para crear objetos de distintas formas.

```java-run
public class Main {
    public static void main(String[] args) {
        Rectangulo a = new Rectangulo(4, 3);
        Rectangulo b = new Rectangulo(5);
        Rectangulo c = new Rectangulo();

        System.out.println(a.area());
        System.out.println(b.area());
        System.out.println(c.area());
    }
}

class Rectangulo {
    double base;
    double altura;

    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    Rectangulo(double lado) {        // un cuadrado
        this(lado, lado);
    }

    Rectangulo() {                   // por defecto, 1 x 1
        this(1, 1);
    }

    double area() {
        return base * altura;
    }
}
```

`this(...)` (con paréntesis) es otra cosa distinta de `this.`: **llama a otro constructor** de la misma clase. Así el código que de verdad inicializa está en un solo sitio. Tiene que ser la **primera sentencia** del constructor.

## Validar en el constructor

El constructor es el sitio ideal para impedir que nazcan objetos imposibles: corrige el dato o rechaza la creación.

```java-run
public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Teclado", -30);
        System.out.println(p.nombre + ": " + p.precio);
    }
}

class Producto {
    String nombre;
    double precio;

    Producto(String nombre, double precio) {
        this.nombre = nombre;
        if (precio < 0) {
            this.precio = 0;     // un precio no puede ser negativo
        } else {
            this.precio = precio;
        }
    }
}
```

(Más adelante verás que lo correcto ante un dato inválido suele ser lanzar una excepción.)

## Valores iniciales de los atributos

Un atributo también puede recibir su valor inicial en la propia declaración. Es útil para valores que no dependen de los argumentos:

```java
class Partida {
    int vidas = 3;        // todas las partidas empiezan con 3 vidas
    int puntos;           // 0 por defecto
    String jugador;

    Partida(String jugador) {
        this.jugador = jugador;
    }
}
```

Primero se aplican esos valores y después se ejecuta el constructor.

## Resumen

| | Constructor | Método |
| --- | --- | --- |
| Nombre | El de la clase | El que quieras, en minúscula |
| Tipo de retorno | No tiene | Obligatorio (`void` o un tipo) |
| Cuándo se ejecuta | Una vez, con `new` | Cada vez que se le llama |
| Para qué | Dejar el objeto listo | Hacer algo con el objeto |

> **Ojo:** Si escribes `void Alumno(String nombre)`, con `void`, no es un constructor: es un método normal que casualmente se llama como la clase, y no se ejecuta con `new`. El compilador no avisa.

> **Moka:** Un buen constructor garantiza que, desde el primer instante de su vida, el objeto tiene sentido. Si tu clase puede crear un `Alumno` sin nombre, antes o después alguien lo creará.
