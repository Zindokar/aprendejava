Las pruebas de caja negra miran el programa desde fuera. Las de **caja blanca** (o de caja de cristal) lo miran **por dentro**: se diseñan a partir del **código**, con el objetivo de que las pruebas recorran sus instrucciones, sus decisiones y sus caminos. Así se descubre código que ninguna prueba ejecuta y, por tanto, que nadie ha comprobado.

## Cobertura

La **cobertura** mide qué parte del código ejecutan las pruebas. Hay varios criterios, de menos a más exigente:

| Criterio | Qué exige | Ejemplo con `if (a > 0 && b > 0)` |
| --- | --- | --- |
| **De sentencias** | Que cada instrucción se ejecute al menos una vez | Basta un caso que entre en el `if` |
| **De decisiones** (de ramas) | Que cada decisión tome el valor verdadero y el falso | Un caso que entre y otro que no |
| **De condiciones** | Que cada condición simple (`a > 0`, `b > 0`) sea verdadera y falsa | `a` y `b` deben tomar los dos valores |
| **De caminos** | Que se recorran todos los caminos posibles del programa | Crece muy rápido: con bucles, puede ser infinito |

La cobertura del 100 % de sentencias es un mínimo razonable, pero no garantiza nada: una línea ejecutada no es una línea **correcta**. Las herramientas de cobertura (JaCoCo, la integrada en IntelliJ) colorean de verde las líneas ejecutadas por las pruebas y de rojo las que no.

## El grafo de flujo

Para analizar los caminos se dibuja el código como un **grafo de flujo**:

- Cada **nodo** representa una o varias sentencias que se ejecutan seguidas, o una condición.
- Cada **arista** representa un posible paso de un nodo a otro.
- Las **regiones** son las zonas cerradas que delimitan las aristas, contando también la exterior.

```java
static String clasificar(int n) {
    String r;                       // 1
    if (n < 0) {                    // 1
        r = "negativo";             // 2
    } else if (n == 0) {            // 3
        r = "cero";                 // 4
    } else {
        r = "positivo";             // 5
    }
    return r;                       // 6
}
```

```text
        (1) n<0?
       /       \
     (2)       (3) n==0?
      |       /       \
      |     (4)       (5)
       \     |       /
        \    |      /
            (6)
```

## Complejidad ciclomática

La **complejidad ciclomática** de McCabe, V(G), mide cuántos **caminos independientes** tiene un programa. Indica dos cosas: lo complejo que es el código y **cuántos casos de prueba** hacen falta, como mínimo, para recorrer todos los caminos independientes. Se calcula de tres formas equivalentes:

| Fórmula | En el ejemplo |
| --- | --- |
| V(G) = aristas − nodos + 2 | 7 − 6 + 2 = **3** |
| V(G) = nodos predicado (de decisión) + 1 | 2 + 1 = **3** |
| V(G) = número de regiones | 2 cerradas + 1 exterior = **3** |

La segunda es la más práctica sobre el código: **cuenta las decisiones y suma uno**. Cada `if`, `while`, `for`, `case` y cada `&&` u `||` de una condición compuesta añade una decisión.

| V(G) | Interpretación habitual |
| --- | --- |
| 1 – 10 | Código sencillo, bajo riesgo |
| 11 – 20 | Moderadamente complejo |
| 21 – 50 | Complejo, alto riesgo |
| > 50 | No se puede probar bien: hay que dividirlo |

Un método con complejidad alta es difícil de entender, de probar y de mantener. Los analizadores de código (UT4) avisan cuando un método la supera.

## Caminos independientes y casos de prueba

Un **camino independiente** introduce al menos una arista nueva respecto a los anteriores. En el ejemplo, con V(G) = 3:

| Camino | Nodos | Caso de prueba | Resultado esperado |
| --- | --- | --- | --- |
| C1 | 1 → 2 → 6 | n = -5 | `"negativo"` |
| C2 | 1 → 3 → 4 → 6 | n = 0 | `"cero"` |
| C3 | 1 → 3 → 5 → 6 | n = 7 | `"positivo"` |

Con estos tres casos se ejecutan todas las sentencias y todas las ramas.

## Medir la cobertura

Las herramientas de cobertura cuentan qué líneas se ejecutan. La idea se puede imitar a mano: marcar cada rama y ver cuáles visita una batería de pruebas.

```java-run
import java.util.TreeSet;

public class Main {
    static TreeSet<String> visitadas = new TreeSet<>();

    public static void main(String[] args) {
        int[] pruebas = { 5, 12 };            // ¿cubren todas las ramas?
        for (int p : pruebas) {
            clasificar(p);
        }
        System.out.println("Ramas visitadas: " + visitadas);
        System.out.println("Cobertura de ramas: " + visitadas.size() + "/3");
    }

    static String clasificar(int n) {
        if (n < 0) {
            visitadas.add("A");
            return "negativo";
        } else if (n == 0) {
            visitadas.add("B");
            return "cero";
        }
        visitadas.add("C");
        return "positivo";
    }
}
```

Dos pruebas, y las dos por el mismo camino: un 33 % de cobertura de ramas. Añade `-1` y `0` al array y llegarás al 100 %.

## Caja blanca y caja negra

| | Caja negra | Caja blanca |
| --- | --- | --- |
| Se basa en | La especificación | El código |
| Detecta | Funciones que faltan o no hacen lo pedido | Código no probado, caminos olvidados, código muerto |
| No detecta | Código que nadie prueba | Funciones que **faltan** (no se puede cubrir lo que no existe) |
| Cuándo se diseña | Antes de programar | Después de programar |

Se complementan: primero se diseñan casos de caja negra y después se miden con criterios de caja blanca para añadir los que falten.

> **Ojo:** Un 100 % de cobertura no significa que no haya errores. Significa que todas las líneas se han ejecutado al menos una vez, no que se haya comprobado su resultado con los valores que las hacen fallar.

> **Moka:** Si para cubrir un método necesitas veinte pruebas, el problema no son las pruebas: es el método. Divídelo.
