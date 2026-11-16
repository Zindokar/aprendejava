Before designing classes you have to know what the system has to do, and that is agreed with the client, who doesn't know (and doesn't have to know) how to program. The **use case diagram** is the tool for that conversation: it shows, with very few symbols, **who** uses the system and **what for**.

## Elements

| Element | Representation | What it is |
| --- | --- | --- |
| **Actor** | A stick figure with its name | Someone or something **external** that interacts with the system: a type of user (Student, Teacher), another system (Payment gateway) or time (Clock) |
| **Use case** | An ellipse with a verb | Something the system does that delivers a **result of value** to an actor: *Check marks*, *Pay enrolment fee* |
| **System** (boundary) | A rectangle with its name | It delimits what is inside the system (the use cases) and what is outside (the actors) |
| **Association** | A line between actor and use case | The actor takes part in that use case |

```plantuml
left to right direction
actor Student
actor Teacher
rectangle "Virtual school office" {
  usecase "Check marks" as UC1
  usecase "Enrol" as UC2
  usecase "Enter marks" as UC3
  usecase "Generate records" as UC4
}
Student -- UC1
Student -- UC2
UC3 -- Teacher
UC4 -- Teacher
```

An actor is a **role**, not a person: the same person can be *Teacher* and *Tutor*; the same actor *Student* represents all the students.

## Relationships between use cases

### Inclusion: «include»

One use case always **includes** another: the included one is run **compulsorily** as part of the first. It is used to avoid repeating behaviour common to several use cases. It is drawn with a dashed arrow **towards the included one**:

```plantuml
left to right direction
usecase "Enrol" as M
usecase "Check marks" as C
usecase "Log in" as I
M ..> I : <<include>>
C ..> I : <<include>>
```

### Extension: «extend»

One use case **extends** another when it adds **optional** behaviour, only under certain conditions. The arrow goes **from the extending one to the extended one**:

```plantuml
left to right direction
usecase "Pay by card" as P
usecase "Enrol" as M
P ..> M : <<extend>>
note bottom of P
  condition: the student
  chooses to pay by card
end note
```

You can indicate the **extension point** (at what moment of the base case it is inserted) and the condition.

| | «include» | «extend» |
| --- | --- | --- |
| Is it always run? | Yes | Only if a condition is met |
| Direction of the arrow | From the base to the included one | From the extending one to the base |
| What for | Reusing a common behaviour | Adding optional or exceptional behaviour |

### Generalisation

Between **actors**: a specialised actor inherits the use cases of the general one. A *Head of studies* is a *Teacher* who can also *Change timetables*. It is drawn with the hollow triangle of inheritance.

Between **use cases**: *Pay* is specialised into *Pay by card* and *Pay by bank transfer*.

## The use case specification

The diagram is just an index. Each important use case is described in writing with a template:

| Section | Example: *Enrol* |
| --- | --- |
| Main actor | Student |
| Preconditions | The student has been assigned a place |
| Main flow | 1. The student logs in (includes *Log in*). 2. The system shows the available modules. 3. The student chooses the modules. 4. The system calculates the fee. 5. The student confirms. 6. The system records the enrolment and sends a receipt. |
| Alternative flows | 3a. The student chooses more modules than allowed: the system warns and goes back to step 3. 5a. The student chooses to pay by card (extends *Pay by card*). |
| Postconditions | The enrolment is recorded |

This description is the basis for the acceptance **test cases** (unit 3) and for the activity and sequence diagrams.

## Good practices

- Use cases are named with a **verb in the infinitive** and from the actor's point of view: *Check marks*, not *Show marks screen*.
- They must deliver **value** on their own. *Press the OK button* isn't a use case.
- It isn't a flowchart: it doesn't indicate **order** between use cases.
- Few use cases per diagram; if there are many, they are split by subsystem.

> **Watch out:** The «extend» arrow points to the **base** use case, the opposite of the «include» one. It's the most common confusion in exams.

> **Moka:** If the client understands your use case diagram straight away, it's well made. If they need you to explain it, it has too many technical details.
