Un método puede llamar a otros métodos. ¿Y a sí mismo? También. Un método que se llama a sí mismo es un método **recursivo**, y la técnica, la **recursividad**, permite resolver con muy pocas líneas problemas que con bucles resultan enrevesados.

## La idea

La recursividad consiste en resolver un problema reduciéndolo a **una versión más pequeña del mismo problema**. Piensa en una cola del cine: para saber qué puesto ocupas, le preguntas a la persona de delante cuál es el suyo y le sumas uno. Ella hace lo mismo con la de delante... hasta llegar a la primera, que no pregunta a nadie: sabe que es la número 1.

Ahí están las dos piezas de todo método recursivo:

- El **caso base**: una situación tan sencilla que se resuelve directamente, sin más llamadas (la primera persona de la cola).
- El **caso recursivo**: el método se llama a sí mismo con un problema **más pequeño**, que se acerca al caso base.

## Un primer ejemplo

Una cuenta atrás sin bucles:

```java-run
public class Main {
    public static void main(String[] args) {
        cuentaAtras(5);
    }

    static void cuentaAtras(int n) {
        if (n == 0) {                    // caso base
            System.out.println("¡Despegue!");
        } else {                         // caso recursivo
            System.out.println(n);
            cuentaAtras(n - 1);
        }
    }
}
```

Cada llamada imprime su número y le pasa el trabajo restante a una llamada con `n - 1`. Cuando `n` llega a 0, la cadena se detiene.

## El factorial

El ejemplo canónico. El factorial de `n` se define matemáticamente de forma recursiva:

- `0! = 1` (caso base)
- `n! = n × (n − 1)!` (caso recursivo)

El código es una traducción literal de la definición:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(factorial(5));
    }

    static long factorial(int n) {
        if (n == 0) {
            return 1;
        }
        return n * factorial(n - 1);
    }
}
```

## Cómo se ejecuta: la pila de llamadas

Para calcular `factorial(3)`, Java necesita `factorial(2)`; para este, `factorial(1)`; y para este, `factorial(0)`. Cada llamada queda **en espera** hasta que termina la siguiente, y cada una tiene **sus propias variables locales** (su propio `n`). Java las apila en la **pila de llamadas**:

| Paso | Qué ocurre |
| --- | --- |
| 1 | `factorial(3)` necesita `factorial(2)` y espera |
| 2 | `factorial(2)` necesita `factorial(1)` y espera |
| 3 | `factorial(1)` necesita `factorial(0)` y espera |
| 4 | `factorial(0)` es el caso base: devuelve **1** |
| 5 | `factorial(1)` devuelve 1 × 1 = **1** |
| 6 | `factorial(2)` devuelve 2 × 1 = **2** |
| 7 | `factorial(3)` devuelve 3 × 2 = **6** |

Hay un viaje de **ida** (las llamadas se apilan) y uno de **vuelta** (se resuelven en orden inverso). Este programa lo deja a la vista:

```java-run
public class Main {
    public static void main(String[] args) {
        bajarYSubir(3);
    }

    static void bajarYSubir(int n) {
        if (n == 0) {
            System.out.println("-- caso base --");
            return;
        }
        System.out.println("Ida: " + n);
        bajarYSubir(n - 1);
        System.out.println("Vuelta: " + n);
    }
}
```

Lo que está **antes** de la llamada recursiva se ejecuta a la ida; lo que está **después**, a la vuelta.

## Sin caso base: StackOverflowError

Si el método no tiene caso base, o las llamadas no se acercan a él, la recursión no termina nunca. Pero a diferencia de un bucle infinito, cada llamada ocupa memoria en la pila, y la pila se acaba:

```java-run
public class Main {
    public static void main(String[] args) {
        infinito(1);
    }

    static void infinito(int n) {
        infinito(n + 1);
    }
}
```

El programa se detiene con un `StackOverflowError`: la pila se ha desbordado.

> **Ojo:** Antes de dar por bueno un método recursivo comprueba dos cosas: que **tiene un caso base** y que **cada llamada se acerca a él**. `factorial(n + 1)` o `factorial(n)` no se acercan a ninguna parte.

## Más ejemplos

**Sumar las cifras de un número**: la suma de las cifras de 472 es 2 más la suma de las cifras de 47.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(sumaCifras(472));
    }

    static int sumaCifras(int n) {
        if (n < 10) {
            return n;
        }
        return n % 10 + sumaCifras(n / 10);
    }
}
```

**La sucesión de Fibonacci** (1, 1, 2, 3, 5, 8, 13...): cada término es la suma de los dos anteriores. Aquí hay **dos** llamadas recursivas:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            System.out.print(fibonacci(i) + " ");
        }
        System.out.println();
    }

    static int fibonacci(int n) {
        if (n <= 2) {
            return 1;
        }
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}
```

## ¿Recursividad o bucle?

Todo lo que se hace con recursividad se puede hacer con bucles, y al revés. ¿Cuál elegir?

| | Bucle (iterativo) | Recursivo |
| --- | --- | --- |
| Memoria | Poca | Una entrada en la pila por cada llamada |
| Velocidad | Normalmente mayor | Coste extra de cada llamada |
| Claridad | Mejor para repeticiones simples | Mejor cuando el problema es recursivo por naturaleza |

El `fibonacci` recursivo de arriba es elegante pero muy ineficiente: calcula los mismos valores una y otra vez (prueba con `fibonacci(45)`). El factorial o una suma se escriben igual de bien con un `for`. La recursividad brilla más adelante, con estructuras que son recursivas en sí mismas: carpetas que contienen carpetas, árboles, ordenaciones del tipo «divide y vencerás».

> **Moka:** Para escribir un método recursivo, no intentes seguir todas las llamadas de cabeza. Fíate: da por hecho que el método **ya funciona** para el problema pequeño y úsalo para resolver el grande. Es un acto de fe, pero funciona.
