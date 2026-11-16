The development phases (analysis, design, coding, testing…) appear in every project. What changes is **how they are linked together**: in what order, how many times they are repeated and when the client sees the product. That organisation is the software **life cycle**, and choosing one or another completely changes the way the team works.

## Waterfall model

The classic model: each phase starts when the previous one ends, and its result (a document) is the input of the next.

```plantuml
left to right direction
rectangle "Analysis" as A
rectangle "Design" as D
rectangle "Coding" as C
rectangle "Testing" as P
rectangle "Maintenance" as M
A --> D
D --> C
C --> P
P --> M
```

- **Advantages**: simple to plan and control; lots of documentation; it works when the requirements are very clear and aren't going to change.
- **Drawbacks**: the client doesn't see anything until the end; an analysis error is discovered in testing, when it is extremely expensive; it doesn't handle changes well.

There is a variant, **waterfall with feedback**, which allows going back to the previous phase to make corrections.

## V-model

An evolution of the waterfall that pairs each development phase with a level of testing:

```plantuml
rectangle "Requirements" as R
rectangle "System design" as DS
rectangle "Module design" as DM
rectangle "Coding" as C
rectangle "Unit testing" as PU
rectangle "Integration testing" as PI
rectangle "System testing" as PS
rectangle "Acceptance testing" as PA
R --> DS
DS --> DM
DM --> C
C --> PU
PU -up-> PI
PI -up-> PS
PS -up-> PA
R .right. PA : is checked with
DS .right. PS
DM .right. PI
```

Tests are **planned** at the same time as the phase they are paired with: when writing the requirements you already think about how you'll check they are met. You'll come back to this in the testing unit.

## Iterative and incremental models

Instead of building the whole system at once, it is built in **several rounds**:

- **Iterative**: the whole cycle is repeated several times, refining the product in each **iteration**.
- **Incremental**: each round delivers one more functional **part** of the system, added to the previous ones.

The client tries real versions very early and changes are incorporated in the next round.

**Prototypes**: a simplified version (sometimes just the interface) is built quickly so that the client can see it and clarify the requirements. Afterwards it is thrown away or becomes the basis of the product.

**Spiral model** (Boehm): iterative, with special attention to **risk analysis**. Each turn of the spiral has four quadrants: determining objectives, analysing risks, developing and testing, and planning the next turn. Suitable for large projects with a lot of uncertainty.

## Agile methodologies

In 2001, a group of developers signed the **Agile Manifesto**, which values:

- **Individuals and interactions** over processes and tools.
- **Working software** over comprehensive documentation.
- **Customer collaboration** over contract negotiation.
- **Responding to change** over following a plan.

(The items on the right have value, but the ones on the left are valued more.) Agile methodologies are iterative and incremental, with short iterations, frequent deliveries and a highly involved client.

### Scrum

The most widespread agile methodology. Work is organised in **sprints**: fixed-length iterations (usually 1 to 4 weeks) that end with a working **increment** of the product.

| Element | What it is |
| --- | --- |
| **Product backlog** | Prioritised list of everything the product must have, usually as **user stories**: "As a *teacher*, I want to *export the marks* so that I can *upload them to the platform*" |
| **Sprint planning** | Meeting at the start of the sprint to choose which backlog items will be done |
| **Sprint backlog** | The tasks committed to for the current sprint |
| **Daily scrum** | 15-minute daily meeting: what I did yesterday, what I'll do today, what's blocking me |
| **Sprint review** | At the end, what has been built is shown to the client |
| **Sprint retrospective** | The team analyses how it has worked and what to improve |

Tasks are estimated in **story points** (a relative measure of effort), and the sum of points completed per sprint is the team's **velocity**, which is used to plan the following ones.

### Kanban

It visualises the work on a **board** with columns (for example, *To do*, *In progress*, *In review*, *Done*) through which the task cards move. Its key rule is to **limit work in progress**: nothing new is started if the *In progress* column is full. It doesn't use fixed iterations: work flows continuously.

### Extreme programming (XP)

Focused on technical practices: **pair programming**, **test-driven development** (TDD: the test is written first and then the code), **continuous integration**, very small and frequent deliveries, and constant refactoring.

## Which model to choose?

| Situation | Suitable model |
| --- | --- |
| Clear, stable, well-known requirements; highly regulated sector | Waterfall or V |
| The client doesn't know exactly what they want | Prototypes, agile |
| Large project with significant risks | Spiral |
| Changing requirements; you want to see results early | Agile (Scrum, Kanban) |

Today most teams use agile methodologies, often mixing practices from Scrum, Kanban and XP.

> **Watch out:** Agile doesn't mean "without planning" or "without documentation". It means planning in short cycles and documenting what adds value, not out of obligation.

> **Moka:** With waterfall, the client sees their program at the end and discovers it wasn't what they wanted. With agile, they see it every two weeks and discover it in time.
