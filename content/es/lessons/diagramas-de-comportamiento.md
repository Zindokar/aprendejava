El diagrama de clases muestra **qué** hay en un sistema: sus piezas y cómo se conectan. Pero no dice **qué ocurre**: qué puede hacer cada usuario, en qué orden se llaman los objetos cuando se realiza una compra, por qué estados pasa un pedido. Para eso UML tiene los **diagramas de comportamiento**, el tema de esta última unidad.

## Estructura y comportamiento

| | Diagramas estructurales | Diagramas de comportamiento |
| --- | --- | --- |
| Responden a | ¿De qué está hecho el sistema? | ¿Qué hace el sistema y cómo? |
| Muestran | Elementos y relaciones, en un instante | Acciones, mensajes y cambios a lo largo del tiempo |
| Ejemplos | Clases, objetos, componentes, despliegue, paquetes | Casos de uso, actividad, estados, secuencia, comunicación |

Los dos tipos se complementan: un buen modelo de un sistema combina un diagrama de clases con varios de comportamiento.

## Los diagramas de comportamiento

UML define estos diagramas de comportamiento:

| Diagrama | Pregunta que responde | Se usa en |
| --- | --- | --- |
| **Casos de uso** | ¿Qué puede hacer cada usuario con el sistema? | Análisis de requisitos, con el cliente |
| **Actividad** | ¿Qué pasos sigue un proceso, con sus decisiones y tareas en paralelo? | Procesos de negocio, algoritmos |
| **Estados** (máquina de estados) | ¿Por qué estados pasa un objeto y qué eventos lo hacen cambiar? | Objetos con ciclo de vida: pedidos, documentos, partidas |
| **Interacción** | ¿Cómo colaboran los objetos intercambiando mensajes? | Diseño detallado |

Los **diagramas de interacción** son a su vez una familia:

- **De secuencia**: los mensajes ordenados en el **tiempo**, de arriba abajo. El más usado.
- **De comunicación** (antes, de colaboración): los mismos mensajes, pero destacando **qué objetos** se conectan con cuáles.
- **De tiempos**: cambios de estado con restricciones de tiempo precisas (sistemas en tiempo real).
- **De vista global de interacción**: un diagrama de actividad cuyos nodos son interacciones.

## Cuándo se usa cada uno

Siguiendo las fases del desarrollo de la UT1:

```text
 Análisis ──────────────► Diseño ─────────────────────────► Codificación
 Casos de uso            Secuencia / comunicación            Código de los métodos
 Actividad (procesos)    Estados (ciclo de vida de objetos)
                         + diagrama de clases
```

- En el **análisis**, los **casos de uso** recogen los requisitos funcionales con el cliente, y los diagramas de **actividad** describen sus procesos de negocio.
- En el **diseño**, los diagramas de **secuencia** o **comunicación** detallan cómo se realiza cada caso de uso con las clases del diagrama de clases; los de **estados** describen los objetos con un ciclo de vida complejo.

## Un ejemplo: el préstamo de un libro

Un mismo requisito, visto desde cada diagrama:

- **Caso de uso**: el actor *Socio* realiza el caso de uso *Pedir préstamo*, que incluye *Identificarse*.
- **Actividad**: el socio presenta el carné → ¿está al corriente? → si no, se rechaza; si sí, se busca el libro → ¿disponible? → se registra el préstamo y se fija la fecha de devolución.
- **Secuencia**: `Mostrador` llama a `Socio.estaAlCorriente()`, después a `Catalogo.buscar(isbn)`, después crea un `Prestamo` y llama a `Libro.prestar()`.
- **Estados**: un `Libro` pasa de *Disponible* a *Prestado* (evento: prestar), de *Prestado* a *Disponible* (devolver) o a *Perdido* (plazo vencido + 30 días).

Cada diagrama ilumina una parte distinta del mismo problema.

## En el código

Los diagramas de comportamiento se traducen al **cuerpo** de los métodos, que el diagrama de clases no describía:

| Diagrama | Se convierte en |
| --- | --- |
| Actividad | El algoritmo de un método: secuencias, `if`, bucles |
| Secuencia / comunicación | Las llamadas que hace cada método a otros objetos, y su orden |
| Estados | Un atributo de estado (normalmente un `enum`) y métodos que cambian de estado comprobando las transiciones válidas |
| Casos de uso | Las funcionalidades que ofrece la interfaz (menús, botones, servicios) |

> **Ojo:** No hace falta dibujar todos los diagramas para todo. Se dibujan los que ayudan a entender lo complicado: la secuencia de un proceso con muchos participantes, los estados de un objeto con reglas enrevesadas.

> **Moka:** Si el diagrama de clases es el plano de la casa, los de comportamiento son la grabación de un día en ella: quién entra, por dónde pasa y qué hace.
