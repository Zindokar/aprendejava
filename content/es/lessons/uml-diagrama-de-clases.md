Antes de construir una casa se dibujan los planos; antes de programar un sistema grande, se dibuja su diseño. En software, el lenguaje estándar para esos planos es **UML**, y el diagrama más usado es el **diagrama de clases**, que muestra las clases de un sistema y cómo se relacionan.

## Qué es UML

**UML** (*Unified Modeling Language*) es un lenguaje **gráfico** y estandarizado (por el OMG) para especificar, visualizar, construir y documentar sistemas de software. No es una metodología ni un lenguaje de programación: es una **notación** común que entiende cualquier equipo.

UML define catorce tipos de diagramas, en dos grandes grupos:

| Diagramas estructurales (qué hay) | Diagramas de comportamiento (qué ocurre) |
| --- | --- |
| **De clases** | **De casos de uso** |
| De objetos | **De actividad** |
| De componentes | **De estados** |
| De despliegue | **De secuencia** (de interacción) |
| De paquetes | **De comunicación** (de interacción) |
| De estructura compuesta | De tiempos, de vista global de interacción |

En esta unidad trabajarás el diagrama de clases y, en la siguiente, los de comportamiento.

## Para qué sirve el diagrama de clases

- **Diseñar** antes de programar: pensar qué clases hacen falta, qué responsabilidades tiene cada una y cómo colaboran.
- **Comunicar** el diseño al equipo y al cliente sin entrar en el código.
- **Documentar** un sistema existente para entenderlo.
- **Generar código** automáticamente a partir del diagrama, o el diagrama a partir del código.

## La clase en UML

Una clase se dibuja como un rectángulo dividido en **tres compartimentos**: nombre, atributos y operaciones (métodos).

```text
┌──────────────────────────────┐
│           Cuenta             │  ← nombre
├──────────────────────────────┤
│ - titular: String            │  ← atributos
│ - saldo: double              │
├──────────────────────────────┤
│ + Cuenta(titular: String)    │  ← operaciones
│ + ingresar(c: double): void  │
│ + retirar(c: double): boolean│
│ + getSaldo(): double         │
└──────────────────────────────┘
```

Solo el nombre es obligatorio: según el nivel de detalle, se pueden omitir los atributos, las operaciones o ambos. En un diagrama de análisis se suele empezar solo con los nombres y las relaciones; en uno de diseño se detalla todo.

Fíjate en una diferencia con Java: en UML el **tipo va detrás del nombre**, separado por dos puntos (`saldo: double`), igual para los parámetros y el valor de retorno.

## Herramientas

Los diagramas se pueden dibujar a mano en una pizarra (muy útil para pensar en equipo), pero para documentar se usan herramientas:

| Tipo | Ejemplos |
| --- | --- |
| Editores gráficos | StarUML, Visual Paradigm, Modelio, draw.io (diagrams.net) |
| Diagramas como texto | **PlantUML**, **Mermaid** |
| Integrados en el IDE | Plugins de PlantUML; IntelliJ Ultimate genera diagramas del código |

Las herramientas de **diagramas como texto** son muy prácticas: el diagrama se escribe en un fichero de texto, se versiona en Git junto al código y se convierte en imagen automáticamente. Así se escribe la clase anterior en PlantUML:

```text
@startuml
class Cuenta {
  - titular : String
  - saldo : double
  + Cuenta(titular : String)
  + ingresar(c : double) : void
  + retirar(c : double) : boolean
  + getSaldo() : double
}
@enduml
```

GitHub muestra directamente los diagramas Mermaid incluidos en los ficheros Markdown.

## Clases abstractas, interfaces y enumerados

| Elemento | Notación UML | PlantUML |
| --- | --- | --- |
| Clase abstracta | Nombre en *cursiva* (o con `{abstract}`) | `abstract class Figura` |
| Método abstracto | En *cursiva* | `{abstract} area() : double` |
| Interfaz | Estereotipo `«interface»` sobre el nombre | `interface Volador` |
| Enumerado | Estereotipo `«enumeration»` y los valores en el segundo compartimento | `enum Estado { PENDIENTE ENVIADO }` |
| Miembro estático | Subrayado | `{static} contador : int` |

## Del problema a las clases

Una técnica sencilla para encontrar las clases a partir de una descripción del problema es el **análisis de sustantivos y verbos**:

> «Un **instituto** imparte varios **ciclos**. Cada **alumno** se *matricula* en un ciclo y tiene **notas** en cada **módulo**. El **profesor** *pone* las notas y el sistema *calcula* la media.»

- Los **sustantivos** son candidatos a **clases** o atributos: Instituto, Ciclo, Alumno, Nota, Módulo, Profesor.
- Los **verbos** son candidatos a **operaciones** o relaciones: matricular, poner nota, calcular media.

Después se depura la lista: se eliminan los sinónimos, los que son simples atributos (el nombre del alumno no es una clase) y los que no pertenecen al sistema.

> **Ojo:** Un diagrama de clases no tiene que incluir todo. Muestra lo que necesites comunicar: un diagrama con cien clases y todos sus métodos no lo lee nadie.

> **Moka:** Un buen diagrama cabe en una pantalla y responde a una pregunta. Si necesitas responder a varias, haz varios diagramas.
