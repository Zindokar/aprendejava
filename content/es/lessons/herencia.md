En un programa de gestión de un instituto hay alumnos y profesores. Los dos tienen nombre y DNI, los dos se presentan… y además cada uno tiene cosas propias. Escribir dos clases repitiendo lo común es una mala idea: cada cambio habría que hacerlo dos veces. La **herencia** permite escribir lo común una sola vez.

## La relación «es un»

La composición expresaba «tiene un» (un coche *tiene un* motor). La herencia expresa **«es un»**: un alumno *es una* persona, un profesor *es una* persona.

Con **`extends`**, una clase recibe todos los atributos y métodos de otra y añade los suyos:

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno();
        a.nombre = "Ada";          // heredado de Persona
        a.curso = "1º DAM";        // propio de Alumno

        a.saludar();               // heredado
        a.estudiar();              // propio
    }
}

class Persona {
    String nombre;

    void saludar() {
        System.out.println("Hola, soy " + nombre);
    }
}

class Alumno extends Persona {
    String curso;

    void estudiar() {
        System.out.println(nombre + " estudia " + curso);
    }
}
```

`Alumno` no declara `nombre` ni `saludar`, pero los tiene: los ha **heredado**.

| Término | Significado | En el ejemplo |
| --- | --- | --- |
| **Superclase** (clase padre, clase base) | La clase de la que se hereda | `Persona` |
| **Subclase** (clase hija, clase derivada) | La clase que hereda y amplía | `Alumno` |

La subclase es una versión **más especializada** de la superclase: tiene todo lo de ella y algo más.

## Constructores y super

Los constructores **no se heredan**. Cada clase tiene los suyos, pero el de la subclase debe empezar llamando a uno de la superclase, para que esta inicialice su parte. Se hace con **`super(...)`**:

```java-run
public class Main {
    public static void main(String[] args) {
        Alumno a = new Alumno("Ada", "1º DAM");
        System.out.println(a.getNombre() + ", " + a.getCurso());
    }
}

class Persona {
    private String nombre;

    public Persona(String nombre) {
        this.nombre = nombre;
    }

    public String getNombre() {
        return nombre;
    }
}

class Alumno extends Persona {
    private String curso;

    public Alumno(String nombre, String curso) {
        super(nombre);            // primero, la parte de Persona
        this.curso = curso;       // después, lo propio
    }

    public String getCurso() {
        return curso;
    }
}
```

`super(...)` tiene que ser la **primera sentencia** del constructor. Si no la escribes, Java intenta llamar a `super()` sin argumentos; y si la superclase no tiene un constructor así, el programa no compila.

El orden de construcción es siempre **de arriba abajo**: primero la superclase, luego la subclase.

```java-run
public class Main {
    public static void main(String[] args) {
        new Gato();
    }
}

class Animal {
    Animal() {
        System.out.println("1. Se construye el Animal");
    }
}

class Gato extends Animal {
    Gato() {
        System.out.println("2. Se construye el Gato");
    }
}
```

## Lo privado se hereda, pero no se ve

En el ejemplo de `Alumno`, `nombre` es `private` en `Persona`. El alumno **tiene** un nombre (está dentro del objeto), pero el código de `Alumno` **no puede tocarlo** directamente: debe usar `getNombre()`.

```java
class Alumno extends Persona {
    void estudiar() {
        System.out.println(nombre + " estudia");        // no compila: nombre es private
        System.out.println(getNombre() + " estudia");   // correcto
    }
}
```

## protected

Entre `private` y `public` hay un nivel pensado para la herencia: **`protected`**. Un miembro `protected` es accesible desde su clase, desde las clases de su paquete **y desde las subclases**.

```java-run
public class Main {
    public static void main(String[] args) {
        CuentaAhorro c = new CuentaAhorro(1000, 0.05);
        c.aplicarIntereses();
        System.out.println(c.getSaldo());
    }
}

class Cuenta {
    protected double saldo;          // las subclases pueden usarlo

    public Cuenta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }
}

class CuentaAhorro extends Cuenta {
    private double interes;

    public CuentaAhorro(double saldo, double interes) {
        super(saldo);
        this.interes = interes;
    }

    public void aplicarIntereses() {
        saldo = saldo + saldo * interes;     // acceso directo gracias a protected
    }
}
```

Úsalo con prudencia: cada atributo `protected` es una puerta abierta a todas las subclases presentes y futuras. Muchas veces es mejor dejarlo `private` y ofrecer métodos.

## Jerarquías

Una subclase puede ser a su vez superclase de otras. Se forma un árbol:

```text
                Persona
               /       \
          Alumno      Empleado
                      /      \
               Profesor    Conserje
```

Un `Profesor` hereda de `Empleado` y, a través de él, de `Persona`. En Java cada clase tiene **una sola superclase directa**: no existe la herencia múltiple de clases.

## Object: la raíz de todo

Si una clase no dice de quién hereda, hereda de **`Object`**. Por eso todas las clases tienen `toString`, `equals` y `hashCode` aunque no los escribas: los heredan de `Object`. Y por eso el parámetro de `equals` era de tipo `Object`.

## Cuándo usar herencia

Aplica la **prueba del «es un»**. Si la frase «un B es un A» suena cierta en todas las situaciones, la herencia tiene sentido:

- Un `Perro` es un `Animal` → herencia.
- Un `Coche` es un `Motor` → no. Un coche *tiene* un motor → composición.

Heredar solo para aprovechar unos métodos, sin que haya una relación «es un», acaba dando problemas. Ante la duda, composición.

Para impedir que se herede de una clase se declara **`final`**: `final class Matricula { ... }`. Así es `String`, por ejemplo.

> **Ojo:** `this(...)` llama a otro constructor de la misma clase y `super(...)` a uno de la superclase. Los dos deben ser la primera sentencia, así que no pueden aparecer juntos en el mismo constructor.

> **Moka:** La herencia no es para escribir menos, sino para decir la verdad sobre tu problema: que un alumno, sea lo que sea además, es una persona.
