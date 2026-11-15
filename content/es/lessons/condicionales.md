Hasta ahora tus programas hacían siempre lo mismo: ejecutaban todas las sentencias, una detrás de otra. Un programa útil tiene que **decidir**: ¿aprueba o suspende?, ¿hay saldo suficiente?, ¿la contraseña es correcta? Las sentencias que permiten decidir se llaman **condicionales**.

## La sentencia if

`if` ejecuta un bloque de código **solo si** una condición es verdadera. La condición va entre paréntesis y tiene que ser una expresión `boolean`:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 5) {
            System.out.println("Has aprobado");
        }

        System.out.println("Fin del programa");
    }
}
```
```stdin
7
```

Cambia la entrada por un `3` y vuelve a ejecutar: el mensaje desaparece, pero la última línea se imprime igualmente porque está **fuera** del bloque del `if`.

## if-else: dos caminos

Con `else` añades el bloque que se ejecuta cuando la condición es falsa. Siempre se ejecuta uno de los dos, nunca ambos:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();

        if (numero % 2 == 0) {
            System.out.println(numero + " es par");
        } else {
            System.out.println(numero + " es impar");
        }
    }
}
```
```stdin
14
```

## else if: varios casos

Cuando hay más de dos posibilidades se encadenan condiciones con `else if`. Java las comprueba **en orden** y ejecuta solo el bloque de la **primera** que se cumple; las demás ni se miran:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 9) {
            System.out.println("Sobresaliente");
        } else if (nota >= 7) {
            System.out.println("Notable");
        } else if (nota >= 5) {
            System.out.println("Aprobado");
        } else {
            System.out.println("Suspenso");
        }
    }
}
```
```stdin
8
```

El orden importa. Si la primera condición fuera `nota >= 5`, un 10 saldría como «Aprobado», porque esa condición ya se cumple y ahí termina la cadena. El `else` final es opcional: recoge todo lo que no ha entrado en ningún caso anterior.

## Las llaves y la sangría

Si el bloque tiene una sola sentencia, Java permite omitir las llaves. Es una mala idea:

```java
if (saldo < 0)
    System.out.println("Cuenta en números rojos");
    bloquearTarjeta();   // ¡esto se ejecuta SIEMPRE!
```

La sangría engaña: sin llaves, el `if` solo controla la primera sentencia. **Pon siempre llaves**, aunque haya una sola línea.

> **Ojo:** No pongas punto y coma detrás de la condición: `if (nota >= 5);` es un `if` con el cuerpo vacío, y el bloque que venga después se ejecutará siempre. El compilador no avisa.

## Condicionales anidados

Dentro de un bloque `if` puede haber otro `if`. Cada nivel añade un nivel de sangría:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad = teclado.nextInt();
        boolean tieneEntrada = teclado.nextBoolean();

        if (edad >= 18) {
            if (tieneEntrada) {
                System.out.println("Adelante");
            } else {
                System.out.println("Necesitas una entrada");
            }
        } else {
            System.out.println("Solo mayores de edad");
        }
    }
}
```
```stdin
20 false
```

Más de dos o tres niveles de anidamiento hacen el código difícil de leer. En la lección sobre condiciones compuestas verás cómo aplanarlo con `&&` y `||`.

## Ámbito de las variables

Una variable declarada dentro de un bloque **solo existe dentro de ese bloque**. Fuera de sus llaves, el compilador no la conoce:

```java-run
public class Main {
    public static void main(String[] args) {
        int nota = 8;

        if (nota >= 5) {
            String mensaje = "Aprobado";
        }

        System.out.println(mensaje);
    }
}
```

El error se arregla declarando `mensaje` **antes** del `if` y asignándole el valor dentro. A esa zona en la que una variable es visible se la llama su **ámbito**.

> **Moka:** Un truco para leer condicionales: lee `if` como «si», `else if` como «si no, si» y `else` como «si no». Si la frase en voz alta no tiene sentido, la condición tampoco.
