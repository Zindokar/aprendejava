The objects of a program are related: a purchase belongs to a customer, a customer has many purchases, an address is part of a customer. They are the associations and compositions you drew in the class diagrams in Development Environments. JPA lets you store those relationships as they are, with annotations, and takes care of the foreign keys and the `JOIN`s.

(The examples use `Purchase` and not `Order` because `ORDER` is a reserved word in SQL and in JPQL.)

## Many to one: @ManyToOne

Many purchases belong to the same customer. In Java, the `Purchase` has a `Customer` attribute; in the database, the `purchase` table has a `customer_id` column with a foreign key:

```java
@Entity
class Purchase {
    @Id @GeneratedValue private Long id;
    private String product;
    private double amount;

    @ManyToOne
    private Customer customer;        // in the table: column customer_id
}
```

When a `Purchase` is saved, JPA writes the id of its customer into `customer_id`; when it is retrieved, `purchase.getCustomer()` returns the `Customer` object, without you writing any `JOIN`.

## One to many: @OneToMany

In the other direction, a customer has a **collection** of purchases:

```java
@Entity
class Customer {
    @Id @GeneratedValue private Long id;
    private String name;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<Purchase> purchases = new ArrayList<>();

    void add(Purchase p) {            // keeps both sides in sync
        purchases.add(p);
        p.setCustomer(this);
    }
}
```

- **`mappedBy = "customer"`** indicates that the relationship is already defined in the `customer` attribute of `Purchase`: it is the **same** relationship seen from the other side, and the foreign key is still in the `purchase` table. Without `mappedBy`, JPA would create an unnecessary intermediate table.
- In Java, the two sides are different attributes and they have to be kept consistent: that's why the `add` method updates the list **and** the purchase's customer.

## Cascade

**`cascade`** indicates which operations are propagated from the object to its related ones. With `CascadeType.ALL`, doing `persist` on a customer also saves their purchases, and doing `remove` deletes them:

| Value | Propagates |
| --- | --- |
| `PERSIST` | Saving |
| `MERGE` | Merging |
| `REMOVE` | Deleting |
| `ALL` | All of them |

It is UML **composition**: the parts live and die with the whole. For a simple association (a purchase and its product), cascade isn't used: deleting a purchase mustn't delete the product.

## Lazy loading

When you retrieve a customer, do you need to bring all their purchases from the database? It depends. JPA lets you choose:

| Mode | When the related ones are loaded | Default in |
| --- | --- | --- |
| `FetchType.EAGER` | Immediately, with the object | `@ManyToOne`, `@OneToOne` |
| `FetchType.LAZY` | The first time they are accessed | `@OneToMany`, `@ManyToMany` |

With lazy loading, `customer.getPurchases()` returns a collection that is filled at the moment you go through it, with an extra query. It only works while the `EntityManager` is open: if you access it after closing it, `LazyInitializationException` is thrown, one of the most typical JPA errors.

## Many to many: @ManyToMany

A student enrols in many modules and a module has many students. In the database an **intermediate table** is needed, which JPA creates and maintains by itself:

```java
@ManyToMany
private Set<Module> modules = new HashSet<>();     // intermediate table student_modules
```

If the relationship has its own data (the student's mark in the module), `@ManyToMany` won't do: an entity is created for the relationship, `Enrolment`, with two `@ManyToOne`. It is the UML **association class**.

## Structured types: @Embeddable

Not every object needs its own table. An `Address` is part of a customer and makes no sense on its own: it is a **structured type** (or *value object*). It is marked with **`@Embeddable`** and embedded in the entity with **`@Embedded`**: its attributes become columns of the customer's table.

```java-run
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("shop")
                .managedClass(Customer.class)
                .managedClass(Purchase.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:shop")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                Customer ada = new Customer("Ada", new Address("1 High Street", "Seville"));
                ada.add(new Purchase("Keyboard", 30));
                ada.add(new Purchase("Monitor", 189.99));
                em.persist(ada);                  // the cascade also saves the purchases
            });

            try (EntityManager em = emf.createEntityManager()) {
                Customer c = em.find(Customer.class, 1L);
                System.out.println(c.getName() + " lives in " + c.getAddress().city());
                for (Purchase p : c.getPurchases()) {       // lazy loading: they are queried here
                    System.out.println("  " + p.getProduct() + " · " + p.getAmount() + " € · customer " + p.getCustomer().getName());
                }
            }
        }
    }
}

@Embeddable
record Address(String street, String city) { }

@Entity
class Customer {
    @Id @GeneratedValue private Long id;
    private String name;

    @Embedded
    private Address address;                  // columns street and city in the Customer table

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<Purchase> purchases = new ArrayList<>();

    protected Customer() { }

    Customer(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    void add(Purchase p) {
        purchases.add(p);
        p.setCustomer(this);
    }

    String getName() { return name; }
    Address getAddress() { return address; }
    List<Purchase> getPurchases() { return purchases; }
}

@Entity
class Purchase {
    @Id @GeneratedValue private Long id;
    private String product;
    private double amount;

    @ManyToOne
    private Customer customer;                // column customer_id

    protected Purchase() { }

    Purchase(String product, double amount) {
        this.product = product;
        this.amount = amount;
    }

    void setCustomer(Customer customer) { this.customer = customer; }
    String getProduct() { return product; }
    double getAmount() { return amount; }
    Customer getCustomer() { return customer; }
}
```

A `record` is perfect as an `@Embeddable`: it is immutable and its `equals` compares the values, which is exactly what is expected of a structured type.

## Collections of values

To store a collection of simple values or structured types (a customer's phone numbers), without creating an entity, **`@ElementCollection`** is used. JPA creates a separate table, linked to the owner:

```java
@ElementCollection
private List<String> phones = new ArrayList<>();        // table Customer_phones
```

## Summary

| Relationship (UML) | Annotation | In the database |
| --- | --- | --- |
| Many to one | `@ManyToOne` | Foreign key in this table |
| One to many | `@OneToMany(mappedBy = ...)` | Foreign key in the other table |
| Many to many | `@ManyToMany` | Intermediate table |
| Composition | `cascade = CascadeType.ALL` | The parts are saved and deleted with the whole |
| Structured type | `@Embeddable` + `@Embedded` | Columns in the same table |
| Collection of values | `@ElementCollection` | Separate table without an entity |

> **Watch out:** In a bidirectional relationship, **both sides** have to be updated in Java. If you only add the purchase to the customer's list and don't set the customer on the purchase, JPA will save the purchase with an empty `customer_id`: the side in charge is the `@ManyToOne` one.

> **Moka:** Draw the class diagram first. Each line between two classes is a relationship annotation, and each black diamond, a cascade.
