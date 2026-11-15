Un método que hace siempre exactamente lo mismo tiene un uso limitado. Los métodos de verdad **reciben datos** para trabajar con ellos y **devuelven un resultado**. Piensa en una máquina: entra algo por un lado (los **parámetros**) y sale algo por el otro (el **valor de retorno**).

## Parámetros: datos de entrada

Los **parámetros** se declaran entre los paréntesis de la cabecera, cada uno con su tipo y su nombre. Dentro del método se usan como variables normales:

```java-run
public class Main {
    public static void main(String[] args) {
        saludar("Ada");
        saludar("Alan");
    }

    static void saludar(String nombre) {
        System.out.println("¡Hola, " + nombre + "!");
    }
}
```

Al llamar al método hay que darle un valor para cada parámetro. Esos valores se llaman **argumentos**. En `saludar("Ada")`, el argumento `"Ada"` se copia en el parámetro `nombre`.

## Varios parámetros

Se separan con comas. Al llamar, los argumentos se emparejan con los parámetros **por posición**, y tienen que coincidir en número y en tipo:

```java-run
public class Main {
    public static void main(String[] args) {
        dibujarLinea('*', 10);
        dibujarLinea('-', 25);

        int ancho = 5;
        dibujarLinea('#', ancho * 2);
    }

    static void dibujarLinea(char simbolo, int longitud) {
        for (int i = 0; i < longitud; i++) {
            System.out.print(simbolo);
        }
        System.out.println();
    }
}
```

Un argumento puede ser un literal, una variable o cualquier expresión: primero se calcula su valor y después se pasa.

> **Ojo:** Cada parámetro lleva su tipo, aunque se repita: `(int a, int b)`. Escribir `(int a, b)` no compila.

## Devolver un resultado: return

Un método puede **devolver un valor** a quien lo llamó. Para eso:

1. En la cabecera, en lugar de `void`, se pone el **tipo** del valor que devuelve.
2. En el cuerpo, la sentencia **`return`** indica el valor que se devuelve.

```java-run
public class Main {
    public static void main(String[] args) {
        int resultado = sumar(4, 6);
        System.out.println(resultado);

        System.out.println(sumar(10, 20));
        System.out.println(sumar(1, 2) * 10);
    }

    static int sumar(int a, int b) {
        return a + b;
    }
}
```

La llamada `sumar(4, 6)` **es una expresión** que vale lo que devuelve el método (10). Por eso se puede guardar en una variable, imprimir o usar dentro de un cálculo.

## Imprimir no es devolver

Es la confusión más habitual de esta unidad. Un método que **imprime** el resultado lo muestra en pantalla y lo pierde. Un método que lo **devuelve** se lo entrega a quien llama, que decide qué hacer con él:

```java-run
public class Main {
    public static void main(String[] args) {
        double precio = 100;
        double total = conIva(precio);

        System.out.printf("Total: %.2f%n", total);
        System.out.printf("Por dos unidades: %.2f%n", conIva(precio) * 2);
    }

    static double conIva(double precio) {
        return precio * 1.21;
    }
}
```

Si `conIva` se limitara a imprimir, no se podría calcular el precio de dos unidades ni darle formato. Como norma general: **los métodos que calculan, devuelven**; imprimir se deja para el final.

## return termina el método

`return` hace dos cosas: fija el valor devuelto y **termina el método en el acto**. Lo que haya después no se ejecuta. Por eso puede haber varios `return`, siempre que por cualquier camino se llegue a uno:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(calificacion(8));
        System.out.println(calificacion(3));
    }

    static String calificacion(int nota) {
        if (nota >= 9) {
            return "Sobresaliente";
        }
        if (nota >= 5) {
            return "Aprobado";
        }
        return "Suspenso";
    }
}
```

Si un método con tipo de retorno puede terminar **sin** pasar por un `return`, el compilador da el error *missing return statement*.

En un método `void` se puede usar `return;` (sin valor) para salir antes de tiempo, aunque rara vez hace falta.

## Métodos que devuelven boolean

Son muy útiles para dar nombre a una condición. Por convenio se llaman `es...`, `tiene...`, `esta...`, y se usan directamente en un `if`:

```java-run
public class Main {
    public static void main(String[] args) {
        int anio = 2024;

        if (esBisiesto(anio)) {
            System.out.println(anio + " tiene 366 días");
        } else {
            System.out.println(anio + " tiene 365 días");
        }
    }

    static boolean esBisiesto(int anio) {
        return (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;
    }
}
```

La condición ya es un `boolean`: se devuelve tal cual, sin `if` ni `true`/`false` a mano.

## La firma de un método

El nombre de un método junto con la lista de tipos de sus parámetros forman su **firma**: `sumar(int, int)`. Para usar un método solo necesitas conocer su cabecera: qué le das y qué te devuelve. Cómo lo consigue por dentro es asunto suyo. Esa idea, usar algo sin conocer sus tripas, se llama **abstracción**, y es la base de toda la programación.

> **Moka:** Un método ideal hace **una sola cosa** y su nombre dice cuál. Si para describirlo necesitas la palabra «y» («calcula la media **y** la imprime»), probablemente son dos métodos.
