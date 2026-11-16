Un programa que funciona puede estar, a la vez, mal escrito: métodos de cien líneas, nombres que no dicen nada, el mismo código copiado en cinco sitios. Funciona hoy, pero cada cambio cuesta más que el anterior y cada corrección rompe otra cosa. La **refactorización** es la disciplina de mejorar el código sin cambiar lo que hace.

## Qué es refactorizar

**Refactorizar** es modificar la **estructura interna** del código para hacerlo más fácil de entender y de cambiar, **sin alterar su comportamiento observable**. Al terminar, el programa hace exactamente lo mismo que antes, con las mismas entradas y salidas.

Refactorizar no es:

- **Corregir errores**: eso cambia el comportamiento.
- **Añadir funcionalidades**: también lo cambia.
- **Reescribir desde cero**: la refactorización avanza en pasos pequeños y seguros.

Kent Beck lo resume en la metáfora de los **dos sombreros**: o estás añadiendo funcionalidad, o estás refactorizando, pero nunca las dos cosas a la vez.

## Por qué refactorizar

- El código se lee muchas más veces de las que se escribe. Si se entiende mejor, se trabaja más rápido.
- Facilita encontrar errores: el código claro esconde menos defectos.
- Reduce la **deuda técnica**: los atajos que se tomaron para ir rápido y que, como una deuda, generan intereses (cada cambio cuesta más) hasta que se pagan.
- Prepara el código para el siguiente cambio: muchas veces, refactorizar primero hace trivial añadir lo nuevo.

## Cuándo refactorizar

- **Regla de tres**: la primera vez haces algo; la segunda, lo duplicas con cierta incomodidad; la tercera, refactorizas.
- **Antes de añadir una funcionalidad**, si el código actual la dificulta.
- **Al corregir un error**, si cuesta entender el código.
- **En las revisiones de código** de los compañeros.
- Como paso del ciclo **TDD**: rojo, verde, refactorizar.

## La red de seguridad: las pruebas

¿Cómo sabes que no has cambiado el comportamiento? Con **pruebas automáticas** (UT3). El proceso es:

1. Asegúrate de que hay pruebas y de que **pasan**.
2. Haz un cambio **pequeño**.
3. Ejecuta las pruebas.
4. Si pasan, sigue; si fallan, deshaz el último cambio.

Sin pruebas, refactorizar es arriesgado. Por eso los IDE ofrecen refactorizaciones **automáticas** (renombrar, extraer método, mover…), que son seguras porque el IDE entiende el código.

## Malos olores

Martin Fowler llamó **malos olores** (*code smells*) a los síntomas de que el código necesita refactorización. No son errores (el código funciona), sino señales de un problema de diseño:

| Mal olor | Síntoma |
| --- | --- |
| **Código duplicado** | El mismo fragmento, o casi, en varios sitios. Un cambio obliga a modificarlos todos |
| **Método largo** | Un método que hace muchas cosas y no cabe en la pantalla |
| **Clase grande** | Una clase con demasiados atributos y métodos: hace demasiado |
| **Lista de parámetros larga** | Métodos con cinco, seis o más parámetros |
| **Nombres poco claros** | `x`, `aux`, `datos2`, `hacerCosa()` |
| **Números mágicos** | Literales sin explicar: `if (estado == 3)`, `precio * 1.21` |
| **Comentarios que explican código confuso** | Si hace falta explicar qué hace, mejor reescribirlo para que se entienda |
| **Sentencias `switch` repetidas** | El mismo `switch` sobre un tipo en varios sitios (falta polimorfismo) |
| **Envidia de funcionalidades** | Un método que usa más los datos de otra clase que los de la suya |
| **Grupos de datos** | Las mismas tres variables viajando siempre juntas (deberían ser una clase) |
| **Código muerto** | Código que nunca se ejecuta: métodos sin usar, ramas imposibles |
| **Generalidad especulativa** | Código preparado «por si acaso» para algo que nunca llegó |

## Un ejemplo

Este método funciona, pero huele: es largo, tiene un número mágico, repite el cálculo del total y mezcla calcular con imprimir.

```java-run
public class Main {
    public static void main(String[] args) {
        String[] productos = { "teclado", "ratón", "monitor" };
        double[] precios = { 30, 15, 180 };
        int[] unidades = { 2, 3, 1 };
        imprimirFactura(productos, precios, unidades, true);
    }

    static void imprimirFactura(String[] p, double[] pr, int[] u, boolean vip) {
        double t = 0;
        for (int i = 0; i < p.length; i++) {
            System.out.printf("%-10s %3d x %7.2f = %8.2f%n", p[i], u[i], pr[i], pr[i] * u[i]);
            t = t + pr[i] * u[i];
        }
        if (vip) {
            t = t - t * 0.1;
        }
        System.out.printf("Total: %.2f%n", t);
        System.out.printf("Con IVA: %.2f%n", t * 1.21);
    }
}
```

Y refactorizado, con **exactamente la misma salida**:

```java-run
public class Main {
    static final double DESCUENTO_VIP = 0.10;
    static final double IVA = 0.21;

    public static void main(String[] args) {
        String[] productos = { "teclado", "ratón", "monitor" };
        double[] precios = { 30, 15, 180 };
        int[] unidades = { 2, 3, 1 };
        imprimirFactura(productos, precios, unidades, true);
    }

    static void imprimirFactura(String[] productos, double[] precios, int[] unidades, boolean esVip) {
        for (int i = 0; i < productos.length; i++) {
            imprimirLinea(productos[i], unidades[i], precios[i]);
        }
        double total = aplicarDescuento(subtotal(precios, unidades), esVip);
        System.out.printf("Total: %.2f%n", total);
        System.out.printf("Con IVA: %.2f%n", total * (1 + IVA));
    }

    static void imprimirLinea(String producto, int unidades, double precio) {
        System.out.printf("%-10s %3d x %7.2f = %8.2f%n", producto, unidades, precio, precio * unidades);
    }

    static double subtotal(double[] precios, int[] unidades) {
        double suma = 0;
        for (int i = 0; i < precios.length; i++) {
            suma += precios[i] * unidades[i];
        }
        return suma;
    }

    static double aplicarDescuento(double importe, boolean esVip) {
        return esVip ? importe * (1 - DESCUENTO_VIP) : importe;
    }
}
```

Es más largo, pero cada método hace una cosa y se lee como una descripción de lo que ocurre. Además, ahora `subtotal` y `aplicarDescuento` se pueden probar por separado.

> **Ojo:** Refactorizar no es «dejarlo bonito» sin motivo ni cambiar código que funciona y nadie va a tocar. Se refactoriza el código en el que se trabaja, para hacer más fácil el trabajo de ahora y el siguiente.

> **Moka:** Cualquiera puede escribir código que entienda un ordenador. Los buenos programadores escriben código que entienden las personas.
