Hasta ahora todos los datos estaban escritos dentro del código. Un programa de verdad **dialoga** con quien lo usa: pide datos (entrada) y muestra resultados (salida). En esta lección aprenderás a leer del teclado con `Scanner` y a dar formato a lo que imprimes.

## Los flujos estándar

Todo programa de consola tiene conectados tres «canales»:

| Flujo | En Java | Para qué |
| --- | --- | --- |
| Entrada estándar | `System.in` | Lo que escribe el usuario con el teclado |
| Salida estándar | `System.out` | Los resultados que muestra el programa |
| Salida de error | `System.err` | Los mensajes de error |

## Leer del teclado con Scanner

`System.in` entrega los datos en bruto. La clase **`Scanner`** se encarga de trocearlos y convertirlos al tipo que le pidas. Para usarla hacen falta tres pasos:

```java-run
import java.util.Scanner;                           // 1. importar la clase

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);   // 2. crear el Scanner

        System.out.print("¿Cómo te llamas? ");
        String nombre = teclado.nextLine();         // 3. leer

        System.out.println("¡Hola, " + nombre + "!");
    }
}
```
```stdin
Ada
```

1. **`import java.util.Scanner;`** va al principio del fichero, antes de la clase. `Scanner` no forma parte del núcleo del lenguaje: vive en el paquete `java.util` y hay que decir que la vas a usar.
2. **`new Scanner(System.in)`** crea un objeto `Scanner` conectado al teclado. Lo guardamos en una variable (`teclado`) para usarlo después.
3. **`teclado.nextLine()`** espera a que el usuario escriba una línea y la devuelve como `String`.

> **Moka:** En esta web no hay teclado «en directo»: lo que el programa va a leer se escribe **antes** en la caja *Entrada* que hay bajo el editor. Cambia el nombre y vuelve a ejecutar.

## Leer números

Cada tipo tiene su método de lectura:

| Método | Lee | Devuelve |
| --- | --- | --- |
| `nextLine()` | Una línea completa | `String` |
| `next()` | Una palabra (hasta un espacio) | `String` |
| `nextInt()` | Un número entero | `int` |
| `nextLong()` | Un entero largo | `long` |
| `nextDouble()` | Un número decimal | `double` |
| `nextBoolean()` | `true` o `false` | `boolean` |

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        System.out.print("Base: ");
        int base = teclado.nextInt();
        System.out.print("Altura: ");
        int altura = teclado.nextInt();

        System.out.println();
        System.out.println("Área: " + base * altura);
    }
}
```
```stdin
6
4
```

Los números pueden venir en líneas distintas o en la misma separados por espacios: a `nextInt()` le da igual. Si el usuario escribe algo que no es un número, el programa se detiene con una excepción `InputMismatchException`.

## La coma decimal

Aquí hay una trampa que da muchos quebraderos de cabeza. En el **código fuente** los decimales se escriben siempre con **punto** (`7.5`). Pero `Scanner` lee los datos según la **configuración regional** del ordenador, y en España el separador decimal es la **coma**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double precio = teclado.nextDouble();
        System.out.println(precio * 2);
    }
}
```
```stdin
2,5
```

Prueba a cambiar la entrada por `2.5`: obtendrás una `InputMismatchException`. Los ordenadores del aula y este playground están configurados en español, así que **al teclear decimales usa coma**.

## El salto de línea que se queda atrás

`nextInt()` y `nextDouble()` leen el número, pero **dejan sin leer el salto de línea** que el usuario pulsó después. Si a continuación haces un `nextLine()`, este se encuentra ese salto y devuelve una línea vacía:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        int edad = teclado.nextInt();
        teclado.nextLine();   // consume el salto de línea pendiente
        String nombre = teclado.nextLine();

        System.out.println(nombre + " tiene " + edad + " años");
    }
}
```
```stdin
19
Ada Lovelace
```

Quita la línea `teclado.nextLine();` suelta y ejecuta de nuevo para ver el problema. La solución es justo esa: un `nextLine()` extra que «limpie» el salto pendiente.

## Salida con formato: printf

Concatenar con `+` se vuelve incómodo en cuanto hay muchos datos o quieres controlar los decimales. **`printf`** escribe un texto con «huecos» (**especificadores de formato**) que se rellenan con los valores que le pasas a continuación, en orden:

```java-run
public class Main {
    public static void main(String[] args) {
        String producto = "Teclado";
        int unidades = 3;
        double precio = 24.5;

        System.out.printf("%s x%d: %.2f euros%n", producto, unidades, unidades * precio);
    }
}
```

| Especificador | Para | Ejemplo |
| --- | --- | --- |
| `%d` | Enteros | `42` |
| `%f` | Decimales (6 por defecto) | `3,141593` |
| `%.2f` | Decimales con 2 cifras (redondea) | `3,14` |
| `%s` | Textos | `hola` |
| `%c` | Un carácter | `A` |
| `%b` | Booleanos | `true` |
| `%n` | Salto de línea | |
| `%%` | El símbolo `%` | |

Tres cosas a tener en cuenta:

- `printf` **no salta de línea** al final: tienes que añadir `%n`.
- Con `%f`, la salida usa también la configuración regional: en español aparece **coma decimal**. En cambio `println(24.5)` siempre imprime con punto.
- Se puede indicar un **ancho mínimo** para alinear columnas: `%5d` ocupa al menos 5 caracteres alineado a la derecha, y `%-10s` ocupa 10 alineado a la izquierda.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.printf("%-10s%8s%n", "Producto", "Precio");
        System.out.printf("%-10s%8.2f%n", "Teclado", 24.5);
        System.out.printf("%-10s%8.2f%n", "Monitor", 189.99);
        System.out.printf("Descuento: %d%%%n", 15);
    }
}
```

## Un programa completo

Con todo lo que has visto en la unidad ya puedes escribir programas con la estructura clásica **entrada → proceso → salida**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        final double IVA = 0.21;
        Scanner teclado = new Scanner(System.in);

        // Entrada
        System.out.print("Precio sin IVA: ");
        double precio = teclado.nextDouble();
        System.out.println();

        // Proceso
        double impuesto = precio * IVA;
        double total = precio + impuesto;

        // Salida
        System.out.printf("IVA (21%%): %.2f euros%n", impuesto);
        System.out.printf("Total: %.2f euros%n", total);
    }
}
```
```stdin
100
```

> **Moka:** ¡Unidad terminada! Has aprendido todos los elementos básicos de un programa Java. Resuelve los ejercicios y después enfréntate al **examen de la UT1**.
