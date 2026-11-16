Con `DataOutputStream` puedes guardar un alumno campo a campo: su nombre, su edad, su nota… y leerlos después en el mismo orden. Funciona, pero es tedioso, y se complica con objetos que contienen listas u otros objetos. Java ofrece algo más directo: la **serialización**, que convierte un objeto entero, con todo lo que contiene, en una secuencia de bytes, y lo reconstruye después.

## Serializable

Para que los objetos de una clase se puedan serializar, la clase debe implementar la interfaz **`Serializable`**. Es una interfaz *marcadora*: no tiene ningún método, solo sirve para dar permiso.

```java
class Alumno implements Serializable {
    private String nombre;
    private int edad;
    private double nota;
    // ...
}
```

## Guardar y recuperar un objeto

Se escribe con **`ObjectOutputStream.writeObject`** y se lee con **`ObjectInputStream.readObject`**:

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Alumno ada = new Alumno("Ada", 19, 9.5);

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("ada.dat"))) {
            out.writeObject(ada);
        }

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("ada.dat"))) {
            Alumno recuperado = (Alumno) in.readObject();
            System.out.println(recuperado);
            System.out.println(recuperado == ada);          // es otro objeto
        }
    }
}

class Alumno implements Serializable {
    private String nombre;
    private int edad;
    private double nota;

    Alumno(String nombre, int edad, double nota) {
        this.nombre = nombre;
        this.edad = edad;
        this.nota = nota;
    }

    @Override
    public String toString() {
        return nombre + ", " + edad + " años, nota " + nota;
    }
}
```

- `readObject` devuelve un `Object`: hay que hacer un **cast** al tipo real.
- Puede lanzar **`ClassNotFoundException`** (checked) si al leer no está disponible la clase del objeto guardado.
- El objeto recuperado es **otro objeto** con los mismos datos, no el original.

## Objetos que contienen objetos

La serialización guarda el **grafo completo**: si el objeto tiene atributos que son otros objetos, listas o mapas, se guardan también, siempre que sean serializables. `String`, los wrappers, las colecciones de `java.util` y los records con componentes serializables ya lo son.

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Grupo dam = new Grupo("1º DAM");
        dam.anadir(new Alumno("Ada", 9.5));
        dam.anadir(new Alumno("Alan", 7.25));

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("grupo.dat"))) {
            out.writeObject(dam);                        // guarda el grupo y sus alumnos
        }

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("grupo.dat"))) {
            Grupo g = (Grupo) in.readObject();
            System.out.println(g.getNombre() + ": " + g.getAlumnos());
        }
    }
}

class Grupo implements Serializable {
    private String nombre;
    private List<Alumno> alumnos = new ArrayList<>();

    Grupo(String nombre) {
        this.nombre = nombre;
    }

    void anadir(Alumno a) {
        alumnos.add(a);
    }

    String getNombre() {
        return nombre;
    }

    List<Alumno> getAlumnos() {
        return alumnos;
    }
}

record Alumno(String nombre, double nota) implements Serializable { }
```

Si alguno de los objetos del grafo **no** es serializable, `writeObject` lanza `NotSerializableException`.

## transient: lo que no se guarda

Hay atributos que no deben guardarse: una contraseña, una conexión abierta, un dato que se puede recalcular. Se marcan con **`transient`**, y al recuperar el objeto valdrán su valor por defecto (`null`, `0`, `false`):

```java-run
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Usuario u = new Usuario("ada", "secreto123");

        ByteArrayOutputStream bytes = new ByteArrayOutputStream();     // en memoria, no en disco
        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {
            out.writeObject(u);
        }

        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {
            Usuario r = (Usuario) in.readObject();
            System.out.println(r.getLogin() + " / " + r.getClave());
        }
    }
}

class Usuario implements Serializable {
    private String login;
    private transient String clave;          // no se serializa

    Usuario(String login, String clave) {
        this.login = login;
        this.clave = clave;
    }

    String getLogin() { return login; }
    String getClave() { return clave; }
}
```

Los atributos **`static`** tampoco se serializan: pertenecen a la clase, no al objeto.

## Varios objetos en un fichero

Se pueden escribir varios objetos seguidos y leerlos en el mismo orden. Pero lo más sencillo y seguro es guardar **una colección** con todos ellos de una vez:

```java
out.writeObject(listaDeAlumnos);                                 // una sola escritura
List<Alumno> lista = (List<Alumno>) in.readObject();             // una sola lectura
```

Ese cast a `List<Alumno>` provoca un aviso del compilador (*unchecked cast*), porque no puede comprobar el tipo de los elementos. Es normal en este caso.

## serialVersionUID

Si guardas objetos y después **cambias la clase** (añades o quitas un atributo), los ficheros antiguos pueden dejar de leerse con una `InvalidClassException`. Java identifica cada versión de la clase con un número, que puedes fijar tú para controlar la compatibilidad:

```java
class Alumno implements Serializable {
    private static final long serialVersionUID = 1L;
    // ...
}
```

Mientras no cambies ese número, Java intentará leer los objetos antiguos: los atributos nuevos tomarán su valor por defecto y los que ya no existen se ignorarán.

## Límites de la serialización

La serialización de Java es cómoda para guardar el estado de tu programa, pero tiene inconvenientes:

- El formato es **binario y propio de Java**: otros lenguajes no lo leen.
- Es **frágil** ante cambios en las clases.
- **Nunca** se deben deserializar datos de origen desconocido: un fichero manipulado puede hacer que tu programa ejecute código malicioso. Es una de las vulnerabilidades más conocidas de Java.

Por eso, para intercambiar datos entre programas se prefieren formatos de texto como **JSON** o **XML** (UT9), y para guardar datos de forma fiable, una **base de datos**, que verás en la próxima unidad.

> **Ojo:** `Serializable` hay que ponerlo en **todas** las clases de los objetos que se guardan, no solo en la principal. Si un `Pedido` serializable contiene un `Cliente` que no lo es, falla al escribir.

> **Moka:** Serializar es congelar un objeto para descongelarlo más tarde. Útil para guardar partidas o preferencias; para compartir datos con el mundo, mejor un formato que todos entiendan.
