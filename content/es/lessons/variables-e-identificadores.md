Un programa que solo imprime frases fijas sirve de poco. Para hacer algo útil necesita **recordar datos**: una edad, un precio, un nombre. Para eso existen las variables.

## ¿Qué es una variable?

Una **variable** es un espacio de la memoria con un **nombre**, un **tipo** y un **valor**. Imagina una caja con una etiqueta: la etiqueta es el nombre, la forma de la caja es el tipo (qué clase de cosas caben) y lo que hay dentro es el valor.

```java-run
public class Main {
    public static void main(String[] args) {
        int edad = 18;
        String nombre = "Lucía";

        System.out.println(nombre);
        System.out.println(edad);
    }
}
```

Fíjate en que `nombre` y `edad` van **sin comillas** dentro de `println`: no queremos imprimir la palabra «edad», sino el valor que guarda la variable.

## Declarar, asignar e inicializar

Crear una variable se llama **declararla**: se indica el tipo y el nombre. Darle un valor es **asignar**, y se hace con el operador `=`.

```java
int puntos;        // declaración
puntos = 100;      // asignación
int vidas = 3;     // declaración + asignación inicial (inicialización)
```

> **Ojo:** En Java el `=` no significa «es igual a», sino «guarda en». `vidas = 3` se lee: *guarda un 3 en vidas*.

Java es un lenguaje de **tipado estático**: toda variable tiene un tipo fijo desde que se declara, y el compilador no te deja guardar en ella algo de otro tipo ni usarla antes de darle un valor. Compruébalo ejecutando esto y leyendo el error:

```java-run
public class Main {
    public static void main(String[] args) {
        int total;
        System.out.println(total);
    }
}
```

## Las variables varían

El valor de una variable puede cambiar tantas veces como haga falta. Cada asignación **sustituye** el valor anterior:

```java-run
public class Main {
    public static void main(String[] args) {
        int vidas = 3;
        System.out.println(vidas);

        vidas = 2;
        System.out.println(vidas);

        vidas = vidas - 1;
        System.out.println(vidas);
    }
}
```

La línea `vidas = vidas - 1` puede resultar rara si piensas en matemáticas. Léela de derecha a izquierda: primero se calcula `vidas - 1` y después el resultado se guarda en `vidas`.

## Mostrar texto y variables juntos

El operador `+` entre un texto y cualquier otro valor los **concatena** (los pega):

```java-run
public class Main {
    public static void main(String[] args) {
        String nombre = "Lucía";
        int edad = 18;
        System.out.println(nombre + " tiene " + edad + " años");
    }
}
```

Cuidado con los espacios: tienes que ponerlos tú dentro de las comillas.

## Identificadores: las reglas de los nombres

El nombre de una variable (y de una clase, de un método...) es un **identificador**. Java impone unas reglas:

- Solo puede contener **letras, dígitos, `_` y `$`**.
- **No puede empezar por un dígito**: `dia2` vale, `2dia` no.
- **No puede contener espacios** ni guiones: `precio-total` no vale.
- **No puede ser una palabra reservada** del lenguaje: `class`, `int`, `public`, `static`, `void`, `if`, `for`...
- Distingue mayúsculas de minúsculas: `total` y `Total` son variables distintas.

## Convenios: que se entienda

Además de las reglas (obligatorias), hay **convenios** que sigue toda la comunidad Java:

| Elemento | Convenio | Ejemplos |
| --- | --- | --- |
| Variables y métodos | `lowerCamelCase` | `edad`, `precioTotal`, `numeroDeAlumnos` |
| Clases | `UpperCamelCase` | `Main`, `String`, `CuentaBancaria` |
| Constantes | `MAYUSCULAS_CON_GUIONES` | `IVA`, `MAX_INTENTOS` |

Y la norma más importante: usa **nombres que expliquen qué guardan**. `precioConIva` es mejor que `p2`, y `x` solo es buen nombre en matemáticas.

## var: que el compilador deduzca el tipo

Desde Java 10 puedes escribir `var` en lugar del tipo cuando inicializas la variable en la misma línea. El compilador deduce el tipo a partir del valor:

```java
var ciudad = "Sevilla";   // el compilador deduce String
var habitantes = 680000;  // el compilador deduce int
```

La variable sigue teniendo un tipo fijo; simplemente no lo escribes tú. Mientras aprendes, es mejor escribir el tipo explícitamente: te obliga a pensar qué estás guardando.

## Comentarios

Los **comentarios** son notas para las personas; el compilador los ignora por completo.

```java
// Comentario de una línea

/* Comentario
   de varias líneas */

/**
 * Comentario de documentación (Javadoc).
 * Lo verás en el módulo de Entornos de Desarrollo.
 */
```

> **Moka:** Un buen comentario explica **por qué** haces algo, no **qué** haces. `vidas = vidas - 1; // resta una vida` no aporta nada que el código no diga ya.
