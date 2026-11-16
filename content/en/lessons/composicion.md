The attributes of a class don't have to be just numbers and texts: they can be **objects of other classes**. An order has a customer, a car has an engine, a team has players. Building classes out of other classes is called **composition**, and it is how real programs model the world.

## An object inside another

When you can say that one class "**has a**" another, the second one is an attribute of the first:

```java-run
public class Main {
    public static void main(String[] args) {
        Address a = new Address("5 High Street", "Seville");
        Customer c = new Customer("Ada", a);

        System.out.println(c);
        System.out.println(c.getAddress().getCity());
    }
}

class Address {
    private String street;
    private String city;

    public Address(String street, String city) {
        this.street = street;
        this.city = city;
    }

    public String getCity() {
        return city;
    }

    @Override
    public String toString() {
        return street + ", " + city;
    }
}

class Customer {
    private String name;
    private Address address;      // a Customer HAS AN Address

    public Customer(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    public Address getAddress() {
        return address;
    }

    @Override
    public String toString() {
        return name + " (" + address + ")";
    }
}
```

Notice two details:

- `c.getAddress().getCity()` **chains** calls: the first one returns an `Address` and the second one is called on it.
- `Customer`'s `toString` reuses `Address`'s. Each class takes care of its own part.

## Delegating

A composite class doesn't do all the work: it **delegates** to its parts. The car doesn't know how to start an engine; it asks the engine to do it.

```java-run
public class Main {
    public static void main(String[] args) {
        Car car = new Car("Seat", 110);

        car.start();
        System.out.println(car.isRunning());
        System.out.println(car);
    }
}

class Engine {
    private int horsepower;
    private boolean on;

    public Engine(int horsepower) {
        this.horsepower = horsepower;
    }

    public void switchOn() {
        on = true;
    }

    public boolean isOn() {
        return on;
    }

    public int getHorsepower() {
        return horsepower;
    }
}

class Car {
    private String brand;
    private Engine engine;

    public Car(String brand, int horsepower) {
        this.brand = brand;
        this.engine = new Engine(horsepower);   // the car creates its own engine
    }

    public void start() {
        engine.switchOn();                       // delegates to the engine
    }

    public boolean isRunning() {
        return engine.isOn();
    }

    @Override
    public String toString() {
        return brand + " with " + engine.getHorsepower() + " HP";
    }
}
```

## Composition and aggregation

There are two ways of "having" another object, and the difference lies in **who creates it** and **whose life it depends on**:

| | Composition | Aggregation |
| --- | --- | --- |
| Relationship | The part doesn't exist without the whole | The part exists on its own |
| Who creates the part | The object itself, inside | It comes from outside, as a parameter |
| Example | A `Car` and its `Engine` | A `Customer` and its `Address`, a `Team` and its `Player`s |

In the lesson's first example the address is created outside and passed to the customer: that is aggregation. In the second, the car does `new Engine(...)` inside its constructor: that is composition. In UML class diagrams, which you'll see in Development Environments, they are drawn with a white diamond (aggregation) or a black one (composition).

## An object with many objects

Most often a class contains **several** objects of another. With what you know, they are stored in an array, together with a counter of how many there are:

```java-run
public class Main {
    public static void main(String[] args) {
        Team team = new Team("The Compilers", 5);

        team.sign(new Player("Ada", 12));
        team.sign(new Player("Alan", 7));
        team.sign(new Player("Grace", 20));

        System.out.println(team.totalGoals());
        System.out.println(team.topScorer());
    }
}

class Player {
    private String name;
    private int goals;

    public Player(String name, int goals) {
        this.name = name;
        this.goals = goals;
    }

    public int getGoals() {
        return goals;
    }

    @Override
    public String toString() {
        return name + " (" + goals + ")";
    }
}

class Team {
    private String name;
    private Player[] players;      // a Team HAS SEVERAL Players
    private int count;             // occupied positions

    public Team(String name, int capacity) {
        this.name = name;
        this.players = new Player[capacity];
    }

    public boolean sign(Player p) {
        if (count == players.length) {
            return false;                    // squad full
        }
        players[count] = p;
        count++;
        return true;
    }

    public int totalGoals() {
        int total = 0;
        for (int i = 0; i < count; i++) {
            total += players[i].getGoals();
        }
        return total;
    }

    public Player topScorer() {
        Player best = players[0];
        for (int i = 1; i < count; i++) {
            if (players[i].getGoals() > best.getGoals()) {
                best = players[i];
            }
        }
        return best;
    }
}
```

The loops go up to `count`, not up to `players.length`: the positions not yet occupied are `null`, and using them would cause a `NullPointerException`.

In the unit on collections you'll replace the array and the counter with an `ArrayList`, which grows by itself. The underlying idea is the same.

## Beware of shared references

An attribute of an object type stores a **reference**. If the same object is given to two owners, both share a single one:

```java-run
public class Main {
    public static void main(String[] args) {
        Address a = new Address("Seville");
        Customer ada = new Customer("Ada", a);
        Customer alan = new Customer("Alan", a);     // the same address

        ada.getAddress().setCity("Cadiz");

        System.out.println(alan.getAddress().getCity());
    }
}

class Address {
    private String city;

    public Address(String city) {
        this.city = city;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }
}

class Customer {
    private String name;
    private Address address;

    public Customer(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    public Address getAddress() {
        return address;
    }
}
```

Alan has moved to Cadiz without knowing it. Sometimes sharing is exactly what you want (two students in the same class should see the same `Group`); other times it is a bug. When each object needs its own copy, a new one is created in the constructor:

```java
this.address = new Address(address.getCity());   // defensive copy
```

**Immutable** classes, like `String` or `LocalDate`, don't have this problem: since they can't change, it doesn't matter if they are shared.

## Summary

- If A **has a** B, B is an attribute of A.
- A composite class **delegates** to its parts instead of doing everything itself.
- **Composition**: the whole creates the part. **Aggregation**: the part comes from outside.
- For "has several", for now, an array and a counter.

> **Watch out:** An attribute of an object type is `null` until one is assigned to it. If `Car`'s constructor forgets to create the engine, `car.start()` fails with a `NullPointerException`.

> **Moka:** Big classes are made by putting small classes together. If a class has ten attributes, check whether three of them are really an `Address` waiting for you to pull it out.
