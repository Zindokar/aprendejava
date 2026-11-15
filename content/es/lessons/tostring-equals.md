Tus clases ya guardan datos y los protegen. Ahora toca que se comporten bien cuando se **imprimen** y cuando se **comparan**. Para eso hay tres métodos que toda clase Java tiene, aunque no los escribas, y que conviene redefinir: `toString`, `equals` y `hashCode`.

## Qué pasa al imprimir un objeto

```java-run
public class Main {
    public static void main(String[] args) {
        Punto p = new Punto(3, 7);
        System.out.println(p);
    }
}

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
```

Sale algo como `Punto@1b6d3586`: el nombre de la clase y un número. Es lo que hace el método **`toString()`** que todas las clases reciben de serie, y no sirve de mucho.

## Redefinir toString

`System.out.println(objeto)` y la concatenación con `+` llaman automáticamente a `toString()`. Si escribes el tuyo, se usará ese:

```java-run
public class Main {
    public static void main(String[] args) {
        Punto p = new Punto(3, 7);

        System.out.println(p);                  // llama a p.toString()
        System.out.println("Estoy en " + p);    // también
    }
}

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
```

La cabecera tiene que ser exactamente `public String toString()`. Fíjate en que `toString` **devuelve** el texto, no lo imprime: así quien lo recibe decide qué hacer con él.

**`@Override`** es una anotación que le dice al compilador «este método sustituye a uno heredado». No es obligatoria, pero ponla siempre: si te equivocas en el nombre (`tostring`, `ToString`), el compilador te avisará en lugar de crear en silencio un método nuevo que nadie llama.

## El problema de comparar con ==

```java-run
public class Main {
    public static void main(String[] args) {
        Punto a = new Punto(3, 7);
        Punto b = new Punto(3, 7);
        Punto c = a;

        System.out.println(a == b);        // false
        System.out.println(a == c);        // true
        System.out.println(a.equals(b));   // false, de momento
    }
}

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
```

`==` compara **referencias**: si las dos variables apuntan al mismo objeto. `a` y `b` son dos objetos distintos con el mismo contenido, así que da `false`. Es lo mismo que ocurría con los `String`.

El método **`equals`** existe para comparar por **contenido**, pero el que viene de serie hace lo mismo que `==`. Cada clase tiene que decir qué significa «ser iguales».

## Redefinir equals

```java-run
public class Main {
    public static void main(String[] args) {
        Punto a = new Punto(3, 7);
        Punto b = new Punto(3, 7);
        Punto c = new Punto(1, 1);

        System.out.println(a.equals(b));         // true
        System.out.println(a.equals(c));         // false
        System.out.println(a.equals("hola"));    // false
        System.out.println(a.equals(null));      // false
    }
}

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object otro) {
        if (this == otro) {
            return true;                        // es el mismo objeto
        }
        if (otro == null || getClass() != otro.getClass()) {
            return false;                       // no hay nada, o no es un Punto
        }
        Punto p = (Punto) otro;                 // ahora sí se puede tratar como Punto
        return x == p.x && y == p.y;            // comparar el contenido
    }
}
```

El esquema siempre tiene los mismos pasos:

1. **¿Es el mismo objeto?** Entonces es igual, sin mirar más.
2. **¿Es `null` o de otra clase?** Entonces no puede ser igual.
3. **Convertir** el parámetro a nuestro tipo con un *cast*: `(Punto) otro`.
4. **Comparar los atributos** que definen la igualdad.

El parámetro es de tipo **`Object`**, no `Punto`. `Object` es la clase de la que derivan todas las demás; lo verás con detalle en la unidad de herencia. Por ahora quédate con que `equals` debe aceptar cualquier objeto.

Para los atributos que son objetos (un `String`, una fecha) se usa a su vez `equals`, no `==`:

```java
return nombre.equals(p.nombre) && edad == p.edad;
```

Si un atributo puede ser `null`, `Objects.equals(nombre, p.nombre)` compara sin riesgo de `NullPointerException`.

## Qué atributos cuentan

La igualdad la decides tú según lo que represente la clase. Dos `Punto` son iguales si coinciden sus coordenadas. Dos `Persona` son la misma si tienen el mismo DNI, aunque una ficha tenga la dirección antigua:

```java
@Override
public boolean equals(Object otro) {
    if (this == otro) return true;
    if (otro == null || getClass() != otro.getClass()) return false;
    Persona p = (Persona) otro;
    return dni.equals(p.dni);        // solo el DNI identifica a la persona
}
```

## hashCode

**`hashCode()`** devuelve un número entero que resume el objeto. Lo usan colecciones como `HashSet` y `HashMap` (las verás más adelante) para encontrar objetos rápidamente. Hay un contrato que debes respetar:

**Si dos objetos son iguales según `equals`, deben tener el mismo `hashCode`.**

Por eso la regla práctica es: **si redefines `equals`, redefine también `hashCode`**, usando los mismos atributos. La clase `Objects` lo hace en una línea:

```java-run
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        Punto a = new Punto(3, 7);
        Punto b = new Punto(3, 7);

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Punto {
    private int x;
    private int y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object otro) {
        if (this == otro) return true;
        if (otro == null || getClass() != otro.getClass()) return false;
        Punto p = (Punto) otro;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }
}
```

Al revés no es obligatorio: dos objetos distintos pueden coincidir en el `hashCode`.

## Resumen

| Método | Para qué | Si no lo redefines |
| --- | --- | --- |
| `String toString()` | Texto que representa al objeto | `Clase@1b6d3586` |
| `boolean equals(Object o)` | Comparar por contenido | Compara referencias, como `==` |
| `int hashCode()` | Número resumen para colecciones | Un número distinto por objeto |

Los entornos de desarrollo generan los tres automáticamente, pero tienes que saber leerlos y decidir qué atributos intervienen.

> **Ojo:** Si escribes `public boolean equals(Punto otro)`, con `Punto` en vez de `Object`, no estás redefiniendo `equals`: estás creando otro método distinto, y las colecciones seguirán usando el original. Con `@Override` delante, el compilador te lo impide.

> **Moka:** Un buen `toString` te ahorra horas de depuración: en vez de imprimir atributo por atributo, imprimes el objeto y lo ves entero.
