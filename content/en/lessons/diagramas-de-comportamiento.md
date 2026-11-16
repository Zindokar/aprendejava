The class diagram shows **what there is** in a system: its pieces and how they connect. But it doesn't say **what happens**: what each user can do, in what order the objects are called when a purchase is made, what states an order goes through. For that, UML has **behaviour diagrams**, the topic of this last unit.

## Structure and behaviour

| | Structural diagrams | Behaviour diagrams |
| --- | --- | --- |
| They answer | What is the system made of? | What does the system do and how? |
| They show | Elements and relationships, at one instant | Actions, messages and changes over time |
| Examples | Class, object, component, deployment, package | Use case, activity, state, sequence, communication |

The two types complement each other: a good model of a system combines a class diagram with several behaviour diagrams.

## The behaviour diagrams

UML defines these behaviour diagrams:

| Diagram | Question it answers | Used in |
| --- | --- | --- |
| **Use case** | What can each user do with the system? | Requirements analysis, with the client |
| **Activity** | What steps does a process follow, with its decisions and parallel tasks? | Business processes, algorithms |
| **State** (state machine) | What states does an object go through and which events make it change? | Objects with a life cycle: orders, documents, games |
| **Interaction** | How do the objects collaborate by exchanging messages? | Detailed design |

**Interaction diagrams** are in turn a family:

- **Sequence**: the messages ordered in **time**, from top to bottom. The most used.
- **Communication** (formerly collaboration): the same messages, but highlighting **which objects** are connected to which.
- **Timing**: state changes with precise time constraints (real-time systems).
- **Interaction overview**: an activity diagram whose nodes are interactions.

## When each one is used

Following the development phases from unit 1:

```text
 Analysis ──────────────► Design ──────────────────────────► Coding
 Use cases               Sequence / communication            Code of the methods
 Activity (processes)    State (life cycle of objects)
                         + class diagram
```

- In **analysis**, **use cases** capture the functional requirements with the client, and **activity** diagrams describe their business processes.
- In **design**, **sequence** or **communication** diagrams detail how each use case is carried out with the classes of the class diagram; **state** diagrams describe objects with a complex life cycle.

## An example: borrowing a book

The same requirement, seen from each diagram:

- **Use case**: the actor *Member* performs the use case *Borrow book*, which includes *Log in*.
- **Activity**: the member shows their card → are they up to date? → if not, it is rejected; if so, the book is looked up → available? → the loan is recorded and the return date is set.
- **Sequence**: `Desk` calls `Member.isUpToDate()`, then `Catalogue.find(isbn)`, then creates a `Loan` and calls `Book.lend()`.
- **State**: a `Book` goes from *Available* to *On loan* (event: lend), from *On loan* to *Available* (return) or to *Lost* (deadline passed + 30 days).

Each diagram sheds light on a different part of the same problem.

## In the code

Behaviour diagrams translate into the **body** of the methods, which the class diagram didn't describe:

| Diagram | Becomes |
| --- | --- |
| Activity | A method's algorithm: sequences, `if`s, loops |
| Sequence / communication | The calls each method makes to other objects, and their order |
| State | A state attribute (usually an `enum`) and methods that change state, checking the valid transitions |
| Use case | The features the interface offers (menus, buttons, services) |

> **Watch out:** You don't need to draw every diagram for everything. You draw the ones that help to understand what is complicated: the sequence of a process with many participants, the states of an object with tangled rules.

> **Moka:** If the class diagram is the plan of the house, the behaviour diagrams are the recording of a day in it: who comes in, where they go and what they do.
