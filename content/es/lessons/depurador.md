Las pruebas te dicen **que** algo falla; encontrar **dónde** y **por qué** es la **depuración**. Llenar el código de `System.out.println` funciona para programas pequeños, pero la herramienta profesional es el **depurador** (*debugger*) del IDE, que permite detener el programa, mirar dentro y avanzar instrucción a instrucción.

> **En este playground** no hay depurador interactivo. Los ejemplos de esta lección se ejecutan normalmente; para practicar con el depurador, cópialos en tu IDE y sigue los pasos que se indican.

## El proceso de depuración

1. **Reproducir** el fallo: encontrar una entrada que lo provoque siempre. Sin esto, no hay forma de saber si se ha arreglado.
2. **Localizar** el defecto: reducir la zona del código donde puede estar.
3. **Entender** la causa: no basta con ver dónde, hay que saber por qué.
4. **Corregir** el defecto.
5. **Comprobar** que el fallo ha desaparecido y que no se ha roto nada más (pruebas de regresión). Lo ideal es convertir la entrada que fallaba en un nuevo caso de prueba.

## Puntos de ruptura

Un **punto de ruptura** (*breakpoint*) es una marca en una línea donde el programa **se detiene** al ejecutarse en modo depuración. Se pone haciendo clic en el margen izquierdo del editor, junto al número de línea (aparece un punto rojo). Después se lanza el programa con «Depurar» (el icono del insecto) en lugar de «Ejecutar».

Cuando se detiene, el IDE muestra:

- **Variables**: el valor actual de todas las variables locales y los atributos del objeto.
- **Pila de llamadas** (*frames*): qué método llamó a cuál hasta llegar ahí. Es la misma información que la traza de una excepción, pero en vivo.
- **Expresiones vigiladas** (*watches*): expresiones que se recalculan en cada paso, como `total / contador` o `lista.size()`.

### Puntos de ruptura especiales

- **Condicionales**: solo se detienen si se cumple una condición, por ejemplo `i == 500`. Imprescindibles en bucles largos.
- **De excepción**: detienen el programa en el momento en que se lanza una excepción de un tipo, antes de que se propague.
- **De registro** (*logpoints*): no detienen, solo escriben un mensaje en la consola. Como un `println` que no ensucia el código.

## Avanzar paso a paso

Con el programa detenido, se controla la ejecución:

| Acción | Atajo (IntelliJ) | Qué hace |
| --- | --- | --- |
| **Step over** (pasar por encima) | F8 | Ejecuta la línea actual entera y se para en la siguiente. Si hay una llamada a un método, lo ejecuta sin entrar |
| **Step into** (entrar) | F7 | Si la línea llama a un método, entra en él y se para en su primera línea |
| **Step out** (salir) | Shift+F8 | Termina el método actual y se para al volver a quien lo llamó |
| **Run to cursor** | Alt+F9 | Continúa hasta la línea donde está el cursor |
| **Resume** (continuar) | F9 | Sigue ejecutando hasta el siguiente punto de ruptura |
| **Evaluate expression** | Alt+F8 | Calcula cualquier expresión con los valores actuales |

También se puede **cambiar el valor de una variable** en pleno programa, para probar qué pasaría con otro valor sin volver a empezar.

## Un ejemplo para practicar

Este programa debería calcular la media de las notas aprobadas, pero da un resultado erróneo:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = { 4, 7, 9, 3, 5 };
        System.out.println("Media de aprobados: " + mediaAprobados(notas));
    }

    static double mediaAprobados(int[] notas) {
        int suma = 0;
        int aprobados = 0;
        for (int i = 0; i < notas.length; i++) {
            if (notas[i] >= 5) {
                suma += notas[i];
            }
            aprobados++;
        }
        return (double) suma / aprobados;
    }
}
```

La media de 7, 9 y 5 es 7, pero sale 4,2. Para encontrar el fallo en tu IDE:

1. Pon un punto de ruptura en la línea `if (notas[i] >= 5)`.
2. Lanza en modo depuración y vigila `suma` y `aprobados`.
3. Avanza con *step over* vuelta a vuelta: verás que `aprobados` sube también cuando la nota es un 4.

El `aprobados++` está fuera del `if`. Un `println` dentro del bucle habría llevado a lo mismo, pero el depurador no obliga a tocar el código.

## Depurar sin depurador

Cuando no hay depurador disponible (en un servidor, en este playground), se recurre a:

- **Trazas** con `System.err.println`, que no se mezclan con la salida normal.
- **Registros** (*logs*) con niveles, usando una biblioteca de *logging* (`java.util.logging`, SLF4J): se dejan en el código y se activan cuando hace falta.
- **Aserciones**: `assert condición : "mensaje";` comprueba algo que debería ser siempre cierto y lanza `AssertionError` si no lo es. Solo se comprueban si la JVM se lanza con `-ea` (*enable assertions*).
- **Reducir el problema**: quitar código hasta quedarse con el mínimo que sigue fallando.

## Errores típicos que se descubren depurando

- Variables que se actualizan en el sitio equivocado (dentro o fuera de un bloque).
- Bucles que dan una vuelta de más o de menos (*off-by-one*).
- Condiciones con `<` en vez de `<=`, o con `&&` en vez de `||`.
- Comparar textos con `==` en vez de `equals`.
- División entera donde se esperaba decimal.
- Un objeto modificado a través de otra referencia (UT4 de Programación).

> **Ojo:** No «arregles» un fallo cambiando cosas al azar hasta que funcione. Si no sabes por qué ha dejado de fallar, probablemente has escondido el defecto, no lo has corregido.

> **Moka:** El depurador te deja ver lo que el programa hace de verdad, no lo que tú crees que hace. Casi siempre, el error está en la diferencia entre las dos cosas.
