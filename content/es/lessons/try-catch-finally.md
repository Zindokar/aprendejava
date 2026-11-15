Algunas excepciones se pueden evitar comprobando antes los datos, como hiciste en la lección anterior. Pero otras no: no puedes saber si el usuario escribirá un número hasta que lo intentas leer, ni si un fichero estará disponible hasta que lo abres. Para esas situaciones, Java permite **intentar** algo y **capturar** la excepción si se produce.

## try y catch

El código que puede fallar se mete en un bloque **`try`**. Justo detrás, un bloque **`catch`** indica qué hacer si se produce una excepción de un tipo concreto:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] entradas = { "42", "hola", "7" };

        for (String e : entradas) {
            try {
                int n = Integer.parseInt(e);
                System.out.println("El doble de " + n + " es " + n * 2);
            } catch (NumberFormatException ex) {
                System.out.println("'" + e + "' no es un número");
            }
        }
        System.out.println("Fin");
    }
}
```

Cómo se ejecuta:

- Si el `try` termina sin problemas, el `catch` **se salta**.
- Si se produce una excepción del tipo indicado, el resto del `try` **se abandona** y se ejecuta el `catch`.
- En los dos casos, el programa **continúa** después del bloque. Ya no muere.

## El objeto de la excepción

El `catch` recibe la excepción como un parámetro (aquí `ex`). Es un objeto con métodos útiles:

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            int[] datos = new int[3];
            datos[10] = 1;
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("Mensaje: " + ex.getMessage());
            System.out.println("Completo: " + ex);
        }
    }
}
```

| Método | Qué devuelve |
| --- | --- |
| `getMessage()` | El mensaje de detalle |
| `toString()` | El tipo y el mensaje |
| `printStackTrace()` | Imprime la traza completa (por la salida de error) |

## Leer números con seguridad

El uso más habitual en programas de consola: volver a pedir el dato hasta que sea válido.

```java-run
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad = 0;
        boolean valido = false;

        while (!valido) {
            System.out.print("Edad: ");
            try {
                edad = teclado.nextInt();
                valido = true;
            } catch (InputMismatchException ex) {
                System.out.println("Eso no es un número.");
                teclado.next();                 // descartar lo que se escribió mal
            }
        }
        System.out.println("Tienes " + edad + " años");
    }
}
```
```stdin
veinte
20
```

Fíjate en `teclado.next()` dentro del `catch`: cuando `nextInt()` falla, **no consume** el texto erróneo. Si no lo descartas, el siguiente `nextInt()` vuelve a encontrarlo y el bucle no termina nunca.

## Varios catch

Un mismo `try` puede ir seguido de **varios `catch`**, uno por cada tipo de excepción que quieras tratar de forma distinta:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] casos = { "4", "0", "x", "9" };
        int[] tabla = { 100, 200, 300 };

        for (String c : casos) {
            try {
                int i = Integer.parseInt(c);
                System.out.println(tabla[i] / i);
            } catch (NumberFormatException ex) {
                System.out.println(c + ": no es un número");
            } catch (ArithmeticException ex) {
                System.out.println(c + ": división entre cero");
            } catch (ArrayIndexOutOfBoundsException ex) {
                System.out.println(c + ": no existe esa posición");
            }
        }
    }
}
```

Se ejecuta **solo el primero** que coincida con el tipo de la excepción. Si ninguno coincide, la excepción sigue subiendo, como si no hubiera `try`.

Cuando varios tipos se tratan igual, se pueden agrupar en un solo `catch` con `|`:

```java
catch (NumberFormatException | ArithmeticException ex) {
    System.out.println("Dato no válido");
}
```

## finally

Un bloque **`finally`** se ejecuta **siempre** al salir del `try`: haya excepción o no, se capture o no, e incluso si dentro hay un `return`.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(dividir(10, 2));
        System.out.println(dividir(10, 0));
    }

    static String dividir(int a, int b) {
        try {
            return "Resultado: " + a / b;
        } catch (ArithmeticException ex) {
            return "No se puede dividir";
        } finally {
            System.out.println("(fin de la división " + a + "/" + b + ")");
        }
    }
}
```

Sirve para el código de **limpieza**: cerrar un fichero, liberar una conexión, dejar un objeto en estado coherente. Lo que va en `finally` ocurre pase lo que pase.

Las combinaciones válidas son `try-catch`, `try-finally` y `try-catch-finally`. Un `try` solo, sin ninguno de los otros, no compila.

## Qué no hacer

```java
try {
    // ...
} catch (Exception ex) {
    // nada
}
```

Un `catch` vacío **se traga** el error: el programa sigue como si nada, con datos incorrectos, y nadie se entera. Es uno de los peores fallos que se pueden cometer, porque convierte un error visible en uno invisible. Si capturas una excepción, haz algo con ella: avisar, reintentar, usar un valor por defecto razonable.

Tampoco uses `try-catch` para lo que se puede comprobar con un `if`. Capturar `ArrayIndexOutOfBoundsException` en lugar de comprobar el índice, o `NullPointerException` en lugar de comprobar si algo es `null`, oculta errores de programación en vez de corregirlos.

> **Ojo:** Las variables declaradas dentro del `try` solo existen dentro de él. Si las necesitas después (como `edad` en el ejemplo), decláralas antes del bloque.

> **Moka:** Captura una excepción solo donde sepas qué hacer con ella. Si no sabes cómo arreglarlo ahí, deja que suba hasta alguien que sí sepa.
