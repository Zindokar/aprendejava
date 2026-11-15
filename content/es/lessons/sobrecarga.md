¿Cómo se llama el método que imprime en pantalla? `println`. ¿Y el que imprime un entero? También `println`. ¿Y un `double`, un `boolean`, un `char`? `println`, siempre `println`. En realidad son métodos distintos que comparten nombre. Esa técnica se llama **sobrecarga** (*overloading*) y tú también puedes usarla.

## Mismo nombre, distintos parámetros

Una clase puede tener **varios métodos con el mismo nombre** siempre que se diferencien en la **lista de parámetros**: en el número de parámetros, en sus tipos o en el orden de los tipos.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(sumar(2, 3));
        System.out.println(sumar(2, 3, 4));
        System.out.println(sumar(2.5, 3.1));
    }

    static int sumar(int a, int b) {
        return a + b;
    }

    static int sumar(int a, int b, int c) {
        return a + b + c;
    }

    static double sumar(double a, double b) {
        return a + b;
    }
}
```

Al compilar, Java mira los **argumentos de cada llamada** y elige la versión cuyos parámetros encajan: dos `int`, tres `int` o dos `double`.

## Qué distingue a un método

Recuerda que la **firma** de un método es su nombre más los tipos de sus parámetros. Dos métodos pueden convivir si tienen firmas distintas:

| Se diferencian en... | ¿Vale como sobrecarga? | Ejemplo |
| --- | --- | --- |
| Número de parámetros | Sí | `area(int)` y `area(int, int)` |
| Tipo de los parámetros | Sí | `mostrar(int)` y `mostrar(String)` |
| Orden de los tipos | Sí | `repetir(String, int)` y `repetir(int, String)` |
| Solo el **nombre** de los parámetros | **No** | `area(int base)` y `area(int lado)` |
| Solo el **tipo de retorno** | **No** | `int leer()` y `double leer()` |

Los dos últimos casos no compilan: al ver una llamada como `area(5)` o `leer()`, el compilador no tendría forma de saber a cuál te refieres.

## Para qué sirve

La sobrecarga permite dar **un solo nombre a una misma idea**, aunque los datos cambien. Quien usa el método no tiene que recordar `areaCuadrado`, `areaRectangulo`...:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Cuadrado: " + area(4));
        System.out.println("Rectángulo: " + area(4, 6));
    }

    static int area(int lado) {
        return lado * lado;
    }

    static int area(int base, int altura) {
        return base * altura;
    }
}
```

## Reutilizar una versión desde otra

Es muy habitual que una versión del método **llame a otra** más general dándole un valor por defecto. Así el código de verdad está escrito una sola vez:

```java-run
public class Main {
    public static void main(String[] args) {
        dibujarLinea();
        dibujarLinea(10);
        dibujarLinea(10, '*');
    }

    static void dibujarLinea() {
        dibujarLinea(20);            // por defecto, 20 guiones
    }

    static void dibujarLinea(int longitud) {
        dibujarLinea(longitud, '-'); // por defecto, guiones
    }

    static void dibujarLinea(int longitud, char simbolo) {
        for (int i = 0; i < longitud; i++) {
            System.out.print(simbolo);
        }
        System.out.println();
    }
}
```

Java no tiene parámetros con valor por defecto; esta es la forma habitual de conseguir el mismo efecto.

## Sobrecarga y conversiones

Si ninguna versión encaja exactamente con los argumentos, Java prueba con las **conversiones implícitas** (de `int` a `long`, de `int` a `double`...) y elige la versión más cercana:

```java-run
public class Main {
    public static void main(String[] args) {
        mostrar(5);
        mostrar(5.0);
        mostrar('A');
    }

    static void mostrar(int n) {
        System.out.println("Versión int: " + n);
    }

    static void mostrar(double n) {
        System.out.println("Versión double: " + n);
    }
}
```

No hay versión para `char`, pero un `char` se convierte solo a `int`, así que la tercera llamada usa la versión `int` (y muestra el código 65).

> **Ojo:** Sobrecarga solo los métodos que hacen **lo mismo** con datos distintos. Si dos métodos hacen cosas diferentes, merecen nombres diferentes, aunque Java te deje llamarlos igual.

> **Moka:** La próxima vez que escribas `System.out.println(...)` con cualquier cosa dentro, acuérdate: no es un método mágico que lo acepta todo, son diez versiones sobrecargadas esperando su turno.
