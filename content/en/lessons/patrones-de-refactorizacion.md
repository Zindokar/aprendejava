Each code smell has its remedies. In his book *Refactoring*, Martin Fowler compiled a catalogue of named transformations, each with its motivation and its steps. Knowing the most common ones lets you recognize them, talk about them with the team and, above all, apply them with the IDE's automatic tools.

## Rename

**What**: changing the name of a variable, method, class or package so that it expresses its purpose.

**When**: whenever a name doesn't say what it does. It's the simplest refactoring and one of the most useful.

```java
int d;                        // before
int daysSinceEnrolment;       // after
```

In the IDE: *Refactor → Rename* (Shift+F6 in IntelliJ). It changes all the references, even in other files.

## Extract method

**What**: turning a fragment of code into a method with a name that explains what it does.

**When**: long methods, duplicated code, or a fragment that needs a comment to be understood (the comment is usually a good name for the method).

```java
// Before
void printReport(Student s) {
    System.out.println("Student: " + s.getName());
    // calculate the average
    double sum = 0;
    for (double m : s.getMarks()) sum += m;
    double average = sum / s.getMarks().size();
    System.out.println("Average: " + average);
}

// After
void printReport(Student s) {
    System.out.println("Student: " + s.getName());
    System.out.println("Average: " + calculateAverage(s.getMarks()));
}

double calculateAverage(List<Double> marks) {
    double sum = 0;
    for (double m : marks) sum += m;
    return sum / marks.size();
}
```

The inverse is **inline method**: when a method is so simple that its name adds nothing.

## Extract variable

**What**: giving a name to a complicated expression by storing it in a variable.

```java
// Before
if (age >= 18 && age < 65 && !isStudent && income > 20000) { ... }

// After
boolean isWorkingAgeAdult = age >= 18 && age < 65;
boolean paysFullFare = isWorkingAgeAdult && !isStudent && income > 20000;
if (paysFullFare) { ... }
```

## Replace magic number with constant

```java
// Before
double withVat = price * 1.21;

// After
static final double VAT = 0.21;
double withVat = price * (1 + VAT);
```

If the number changes (VAT goes up), it is changed in a single place.

## Introduce parameter object

**What**: replacing several parameters that always travel together with an object.

**When**: long parameter lists or repeated data clumps.

```java
// Before
double distance(double x1, double y1, double x2, double y2) { ... }

// After
record Point(double x, double y) { }
double distance(Point a, Point b) { ... }
```

## Move method or field

**What**: taking a method to the class whose data it uses.

**When**: a method "envies" another class: it uses its getters much more than its own attributes.

```java
// Before: in the Invoice class
double lineTotal(Line l) {
    return l.getPrice() * l.getUnits() * (1 - l.getDiscount());
}

// After: in the Line class, which is the one that has the data
double total() {
    return price * units * (1 - discount);
}
```

## Extract class

**What**: moving into a new class a group of attributes and methods that form a concept of their own.

**When**: large classes that do too many things. A `Customer` with `street`, `number`, `city` and `postcode` is crying out for an `Address` class, as you saw in the composition lesson.

## Replace conditional with polymorphism

**What**: changing a `switch` or a chain of `if`s on an object's type into a method overridden in each subclass.

**When**: the same `switch` appears in several places, or it has to be touched every time a type is added.

```java
// Before
double area(Shape s) {
    switch (s.getType()) {
        case "circle":    return Math.PI * s.getRadius() * s.getRadius();
        case "square":    return s.getSide() * s.getSide();
        default: throw new IllegalArgumentException();
    }
}

// After
abstract class Shape { abstract double area(); }
class Circle extends Shape { double area() { return Math.PI * radius * radius; } }
class Square extends Shape { double area() { return side * side; } }
```

It's exactly the idea of unit 7 of Programming.

## Decompose conditional and guard clauses

Nested `if`s are simplified by returning early in the special cases (**guard clauses**):

```java
// Before
double pay(Employee e) {
    double result;
    if (e.isOnLeave()) {
        result = 0;
    } else {
        if (e.isRetired()) {
            result = e.getPension();
        } else {
            result = e.getSalary();
        }
    }
    return result;
}

// After
double pay(Employee e) {
    if (e.isOnLeave()) return 0;
    if (e.isRetired()) return e.getPension();
    return e.getSalary();
}
```

## Encapsulate field

Turning a public attribute into a private one with its access methods (unit 6 of Programming). It lets you add validations later without changing whoever uses it.

## Summary

| Code smell | Refactoring |
| --- | --- |
| Duplicated code | Extract method, extract class |
| Long method | Extract method, decompose conditional |
| Unclear names | Rename, extract variable |
| Magic numbers | Replace with constant (or `enum`) |
| Long parameter list | Introduce parameter object |
| Feature envy | Move method |
| Large class | Extract class |
| `switch` on types | Replace conditional with polymorphism |
| Nested `if`s | Guard clauses |

> **Watch out:** Apply the refactorings one at a time and run the tests between each one. Ten changes at once aren't a refactoring: they're a rewrite, and if something breaks you won't know which one it was.

> **Moka:** Named refactorings are the vocabulary of clean code. "We should extract a method here" is understood in any team in the world.
