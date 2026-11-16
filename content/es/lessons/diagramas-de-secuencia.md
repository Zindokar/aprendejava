Un caso de uso dice qué hace el sistema; el **diagrama de secuencia** muestra **cómo** lo hace: qué objetos intervienen y qué mensajes se envían, en orden, de principio a fin. Es el diagrama de comportamiento más usado en el diseño, porque se traduce casi directamente en las llamadas entre métodos.

## Elementos

```text
   :Cajero              :Banco               :Cuenta
      │                    │                    │
      │  validarPin(pin)   │                    │
      │───────────────────►│                    │
      │      true          │                    │
      │◄ - - - - - - - - - │                    │
      │                    │                    │
      │  retirar(c, 50)    │                    │
      │───────────────────►│  getSaldo()        │
      │                    │───────────────────►│
      │                    │      120           │
      │                    │◄ - - - - - - - - - │
      │                    │  restar(50)        │
      │                    │───────────────────►│
      │       ok           │                    │
      │◄ - - - - - - - - - │                    │
```

| Elemento | Representación | Significado |
| --- | --- | --- |
| **Participante** | Rectángulo arriba con `nombre:Clase` (o `:Clase` si no importa el nombre) | Un objeto (o un actor) que interviene |
| **Línea de vida** | Línea discontinua vertical bajo el participante | El tiempo de vida del objeto durante la interacción |
| **Mensaje** | Flecha continua con el nombre del método y sus argumentos | Una llamada a un método del objeto destino |
| **Respuesta** | Flecha discontinua de vuelta | El valor devuelto (se puede omitir si no aporta) |
| **Activación** | Rectángulo estrecho sobre la línea de vida | El periodo en que el objeto está ejecutando un método |

**El tiempo avanza hacia abajo**: los mensajes se leen de arriba abajo en el orden en que ocurren.

## Tipos de mensaje

| Tipo | Flecha | Significado |
| --- | --- | --- |
| **Síncrono** | Continua, punta rellena | El emisor **espera** la respuesta: una llamada normal a un método |
| **Asíncrono** | Continua, punta abierta | El emisor **no espera**: sigue trabajando (un mensaje a una cola, un hilo) |
| **Respuesta** | Discontinua | La vuelta de un mensaje síncrono |
| **Creación** | Discontinua hacia el rectángulo del nuevo objeto, con «create» | `new`: el participante aparece más abajo, al crearse |
| **Destrucción** | Una X al final de la línea de vida | El objeto deja de existir |
| **Mensaje a sí mismo** | Flecha que sale y vuelve a la misma línea de vida | El objeto llama a uno de sus propios métodos |

## Fragmentos combinados

Para representar decisiones y bucles, una zona del diagrama se encierra en un **marco** con un operador:

| Operador | Significado | En Java |
| --- | --- | --- |
| `alt` | Alternativas, cada una con su condición entre corchetes | `if / else` |
| `opt` | Opcional: solo si se cumple la condición | `if` sin `else` |
| `loop` | Se repite mientras se cumpla la condición | `for`, `while` |
| `par` | Fragmentos que ocurren en paralelo | Hilos |
| `ref` | Referencia a otro diagrama de secuencia | Llamada a un proceso descrito aparte |

```text
   :Cajero              :Banco
      │                    │
  ┌ alt ─────────────────────────────────┐
  │ [saldo suficiente]                   │
  │   │  entregarBilletes(50)            │
  │   │──────────────────►               │
  ├ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┤
  │ [else]                               │
  │   │  mostrarError("sin saldo")       │
  │   │──┐                               │
  │   │◄─┘                               │
  └──────────────────────────────────────┘
```

## En PlantUML

```text
@startuml
actor Cliente
participant ":Cajero" as Cajero
participant ":Banco" as Banco
Cliente -> Cajero : introducirTarjeta()
Cajero -> Banco : validarPin(pin)
Banco --> Cajero : true
loop por cada billete
    Cajero -> Cajero : dispensar()
end
@enduml
```

## Del diagrama al código

Cada mensaje síncrono que **sale** de la línea de vida de un objeto, dentro de una activación, es una llamada que hace el método que se está ejecutando. El diagrama del principio corresponde a este código:

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta cuenta = new Cuenta(120);
        Banco banco = new Banco();
        Cajero cajero = new Cajero(banco);
        cajero.operar(1234, cuenta, 50);
    }
}

class Cajero {
    private final Banco banco;

    Cajero(Banco banco) {
        this.banco = banco;
    }

    void operar(int pin, Cuenta cuenta, double cantidad) {
        System.out.println("Cajero -> Banco: validarPin");
        if (banco.validarPin(pin)) {
            System.out.println("Cajero -> Banco: retirar");
            String r = banco.retirar(cuenta, cantidad);
            System.out.println("Cajero recibe: " + r);
        }
    }
}

class Banco {
    boolean validarPin(int pin) {
        return pin == 1234;
    }

    String retirar(Cuenta cuenta, double cantidad) {
        System.out.println("  Banco -> Cuenta: getSaldo");
        if (cuenta.getSaldo() >= cantidad) {
            System.out.println("  Banco -> Cuenta: restar");
            cuenta.restar(cantidad);
            return "ok";
        }
        return "sin saldo";
    }
}

class Cuenta {
    private double saldo;

    Cuenta(double saldo) {
        this.saldo = saldo;
    }

    double getSaldo() {
        return saldo;
    }

    void restar(double cantidad) {
        saldo -= cantidad;
    }
}
```

Los mensajes del diagrama se convierten en llamadas a métodos, las respuestas en valores devueltos, y el fragmento `alt` en un `if`.

> **Ojo:** Un diagrama de secuencia describe **un escenario concreto** (normalmente, el flujo principal de un caso de uso), no todos los caminos posibles. Si intentas meter todas las alternativas, se vuelve ilegible: dibuja otro diagrama para cada escenario importante.

> **Moka:** Si para seguir un diagrama de secuencia tienes que saltar de un lado a otro de la hoja sin parar, el diseño reparte mal las responsabilidades: probablemente un objeto está haciendo el trabajo de otros.
