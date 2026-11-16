El **diagrama de actividad** describe un **proceso** paso a paso: qué acciones se realizan, en qué orden, qué decisiones se toman y qué tareas pueden hacerse a la vez. Se parece a los diagramas de flujo clásicos, pero con más capacidad expresiva. Sirve tanto para procesos de negocio (cómo se tramita una matrícula) como para algoritmos (qué hace un método).

## Elementos

| Elemento | Representación | Significado |
| --- | --- | --- |
| **Nodo inicial** | Círculo negro | Donde empieza el proceso |
| **Acción** | Rectángulo con esquinas redondeadas | Un paso del proceso: *Comprobar el DNI* |
| **Flujo de control** | Flecha | El paso a la siguiente acción |
| **Decisión** | Rombo con una entrada y varias salidas con **guardas** entre corchetes: `[aprobado]`, `[else]` | Se elige un camino según una condición |
| **Fusión** (*merge*) | Rombo con varias entradas y una salida | Se juntan caminos alternativos |
| **Bifurcación** (*fork*) | Barra gruesa con una entrada y varias salidas | Comienzan tareas **en paralelo** |
| **Unión** (*join*) | Barra gruesa con varias entradas y una salida | Se espera a que **todas** las tareas paralelas terminen |
| **Nodo final de actividad** | Círculo negro dentro de otro | Termina todo el proceso |
| **Nodo final de flujo** | Círculo con una X | Termina solo ese camino |
| **Calles** (*swimlanes*) | Columnas con el nombre de un responsable | Quién realiza cada acción |

## Un ejemplo: retirar dinero de un cajero

```text
        ●
        │
  ( Introducir tarjeta )
        │
  ( Pedir PIN ) ◄──────────────────────┐
        │                              │
        ◇───[PIN incorrecto y          │
        │    intentos < 3]─────────────┘
        │
        ◇───[PIN incorrecto y intentos = 3]──► ( Retener tarjeta ) ──► ◉
        │
   [PIN correcto]
        │
  ( Pedir cantidad )
        │
        ◇───[sin saldo]──► ( Mostrar error ) ───┐
        │                                       │
   [con saldo]                                  │
        │                                       │
        ━━━━━━━━━━━  (bifurcación)              │
        │        │                              │
 ( Dar billetes ) ( Actualizar saldo )          │
        │        │                              │
        ━━━━━━━━━━━  (unión)                    │
        │                                       │
        ◇ ◄─────────────────────────────────────┘ (fusión)
        │
  ( Devolver tarjeta )
        │
        ◉
```

Las guardas de una decisión deben ser **mutuamente excluyentes** y cubrir todos los casos (de ahí el `[else]`).

## Calles: quién hace cada cosa

En los procesos de negocio es importante quién realiza cada paso. Las **calles** dividen el diagrama en columnas, una por responsable:

```text
 │     Alumno       │    Secretaría     │    Sistema de pago   │
 │                  │                   │                      │
 │  ●               │                   │                      │
 │  │               │                   │                      │
 │ (Rellenar        │                   │                      │
 │  solicitud) ─────┼─► (Revisar        │                      │
 │                  │    documentación) │                      │
 │                  │        │          │                      │
 │                  │        ◇─[falta]──┼──► ...               │
 │                  │        │          │                      │
 │                  │    [completa]     │                      │
 │                  │        └──────────┼─► (Cobrar tasas)     │
```

## En PlantUML

```text
@startuml
start
:Introducir tarjeta;
repeat
  :Pedir PIN;
repeat while (¿PIN incorrecto y quedan intentos?) is (sí)
if (¿PIN correcto?) then (sí)
  :Pedir cantidad;
  if (¿hay saldo?) then (sí)
    fork
      :Dar billetes;
    fork again
      :Actualizar saldo;
    end fork
  else (no)
    :Mostrar error;
  endif
  :Devolver tarjeta;
else (no)
  :Retener tarjeta;
endif
stop
@enduml
```

## Del diagrama al código

Un diagrama de actividad de un algoritmo se traduce directamente: las acciones en sentencias, las decisiones en `if`, los ciclos en bucles. Este código sigue el diagrama del cajero (sin la parte paralela):

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner("1111 2222 1234 80");
        final int PIN = 1234;
        double saldo = 100;

        System.out.println("Introducir tarjeta");
        int intentos = 0;
        boolean correcto = false;
        while (!correcto && intentos < 3) {                // ciclo: volver a pedir el PIN
            System.out.println("Pedir PIN");
            correcto = teclado.nextInt() == PIN;
            intentos++;
        }

        if (!correcto) {                                   // decisión
            System.out.println("Retener tarjeta");
            return;                                        // nodo final
        }

        System.out.println("Pedir cantidad");
        double cantidad = teclado.nextDouble();
        if (cantidad <= saldo) {
            System.out.println("Dar billetes y actualizar saldo");
            saldo -= cantidad;
        } else {
            System.out.println("Mostrar error");
        }
        System.out.println("Devolver tarjeta");            // tras la fusión
    }
}
```

> **Ojo:** Un rombo de **decisión** tiene una entrada y varias salidas; uno de **fusión**, varias entradas y una salida. Una **barra** de bifurcación no es una decisión: todos los caminos que salen de ella se ejecutan, a la vez.

> **Moka:** Antes de programar un proceso enrevesado, dibuja su diagrama de actividad. Si no eres capaz de dibujarlo, todavía no lo entiendes lo suficiente para programarlo.
