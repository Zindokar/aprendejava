Antes de diseñar clases hay que saber qué tiene que hacer el sistema, y eso se acuerda con el cliente, que no sabe (ni tiene por qué saber) programar. El **diagrama de casos de uso** es la herramienta para esa conversación: muestra, con muy pocos símbolos, **quién** usa el sistema y **para qué**.

## Elementos

| Elemento | Representación | Qué es |
| --- | --- | --- |
| **Actor** | Un muñeco con su nombre | Alguien o algo **externo** que interactúa con el sistema: un tipo de usuario (Alumno, Profesor), otro sistema (Pasarela de pago) o el tiempo (Reloj) |
| **Caso de uso** | Una elipse con un verbo | Algo que el sistema hace y que aporta un **resultado de valor** a un actor: *Consultar notas*, *Pagar matrícula* |
| **Sistema** (límite) | Un rectángulo con su nombre | Delimita qué está dentro del sistema (los casos de uso) y qué fuera (los actores) |
| **Asociación** | Una línea entre actor y caso de uso | El actor participa en ese caso de uso |

```text
                ┌─────────────── Secretaría virtual ────────────────┐
                │                                                    │
   O            │    ( Consultar notas )                             │
  /|\ ──────────┼──── ( Matricularse )                               │
  / \           │                                                    │
 Alumno         │    ( Poner notas ) ──────────────────────────────┼──── O
                │                                                    │    /|\
                │    ( Generar actas ) ─────────────────────────────┼─── / \
                │                                                    │  Profesor
                └────────────────────────────────────────────────────┘
```

Un actor es un **rol**, no una persona: una misma persona puede ser *Profesor* y *Tutor*; un mismo actor *Alumno* representa a todos los alumnos.

## Relaciones entre casos de uso

### Inclusión: «include»

Un caso de uso **incluye** siempre a otro: el incluido se ejecuta **obligatoriamente** como parte del primero. Sirve para no repetir comportamiento común a varios casos de uso. Se dibuja con una flecha discontinua **hacia el incluido**:

```text
( Matricularse ) - - - «include» - - - > ( Identificarse )
( Consultar notas ) - - «include» - - - > ( Identificarse )
```

### Extensión: «extend»

Un caso de uso **extiende** a otro cuando añade comportamiento **opcional**, solo en ciertas condiciones. La flecha va **desde el que extiende hacia el extendido**:

```text
( Pagar con tarjeta ) - - - «extend» - - - > ( Matricularse )
     condición: el alumno elige el pago con tarjeta
```

Se puede indicar el **punto de extensión** (en qué momento del caso base se inserta) y la condición.

| | «include» | «extend» |
| --- | --- | --- |
| ¿Se ejecuta siempre? | Sí | Solo si se cumple una condición |
| Sentido de la flecha | Del base al incluido | Del que extiende al base |
| Para qué | Reutilizar un comportamiento común | Añadir comportamiento opcional o excepcional |

### Generalización

Entre **actores**: un actor especializado hereda los casos de uso del general. Un *Jefe de estudios* es un *Profesor* que además puede *Modificar horarios*. Se dibuja con el triángulo hueco de la herencia.

Entre **casos de uso**: *Pagar* se especializa en *Pagar con tarjeta* y *Pagar por transferencia*.

## La especificación del caso de uso

El diagrama es solo un índice. Cada caso de uso importante se describe por escrito con una plantilla:

| Apartado | Ejemplo: *Matricularse* |
| --- | --- |
| Actor principal | Alumno |
| Precondiciones | El alumno tiene una plaza asignada |
| Flujo principal | 1. El alumno se identifica (incluye *Identificarse*). 2. El sistema muestra los módulos disponibles. 3. El alumno elige los módulos. 4. El sistema calcula el importe. 5. El alumno confirma. 6. El sistema registra la matrícula y envía un justificante. |
| Flujos alternativos | 3a. El alumno elige más módulos de los permitidos: el sistema avisa y vuelve al paso 3. 5a. El alumno elige pagar con tarjeta (extiende *Pagar con tarjeta*). |
| Postcondiciones | La matrícula queda registrada |

Esta descripción es la base para los **casos de prueba** de aceptación (UT3) y para los diagramas de actividad y de secuencia.

## Buenas prácticas

- Los casos de uso se nombran con un **verbo en infinitivo** y desde el punto de vista del actor: *Consultar notas*, no *Mostrar pantalla de notas*.
- Deben aportar **valor** por sí mismos. *Pulsar el botón Aceptar* no es un caso de uso.
- No es un diagrama de flujo: no indica **orden** entre casos de uso.
- Pocos casos de uso por diagrama; si hay muchos, se dividen por subsistemas.

> **Ojo:** La flecha de «extend» apunta al caso de uso **base**, al revés que la de «include». Es la confusión más habitual en los exámenes.

> **Moka:** Si el cliente entiende tu diagrama de casos de uso a la primera, está bien hecho. Si necesita que se lo expliques, es que tiene demasiados detalles técnicos.
