The **activity diagram** describes a **process** step by step: which actions are carried out, in what order, which decisions are taken and which tasks can be done at the same time. It looks like the classic flowcharts, but with more expressive power. It is used both for business processes (how an enrolment is processed) and for algorithms (what a method does).

## Elements

| Element | Representation | Meaning |
| --- | --- | --- |
| **Initial node** | Black circle | Where the process starts |
| **Action** | Rectangle with rounded corners | A step of the process: *Check the ID number* |
| **Control flow** | Arrow | Moving on to the next action |
| **Decision** | Diamond with one input and several outputs with **guards** in square brackets: `[passed]`, `[else]` | A path is chosen according to a condition |
| **Merge** | Diamond with several inputs and one output | Alternative paths come together |
| **Fork** | Thick bar with one input and several outputs | Tasks start **in parallel** |
| **Join** | Thick bar with several inputs and one output | It waits for **all** the parallel tasks to finish |
| **Activity final node** | Black circle inside another | The whole process ends |
| **Flow final node** | Circle with an X | Only that path ends |
| **Swimlanes** | Columns with the name of whoever is responsible | Who carries out each action |

## An example: withdrawing money from an ATM

```plantuml
start
:Insert card;
repeat
  :Ask for PIN;
repeat while () is ([wrong PIN and attempts < 3]) not ([right PIN or attempts = 3])
if () then ([right PIN])
  :Ask for amount;
  if () then ([enough balance])
    fork
      :Dispense notes;
    fork again
      :Update balance;
    end fork
  else ([not enough balance])
    :Show error;
  endif
  :Return card;
  stop
else ([wrong PIN and attempts = 3])
  :Retain card;
  stop
endif
```

The guards of a decision must be **mutually exclusive** and cover all the cases (hence the `[else]`).

## Swimlanes: who does each thing

In business processes it matters who carries out each step. **Swimlanes** divide the diagram into columns, one per participant:

```plantuml
|Student|
start
:Fill in application;
|School office|
:Check documents;
if () then ([complete])
  |Payment system|
  :Charge fees;
  stop
else ([missing])
  |School office|
  :Ask for what is missing;
  |Student|
  :Complete documents;
  end
endif
```

## In PlantUML

The ATM diagram above is drawn from this text. The guards go in brackets in `then`, `else` and `is`/`not`; `fork` opens the fork and `stop`, the final node:

```text
@startuml
start
:Insert card;
repeat
  :Ask for PIN;
repeat while () is ([wrong PIN and attempts < 3]) not ([right PIN or attempts = 3])
if () then ([right PIN])
  :Ask for amount;
  if () then ([enough balance])
    fork
      :Dispense notes;
    fork again
      :Update balance;
    end fork
  else ([not enough balance])
    :Show error;
  endif
  :Return card;
  stop
else ([wrong PIN and attempts = 3])
  :Retain card;
  stop
endif
@enduml
```

## From the diagram to the code

An activity diagram of an algorithm translates directly: the actions into statements, the decisions into `if`s, the cycles into loops. This code follows the ATM diagram (without the parallel part):

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner("1111 2222 1234 80");
        final int PIN = 1234;
        double balance = 100;

        System.out.println("Insert card");
        int attempts = 0;
        boolean right = false;
        while (!right && attempts < 3) {                   // cycle: ask for the PIN again
            System.out.println("Ask for PIN");
            right = keyboard.nextInt() == PIN;
            attempts++;
        }

        if (!right) {                                      // decision
            System.out.println("Retain card");
            return;                                        // final node
        }

        System.out.println("Ask for amount");
        double amount = keyboard.nextDouble();
        if (amount <= balance) {
            System.out.println("Dispense notes and update balance");
            balance -= amount;
        } else {
            System.out.println("Show error");
        }
        System.out.println("Return card");                 // after the merge
    }
}
```

> **Watch out:** A **decision** diamond has one input and several outputs; a **merge** diamond, several inputs and one output. A fork **bar** isn't a decision: all the paths leaving it are run, at the same time.

> **Moka:** Before programming a tangled process, draw its activity diagram. If you can't draw it, you don't yet understand it well enough to program it.
