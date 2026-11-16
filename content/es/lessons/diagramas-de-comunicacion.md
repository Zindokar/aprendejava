El **diagrama de comunicación** (en UML 1 se llamaba **de colaboración**) muestra la misma información que un diagrama de secuencia, los mensajes que se intercambian los objetos, pero organizada de otra manera: en lugar de ordenar los mensajes en el tiempo, de arriba abajo, destaca **qué objetos están conectados** con cuáles. El orden de los mensajes se indica con **números**.

## Elementos

```text
                       1: validarPin(pin)
                       2: retirar(c, 50)  ──►
   ┌────────────┐                               ┌────────────┐
   │  :Cajero   │───────────────────────────────│   :Banco   │
   └────────────┘                               └────────────┘
                                                      │
                                                      │  2.1: getSaldo()  ▼
                                                      │  2.2: restar(50)  ▼
                                                      │
                                                ┌────────────┐
                                                │  :Cuenta   │
                                                └────────────┘
```

| Elemento | Representación | Significado |
| --- | --- | --- |
| **Objeto** | Rectángulo con `nombre:Clase` | Un participante, como en el diagrama de secuencia |
| **Enlace** | Línea entre dos objetos | Los objetos se conocen y pueden enviarse mensajes (corresponde a una asociación del diagrama de clases, o a un parámetro) |
| **Mensaje** | Flecha corta junto al enlace, con un **número de secuencia** y el nombre del método | Una llamada, en el orden que marca el número |

## La numeración

Los números indican el orden y el **anidamiento** de los mensajes:

- `1`, `2`, `3`… son los mensajes de primer nivel, en orden.
- `2.1`, `2.2` son los mensajes que se envían **mientras se ejecuta** el mensaje `2`: las llamadas que hace el método llamado en `2`.
- `2.1.1` sería una llamada hecha dentro del `2.1`, y así sucesivamente.

Este sistema de **numeración decimal** permite reconstruir el orden exacto: `1`, `2`, `2.1`, `2.2`, `3`. Ojo: no es un orden numérico normal, sino por niveles: `2.10` va **después** de `2.9`, no entre `2.1` y `2.2`.

También se pueden indicar:

- **Condiciones**: `[saldo >= 50] 2.2: restar(50)`, el mensaje solo se envía si se cumple.
- **Iteración**: `*[i = 1..n] 3: imprimirLinea(i)`, el mensaje se repite.

## Secuencia frente a comunicación

Los dos diagramas son **equivalentes**: contienen la misma información y las herramientas pueden convertir uno en otro. Cada uno destaca algo distinto:

| | Secuencia | Comunicación |
| --- | --- | --- |
| Destaca | El **orden temporal** | La **estructura**: quién está conectado con quién |
| Orden de los mensajes | Posición vertical | Números de secuencia |
| Fácil de ver | La secuencia completa, los bucles y alternativas | Qué objetos colaboran y con cuántos se relaciona cada uno |
| Con muchos mensajes | Sigue siendo legible (crece hacia abajo) | Se llena de flechas y números |
| Fragmentos `alt`, `loop` | Sí | No (solo condiciones e iteración en los mensajes) |

Por eso el de secuencia se usa mucho más. El de comunicación es útil para comprobar el diseño: si un objeto aparece conectado con todos los demás, probablemente tiene demasiadas responsabilidades. Y cada enlace debe corresponder a una relación del diagrama de clases: si dos objetos se envían mensajes, uno de ellos tiene que poder llegar al otro.

## Del diagrama al código

El diagrama anterior corresponde a este código, con los números de secuencia como comentarios:

```java-run
public class Main {
    public static void main(String[] args) {
        Cajero cajero = new Cajero(new Banco(new Cuenta(120)));
        cajero.atender(1234, 50);
    }
}

class Cajero {
    private final Banco banco;          // enlace Cajero ── Banco

    Cajero(Banco banco) { this.banco = banco; }

    void atender(int pin, double cantidad) {
        System.out.println("1: validarPin");
        if (banco.validarPin(pin)) {                  // 1
            System.out.println("2: retirar");
            banco.retirar(cantidad);                  // 2
        }
    }
}

class Banco {
    private final Cuenta cuenta;        // enlace Banco ── Cuenta

    Banco(Cuenta cuenta) { this.cuenta = cuenta; }

    boolean validarPin(int pin) { return pin == 1234; }

    void retirar(double cantidad) {
        System.out.println("  2.1: getSaldo");
        if (cuenta.getSaldo() >= cantidad) {          // 2.1
            System.out.println("  2.2: restar");
            cuenta.restar(cantidad);                  // 2.2
        }
    }
}

class Cuenta {
    private double saldo;

    Cuenta(double saldo) { this.saldo = saldo; }

    double getSaldo() { return saldo; }

    void restar(double cantidad) { saldo -= cantidad; }
}
```

Fíjate en que los mensajes `2.1` y `2.2` los envía el método `retirar`, que es el que se ejecuta como consecuencia del mensaje `2`.

> **Ojo:** Al ordenar los números de secuencia no se comparan como decimales: `1.10` va después de `1.9`. Se compara nivel a nivel, como los apartados de un documento (1.9, 1.10, 1.11).

> **Moka:** Dibuja un diagrama de comunicación cuando la pregunta sea «¿quién habla con quién?»; uno de secuencia cuando sea «¿qué pasa primero?».
