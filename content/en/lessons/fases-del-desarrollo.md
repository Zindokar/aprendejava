A practice program is written in an afternoon. A real application, a bank's or a school management one, is built by a team over months and maintained for years. For that to go well, programming isn't enough: you have to understand what is needed, design, test, deploy and maintain. Those stages are the **phases of software development**.

## Why a process is needed

The history of computing is full of projects that failed not for lack of good programmers, but because they built something nobody had asked for, that didn't work with real data or that nobody knew how to maintain. **Software engineering** applies systematic methods so that development is predictable: so that the product does what is needed, within the planned time and cost, and with quality.

## The phases

```plantuml
skinparam ranksep 22
rectangle "Analysis" as A
rectangle "Design" as D
rectangle "Coding" as C
rectangle "Testing" as P
rectangle "Documentation" as DO
rectangle "Operation" as E
rectangle "Maintenance" as M
A --> D
D --> C
C --> P
P --> DO
DO --> E
E --> M
```

### 1. Requirements analysis

You find out **what** the system must do, talking to the client and the future users. The result is the **software requirements specification** (*SRS*).

- **Functional requirements**: what the system does. "The teacher can enter the marks for each term", "the system calculates the average".
- **Non-functional requirements**: how it does it or under what constraints. Performance ("the page loads in less than 2 seconds"), security, usability, platform, legislation (data protection)…

It is the most important and most difficult phase: a mistake here is dragged into all the others, and fixing it at the end costs a great deal more.

### 2. Design

You decide **how** it is going to be built: the architecture (layers, modules, client and server), the classes and their relationships, the database, the user interfaces. Diagrams are used, such as the **UML** ones you'll see in units 5 and 6 of this module. The design must be independent of the details of the code, but concrete enough to program from it.

### 3. Coding

The code is written in the chosen language, following the design and some **style rules** shared by the team. It's the phase you know best, but in a real project it usually takes up less time than all the others together.

### 4. Testing

You check that the software does what the requirements say and has no errors: **unit** tests of each class, **integration** tests between modules, tests of the complete **system** and **acceptance** tests with the client. You'll see it in depth in unit 3.

### 5. Documentation

Everything needed to use and maintain the software is documented: the **technical** documentation (design, code with Javadoc, installation instructions) and the **user** documentation (manuals, help). It isn't a phase done only at the end: you document throughout the whole project.

### 6. Operation (deployment)

The software is installed in the real environment, with the real data, and the users start using it. It includes migrating old data and training the users.

### 7. Maintenance

Software keeps changing throughout its life, and this phase is usually the **longest and most expensive**. There are four types:

| Type | Reason | Example |
| --- | --- | --- |
| **Corrective** | Fixing errors found in use | The average comes out wrong when a student has no marks |
| **Adaptive** | Adapting to changes in the environment | A new version of the operating system or of the law |
| **Perfective** | Improving or adding features | Exporting the marks to PDF |
| **Preventive** | Improving internal quality to avoid future problems | Refactoring hard-to-understand code |

## Validation and verification

Two questions asked throughout the whole process:

- **Verification**: are we building the product **right**? Does it meet the design and the specification?
- **Validation**: are we building the **right** product? Is it what the client really needs?

A program can be perfectly verified (it does exactly what was specified) and fail validation (what was specified wasn't what was needed).

## From the specification to the code

A well-written specification makes clear what a module must do, including the edge cases, without saying how to do it. For example, for the Spanish identity number (DNI):

> **Requirement FR-07.** The system will calculate the check letter of a DNI from its number (between 0 and 99,999,999): the letter is the one at position *number mod 23* in the string `TRWAGMYFPDXBNJZSQVHLCKE`. If the number is out of range, it will indicate that it isn't valid.

With that, any programmer can implement it, and any tester can check it, without talking to each other. You'll do it in this lesson's exercise.

> **Watch out:** The later an error is detected, the more expensive it is to fix. A misunderstood requirement costs a conversation in the analysis phase and weeks of work if it is discovered when the program is already in use.

> **Moka:** Programming is only one part of making software. The other part is understanding well what has to be programmed and making sure it works.
