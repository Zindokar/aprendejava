Las fases del desarrollo (análisis, diseño, codificación, pruebas…) aparecen en todos los proyectos. Lo que cambia es **cómo se encadenan**: en qué orden, cuántas veces se repiten y cuándo ve el cliente el producto. Esa organización es el **ciclo de vida** del software, y elegir uno u otro cambia por completo la forma de trabajar del equipo.

## Modelo en cascada

El modelo clásico: cada fase empieza cuando termina la anterior, y su resultado (un documento) es la entrada de la siguiente.

```plantuml
left to right direction
rectangle "Análisis" as A
rectangle "Diseño" as D
rectangle "Codificación" as C
rectangle "Pruebas" as P
rectangle "Mantenimiento" as M
A --> D
D --> C
C --> P
P --> M
```

- **Ventajas**: sencillo de planificar y de controlar; mucha documentación; funciona cuando los requisitos están muy claros y no van a cambiar.
- **Inconvenientes**: el cliente no ve nada hasta el final; un error de análisis se descubre en las pruebas, cuando es carísimo; no admite bien los cambios.

Existe una variante, la **cascada con retroalimentación**, que permite volver a la fase anterior para corregir.

## Modelo en V

Una evolución de la cascada que empareja cada fase de desarrollo con un nivel de pruebas:

```plantuml
rectangle "Requisitos" as R
rectangle "Diseño del sistema" as DS
rectangle "Diseño de módulos" as DM
rectangle "Codificación" as C
rectangle "Pruebas unitarias" as PU
rectangle "Pruebas de integración" as PI
rectangle "Pruebas del sistema" as PS
rectangle "Pruebas de aceptación" as PA
R --> DS
DS --> DM
DM --> C
C --> PU
PU -up-> PI
PI -up-> PS
PS -up-> PA
R .right. PA : se comprueba con
DS .right. PS
DM .right. PI
```

Las pruebas se **planifican** al mismo tiempo que la fase con la que se emparejan: al escribir los requisitos ya se piensa cómo se comprobará que se cumplen. Lo retomarás en la unidad de pruebas.

## Modelos iterativos e incrementales

En lugar de hacer todo el sistema de una vez, se construye en **varias vueltas**:

- **Iterativo**: se repite el ciclo completo varias veces, refinando el producto en cada **iteración**.
- **Incremental**: cada vuelta entrega una **parte** funcional más del sistema, que se suma a las anteriores.

El cliente prueba versiones reales desde muy pronto y los cambios se incorporan en la siguiente vuelta.

**Prototipos**: se construye rápidamente una versión simplificada (a veces solo la interfaz) para que el cliente la vea y aclare los requisitos. Después se descarta o se convierte en la base del producto.

**Modelo en espiral** (Boehm): iterativo, con especial atención al **análisis de riesgos**. Cada vuelta de la espiral tiene cuatro cuadrantes: determinar objetivos, analizar riesgos, desarrollar y probar, y planificar la siguiente vuelta. Adecuado para proyectos grandes y con mucha incertidumbre.

## Metodologías ágiles

En 2001, un grupo de desarrolladores firmó el **Manifiesto Ágil**, que valora:

- **Individuos e interacciones** sobre procesos y herramientas.
- **Software funcionando** sobre documentación extensiva.
- **Colaboración con el cliente** sobre negociación contractual.
- **Respuesta ante el cambio** sobre seguir un plan.

(Lo de la derecha tiene valor, pero se valora más lo de la izquierda.) Las metodologías ágiles son iterativas e incrementales, con iteraciones cortas, entregas frecuentes y el cliente muy implicado.

### Scrum

La metodología ágil más extendida. El trabajo se organiza en **sprints**: iteraciones de duración fija (normalmente de 1 a 4 semanas) que terminan con un **incremento** del producto que funciona.

| Elemento | Qué es |
| --- | --- |
| **Product backlog** | Lista priorizada de todo lo que debe tener el producto, normalmente como **historias de usuario**: «Como *profesor*, quiero *exportar las notas* para *subirlas a la plataforma*» |
| **Sprint planning** | Reunión al inicio del sprint para elegir qué elementos del backlog se harán |
| **Sprint backlog** | Las tareas comprometidas para el sprint actual |
| **Daily scrum** | Reunión diaria de 15 minutos: qué hice ayer, qué haré hoy, qué me bloquea |
| **Sprint review** | Al final, se muestra al cliente lo construido |
| **Sprint retrospective** | El equipo analiza cómo ha trabajado y qué mejorar |

Las tareas se estiman en **puntos de historia** (una medida relativa del esfuerzo), y la suma de puntos completados por sprint es la **velocidad** del equipo, que sirve para planificar los siguientes.

### Kanban

Visualiza el trabajo en un **tablero** con columnas (por ejemplo, *Pendiente*, *En curso*, *En revisión*, *Hecho*) por las que avanzan las tarjetas de las tareas. Su regla clave es **limitar el trabajo en curso**: no se empieza nada nuevo si la columna *En curso* está llena. No usa iteraciones fijas: el trabajo fluye de forma continua.

### Programación extrema (XP)

Centrada en las prácticas técnicas: **programación en parejas**, **desarrollo guiado por pruebas** (TDD: primero se escribe la prueba y después el código), **integración continua**, entregas muy pequeñas y frecuentes, y refactorización constante.

## ¿Qué modelo elegir?

| Situación | Modelo adecuado |
| --- | --- |
| Requisitos claros, estables y bien conocidos; sector muy regulado | Cascada o V |
| El cliente no sabe exactamente qué quiere | Prototipos, ágil |
| Proyecto grande y con riesgos importantes | Espiral |
| Requisitos que cambian; se quiere ver resultados pronto | Ágil (Scrum, Kanban) |

Hoy la mayoría de los equipos usan metodologías ágiles, a menudo mezclando prácticas de Scrum, Kanban y XP.

> **Ojo:** Ágil no significa «sin planificación» ni «sin documentación». Significa planificar en ciclos cortos y documentar lo que aporta valor, no por obligación.

> **Moka:** En cascada, el cliente ve su programa al final y descubre que no era eso. En ágil, lo ve cada dos semanas y lo descubre a tiempo.
