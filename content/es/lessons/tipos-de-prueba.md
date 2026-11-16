Un programa que compila no está terminado: hay que comprobar que **hace lo que debe**. Las pruebas no son un trámite final, sino una parte del desarrollo tan importante como escribir el código. En esta unidad aprenderás a diseñarlas con método, a ejecutarlas de forma automática y a buscar los errores cuando aparecen.

## Para qué sirven las pruebas

Probar es **ejecutar un programa con la intención de encontrar errores**. Esta definición tiene una consecuencia importante: una prueba que encuentra un error es una prueba **exitosa**. Las pruebas pueden demostrar que hay errores, pero nunca que no los hay: un programa con millones de entradas posibles no se puede probar con todas.

Por eso el objetivo es elegir **pocos casos de prueba, bien escogidos**, que tengan la máxima probabilidad de descubrir errores.

## Error, defecto y fallo

Tres palabras que se suelen confundir:

- **Error** (equivocación): la acción humana incorrecta. El programador escribe `<` donde debía escribir `<=`.
- **Defecto** (*bug*): el resultado de esa equivocación en el código: la condición mal escrita.
- **Fallo**: lo que se observa al ejecutar cuando se activa el defecto: el programa dice que un 5 es un suspenso.

Las pruebas detectan **fallos**; la depuración busca el **defecto** que los causa.

## Caso de prueba

Un **caso de prueba** especifica:

| Elemento | Ejemplo |
| --- | --- |
| Identificador | CP-03 |
| Qué se prueba | Cálculo de la calificación |
| Precondiciones | El alumno existe |
| Datos de entrada | nota = 5 |
| **Resultado esperado** | «Aprobado» |
| Resultado obtenido | (se rellena al ejecutar) |

El resultado esperado se decide **antes** de ejecutar, a partir de la especificación. Si se decide mirando lo que sale, no es una prueba.

## Niveles de prueba

Las pruebas se hacen a distintos niveles, de lo más pequeño a lo más grande. Recuerda el modelo en V de la UT1: cada nivel comprueba una fase del desarrollo.

| Nivel | Qué prueba | Quién | Ejemplo |
| --- | --- | --- | --- |
| **Unitarias** | Cada unidad (método, clase) por separado | Programador | `calcularMedia` devuelve 7,5 para {5, 10} |
| **De integración** | Que varias unidades funcionan juntas | Programadores | El servicio guarda la nota en la base de datos y se puede leer |
| **De sistema** | El sistema completo frente a los requisitos | Equipo de pruebas | Un profesor puede poner y publicar las notas de un grupo |
| **De aceptación** | Que el sistema satisface al cliente | Cliente y usuarios | El instituto valida la aplicación antes de usarla |

Las unitarias son las más numerosas, rápidas y baratas; las de sistema y aceptación, las más lentas y costosas. Por eso se dibuja la **pirámide de pruebas**: muchas unitarias en la base, menos de integración y pocas de extremo a extremo en la cima.

## Tipos de prueba según su objetivo

- **Funcionales**: comprueban lo que hace el sistema (los requisitos funcionales).
- **No funcionales**: comprueban cómo lo hace:
  - **De rendimiento** y **de carga**: tiempos de respuesta, comportamiento con muchos usuarios a la vez.
  - **De seguridad**: que no se pueda acceder a lo que no se debe.
  - **De usabilidad**: que sea fácil de usar.
  - **De compatibilidad**: distintos navegadores, sistemas operativos, dispositivos.
- **De regresión**: volver a ejecutar las pruebas existentes después de un cambio, para comprobar que no se ha roto nada que funcionaba. Son el motivo principal para **automatizar** las pruebas.
- **De humo** (*smoke tests*): unas pocas pruebas rápidas para comprobar que lo básico funciona antes de probar a fondo.

## Pruebas estáticas y dinámicas

- **Estáticas**: se revisa el código **sin ejecutarlo**: revisiones entre compañeros, inspecciones, analizadores de código (UT4).
- **Dinámicas**: se **ejecuta** el programa con datos de prueba. Se dividen en dos enfoques que verás en las próximas lecciones:
  - **Caja negra**: se diseñan las pruebas a partir de la especificación, sin mirar el código.
  - **Caja blanca**: se diseñan mirando el código, para recorrer sus caminos.

## Probar a mano un método

Antes de automatizar, así se ve una prueba: llamar al código con datos elegidos y comparar con lo esperado.

```java-run
public class Main {
    public static void main(String[] args) {
        probar("CP-01", 9.5, "Sobresaliente");
        probar("CP-02", 5.0, "Aprobado");      // valor límite
        probar("CP-03", 4.99, "Suspenso");
        probar("CP-04", 7.0, "Notable");
    }

    static void probar(String id, double nota, String esperado) {
        String obtenido = calificar(nota);
        String estado = obtenido.equals(esperado) ? "OK" : "FALLO";
        System.out.println(id + " nota=" + nota + " esperado=" + esperado + " obtenido=" + obtenido + " → " + estado);
    }

    // Código que se prueba: tiene un defecto
    static String calificar(double nota) {
        if (nota > 9) return "Sobresaliente";
        if (nota > 7) return "Notable";
        if (nota > 5) return "Aprobado";
        return "Suspenso";
    }
}
```

Las pruebas CP-02 y CP-04 descubren el defecto: los límites usan `>` cuando debían usar `>=`. Fíjate en que son justo los valores **límite**: lo verás en la lección de caja negra.

> **Ojo:** Quien escribe el código tiende a probar los casos en los que ya pensó al programarlo, que son justo los que funcionan. Diseña las pruebas desde la especificación, y si puedes, que otra persona pruebe tu código.

> **Moka:** Una prueba que pasa te da confianza; una que falla te da información. Las dos son valiosas, pero la segunda te ahorra que el fallo lo encuentre el usuario.
