Before building a house, plans are drawn; before programming a large system, its design is drawn. In software, the standard language for those plans is **UML**, and the most used diagram is the **class diagram**, which shows a system's classes and how they relate.

## What UML is

**UML** (*Unified Modeling Language*) is a **graphical**, standardized (by the OMG) language for specifying, visualizing, building and documenting software systems. It isn't a methodology or a programming language: it's a common **notation** any team understands.

UML defines fourteen types of diagrams, in two large groups:

| Structural diagrams (what there is) | Behaviour diagrams (what happens) |
| --- | --- |
| **Class** | **Use case** |
| Object | **Activity** |
| Component | **State** |
| Deployment | **Sequence** (interaction) |
| Package | **Communication** (interaction) |
| Composite structure | Timing, interaction overview |

In this unit you'll work on the class diagram and, in the next, the behaviour ones.

## What the class diagram is for

- **Designing** before programming: thinking about which classes are needed, what responsibilities each one has and how they collaborate.
- **Communicating** the design to the team and to the client without going into the code.
- **Documenting** an existing system to understand it.
- **Generating code** automatically from the diagram, or the diagram from the code.

## The class in UML

A class is drawn as a rectangle divided into **three compartments**: name, attributes and operations (methods).

```plantuml
class Account {
  - holder : String
  - balance : double
  + Account(holder : String)
  + deposit(a : double) : void
  + withdraw(a : double) : boolean
  + getBalance() : double
}
note right of Account
  At the top, the **name**
  In the middle, the **attributes**
  At the bottom, the **operations**
end note
```

Only the name is mandatory: depending on the level of detail, the attributes, the operations or both can be left out. In an analysis diagram you usually start with just the names and the relationships; in a design one everything is detailed.

Notice a difference from Java: in UML the **type goes after the name**, separated by a colon (`balance: double`), the same for parameters and the return value.

## Tools

Diagrams can be drawn by hand on a whiteboard (very useful for thinking as a team), but for documenting, tools are used:

| Type | Examples |
| --- | --- |
| Graphical editors | StarUML, Visual Paradigm, Modelio, draw.io (diagrams.net) |
| Diagrams as text | **PlantUML**, **Mermaid** |
| Built into the IDE | PlantUML plugins; IntelliJ Ultimate generates diagrams from the code |

**Diagrams-as-text** tools are very practical: the diagram is written in a text file, versioned in Git alongside the code and turned into an image automatically. This is how the previous class is written in PlantUML:

```text
@startuml
class Account {
  - holder : String
  - balance : double
  + Account(holder : String)
  + deposit(a : double) : void
  + withdraw(a : double) : boolean
  + getBalance() : double
}
@enduml
```

GitHub directly shows the Mermaid diagrams included in Markdown files.

## Abstract classes, interfaces and enumerations

| Element | UML notation | PlantUML |
| --- | --- | --- |
| Abstract class | Name in *italics* (or with `{abstract}`) | `abstract class Shape` |
| Abstract method | In *italics* | `{abstract} area() : double` |
| Interface | `«interface»` stereotype above the name | `interface Flyer` |
| Enumeration | `«enumeration»` stereotype and the values in the second compartment | `enum State {` and one value per line, up to the `}` |
| Static member | Underlined | `{static} counter : int` |

## From the problem to the classes

A simple technique for finding the classes from a description of the problem is **noun and verb analysis**:

> "A **school** offers several **courses**. Each **student** *enrols* in a course and has **marks** in each **module**. The **teacher** *enters* the marks and the system *calculates* the average."

- The **nouns** are candidates for **classes** or attributes: School, Course, Student, Mark, Module, Teacher.
- The **verbs** are candidates for **operations** or relationships: enrol, enter mark, calculate average.

Then the list is refined: synonyms are removed, as are those that are just attributes (the student's name isn't a class) and those that don't belong to the system.

> **Watch out:** A class diagram doesn't have to include everything. Show what you need to communicate: nobody reads a diagram with a hundred classes and all their methods.

> **Moka:** A good diagram fits on one screen and answers one question. If you need to answer several, make several diagrams.
