Hay objetos cuyo comportamiento depende de **en qué situación están**. Un pedido pendiente se puede pagar; uno enviado, no. Una partida en pausa no responde a los disparos. Un documento en revisión no se puede publicar. El **diagrama de estados** (o **máquina de estados**) describe esos objetos: los estados por los que pasan, los **eventos** que los hacen cambiar y las condiciones para cada cambio.

## Elementos

| Elemento | Representación | Significado |
| --- | --- | --- |
| **Estado** | Rectángulo con esquinas redondeadas y su nombre | Una situación en la que el objeto permanece un tiempo y responde de una forma concreta |
| **Estado inicial** | Círculo negro | Donde empieza la vida del objeto |
| **Estado final** | Círculo negro dentro de otro | El objeto termina su ciclo de vida |
| **Transición** | Flecha de un estado a otro con la etiqueta `evento [guarda] / acción` | El cambio de estado |

La etiqueta de una transición tiene tres partes, todas opcionales:

- **Evento**: lo que ocurre y provoca el cambio: `pagar`, `enviar`, `plazo vencido`.
- **Guarda**: una condición entre corchetes que debe cumplirse: `[importe > 0]`.
- **Acción**: lo que se hace al cambiar de estado, tras una barra: `/ enviarCorreo()`.

## Un ejemplo: el ciclo de vida de un pedido

```text
        ●
        │
        ▼
 ┌──────────────┐   pagar [importe correcto] / emitirFactura()   ┌──────────────┐
 │  Pendiente   │──────────────────────────────────────────────►│    Pagado    │
 └──────────────┘                                                └──────────────┘
        │                                                               │
        │ cancelar                                                      │ enviar / avisarCliente()
        ▼                                                               ▼
 ┌──────────────┐                                                ┌──────────────┐
 │  Cancelado   │◄──────────── cancelar / devolverDinero() ──────│   Enviado    │
 └──────────────┘                                                └──────────────┘
        │                                                               │
        ▼                                                               │ entregar
        ◉                                                               ▼
                                                                 ┌──────────────┐
                                                                 │  Entregado   │──► ◉
                                                                 └──────────────┘
```

Lo que el diagrama **no** muestra es tan importante como lo que muestra: no hay ninguna flecha de *Entregado* a *Cancelado*, así que un pedido entregado **no se puede cancelar**. Cualquier evento que no tenga transición desde el estado actual no está permitido.

## Acciones dentro de los estados

Un estado puede tener sus propias actividades:

```text
┌────────────────────────────┐
│          Enviado           │
├────────────────────────────┤
│ entry / generarSeguimiento │   al entrar en el estado
│ do / actualizarPosicion    │   mientras se está en él
│ exit / cerrarSeguimiento   │   al salir
└────────────────────────────┘
```

## Estados compuestos

Un estado puede contener otros **subestados**. Por ejemplo, *Enviado* puede dividirse en *En almacén*, *En reparto* y *En punto de recogida*, y la transición *cancelar* que sale del estado compuesto se aplica desde cualquiera de sus subestados. Así se simplifican diagramas que, si no, tendrían muchas flechas repetidas.

## En PlantUML

```text
@startuml
[*] --> Pendiente
Pendiente --> Pagado : pagar [importe correcto] / emitirFactura()
Pendiente --> Cancelado : cancelar
Pagado --> Enviado : enviar / avisarCliente()
Pagado --> Cancelado : cancelar / devolverDinero()
Enviado --> Entregado : entregar
Entregado --> [*]
Cancelado --> [*]
@enduml
```

## Del diagrama al código

La forma más directa de implementar una máquina de estados es:

1. Un **`enum`** con los estados.
2. Un **atributo** con el estado actual, inicializado al estado inicial.
3. Un **método por evento** que comprueba si la transición es válida desde el estado actual, ejecuta la acción y cambia de estado. Si no es válida, la rechaza (con una excepción o devolviendo `false`).

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido p = new Pedido();
        System.out.println(p.getEstado());
        p.pagar();
        p.enviar();
        p.entregar();
        System.out.println(p.getEstado());

        try {
            p.cancelar();                     // no hay transición desde ENTREGADO
        } catch (IllegalStateException e) {
            System.out.println("Rechazado: " + e.getMessage());
        }
    }
}

enum EstadoPedido { PENDIENTE, PAGADO, ENVIADO, ENTREGADO, CANCELADO }

class Pedido {
    private EstadoPedido estado = EstadoPedido.PENDIENTE;   // estado inicial

    EstadoPedido getEstado() {
        return estado;
    }

    void pagar() {
        exigir(EstadoPedido.PENDIENTE, "pagar");
        System.out.println("  emitirFactura()");
        estado = EstadoPedido.PAGADO;
    }

    void enviar() {
        exigir(EstadoPedido.PAGADO, "enviar");
        System.out.println("  avisarCliente()");
        estado = EstadoPedido.ENVIADO;
    }

    void entregar() {
        exigir(EstadoPedido.ENVIADO, "entregar");
        estado = EstadoPedido.ENTREGADO;
    }

    void cancelar() {
        switch (estado) {
            case PENDIENTE -> estado = EstadoPedido.CANCELADO;
            case PAGADO -> {
                System.out.println("  devolverDinero()");
                estado = EstadoPedido.CANCELADO;
            }
            default -> throw new IllegalStateException("no se puede cancelar un pedido " + estado);
        }
    }

    private void exigir(EstadoPedido necesario, String evento) {
        if (estado != necesario) {
            throw new IllegalStateException("no se puede " + evento + " un pedido " + estado);
        }
    }
}
```

Cuando hay muchos estados con comportamientos muy distintos, se usa el **patrón Estado**: una clase por estado, todas implementando la misma interfaz, en lugar de un `switch` en cada método (es la refactorización «sustituir condicional por polimorfismo» de la UT4).

> **Ojo:** No confundas los diagramas de estados con los de actividad. En el de actividad, cada caja es algo que **se hace** (una acción); en el de estados, cada caja es una situación en la que **se está**, esperando un evento.

> **Moka:** Muchos errores de los programas reales son transiciones que nadie dibujó: cancelar algo ya entregado, pagar dos veces. Un diagrama de estados los hace visibles antes de programar.
