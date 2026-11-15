Ya sabes guardar datos. Ahora toca **hacer cosas con ellos**: calcular, comparar y combinar condiciones. Las herramientas para eso son los operadores.

## Constantes: variables que no varían

Hay valores que no deben cambiar durante la ejecución: el IVA, los minutos de una hora, el número máximo de intentos. Se declaran con la palabra **`final`** y, por convenio, en mayúsculas:

```java-run
public class Main {
    public static void main(String[] args) {
        final int MINUTOS_POR_HORA = 60;
        final double IVA = 0.21;

        System.out.println(MINUTOS_POR_HORA);
        System.out.println(IVA);

        // Quita las barras de la línea siguiente y ejecuta:
        // IVA = 0.10;
    }
}
```

Si intentas modificar una constante, el programa **no compila**. Las constantes dan nombre a los «números mágicos» (¿qué era aquel `60`?) y evitan que alguien los cambie por error.

## Operadores aritméticos

| Operador | Operación | Ejemplo | Resultado |
| --- | --- | --- | --- |
| `+` | Suma | `7 + 2` | `9` |
| `-` | Resta | `7 - 2` | `5` |
| `*` | Multiplicación | `7 * 2` | `14` |
| `/` | División | `7 / 2` | `3` ⚠️ |
| `%` | Resto (módulo) | `7 % 2` | `1` |

Una **expresión** es cualquier combinación de valores, variables y operadores que produce un resultado: `7 + 2`, `precio * cantidad`, `edad >= 18`.

## La división entera

El resultado de la tabla que más sorprende es `7 / 2`. Cuando **los dos operandos son enteros**, Java hace una **división entera** y descarta los decimales (no redondea: trunca). Basta con que uno de los dos sea decimal para obtener una división real:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2);
        System.out.println(7.0 / 2);
        System.out.println(7 % 2);
    }
}
```

El operador **`%`** devuelve el **resto** de la división entera. Juntos, `/` y `%` resuelven una cantidad enorme de problemas: saber si un número es par (`n % 2 == 0`), separar las cifras de un número o convertir unidades:

```java-run
public class Main {
    public static void main(String[] args) {
        final int MINUTOS_POR_HORA = 60;
        int duracion = 135;

        int horas = duracion / MINUTOS_POR_HORA;
        int minutos = duracion % MINUTOS_POR_HORA;

        System.out.println(horas + " h " + minutos + " min");
    }
}
```

> **Ojo:** Dividir un entero entre cero (`5 / 0`) no es un error de compilación: el programa arranca y se detiene con una **excepción** `ArithmeticException`. Es tu primer error *en tiempo de ejecución*.

## Asignación compuesta, incremento y decremento

Modificar una variable a partir de su propio valor es tan frecuente que tiene atajos:

| Atajo | Equivale a |
| --- | --- |
| `x += 5` | `x = x + 5` |
| `x -= 5` | `x = x - 5` |
| `x *= 2` | `x = x * 2` |
| `x /= 2` | `x = x / 2` |
| `x %= 3` | `x = x % 3` |
| `x++` | `x = x + 1` |
| `x--` | `x = x - 1` |

```java-run
public class Main {
    public static void main(String[] args) {
        int puntos = 10;
        puntos += 5;
        puntos *= 2;
        puntos--;
        System.out.println(puntos);
    }
}
```

`++` y `--` pueden ir delante (`++x`) o detrás (`x++`) de la variable. Si la sentencia solo hace eso, da igual. Dentro de una expresión mayor **no** da igual: `++x` incrementa y luego usa el valor; `x++` usa el valor y luego incrementa. Para evitar líos, úsalos en una sentencia aparte.

## Operadores relacionales

Comparan dos valores y devuelven un **`boolean`**:

| Operador | Significado |
| --- | --- |
| `==` | Igual a |
| `!=` | Distinto de |
| `>` `<` | Mayor que, menor que |
| `>=` `<=` | Mayor o igual, menor o igual |

```java-run
public class Main {
    public static void main(String[] args) {
        int edad = 17;
        boolean esMayorDeEdad = edad >= 18;
        System.out.println(esMayorDeEdad);
        System.out.println(edad % 2 == 0);
    }
}
```

> **Ojo:** `=` asigna y `==` compara. Confundirlos es un clásico. Y recuerda: `==` sirve para tipos primitivos; para comparar el contenido de dos `String` se usa otro mecanismo (`equals`) que verás más adelante.

## Operadores lógicos

Combinan valores `boolean` para formar condiciones más complejas:

| Operador | Nombre | Es `true` cuando... |
| --- | --- | --- |
| `a && b` | Y (AND) | **los dos** son `true` |
| `a \|\| b` | O (OR) | **al menos uno** es `true` |
| `!a` | NO (NOT) | `a` es `false` |

```java-run
public class Main {
    public static void main(String[] args) {
        int edad = 20;
        boolean tieneEntrada = false;
        boolean esVip = true;

        boolean puedeEntrar = (edad >= 18 && tieneEntrada) || esVip;
        System.out.println(puedeEntrar);
        System.out.println(!puedeEntrar);
    }
}
```

`&&` y `||` evalúan en **cortocircuito**: si con el primer operando ya se conoce el resultado, el segundo ni se mira. En `false && loQueSea` el resultado siempre es `false`.

## Precedencia: quién va primero

Cuando una expresión mezcla operadores, Java sigue un orden de **precedencia**. De mayor a menor:

1. Paréntesis `( )`
2. Unarios: `++` `--` `!` `-` (signo)
3. Multiplicativos: `*` `/` `%`
4. Aditivos: `+` `-`
5. Relacionales: `<` `<=` `>` `>=`
6. Igualdad: `==` `!=`
7. Lógico Y: `&&`
8. Lógico O: `||`
9. Asignación: `=` `+=` `-=` ...

A igual precedencia, se evalúa de izquierda a derecha.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(2 + 3 * 4);
        System.out.println((2 + 3) * 4);
        System.out.println(10 - 4 - 3);
    }
}
```

> **Moka:** No hace falta memorizar la tabla. Ante la duda, pon **paréntesis**: no cuestan nada y dejan clara tu intención.
