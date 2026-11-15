Hasta ahora has **usado** clases que escribieron otros: `String`, `Scanner`, `LocalDate`. Ha llegado el momento de **crear las tuyas**. Diseñar clases es el corazón de la programación orientada a objetos: consiste en inventar tus propios tipos de datos, a la medida del problema que quieres resolver.

## Por qué hacen falta

Imagina un programa que gestiona alumnos. Con lo que sabes, los datos de cada uno irían en variables sueltas o en arrays paralelos (uno para los nombres, otro para las edades, otro para las notas), y habría que acordarse de que la posición 3 de los tres arrays es el mismo alumno. Lo natural sería tener **un solo dato «alumno»** que lleve dentro su nombre, su edad y su nota. Eso es una clase.

## Definir una clase

Una clase se define con la palabra `class`, un nombre en *UpperCamelCase* y, entre llaves, sus **atributos** (los datos de cada objeto) y sus **métodos** (lo que sabe hacer):

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno();
        a.nombre = "Ada";
        a.edad = 19;
        a.nota = 9.5;

        System.out.println(a.nombre + " tiene " + a.edad + " años");
        a.saludar();
    }
}

class Alumno {
    // Atributos: los datos que tiene cada alumno
    String nombre;
    int edad;
    double nota;

    // Métodos: lo que sabe hacer un alumno
    void saludar() {
        System.out.println("Hola, soy " + nombre);
    }
}
```

En este playground todo el programa va en un único fichero, así que las clases nuevas se escriben **debajo** de `Main`. En un proyecto real, cada clase va en su propio fichero, llamado igual que ella (`Alumno.java`).

Fíjate en que los métodos de `Alumno` **no llevan `static`**: son métodos de instancia, que actúan sobre un objeto concreto.

## Atributos

Los **atributos** (también *campos* o *variables de instancia*) se declaran dentro de la clase, pero fuera de los métodos. Cada objeto tiene **su propia copia** de ellos:

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno();
        a.nombre = "Ada";
        a.nota = 9.5;

        Alumno b = new Alumno();
        b.nombre = "Alan";
        b.nota = 7.0;

        System.out.println(a.nombre + ": " + a.nota);
        System.out.println(b.nombre + ": " + b.nota);
    }
}

class Alumno {
    String nombre;
    double nota;
}
```

`a` y `b` son dos objetos de la misma clase, cada uno con su estado. Se accede a los atributos con el punto: `objeto.atributo`.

A diferencia de las variables locales, los atributos **tienen valor por defecto**: `0` los numéricos, `false` los `boolean` y `null` los objetos. Un `Alumno` recién creado tiene `nombre` a `null` y `nota` a `0.0`.

## Métodos que usan los atributos

Lo que hace especial a un método de instancia es que **ve los atributos del objeto** sobre el que se le llama. Cuando escribes `a.saludar()`, dentro del método `nombre` es el nombre de `a`; con `b.saludar()`, el de `b`.

```java-run
public class Main {
    public static void main(String[] args) {
        Rectangulo r = new Rectangulo();
        r.base = 4;
        r.altura = 3;

        System.out.println(r.area());
        System.out.println(r.perimetro());
        System.out.println(r.esCuadrado());

        r.escalar(2);
        System.out.println(r.area());
    }
}

class Rectangulo {
    double base;
    double altura;

    double area() {
        return base * altura;
    }

    double perimetro() {
        return 2 * (base + altura);
    }

    boolean esCuadrado() {
        return base == altura;
    }

    void escalar(double factor) {
        base = base * factor;
        altura = altura * factor;
    }
}
```

Hay métodos que **consultan** el estado (`area`, `esCuadrado`) y métodos que lo **modifican** (`escalar`). Los datos y las operaciones que trabajan con ellos están juntos: quien usa un `Rectangulo` no necesita saber la fórmula del área, solo pedirla.

## El estado cambia con el tiempo

Un objeto recuerda su estado entre una llamada y otra. Es la diferencia fundamental con los métodos estáticos que escribías antes, cuyas variables locales desaparecían al terminar:

```java-run
public class Main {
    public static void main(String[] args) {
        Contador clics = new Contador();

        clics.incrementar();
        clics.incrementar();
        clics.incrementar();

        System.out.println(clics.valor);
    }
}

class Contador {
    int valor;

    void incrementar() {
        valor++;
    }
}
```

## Clase, objeto, atributo, método

| Concepto | Qué es | En el ejemplo |
| --- | --- | --- |
| **Clase** | El molde: define atributos y métodos | `Rectangulo` |
| **Objeto** (instancia) | Un ejemplar creado con `new` | el rectángulo `r` |
| **Atributo** | Un dato que tiene cada objeto | `base`, `altura` |
| **Método** | Una operación que el objeto sabe hacer | `area()`, `escalar()` |
| **Estado** | Los valores actuales de sus atributos | base 4, altura 3 |

## Cómo se diseña una clase

Para decidir qué poner en una clase, hazte dos preguntas sobre la cosa que representa:

- **¿Qué datos la describen?** → atributos. (De una cuenta bancaria: titular, saldo.)
- **¿Qué se puede hacer con ella?** → métodos. (Ingresar, retirar, consultar el saldo.)

Los nombres de las clases son **sustantivos en singular** (`Alumno`, `Cuenta`, `Producto`) y los de los métodos, **verbos** (`ingresar`, `calcularMedia`).

> **Ojo:** `Alumno a;` solo declara la variable. Hasta que no hagas `a = new Alumno();` no existe ningún objeto, y `a.nombre` daría un error de compilación (o un `NullPointerException` si `a` vale `null`).

> **Moka:** Una clase es un tipo nuevo que inventas tú. Igual que puedes declarar un `int` o un `String`, ahora puedes declarar un `Alumno`. Acabas de ampliar el lenguaje.
