Al repartir el programa en métodos aparece una pregunta nueva: una variable declarada en un método, ¿se puede usar desde otro? La respuesta corta es **no**, y entender por qué te ahorrará muchos errores de compilación.

## Variables locales

Una variable declarada dentro de un método es una **variable local**: solo existe dentro de ese método. Desde fuera, ni se ve ni se puede tocar.

```java-run
public class Main {
    public static void main(String[] args) {
        int puntos = 100;
        mostrar();
    }

    static void mostrar() {
        System.out.println(puntos);
    }
}
```

El compilador protesta: en `mostrar` no existe ninguna variable `puntos`. Es de `main`. La forma correcta de que un método use un dato de otro es **pasárselo como argumento**:

```java-run
public class Main {
    public static void main(String[] args) {
        int puntos = 100;
        mostrar(puntos);
    }

    static void mostrar(int puntos) {
        System.out.println(puntos);
    }
}
```

Los **parámetros** son también variables locales del método: se crean al llamarlo, con el valor del argumento.

## Ámbito: dónde es visible una variable

El **ámbito** de una variable es la zona del código en la que se puede usar. La regla es siempre la misma: una variable es visible **desde la línea en que se declara hasta la llave que cierra el bloque** donde se declaró.

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 1;                      // visible en todo main, desde aquí

        if (a > 0) {
            int b = 2;                  // visible solo dentro del if
            System.out.println(a + b);
        }

        for (int i = 0; i < 2; i++) {   // i: visible solo dentro del for
            int doble = i * 2;          // se crea de nuevo en cada vuelta
            System.out.println(doble);
        }

        System.out.println(a);
        // System.out.println(b);       // error: b ya no existe
        // System.out.println(i);       // error: i ya no existe
    }
}
```

Quita las barras de las dos últimas líneas para ver los errores.

## El mismo nombre en métodos distintos

Como cada método tiene sus propias variables, dos métodos pueden usar el **mismo nombre** sin estorbarse. Son variables distintas que casualmente se llaman igual:

```java-run
public class Main {
    public static void main(String[] args) {
        int total = 5;
        calcular();
        System.out.println("En main: " + total);
    }

    static void calcular() {
        int total = 999;
        System.out.println("En calcular: " + total);
    }
}
```

El `total` de `main` sigue valiendo 5. Esto es una gran ventaja: puedes escribir un método sin preocuparte de qué nombres han usado los demás.

Lo que no se puede es declarar dos variables con el mismo nombre **en el mismo ámbito** (ni en un bloque interior de ese ámbito):

```java
int x = 1;
if (x > 0) {
    int x = 2;   // error: x ya está declarada en este método
}
```

## Vida de una variable

El ámbito habla de *dónde* es visible; la **vida** de una variable, de *cuánto tiempo* existe en memoria. Una variable local **nace** cuando la ejecución llega a su declaración y **muere** cuando termina su bloque. En cada llamada a un método sus variables se crean de nuevo: no recuerdan nada de la llamada anterior.

```java-run
public class Main {
    public static void main(String[] args) {
        contar();
        contar();
        contar();
    }

    static void contar() {
        int llamadas = 0;
        llamadas++;
        System.out.println("Llamadas: " + llamadas);
    }
}
```

Imprime `1` las tres veces: `llamadas` se crea a cero en cada llamada y se destruye al terminar.

## Constantes y variables de clase

Si un dato tiene que ser visible para **todos** los métodos, se puede declarar **fuera de ellos**, directamente dentro de la clase, con la palabra `static`. Para las **constantes** es lo habitual y lo recomendable:

```java-run
public class Main {
    static final double IVA = 0.21;
    static final int MAX_INTENTOS = 3;

    public static void main(String[] args) {
        System.out.println("Intentos permitidos: " + MAX_INTENTOS);
        System.out.println(conIva(100));
    }

    static double conIva(double precio) {
        return precio * (1 + IVA);
    }
}
```

También se pueden declarar variables de clase que **no** sean constantes (sin `final`), a veces llamadas *variables globales*. Funcionan, pero son una mala costumbre:

> **Ojo:** Una variable que cualquier método puede modificar es una variable que **no sabes quién ha modificado** cuando algo falla. Mantén las variables lo más locales posible y comunica los métodos con parámetros y `return`. Las variables de clase tendrán su sitio cuando estudies los objetos.

## Buenas costumbres

- Declara cada variable **lo más cerca posible** de donde se usa, y en el bloque más pequeño que sirva.
- No reutilices una variable para dos cosas distintas: crea otra con un nombre claro.
- Para comunicar métodos: **parámetros** para la entrada, **`return`** para la salida.

> **Moka:** Piensa en cada método como en una habitación con la puerta cerrada: lo que hay dentro no se ve desde fuera. Lo que entra, entra por los parámetros; lo que sale, sale por el `return`.
