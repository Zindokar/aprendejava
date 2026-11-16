En las pruebas de **caja negra** se trata el programa como una caja cerrada: no se mira el código, solo **qué entra y qué sale**. Los casos de prueba se diseñan a partir de la **especificación**. Como no se puede probar con todas las entradas posibles, hacen falta técnicas para elegir unas pocas que representen a todas. Las dos fundamentales son las **clases de equivalencia** y el **análisis de valores límite**.

## Clases de equivalencia

Una **clase de equivalencia** es un conjunto de entradas para las que se espera que el programa se comporte **igual**. Si funciona con un valor de la clase, se supone que funciona con todos; si falla con uno, fallará con todos. Basta, por tanto, con **un caso de prueba por clase**.

Hay que identificar clases **válidas** (entradas correctas) y **no válidas** (entradas que el programa debe rechazar).

### Ejemplo

> Especificación: la función recibe la **edad** de una persona (entero) y devuelve `"menor"` si tiene menos de 18 años, `"adulto"` de 18 a 64 y `"jubilado"` de 65 a 120. Cualquier otro valor es un error.

| Entrada | Clases válidas | Clases no válidas |
| --- | --- | --- |
| Edad | V1: 0 ≤ edad ≤ 17; V2: 18 ≤ edad ≤ 64; V3: 65 ≤ edad ≤ 120 | NV1: edad < 0; NV2: edad > 120; NV3: no es un número entero |

Casos de prueba: uno por clase, por ejemplo 10 (V1), 40 (V2), 80 (V3), -5 (NV1), 150 (NV2), "abc" (NV3).

### Reglas para identificar clases

| Si la especificación dice… | Clases |
| --- | --- |
| Un **rango** de valores (de 1 a 99) | Una válida (dentro) y dos no válidas (por debajo y por encima) |
| Un **número** concreto de valores (de 1 a 3 apellidos) | Una válida y dos no válidas (ninguno, más de tres) |
| Un **conjunto** de valores tratados de forma distinta (DAM, DAW, ASIR) | Una válida por cada valor y una no válida (cualquier otro) |
| Una **condición** que se debe cumplir (empieza por letra) | Una válida (la cumple) y una no válida (no la cumple) |

Al combinarlas en casos de prueba: cada caso válido puede cubrir **varias clases válidas** a la vez, pero cada caso no válido debe cubrir **una sola clase no válida**. Si un caso tuviera dos datos incorrectos, al rechazarlo no sabrías cuál de los dos se detectó.

## Análisis de valores límite

La experiencia demuestra que los errores se acumulan en los **bordes** de las clases: `<` en vez de `<=`, un bucle que hace una vuelta de más, un array que empieza en 1… El análisis de valores límite completa las clases de equivalencia eligiendo los valores **justo en los bordes y a sus lados**.

Para un rango de `a` a `b`, se prueban: **a−1, a, a+1, b−1, b, b+1**.

En el ejemplo de la edad, los límites de V2 (18 a 64) dan: 17, 18, 19, 63, 64, 65. Y los del rango completo: -1, 0, 120, 121.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] casos = { -1, 0, 17, 18, 64, 65, 120, 121 };
        for (int edad : casos) {
            System.out.println(edad + " → " + clasificar(edad));
        }
    }

    // ¿Detectan los valores límite el defecto?
    static String clasificar(int edad) {
        if (edad < 0 || edad > 120) return "error";
        if (edad < 18) return "menor";
        if (edad < 64) return "adulto";
        return "jubilado";
    }
}
```

El caso `64` da «jubilado» cuando la especificación dice «adulto». Un valor cualquiera de la clase, como 40, no lo habría detectado nunca.

## Otras técnicas de caja negra

- **Conjetura de errores**: usar la experiencia para probar los casos que suelen fallar: el cero, la cadena vacía, `null`, listas de un solo elemento, valores repetidos, caracteres especiales.
- **Tablas de decisión**: cuando el resultado depende de **combinaciones de condiciones**, se hace una tabla con todas las combinaciones y la acción esperada en cada una, y cada columna es un caso de prueba.
- **Transición de estados**: cuando el sistema tiene estados (un pedido pendiente, enviado, entregado), se prueban las transiciones válidas y las no válidas.

## Ventajas y límites

La caja negra prueba lo que el usuario ve y se puede preparar **antes** de escribir el código, solo con la especificación. Pero no garantiza haber pasado por todo el código: puede quedar código que ninguna prueba ejecuta. Para eso está la caja blanca, que verás en la próxima lección. Las dos técnicas se complementan.

> **Ojo:** Recuerda incluir siempre las clases **no válidas**. Un programa que funciona con los datos correctos pero se rompe con uno incorrecto está igual de mal.

> **Moka:** Si solo puedes elegir unos pocos casos, elige los bordes. Ahí es donde se esconden casi todos los errores.
