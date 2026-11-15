La biblioteca de Java trae resueltas muchísimas tareas habituales. En esta lección conocerás tres herramientas que usarás a diario: la clase `Math` para los cálculos, `Random` para el azar y las clases envoltorio, que convierten los tipos primitivos en objetos.

## La clase Math

`Math` reúne las operaciones matemáticas. Todos sus métodos son **estáticos**: no se crea ningún objeto, se llaman directamente sobre la clase.

| Método | Qué calcula | Ejemplo | Resultado |
| --- | --- | --- | --- |
| `Math.abs(x)` | Valor absoluto | `Math.abs(-7)` | `7` |
| `Math.max(a, b)` / `Math.min(a, b)` | Mayor / menor | `Math.max(3, 9)` | `9` |
| `Math.pow(base, exp)` | Potencia | `Math.pow(2, 10)` | `1024.0` |
| `Math.sqrt(x)` | Raíz cuadrada | `Math.sqrt(144)` | `12.0` |
| `Math.round(x)` | Redondeo al entero más cercano | `Math.round(2.5)` | `3` |
| `Math.floor(x)` | Redondeo hacia abajo | `Math.floor(2.9)` | `2.0` |
| `Math.ceil(x)` | Redondeo hacia arriba | `Math.ceil(2.1)` | `3.0` |
| `Math.PI` | La constante π | | `3.14159...` |

```java-run
public class Main {
    public static void main(String[] args) {
        double radio = 5;
        double area = Math.PI * Math.pow(radio, 2);

        System.out.println(area);
        System.out.println(Math.round(area));
        System.out.printf("%.2f%n", area);

        System.out.println(Math.sqrt(144));
        System.out.println(Math.abs(3 - 10));
    }
}
```

Fíjate en los tipos: `pow` y `sqrt` devuelven siempre `double`, y `round` devuelve un `long`. Si quieres un `int` hace falta un casting: `int n = (int) Math.round(7.6);`.

## Redondear no es truncar

Hay cuatro formas de pasar de decimal a entero y no dan lo mismo:

```java-run
public class Main {
    public static void main(String[] args) {
        double x = 7.6;

        System.out.println((int) x);        // trunca
        System.out.println(Math.round(x));  // al más cercano
        System.out.println(Math.floor(x));  // hacia abajo
        System.out.println(Math.ceil(x));   // hacia arriba
    }
}
```

Cambia `x` por `-7.6` y observa cómo cambian los resultados: truncar y redondear hacia abajo dejan de coincidir.

## Números aleatorios: Random

Para simular un dado, barajar o elegir al azar se usa la clase `Random`, del paquete `java.util`. Se crea un objeto y se le van pidiendo números:

| Método | Devuelve |
| --- | --- |
| `nextInt(n)` | Un entero entre `0` y `n - 1` |
| `nextInt(a, b)` | Un entero entre `a` y `b - 1` |
| `nextDouble()` | Un decimal entre `0.0` y `1.0` (sin llegar a 1) |
| `nextBoolean()` | `true` o `false` |

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random azar = new Random();

        int dado = azar.nextInt(6) + 1;        // de 1 a 6
        int nota = azar.nextInt(0, 11);        // de 0 a 10
        boolean cara = azar.nextBoolean();

        System.out.println("Dado: " + dado);
        System.out.println("Nota: " + nota);
        System.out.println(cara ? "Cara" : "Cruz");
    }
}
```

Ejecútalo varias veces: cada vez sale algo distinto. El límite superior **nunca se incluye**: para un dado se pide `nextInt(6)`, que da de 0 a 5, y se le suma 1.

> **Ojo:** La fórmula general para un entero entre `min` y `max`, ambos incluidos, es `azar.nextInt(max - min + 1) + min`. Olvidar el `+ 1` es un error por uno clásico: el máximo no saldría nunca.

Verás también código que usa `Math.random()`, que devuelve un `double` entre 0 y 1. Funciona, pero `Random` es más cómoda y más clara.

## Clases envoltorio

Los tipos primitivos no son objetos: no tienen métodos y hay sitios donde no se pueden usar (por ejemplo, en las colecciones que verás más adelante). Para eso, cada primitivo tiene una **clase envoltorio** (*wrapper*) que guarda su valor dentro de un objeto:

| Primitivo | Envoltorio |
| --- | --- |
| `int` | `Integer` |
| `long` | `Long` |
| `double` | `Double` |
| `char` | `Character` |
| `boolean` | `Boolean` |

Se llaman igual pero con mayúscula, salvo `Integer` y `Character`.

## Autoboxing

Java convierte entre el primitivo y su envoltorio **automáticamente**. Meter un `int` en un `Integer` se llama *autoboxing*; sacarlo, *unboxing*:

```java-run
public class Main {
    public static void main(String[] args) {
        Integer envuelto = 42;      // autoboxing: int → Integer
        int normal = envuelto;      // unboxing: Integer → int

        System.out.println(envuelto + normal);
    }
}
```

Una diferencia importante: un `Integer` es un objeto, así que **puede valer `null`**, y hacer unboxing de un `null` provoca un `NullPointerException`. Y, como con cualquier objeto, dos `Integer` se comparan con `equals`, no con `==`.

## Lo más útil: sus métodos estáticos

En el día a día, las clases envoltorio se usan sobre todo por sus métodos estáticos y sus constantes:

```java-run
public class Main {
    public static void main(String[] args) {
        // Conversiones entre texto y número
        int n = Integer.parseInt("2025");
        double d = Double.parseDouble("3.5");
        String texto = Integer.toString(255);

        System.out.println(n + 1);
        System.out.println(d * 2);
        System.out.println(texto.length());

        // Límites de cada tipo
        System.out.println(Integer.MAX_VALUE);
        System.out.println(Integer.MIN_VALUE);

        // Otras bases
        System.out.println(Integer.toBinaryString(10));
        System.out.println(Integer.parseInt("ff", 16));
    }
}
```

`Character` tiene además métodos para clasificar caracteres, muy prácticos al procesar texto:

```java-run
public class Main {
    public static void main(String[] args) {
        String clave = "Java21!";
        int letras = 0;
        int digitos = 0;

        for (int i = 0; i < clave.length(); i++) {
            char c = clave.charAt(i);
            if (Character.isLetter(c)) {
                letras++;
            } else if (Character.isDigit(c)) {
                digitos++;
            }
        }

        System.out.println("Letras: " + letras + ", dígitos: " + digitos);
        System.out.println(Character.toUpperCase('a'));
        System.out.println(Character.isUpperCase('J'));
    }
}
```

> **Moka:** Antes de programar un cálculo «de toda la vida» (una potencia, un máximo, un redondeo), pregúntate si ya existe en `Math`. Casi siempre existe, está probado y es más rápido que el tuyo.
