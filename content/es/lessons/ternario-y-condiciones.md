Las decisiones reales rara vez dependen de una sola comprobación: «si es mayor de edad **y** tiene entrada», «si es sábado **o** domingo». En esta lección combinarás condiciones con los operadores lógicos y conocerás el operador ternario, un `if-else` en miniatura.

## Condiciones compuestas

Ya conoces los operadores lógicos `&&` (Y), `||` (O) y `!` (NO). Dentro de un `if` permiten sustituir condicionales anidados por una sola condición:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad = teclado.nextInt();
        boolean tieneEntrada = teclado.nextBoolean();

        if (edad >= 18 && tieneEntrada) {
            System.out.println("Adelante");
        } else {
            System.out.println("No puedes pasar");
        }
    }
}
```
```stdin
20 true
```

## Comprobar un rango

En matemáticas se escribe `0 <= nota <= 10`. En Java eso **no compila**: hay que partirlo en dos comparaciones unidas por `&&`.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 0 && nota <= 10) {
            System.out.println("Nota válida");
        } else {
            System.out.println("Nota fuera de rango");
        }
    }
}
```
```stdin
11
```

Para comprobar que un valor está **fuera** del rango se usa `||`: `nota < 0 || nota > 10`.

## Negar una condición: las leyes de De Morgan

Negar una condición compuesta tiene truco. «No (es festivo **y** llueve)» no equivale a «no es festivo **y** no llueve». Las **leyes de De Morgan** dicen cómo se hace: se niega cada parte y se cambia el operador.

| Condición | Su negación |
| --- | --- |
| `a && b` | `!a \|\| !b` |
| `a \|\| b` | `!a && !b` |
| `x >= 0 && x <= 10` | `x < 0 \|\| x > 10` |

Y recuerda que lo contrario de `>` es `<=` (no `<`), y lo contrario de `>=` es `<`.

```java-run
public class Main {
    public static void main(String[] args) {
        int x = 15;
        System.out.println(!(x >= 0 && x <= 10));
        System.out.println(x < 0 || x > 10);
    }
}
```

## Cortocircuito

`&&` y `||` evalúan de izquierda a derecha y **se detienen en cuanto conocen el resultado**. Esto, además de ahorrar trabajo, permite proteger operaciones peligrosas:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int total = teclado.nextInt();
        int personas = teclado.nextInt();

        if (personas != 0 && total / personas >= 10) {
            System.out.println("Tocan a 10 o más");
        } else {
            System.out.println("Tocan a menos de 10 (o no hay nadie)");
        }
    }
}
```
```stdin
50 0
```

Si `personas` es 0, la primera parte ya es falsa y la división **ni se intenta**. Con el orden al revés (`total / personas >= 10 && personas != 0`) el programa se detendría con una `ArithmeticException`.

## Variables boolean con nombre

Cuando una condición crece, guárdala por partes en variables `boolean` con buenos nombres. El `if` se lee casi como una frase:

```java
boolean esFinDeSemana = dia == 6 || dia == 7;
boolean estaDeVacaciones = mes == 8;

if (esFinDeSemana || estaDeVacaciones) {
    System.out.println("Hoy no hay clase");
}
```

> **Ojo:** No escribas `if (esFinDeSemana == true)`. La variable ya es un `boolean`: basta `if (esFinDeSemana)`. Y para lo contrario, `if (!esFinDeSemana)`.

## El operador ternario

El **operador ternario** elige entre dos valores según una condición. Tiene tres partes: `condición ? valorSiCierto : valorSiFalso`.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        String resultado = nota >= 5 ? "Aprobado" : "Suspenso";
        System.out.println(resultado);

        int a = 7, b = 12;
        int mayor = a > b ? a : b;
        System.out.println("El mayor es " + mayor);
    }
}
```
```stdin
4
```

Es una **expresión**: produce un valor, así que puede usarse en una asignación o directamente dentro de un `println`. Es muy cómodo para elegir un valor sencillo, por ejemplo un singular o un plural:

```java
System.out.println(puntos + (puntos == 1 ? " punto" : " puntos"));
```

> **Moka:** El ternario es para **elegir un valor**, no para sustituir todos los `if`. Si te ves anidando un ternario dentro de otro, vuelve al `if-else`: el compilador lo entiende, pero tus compañeros no.
